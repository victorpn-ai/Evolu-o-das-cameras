#!/usr/bin/env python3
"""Valida dados/guia_lentes.json contra o formato de docs/LENTES-SCHEMA.md (seção "Guia de lentes").
Uso:  python3 ferramentas/validar_guia.py [arquivo.json] [--parcial]
  --parcial   não exige as quantidades mínimas (útil enquanto o guia está sendo escrito)
Sai com código 1 se houver erro. Avisos (⚠) não derrubam."""
import json, math, pathlib, re, sys

R = pathlib.Path(__file__).resolve().parent.parent
DIAG_35 = 43.27  # diagonal do quadro de 35 mm (CIPA)
ID_RE = re.compile(r"^[a-z][a-z0-9-]{1,40}$")
URL_RE = re.compile(r"^https://[^\s<>\"']+$")
# fim de frase = ponto/!/? seguido de espaço e maiúscula (não pega "f/1.8", "1,5×" nem "ex.:")
FRASE_RE = re.compile(r"[.!?…]\s+[A-ZÀ-ÚÇ“\"‘]")
PROIBIDO_RE = re.compile(r"<[a-zA-Z/!]|&[a-z]+;|`|\*\*|__|^\s*#|^\s*[-*•]\s|^\s*\d+\.\s|\|\s|\]\(|https?://", re.M)
MARKETING = ["incrível", "incriveis", "fantástic", "espetacular", "excepcional", "impressionante", "maravilhos", "perfeit",
             "revolucionári", "imperdível", "melhor do mundo", "top de linha", "sensacional", "absurd"]
GRAV = {"alta", "media", "baixa"}
# termos que o briefing pede no glossário (procurados no texto do campo "termo")
ESPERADOS = ["L", "USM", "STM", "IS", "VR", "OSS", "OIS", "HSM", "SWM", "AF-S", "AF-D", "AF-P", "DX", "FX", "DG", "DC",
             "DN", "Di", "XR", "ED", "UD", "Fluorita", "Asférica", "APO", "IF", "RF", "G", "E", "D", "AI", "AI-S", "FD",
             "EF", "EF-S", "FE", "ASPH", "T*", "Art", "Contemporary", "Sports", "Planar", "Sonnar", "Biogon", "Distagon"]


def tokens(termo):
    return {t.strip() for t in re.split(r"[,/()]|\se\s|\sou\s", termo) if t.strip()} | {termo.strip()}


