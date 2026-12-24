#!/usr/bin/env python3
"""Valida os arquivos de lentes (dados/lentes/*.json) contra docs/LENTES-SCHEMA.md.
Uso:  python3 ferramentas/validar_lentes.py [arquivo.json ...]   (sem argumentos: valida todos de dados/lentes/)
Sai com código 1 se houver erro. Avisos (⚠) não derrubam."""
import json, pathlib, re, sys, os

R = pathlib.Path(__file__).resolve().parent.parent

ENCAIXES = ["Canon EF", "Canon EF-S", "Canon RF", "Canon RF-S", "Canon EF-M", "Canon FD", "Canon FL", "M39 (rosca)",
            "Nikon F", "Nikon Z", "Nikon 1 (CX)", "Sony E", "Sony A (Minolta)", "Minolta SR/MD", "Leica M", "Leica L",
            "Leica R", "Pentax K", "Pentax Q", "Micro Four Thirds", "Four Thirds", "Olympus OM", "M42 (rosca)",
            "Contax/Yashica C/Y", "Fujifilm X", "Fujifilm GF", "Hasselblad V", "Hasselblad H", "Hasselblad XCD",
            "Mamiya 645", "Mamiya RB", "Mamiya RZ", "Pentax 67", "Pentax 645",
            "Canon R", "Nikon S", "Olympus Pen F", "Contax G", "Contax N", "Contax 645", "Leica S", "Bronica ETR",
            "Bronica SQ", "Bronica GS", "Mamiya 6", "Mamiya 7", "Mamiya TLR (C)", "Rollei SL66", "Rollei 6000", "Pentacon Six (baioneta)", "Hasselblad 1600F"]
COBERTURA = ["full frame", "APS-C", "APS-H", "Micro 4/3", "Four Thirds", "1 polegada", "médio formato 645",
             "médio formato 6x6", "médio formato 6x7", "médio formato 44x33", "meio-quadro"]
USO = ["retrato", "paisagem", "rua", "esporte", "vida-selvagem", "casamento", "viagem", "arquitetura", "macro",
       "astrofotografia", "video", "produto", "baixa-luz", "uso-geral", "documental"]
FOCO = ["manual", "motor no corpo", "motor na lente"]
ESPECIAL = ["macro", "olho-de-peixe", "tilt-shift", "panqueca", "catadioptrica", "soft-focus"]
CONF = ["alta", "media"]
OBRIG = ["id", "nome", "marca", "encaixe", "tipo", "focal_min", "focal_max", "ab_max", "ab_max_tele", "ab_min",
         "cobertura", "ano", "ano_fim", "peso_g", "filtro_mm", "dist_min_foco_m", "foco", "motor", "estabilizacao",
         "lamelas", "construcao", "vedada", "uso", "resumo", "pontos_fortes", "pontos_fracos", "dica_usada", "preco",
         "fontes", "confianca"]
OPC = ["especial", "wiki", "kit_com", "carater", "curiosidade", "substitui", "substituida_por", "notas_adaptacao"]
ID_RE = re.compile(r"^[a-z0-9][a-z0-9-]{2,48}$")
URL_RE = re.compile(r"^https://[^\s]+$")
MES_RE = re.compile(r"^20\d\d-(0[1-9]|1[0-2])$")
DIA_RE = re.compile(r"^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$")
isnum = lambda v: isinstance(v, (int, float)) and not isinstance(v, bool)


