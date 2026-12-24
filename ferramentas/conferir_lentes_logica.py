#!/usr/bin/env python3
"""Verificação lógica dos dados de lentes (dados/lentes/*.json).

Procura absurdos que o validador de schema não pega: ano impossível para o
encaixe, cobertura incompatível com o encaixe, peso ou rosca fora do plausível,
aberturas incoerentes, nome divergente dos campos e texto divergente dos campos.

Uso:  python3 ferramentas/conferir_lentes_logica.py
Saída: ERRO (absurdo quase certo) e AVISO (revisar à mão). Código de saída 1 se houver ERRO.
"""
import glob
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Primeiro ano em que uma lente nativa do encaixe podia existir.
ANO_MIN_ENCAIXE = {
    "Canon EF": 1987, "Canon EF-S": 2003, "Canon RF": 2018, "Canon RF-S": 2022,
    "Canon EF-M": 2012, "Canon FD": 1971, "Canon FL": 1964, "M39 (rosca)": 1930,
    "Nikon F": 1959, "Nikon Z": 2018, "Nikon 1 (CX)": 2011, "Sony E": 2010,
    "Sony A (Minolta)": 1985, "Minolta SR/MD": 1958, "Leica M": 1954, "Leica L": 2014,
    "Leica R": 1964, "Pentax K": 1975, "Pentax Q": 2011, "Micro Four Thirds": 2008,
    "Four Thirds": 2003, "Olympus OM": 1972, "M42 (rosca)": 1948,
    "Contax/Yashica C/Y": 1975, "Fujifilm X": 2011, "Fujifilm GF": 2017,
    "Hasselblad V": 1957, "Hasselblad H": 1997, "Hasselblad XCD": 2016,
    "Mamiya 645": 1975, "Mamiya RB": 1970, "Mamiya RZ": 1982, "Pentax 67": 1969,
    "Pentax 645": 1984,
    "Canon R": 1959,
    "Nikon S": 1948,
    "Olympus Pen F": 1963,
    "Contax G": 1994,
    "Contax N": 2000,
    "Contax 645": 1999,
    "Leica S": 2009,
    "Bronica ETR": 1976,
    "Bronica SQ": 1980,
    "Bronica GS": 1983,
    "Mamiya 6": 1989,
    "Mamiya 7": 1995,
    "Mamiya TLR (C)": 1957,
    "Rollei SL66": 1966,
    "Rollei 6000": 1976,
    "Pentacon Six (baioneta)": 1956,
    "Hasselblad 1600F": 1948,
}
# Último ano plausível para lentes de encaixes descontinuados (fim de produção).
ANO_FIM_MAX = {"Canon FD": 1992, "Canon FL": 1973, "Minolta SR/MD": 2000,
               "Olympus OM": 2010, "Contax/Yashica C/Y": 2005}

FF, APSC = "full frame", "APS-C"
COBERTURA_POR_ENCAIXE = {
    "Canon EF": {FF, "APS-H"}, "Canon EF-S": {APSC}, "Canon RF": {FF},
    "Canon RF-S": {APSC}, "Canon EF-M": {APSC}, "Canon FD": {FF}, "Canon FL": {FF},
    "M39 (rosca)": {FF}, "M42 (rosca)": {FF, APSC}, "Nikon F": {FF, APSC},
    "Nikon Z": {FF, APSC}, "Nikon 1 (CX)": {"1 polegada"}, "Sony E": {FF, APSC},
    "Sony A (Minolta)": {FF, APSC}, "Minolta SR/MD": {FF}, "Leica M": {FF},
    "Leica L": {FF, APSC}, "Leica R": {FF}, "Pentax K": {FF, APSC},
    "Micro Four Thirds": {"Micro 4/3"}, "Four Thirds": {"Four Thirds"},
    "Olympus OM": {FF}, "Contax/Yashica C/Y": {FF}, "Fujifilm X": {APSC},
    "Fujifilm GF": {"médio formato 44x33"}, "Hasselblad XCD": {"médio formato 44x33"},
    "Hasselblad V": {"médio formato 6x6"},
    "Hasselblad H": {"médio formato 645", "médio formato 44x33"},
    "Mamiya 645": {"médio formato 645"}, "Mamiya RB": {"médio formato 6x7"},
    "Mamiya RZ": {"médio formato 6x7"}, "Pentax 67": {"médio formato 6x7"},
    "Pentax 645": {"médio formato 645", "médio formato 44x33"},
    "Canon R": {FF},
    "Nikon S": {FF},
    "Olympus Pen F": {"meio-quadro"},
    "Contax G": {FF},
    "Contax N": {FF},
    "Contax 645": {"médio formato 645"},
    "Leica S": {"médio formato 44x33"},
    "Bronica ETR": {"médio formato 645"},
    "Bronica SQ": {"médio formato 6x6"},
    "Bronica GS": {"médio formato 6x7"},
    "Mamiya 6": {"médio formato 6x6"},
    "Mamiya 7": {"médio formato 6x7"},
    "Mamiya TLR (C)": {"médio formato 6x6"},
    "Rollei SL66": {"médio formato 6x6"},
    "Rollei 6000": {"médio formato 6x6"},
    "Pentacon Six (baioneta)": {"médio formato 6x6"},
    "Hasselblad 1600F": {"médio formato 6x6"},
}
# Fator de corte por encaixe de sensor menor (para conferir "equivale a ... mm").
CROP = {"Canon EF-S": 1.6, "Canon RF-S": 1.6, "Canon EF-M": 1.6, "Micro Four Thirds": 2.0,
        "Four Thirds": 2.0, "Fujifilm X": 1.5, "Nikon 1 (CX)": 2.7}