def validar(d, parcial=False):
    erros, avisos = [], []
    E = erros.append
    A = lambda m: avisos.append("⚠ " + m)
    if not isinstance(d, dict):
        return ["a raiz deve ser um objeto {...}"], []
    chaves = ["secoes", "glossario", "checklist_usada", "usos", "sensores", "fontes"]
    for k in chaves:
        if k not in d:
            E(f"falta a chave '{k}'")
    for k in d:
        if k not in chaves:
            A(f"chave desconhecida na raiz: '{k}'")
    if erros:
        return erros, avisos

    def faixa(nome, lista, lo, hi):
        if not isinstance(lista, list):
            E(f"{nome}: deve ser lista")
            return False
        if not parcial and not lo <= len(lista) <= hi:
            E(f"{nome}: {len(lista)} itens (esperado {lo} a {hi})")
        return True

    def texto(onde, v, lo=1, hi=100000, obrigatorio=True):
        if v is None and not obrigatorio:
            return
        if not isinstance(v, str) or not v.strip():
            E(f"{onde}: deve ser texto não vazio")
            return
        if v != v.strip():
            E(f"{onde}: espaços sobrando no início/fim")
        if "  " in v:
            E(f"{onde}: espaço duplo")
        if not lo <= len(v) <= hi:
            E(f"{onde}: {len(v)} caracteres (esperado {lo} a {hi})")
        if PROIBIDO_RE.search(v):
            E(f"{onde}: parece conter HTML/Markdown/URL: {PROIBIDO_RE.search(v).group(0)!r}")
        for w in MARKETING:
            if w in v.lower():
                A(f"{onde}: palavra de marketing '{w}'")
        if "  " in v or "..." in v:
            A(f"{onde}: reticências ou espaço estranho")

    # ---- seções
    secs = d["secoes"]
    if faixa("secoes", secs, 16, 18):
        ids = []
        for i, s in enumerate(secs):
            w = f"secoes[{i}]"
            if not isinstance(s, dict):
                E(f"{w}: deve ser objeto")
                continue
            for k in s:
                if k not in ("id", "titulo", "resumo", "corpo", "formula", "dica", "ver_tambem"):
                    E(f"{w}: campo desconhecido '{k}'")
            sid = s.get("id")
            w = f"secoes[{i}] ({sid})"
            if not (isinstance(sid, str) and ID_RE.match(sid)):
                E(f"{w}: id inválido (minúsculas, dígitos e hífen)")
            elif sid in ids:
                E(f"{w}: id repetido")
            ids.append(sid)
            texto(w + ".titulo", s.get("titulo"), 5, 80)
            texto(w + ".resumo", s.get("resumo"), 30, 240)
            if isinstance(s.get("resumo"), str) and len(FRASE_RE.findall(s["resumo"])) > 0:
                E(f"{w}.resumo: deve ter uma só frase")
            corpo = s.get("corpo")
            if not (isinstance(corpo, list) and 2 <= len(corpo) <= 5):
                E(f"{w}.corpo: lista de 2 a 5 parágrafos")
            else:
                for j, p in enumerate(corpo):
                    texto(f"{w}.corpo[{j}]", p, 60, 700)
                    if isinstance(p, str):
                        n = len(FRASE_RE.findall(p)) + 1
                        if n > 5:
                            E(f"{w}.corpo[{j}]: {n} frases (máx. 4, tolerância 5)")
                        elif n > 4:
                            A(f"{w}.corpo[{j}]: {n} frases (ideal: até 4)")
            for k, hi in (("formula", 380), ("dica", 420)):
                if k in s:
                    texto(f"{w}.{k}", s[k], 10, hi, obrigatorio=False)
            vt = s.get("ver_tambem", [])
            if not isinstance(vt, list) or len(vt) > 5:
                E(f"{w}.ver_tambem: lista de até 5 ids")
        idset = set(ids)
        citados = set()
        for s in secs:
            if isinstance(s, dict):
                for r in s.get("ver_tambem", []) or []:
                    citados.add(r)
                    if r not in idset:
                        E(f"secoes ({s.get('id')}).ver_tambem: id inexistente '{r}'")
                    if r == s.get("id"):
                        E(f"secoes ({s.get('id')}).ver_tambem: aponta para si mesma")
        for sid in ids:
            if sid not in citados and not parcial:
                A(f"seção '{sid}' não é citada em nenhum ver_tambem")

    # ---- glossário
    g = d["glossario"]
    if faixa("glossario", g, 35, 45):
        vistos = set()
        todos = set()
        for i, t in enumerate(g):
            w = f"glossario[{i}]"
            if not isinstance(t, dict) or set(t) - {"termo", "def"}:
                E(f"{w}: objeto com só 'termo' e 'def'")
                continue
            texto(w + ".termo", t.get("termo"), 1, 60)
            texto(w + f".def ({t.get('termo')})", t.get("def"), 25, 520)
            k = str(t.get("termo")).lower()
            if k in vistos:
                E(f"{w}: termo repetido '{t.get('termo')}'")
            vistos.add(k)
            todos |= tokens(str(t.get("termo")))
        if not parcial:
            falta = [x for x in ESPERADOS if x not in todos]
            if falta:
                A("termos pedidos no briefing que não estão no glossário: " + ", ".join(falta))

    # ---- checklist
    c = d["checklist_usada"]
    if faixa("checklist_usada", c, 12, 14):
        vistos = set()
        for i, t in enumerate(c):
            w = f"checklist_usada[{i}]"
            if not isinstance(t, dict) or set(t) - {"item", "como", "gravidade"}:
                E(f"{w}: objeto com só 'item', 'como' e 'gravidade'")
                continue
            texto(w + ".item", t.get("item"), 3, 70)
            texto(w + f".como ({t.get('item')})", t.get("como"), 60, 640)
            if t.get("gravidade") not in GRAV:
                E(f"{w}.gravidade deve ser um de {sorted(GRAV)}")
            if t.get("item") in vistos:
                E(f"{w}: item repetido")
            vistos.add(t.get("item"))
        if not parcial and c and not {"alta", "media", "baixa"} <= {x.get("gravidade") for x in c if isinstance(x, dict)}:
            A("checklist: use as três gravidades (alta, media, baixa)")

    # ---- usos
    u = d["usos"]
    if faixa("usos", u, 8, 10):
        vistos = set()
        for i, t in enumerate(u):
            w = f"usos[{i}]"
            if not isinstance(t, dict) or set(t) - {"uso", "focais_ff", "abertura", "dica"}:
                E(f"{w}: objeto com só 'uso', 'focais_ff', 'abertura' e 'dica'")
                continue
            texto(w + ".uso", t.get("uso"), 3, 40)
            texto(w + ".focais_ff", t.get("focais_ff"), 5, 80)
            texto(w + ".abertura", t.get("abertura"), 5, 70)
            texto(w + ".dica", t.get("dica"), 60, 560)
            if isinstance(t.get("dica"), str) and "APS-C" not in t["dica"]:
                E(f"{w}.dica: deve trazer a observação de conversão para APS-C")
            if t.get("uso") in vistos:
                E(f"{w}: uso repetido")
            vistos.add(t.get("uso"))

    # ---- sensores
    s = d["sensores"]
    if faixa("sensores", s, 10, 14):
        vistos = set()
        for i, t in enumerate(s):
            w = f"sensores[{i}]"
            if not isinstance(t, dict) or set(t) != {"id", "nome", "w", "h", "crop"}:
                E(f"{w}: objeto com 'id', 'nome', 'w', 'h' e 'crop'")
                continue
            w = f"sensores[{i}] ({t.get('id')})"
            if not (isinstance(t["id"], str) and re.match(r"^[a-z0-9][a-z0-9-]*$", t["id"])):
                E(f"{w}: id inválido")
            elif t["id"] in vistos:
                E(f"{w}: id repetido")
            vistos.add(t["id"])
            texto(w + ".nome", t["nome"], 3, 90)
            ok = all(isinstance(t[k], (int, float)) and not isinstance(t[k], bool) and t[k] > 0 for k in ("w", "h", "crop"))
            if not ok:
                E(f"{w}: w, h e crop devem ser números > 0")
                continue
            if t["w"] < t["h"]:
                E(f"{w}: use w >= h (sensor na horizontal)")
            esperado = DIAG_35 / math.hypot(t["w"], t["h"])
            if abs(t["crop"] - esperado) > 0.011:
                E(f"{w}: crop {t['crop']} não bate com 43,27 ÷ diagonal = {esperado:.3f}")
        if s and isinstance(s[0], dict) and s[0].get("id") == "ff" and s[0].get("crop") != 1.0:
            E("sensores: full frame deve ter crop 1.0")

    # ---- fontes
    f = d["fontes"]
    if isinstance(f, list):
        if not parcial and len(f) < 10:
            E(f"fontes: {len(f)} itens (mínimo 10)")
        urls = set()
        for i, t in enumerate(f):
            w = f"fontes[{i}]"
            if not isinstance(t, dict) or set(t) - {"t", "u"} or "t" not in t or "u" not in t:
                E(f"{w}: objeto com só 't' e 'u'")
                continue
            texto(w + ".t", t["t"], 5, 160)
            if not (isinstance(t["u"], str) and URL_RE.match(t["u"])):
                E(f"{w}.u: URL https inválida")
            elif t["u"] in urls:
                E(f"{w}.u: URL repetida")
            urls.add(t["u"])
    else:
        E("fontes: deve ser lista")
    return erros, avisos


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    parcial = "--parcial" in sys.argv
    arq = pathlib.Path(args[0]) if args else R / "dados/guia_lentes.json"
    try:
        dados = json.loads(arq.read_text(encoding="utf-8"))
    except Exception as ex:
        print("ERRO JSON inválido:", ex)
        sys.exit(1)
    erros, avisos = validar(dados, parcial)
    for m in avisos:
        print(m)
    for m in erros:
        print("ERRO", m)
    if not erros:
        n = lambda k: len(dados.get(k, []))
        print(f"OK: {n('secoes')} seções, {n('glossario')} termos, {n('checklist_usada')} itens de checklist, "
              f"{n('usos')} usos, {n('sensores')} sensores, {n('fontes')} fontes"
              + (" (modo parcial)" if parcial else ""))
    sys.exit(1 if erros else 0)
