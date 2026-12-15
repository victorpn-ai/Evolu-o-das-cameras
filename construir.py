#!/usr/bin/env python3
"""Monta o index.html a partir de dados/ e src/. Uso: python3 construir.py"""
import json, pathlib, re
R = pathlib.Path(__file__).resolve().parent
rd = lambda p: (R / p).read_text(encoding="utf-8")

dados = json.loads(rd("dados/cameras.json"))          # valida o JSON
# Preços: câmbio (precos_base.json) + preços vistos (ancoras.json) + fatores calculados (fatores.json, gerado por ferramentas/calibrar.js)
precos = json.loads(rd("dados/precos_base.json"))
precos["ancoras"] = json.loads(rd("dados/ancoras.json"))
if (R / "dados/fatores.json").exists():
    precos["fatores"] = json.loads(rd("dados/fatores.json"))["fatores"]
ids = {c["id"] for c in dados["cameras"]}
for a in precos["ancoras"]:
    assert a["id"] in ids, "âncora com id inexistente: " + a["id"]
    assert a["m"] in ("br", "jp", "us") and 0 < a["min"] <= a["max"], a
if (R / "dados/ajustes.json").exists():
    precos["ajustes"] = json.loads(rd("dados/ajustes.json"))
dados["precos"] = precos
blob = json.dumps(dados, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

html = rd("src/base.html")
js1 = rd("src/js/01-base1.js")
js2 = "".join(rd("src/js/" + f.name) for f in sorted((R / "src/js").glob("*.js")) if f.name != "01-base1.js")
css = "".join(rd("src/css/" + f.name) for f in sorted((R / "src/css").glob("*.css")))
head = rd("src/head.html") if (R / "src/head.html").exists() else ""

for marca, texto in (("<!--@@DADOS@@-->", "<script>const DADOS=" + blob + ";</script>"),
                     ("/*@@JS1@@*/", js1), ("/*@@JS2@@*/", js2), ("/*@@CSS@@*/", css)):
    assert html.count(marca) == 1, marca
    html = html.replace(marca, texto)
if head:
    html = html.replace("</head>", head + "</head>", 1)
(R / "index.html").write_text(html, encoding="utf-8")
print("index.html:", len(html.encode("utf-8")), "bytes;", len(dados["cameras"]), "câmeras")
