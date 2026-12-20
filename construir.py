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
    _fj = json.loads(rd("dados/fatores.json"))
    precos["fatores"] = _fj["fatores"]
    if "prior" in _fj:  # fatores gerais (digital/filme), usados nos preços estimados das lentes
        precos["fatores"]["prior"] = _fj["prior"]
ids = {c["id"] for c in dados["cameras"]}
for a in precos["ancoras"]:
    assert a["id"] in ids, "âncora com id inexistente: " + a["id"]
    assert a["m"] in ("br", "jp", "us") and 0 < a["min"] <= a["max"], a
if (R / "dados/ajustes.json").exists():
    precos["ajustes"] = json.loads(rd("dados/ajustes.json"))
dados["precos"] = precos
# Ficha técnica estruturada (megapixels, foco, ISO, vídeo, estabilização, peso, preço de lançamento). Veja docs/FICHAS.md.
if (R / "dados/raridade.json").exists():    # gerado por ferramentas/raridade.py
    dados["raridade"] = json.loads(rd("dados/raridade.json"))
if (R / "dados/fichas.json").exists():
    dados["fichas"] = json.loads(rd("dados/fichas.json"))
    for _i in dados["fichas"]["fichas"]:
        assert _i in ids, "ficha com id inexistente: " + _i
# Lentes (dados/lentes/*.json, arquivos que começam com "_" são ignorados) e guia de lentes. Veja docs/LENTES-SCHEMA.md.
# LENTES_DIR e GUIA_LENTES permitem apontar para outros arquivos (testes).
import os, sys, importlib.util
_sp = importlib.util.spec_from_file_location("validar_lentes", R / "ferramentas/validar_lentes.py")
_vl = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(_vl)
_ld = pathlib.Path(os.environ.get("LENTES_DIR", "dados/lentes")); _ld = _ld if _ld.is_absolute() else R / _ld
_arq = sorted(p for p in _ld.glob("*.json") if not p.name.startswith("_")) if _ld.exists() else []
_lentes, _erros, _avisos = _vl.validar_todos([str(p) for p in _arq])
if _erros:
    print("\n".join("ERRO " + e for e in _erros[:40])); sys.exit("dados de lentes inválidos (python3 ferramentas/validar_lentes.py mostra tudo)")
dados["lentes"] = _lentes
_gl = pathlib.Path(os.environ.get("GUIA_LENTES", "dados/guia_lentes.json")); _gl = _gl if _gl.is_absolute() else R / _gl
if _gl.exists():
    dados["guia_lentes"] = json.loads(_gl.read_text(encoding="utf-8"))
blob = json.dumps(dados, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

html = rd("src/base.html")
js1 = rd("src/js/01-base1.js")
js2 = "".join(rd("src/js/" + f.name) for f in sorted((R / "src/js").glob("*.js")) if f.name != "01-base1.js")
vendor = "".join(rd("src/vendor/" + f.name).replace("</script", "<\\/script") for f in sorted((R / "src/vendor").glob("*.js"))) if (R / "src/vendor").exists() else ""
css = "".join(rd("src/css/" + f.name) for f in sorted((R / "src/css").glob("*.css")))
head = rd("src/head.html") if (R / "src/head.html").exists() else ""

for marca, texto in (("<!--@@DADOS@@-->", "<script>const DADOS=" + blob + ";</script>"),
                     ("/*@@JS1@@*/", js1), ("/*@@VENDOR@@*/", vendor), ("/*@@JS2@@*/", js2), ("/*@@CSS@@*/", css)):
    assert html.count(marca) == 1, marca
    html = html.replace(marca, texto)
if head:
    html = html.replace("</head>", head + "</head>", 1)
# App instalável (PWA): manifesto, ícones e service worker. Veja docs/PWA.md.
if (R / "src/pwa-head.html").exists():
    html = html.replace("</head>", rd("src/pwa-head.html").strip() + "</head>", 1)
(R / "index.html").write_text(html, encoding="utf-8")
if (R / "src/sw.js").exists():
    import hashlib
    (R / "sw.js").write_text(rd("src/sw.js").replace("@@VERSAO@@", hashlib.sha256(html.encode("utf-8")).hexdigest()[:12]), encoding="utf-8")
print("index.html:", len(html.encode("utf-8")), "bytes;", len(dados["cameras"]), "câmeras;", len(dados["lentes"]), "lentes")