def validar(lista, ids_cameras=None, arquivo=""):
    erros, avisos, vistos = [], [], set()
    if not isinstance(lista, list):
        return [f"{arquivo}: o arquivo deve ser uma lista [...] de lentes"], []
    for i, l in enumerate(lista):
        w = f"{arquivo}[{i}] {l.get('id', '?') if isinstance(l, dict) else '?'}"
        E = lambda m: erros.append(f"{w}: {m}")
        A = lambda m: avisos.append(f"⚠ {w}: {m}")
        if not isinstance(l, dict):
            E("cada lente deve ser um objeto {...}")
            continue
        for k in OBRIG:
            if k not in l:
                E(f"falta o campo '{k}'")
        for k in l:
            if k not in OBRIG and k not in OPC:
                E(f"campo desconhecido '{k}'")
        if any(k not in l for k in OBRIG):
            continue
        if not (isinstance(l["id"], str) and ID_RE.match(l["id"])):
            E("id inválido (minúsculas, dígitos e hífen; 3 a 49 caracteres)")
        elif l["id"] in vistos:
            E("id repetido no arquivo")
        vistos.add(l["id"])
        for k in ("nome", "marca", "construcao", "dica_usada", "resumo"):
            v = l[k]
            if k == "construcao" and v is None:
                continue
            if not (isinstance(v, str) and v.strip()):
                E(f"'{k}' deve ser texto não vazio")
        if l["encaixe"] not in ENCAIXES:
            E(f"encaixe '{l['encaixe']}' não é um dos nomes canônicos (veja docs/LENTES-SCHEMA.md)")
        if l["tipo"] not in ("fixa", "zoom"):
            E("tipo deve ser 'fixa' ou 'zoom'")
        for k in ("focal_min", "focal_max", "ab_max", "ab_max_tele", "ab_min"):
            if not (isnum(l[k]) and l[k] > 0):
                E(f"'{k}' deve ser número > 0")
        if all(isnum(l[k]) for k in ("focal_min", "focal_max", "ab_max", "ab_max_tele", "ab_min")):
            if l["tipo"] == "fixa" and l["focal_min"] != l["focal_max"]:
                E("lente fixa: focal_min deve ser igual a focal_max")
            if l["tipo"] == "zoom" and not l["focal_min"] < l["focal_max"]:
                E("zoom: focal_min deve ser menor que focal_max")
            if not l["ab_max"] <= l["ab_max_tele"]:
                E("ab_max_tele (f/ na ponta tele) não pode ser menor que ab_max (f/ na ponta larga)")
            if l["tipo"] == "fixa" and l["ab_max"] != l["ab_max_tele"]:
                E("lente fixa: ab_max_tele deve ser igual a ab_max")
            if not l["ab_max_tele"] < l["ab_min"]:
                E("ab_min (mais fechada) deve ser maior que a abertura máxima")
            if l["focal_max"] > 1600 or l["focal_min"] < 3:
                E("distância focal fora do intervalo plausível")
        if l["cobertura"] not in COBERTURA:
            E(f"cobertura '{l['cobertura']}' inválida")
        if not (isinstance(l["ano"], int) and 1930 <= l["ano"] <= 2026):
            E("ano de lançamento inválido (1930–2026)")
        if not (l["ano_fim"] is None or (isinstance(l["ano_fim"], int) and isinstance(l["ano"], int) and l["ano"] <= l["ano_fim"] <= 2026)):
            E("ano_fim deve ser null ou ano >= lançamento")
        if not (isinstance(l["peso_g"], int) and 5 <= l["peso_g"] <= 20000):
            E("peso_g inválido")
        if not (l["filtro_mm"] is None or (isinstance(l["filtro_mm"], int) and 20 <= l["filtro_mm"] <= 180)):
            E("filtro_mm deve ser null ou inteiro 20–180")
        if not (isnum(l["dist_min_foco_m"]) and 0.03 <= l["dist_min_foco_m"] <= 20):
            E("dist_min_foco_m inválido (0,03–20 m)")
        if l["foco"] not in FOCO:
            E(f"foco deve ser um de {FOCO}")
        for k in ("motor", "estabilizacao"):
            if not (l[k] is None or (isinstance(l[k], str) and l[k].strip())):
                E(f"'{k}' deve ser null ou texto")
        if l["foco"] == "manual" and l["motor"]:
            A("lente manual com 'motor' preenchido")
        if not (l["lamelas"] is None or (isinstance(l["lamelas"], int) and 3 <= l["lamelas"] <= 20)):
            E("lamelas deve ser null ou inteiro 3–20")
        if not (l["vedada"] is None or isinstance(l["vedada"], bool)):
            E("vedada deve ser true, false ou null")
        if not (isinstance(l["uso"], list) and 1 <= len(l["uso"]) <= 5 and all(u in USO for u in l["uso"])):
            E(f"uso: lista de 1 a 5 itens de {USO}")
        if isinstance(l["resumo"], str) and not 80 <= len(l["resumo"]) <= 520:
            E(f"resumo deve ter 80–520 caracteres (tem {len(l['resumo'])})")
        for k, lo, hi in (("pontos_fortes", 2, 5), ("pontos_fracos", 1, 5)):
            v = l[k]
            if not (isinstance(v, list) and lo <= len(v) <= hi and all(isinstance(x, str) and x.strip() for x in v)):
                E(f"'{k}' deve ser lista de {lo} a {hi} textos")
        p = l["preco"]
        if not isinstance(p, dict):
            E("preco deve ser objeto")
        else:
            u = p.get("usd")
            if not (isinstance(u, list) and len(u) == 2 and all(isnum(x) for x in u) and 0 < u[0] <= u[1]):
                E("preco.usd deve ser [mín, máx] com 0 < mín <= máx (US$, usada, mercado internacional)")
            elif u[1] > 4 * u[0] and u[0] > 20:
                A("faixa de preço muito larga (máx > 4× mín)")
            if not (isinstance(p.get("ref"), str) and p["ref"].strip()):
                E("preco.ref: texto dizendo de onde vem a faixa")
            if not (isinstance(p.get("data"), str) and MES_RE.match(p["data"])):
                E("preco.data deve ser 'AAAA-MM'")
            for j, v in enumerate(p.get("vistos", []) or []):
                ok = (isinstance(v, dict) and v.get("m") in ("br", "jp", "us") and isnum(v.get("min")) and isnum(v.get("max"))
                      and 0 < v["min"] <= v["max"] and isinstance(v.get("fonte"), str) and URL_RE.match(str(v.get("url", "")))
                      and DIA_RE.match(str(v.get("data", ""))))
                if not ok:
                    E(f"preco.vistos[{j}] inválido: precisa de m(br|jp|us), min<=max (na moeda local: R$, ¥, US$), fonte, url https e data AAAA-MM-DD")
        f = l["fontes"]
        if not (isinstance(f, list) and len(f) >= 2 and all(isinstance(x, dict) and isinstance(x.get("t"), str) and x["t"].strip()
                                                              and URL_RE.match(str(x.get("u", ""))) for x in f)):
            E("fontes: pelo menos 2 itens {t: título, u: url https}")
        if l["confianca"] not in CONF:
            E("confianca deve ser 'alta' ou 'media'")
        if "especial" in l and l["especial"] not in ESPECIAL:
            E(f"especial deve ser um de {ESPECIAL}")
        if "wiki" in l and not (l["wiki"] is None or (isinstance(l["wiki"], str) and l["wiki"].strip())):
            E("wiki deve ser null ou o título do artigo na Wikipédia em inglês")
        if "kit_com" in l:
            k = l["kit_com"]
            if not (isinstance(k, list) and all(isinstance(x, str) for x in k)):
                E("kit_com deve ser lista de ids de câmeras")
            elif ids_cameras is not None:
                for x in k:
                    if x not in ids_cameras:
                        E(f"kit_com: câmera '{x}' não existe em dados/cameras.json")
        if "carater" in l:
            c = l["carater"]
            if not isinstance(c, dict):
                E("carater deve ser objeto")
            else:
                for k, v in c.items():
                    if k in ("nitidez_aberta", "vinheta_aberta", "bokeh", "aberracao_cromatica", "flare"):
                        if not (v is None or (isinstance(v, int) and 1 <= v <= 5)):
                            E(f"carater.{k} deve ser null ou inteiro 1–5")
                    elif k in ("distorcao", "fontes"):
                        pass
                    else:
                        E(f"carater.{k} desconhecido")
    return erros, avisos


