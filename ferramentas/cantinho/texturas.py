# Baixa as texturas do Poly Haven (CC0) e prepara as da comparação: cor, relevo (normal) e arm (oclusão, aspereza, metal), em 1k.
# Uso: python3 texturas.py   ->  tex/*.webp
import io, json, os, urllib.request
from PIL import Image
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__))
# nome: (textura, cor média desejada ou None, saturação, contraste)
LISTA = {"tatami": ("tatami_mat", (178, 164, 112), 1, 1.15), "parede": ("clay_plaster", (205, 184, 146), 1, .7), "madeira-clara": ("cherry_veneer", (205, 170, 130), 1, 1.7),
         "madeira-escura": ("coated_pine", (112, 66, 40), .8, 1), "forro": ("japanese_cedar_planks", (176, 124, 78), .7, .8), "tecido": ("rough_linen", (58, 84, 128), 1, 1.6)}
def pega(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})).read()
for nome, (tx, cor, sat, con) in LISTA.items():
    d = json.loads(pega(f"https://api.polyhaven.com/files/{tx}"))
    for k, saida in (("Diffuse", "cor"), ("nor_gl", "relevo"), ("arm", "arm")):
        im = Image.open(io.BytesIO(pega(d[k]["1k"]["jpg"]["url"]))).convert("RGB")
        if saida == "cor":
            a = np.asarray(im).astype("f4"); m = a.mean((0, 1)); cinza = a.mean(2, keepdims=True)
            a = cinza + (a - cinza) * sat; a = a / a.mean((0, 1)) ; a = (1 + (a - 1) * con) * np.array(cor)
            im = Image.fromarray(a.clip(0, 255).astype("u1"))
        if nome == "tecido": im = im.resize((512, 512), Image.LANCZOS)  # repete a cada 27 cm: 512 já sobra
        im.save(f"{AQUI}/tex/{nome}-{saida}.webp", quality=88 if saida != "arm" else 80, method=6)
    print(nome, sum(os.path.getsize(f"{AQUI}/tex/{nome}-{s}.webp") for s in ("cor", "relevo", "arm")) // 1024, "KB")