ROSCAS_COMUNS = {25, 27, 28, 30, 34, 35, 36, 37, 39, 40, 43, 46, 48, 49, 52, 55, 58, 62,
                 67, 72, 77, 82, 86, 95, 105, 112, 122, 127}
TOKENS_ESTAB = re.compile(r"\b(IS|OIS|OSS|VR|VC|OS|IBIS|Image Stabilizer|PZ)\b")
TOKENS_MOTOR = re.compile(r"\b(USM|STM|AF-S|AF-P|SWM|SDM|HSM|RXD|DC DN|DG DN|LM|SSM|SLM|IF|"
                          r"Nano USM|PZ|HC)\b")


def carregar():
    lentes = []
    for arq in sorted(glob.glob(os.path.join(RAIZ, "dados", "lentes", "*.json"))):
        if os.path.basename(arq).startswith("_"):
            continue
        with open(arq, encoding="utf-8") as f:
            for lente in json.load(f):
                lente["_arq"] = os.path.basename(arq)
                lentes.append(lente)
    return lentes


def num(txt):
    return float(txt.replace(",", "."))


def conferir(l):
    erros, avisos = [], []
    e, a = erros.append, avisos.append
    enc, nome = l["encaixe"], l["nome"]

    # 1. ano x encaixe
    ano, fim = l["ano"], l["ano_fim"]
    if enc in ANO_MIN_ENCAIXE and ano < ANO_MIN_ENCAIXE[enc]:
        e(f"ano {ano} anterior ao encaixe {enc} (min. {ANO_MIN_ENCAIXE[enc]})")
    if ano > 2026:
        e(f"ano {ano} no futuro")
    if fim is not None:
        if fim < ano:
            e(f"ano_fim {fim} < ano {ano}")
        if fim > 2026:
            e(f"ano_fim {fim} no futuro")
        if enc in ANO_FIM_MAX and fim > ANO_FIM_MAX[enc]:
            a(f"ano_fim {fim} tardio para {enc} (esperado até {ANO_FIM_MAX[enc]})")

    # 2. cobertura x encaixe
    if enc in COBERTURA_POR_ENCAIXE and l["cobertura"] not in COBERTURA_POR_ENCAIXE[enc]:
        e(f"cobertura '{l['cobertura']}' incompatível com {enc}")
    if re.search(r"\bEF-S\b", nome) and enc != "Canon EF-S":
        e("nome diz EF-S mas encaixe não é Canon EF-S")
    if re.search(r"\bDX\b", nome) and l["cobertura"] != APSC:
        e("nome diz DX mas cobertura não é APS-C")

    # 3. peso e rosca plausíveis
    p, filtro = l["peso_g"], l["filtro_mm"]
    if not 20 <= p <= 5000:
        e(f"peso {p} g fora de 20-5000 g")
    if filtro is not None:
        if not 25 <= filtro <= 130:
            e(f"rosca {filtro} mm fora de 25-130 mm")
        elif filtro not in ROSCAS_COMUNS:
            a(f"rosca {filtro} mm incomum")
        razao = p / (filtro ** 2)
        if not 0.03 <= razao <= 1.0:
            a(f"peso/rosca² = {razao:.2f} g/mm² fora do usual (peso {p} g, rosca {filtro} mm)")
    d = l["dist_min_foco_m"]
    if not 0.05 <= d <= 5:
        e(f"distância mínima de foco {d} m fora de 0,05-5 m")
    if l["lamelas"] is not None and not 4 <= l["lamelas"] <= 19:
        a(f"{l['lamelas']} lâminas é incomum")

    # 4. focais e aberturas
    fmin, fmax = l["focal_min"], l["focal_max"]
    amax, atele, amin = l["ab_max"], l["ab_max_tele"], l["ab_min"]
    if l["tipo"] == "fixa" and fmin != fmax:
        e("tipo fixa com focal_min != focal_max")
    if l["tipo"] == "zoom" and fmin >= fmax:
        e("tipo zoom com focal_min >= focal_max")
    if l["tipo"] == "fixa" and atele != amax:
        e(f"fixa com ab_max_tele {atele} != ab_max {amax}")
    if atele < amax:
        e(f"ab_max_tele {atele} mais aberta que ab_max {amax}")
    if amin < atele:
        e(f"ab_min f/{amin} mais aberta que a abertura máxima na ponta tele f/{atele}")
    if not 1 <= amax <= 8 or not 8 <= amin <= 64:
        a(f"aberturas f/{amax}-{atele}, mínima f/{amin} incomuns")
    # zoom com abertura constante no nome (ex.: f/2.8) deve ter ab_max_tele == ab_max
    m = re.search(r"\b[fF]/?\s?(\d+(?:[.,]\d+)?)(?:\s?[-–]\s?(\d+(?:[.,]\d+)?))?", nome)
    if m:
        n1 = num(m.group(1))
        n2 = num(m.group(2)) if m.group(2) else n1
        if abs(n1 - amax) > 0.01 or abs(n2 - atele) > 0.01:
            e(f"nome indica f/{n1:g}-{n2:g} mas ab_max/ab_max_tele = {amax}/{atele}")
    mm = re.search(r"(\d+(?:[.,]\d+)?)(?:\s?[-–]\s?(\d+(?:[.,]\d+)?))?\s?mm", nome)
    if mm:
        f1 = num(mm.group(1))
        f2 = num(mm.group(2)) if mm.group(2) else f1
        if abs(f1 - fmin) > 0.01 or abs(f2 - fmax) > 0.01:
            e(f"nome indica {f1:g}-{f2:g} mm mas focal_min/focal_max = {fmin}/{fmax}")

    # 5. anos citados no nome x ano / ano_fim
    anos_nome = [int(x) for x in re.findall(r"\b(19\d\d|20\d\d)\b", nome)]
    if anos_nome and ano not in anos_nome:
        a(f"nome cita anos {anos_nome}, mas ano = {ano}")
    if len(anos_nome) > 1 and fim is not None and fim not in anos_nome:
        a(f"nome cita anos {anos_nome}, mas ano_fim = {fim}")

    # 6. estabilização, motor e foco x nome
    if l["estabilizacao"] is None and TOKENS_ESTAB.search(nome):
        a("nome sugere estabilização, mas estabilizacao = null")
    if l["estabilizacao"] is not None and not TOKENS_ESTAB.search(nome) \
            and "Image Stabilization" not in nome:
        a(f"estabilizacao '{l['estabilizacao']}' sem marca de estabilização no nome")
    if l["foco"] == "manual" and l["motor"] not in (None, ""):
        a(f"foco manual com motor '{l['motor']}'")
    if re.search(r"\bAF-S\b|\bAF-P\b", nome) and l["foco"] != "motor na lente":
        e("AF-S/AF-P no nome, mas foco não é 'motor na lente'")

    # 7. construção: formato e coerência (grupos <= elementos)
    c = l["construcao"]
    if c:
        mc = re.match(r"(\d+) elementos? em (\d+) grupos?", c)
        if not mc:
            a(f"construcao em formato inesperado: {c!r}")
        elif int(mc.group(2)) > int(mc.group(1)):
            e(f"construcao com mais grupos que elementos: {c!r}")

    # 8. texto x campos (resumo)
    texto = l["resumo"]
    pesos = [int(x.replace(".", "")) for x in re.findall(r"(\d[\d.]*)\s?g\b", texto)]
    kg = [round(num(x) * 1000) for x in re.findall(r"(\d+[.,]\d+)\s?kg", texto)]
    todos = pesos + kg
    if todos and not any(abs(x - p) <= max(3, 0.015 * p) for x in todos):
        a(f"resumo cita pesos {todos}, nenhum igual a peso_g = {p}")
    roscas = [num(x) for x in re.findall(
        r"(?:filtros?|rosca)(?: de filtro)?(?: é| são)? (?:de )?(\d+(?:[.,]\d+)?)\s?mm", texto)]
    if roscas and filtro is not None and not any(abs(x - filtro) < 0.01 for x in roscas):
        a(f"resumo cita rosca {roscas} mm, campo filtro_mm = {filtro}")
    for x in re.findall(r"(\d+)\s+lâminas", texto):
        if l["lamelas"] is not None and int(x) != l["lamelas"]:
            a(f"resumo cita {x} lâminas, campo lamelas = {l['lamelas']}")
    mc2 = re.search(r"(\d+) elementos em (\d+) grupos", texto)
    if mc2 and c and not c.startswith(mc2.group(0)):
        a(f"resumo cita '{mc2.group(0)}', campo construcao = {c!r}")
    anos_res = [int(x) for x in re.findall(r"\b(19\d\d|20\d\d)\b", texto)]
    if anos_res and ano not in anos_res and (fim is None or fim not in anos_res):
        a(f"resumo cita anos {sorted(set(anos_res))}, nenhum igual a ano = {ano}")
    for x1, x2 in re.findall(r"equiva\w+ a (?:cerca de )?(\d+(?:[.,]\d+)?)(?:\s?[-–]\s?(\d+(?:[.,]\d+)?))?\s?mm", texto):
        fator = CROP.get(enc)
        if fator is None and l["cobertura"] == APSC:
            fator = 1.5
        if fator:
            esperado = [fmin * fator, fmax * fator]
            citados = [num(x1)] + ([num(x2)] if x2 else [])
            if not any(abs(cv - ev) / ev < 0.05 for cv in citados for ev in esperado):
                a(f"resumo cita equivalência {citados} mm; esperado ~{[round(v, 1) for v in esperado]}")

    return erros, avisos


