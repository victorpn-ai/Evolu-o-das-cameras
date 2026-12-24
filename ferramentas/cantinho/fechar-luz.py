# Limpa o chuvisco da luz gravada (/tmp/luz.npz, de gravar-luz.py) e salva as imagens da página.
# Separado da gravação para acertar brilho e cor sem gravar de novo. Uso: pip install pyoidn scipy; python3 fechar-luz.py
import json, os, numpy as np, pyoidn
from PIL import Image
from scipy.ndimage import distance_transform_edt, find_objects, gaussian_filter, label, uniform_filter
AQUI = os.path.dirname(os.path.abspath(__file__)); d = np.load("/tmp/luz.npz"); info = {"sol": 9}
rng = np.random.default_rng(1)
def encher(a, vazio):  # estende a cor da peça mais próxima para os vãos: sem isso a borda de cada peça sai manchada
    m = (~vazio).astype("f4"); media = lambda x: uniform_filter(x, (7, 7, 0)[:x.ndim])
    liso = media(a) / np.maximum(media(m), 1e-4)[..., None]; y, x = distance_transform_edt(vazio, return_distances=False, return_indices=True)
    return np.where(vazio[..., None], liso[y, x], a)
def alisar(a, vazio, fino=100, s=4):  # ripa e viga têm poucos pontos de largura, e o que sobra de chuvisco vira mancha: média só dentro da própria peça
    ilhas, _ = label(~vazio, np.ones((3, 3)))
    for n, c in enumerate(find_objects(ilhas), 1):
        if min(c[0].stop - c[0].start, c[1].stop - c[1].start) > fino: continue
        m = (ilhas[c] == n).astype("f4"); p = np.maximum(gaussian_filter(m, s), 1e-4)[..., None]; a[c] = np.where(m[..., None] > 0, gaussian_filter(a[c] * m[..., None], (s, s, 0)) / p, a[c])
    return a
for k, nome, teto in (("L", "luz", 4.2), ("P", "papel", 6)):
    a = np.ascontiguousarray(d[k].astype("f4")); vazio = a.max(2) <= 0
    a = pyoidn.denoise(np.ascontiguousarray(encher(a, vazio).astype("f4")), hdr=True, filter_type="RTLightmap" if k == "L" else "RT")
    if k == "L": a = encher(alisar(a.copy(), vazio), vazio)
    topo = min(teto, float(np.percentile(a.max(2), 99.9))); info[nome] = round(topo, 4); a = (a / topo).clip(0, 1)
    s = np.where(a <= .0031308, a * 12.92, 1.055 * a ** (1 / 2.4) - .055) * 255
    Image.fromarray((s + rng.random(s.shape[:2] + (1,))).clip(0, 255).astype("u1")).save(f"{AQUI}/luz/{nome}.webp", quality=90, method=6)
json.dump(info, open(f"{AQUI}/luz/luz.json", "w")); print(info, {n: os.path.getsize(f"{AQUI}/luz/{n}") // 1024 for n in os.listdir(f"{AQUI}/luz")})