def carregar_cameras():
    d = json.loads((R / "dados/cameras.json").read_text(encoding="utf-8"))
    return {c["id"] for c in d["cameras"]}


def validar_todos(arquivos):
    ids_c = carregar_cameras()
    todos, erros, avisos = [], [], []
    for f in arquivos:
        try:
            lista = json.loads(pathlib.Path(f).read_text(encoding="utf-8"))
        except Exception as e:
            erros.append(f"{f}: JSON inválido: {e}")
            continue
        e, a = validar(lista, ids_c, pathlib.Path(f).name)
        erros += e
        avisos += a
        if isinstance(lista, list):
            todos += [x for x in lista if isinstance(x, dict)]
    c = {}
    for x in todos:
        c[x.get("id")] = c.get(x.get("id"), 0) + 1
    erros += [f"id repetido entre arquivos: {k}" for k, n in c.items() if n > 1]
    return todos, erros, avisos


if __name__ == "__main__":
    args = sys.argv[1:]
    if not args:
        args = [str(p) for p in sorted((R / "dados/lentes").glob("*.json")) if not p.name.startswith("_")]
    todos, erros, avisos = validar_todos(args)
    for m in avisos:
        print(m)
    for m in erros:
        print("ERRO", m)
    print(f"{len(todos)} lentes em {len(args)} arquivo(s); {len(erros)} erro(s); {len(avisos)} aviso(s)")
    sys.exit(1 if erros else 0)