def conferir_kit(lentes):
    caminho = os.path.join(RAIZ, "dados", "cameras.json")
    if not os.path.exists(caminho):
        return []
    with open(caminho, encoding="utf-8") as f:
        dados = json.load(f)
    lista = dados.get("cameras", dados) if isinstance(dados, dict) else dados
    cams = {c["id"]: c for c in lista}
    msgs = []
    for l in lentes:
        for cid in l.get("kit_com") or []:
            cam = cams.get(cid)
            if cam is None:
                msgs.append((l["id"], f"kit_com '{cid}' não existe em cameras.json", True))
            elif l["encaixe"].replace("Canon ", "") not in str(cam.get("m")):
                msgs.append((l["id"], f"kit_com '{cid}' tem encaixe {cam.get('m')}, lente é {l['encaixe']}", True))
            elif cam.get("y") and cam["y"] < l["ano"] - 1:
                msgs.append((l["id"], f"kit_com '{cid}' ({cam['y']}) saiu bem antes da lente ({l['ano']}): "
                                      "só seria kit tardio; conferir", False))
    return msgs


def main():
    lentes = carregar()
    n_erro = n_aviso = 0
    ids = {}
    for l in lentes:
        ids.setdefault(l["id"], []).append(l["_arq"])
    for i, arqs in ids.items():
        if len(arqs) > 1:
            n_erro += 1
            print(f"ERRO  {i}: id duplicado em {arqs}")
    for l in lentes:
        erros, avisos = conferir(l)
        for t in erros:
            n_erro += 1
            print(f"ERRO  {l['id']}: {t}")
        for t in avisos:
            n_aviso += 1
            print(f"AVISO {l['id']}: {t}")
    for i, t, grave in conferir_kit(lentes):
        if grave:
            n_erro += 1
        else:
            n_aviso += 1
        print(f"{'ERRO ' if grave else 'AVISO'} {i}: {t}")
    print(f"\n{len(lentes)} lentes; {n_erro} erro(s); {n_aviso} aviso(s)")
    return 1 if n_erro else 0


if __name__ == "__main__":
    sys.exit(main())
