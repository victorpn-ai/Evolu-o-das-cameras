"""Prepara as fotos de verdade do rolo do Japão (jogo/rolos/). O site e o repositório são públicos, então nada além dos
pixels passa: a imagem é redesenhada do zero, sem EXIF, GPS, data, aparelho, XMP ou miniatura.
Uso, na raiz do repositório: python3 ferramentas/fotos-do-rolo.py pasta-das-fotos   (na ordem do nome do arquivo)
Corta no centro para 3:2 (deitada 900×600, em pé 600×900). Depois, ponha as legendas em jogo/rolos/japao.js."""
import io, pathlib, sys
from PIL import Image, ImageCms, ImageOps

TIPOS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".tif", ".tiff"}
SAIDA = pathlib.Path("jogo/rolos")


def carregar(arq):
    if arq.suffix.lower() in {".heic", ".heif"}:
        import pillow_heif  # pip install pillow-heif
        pillow_heif.register_heif_opener()
    im = Image.open(arq)
    perfil = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im).convert("RGB")
    if perfil:
        im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(perfil)), ImageCms.createProfile("sRGB"))
    return im


def main():
    fotos = sorted(a for a in pathlib.Path(sys.argv[1]).iterdir() if a.is_file() and a.suffix.lower() in TIPOS)
    assert fotos, "nenhuma foto na pasta"
    for i, arq in enumerate(fotos, 1):
        im = carregar(arq)
        im = ImageOps.fit(im, (900, 600) if im.width >= im.height else (600, 900), Image.LANCZOS)
        limpa = Image.new("RGB", im.size)
        limpa.paste(im)
        fora = SAIDA / f"japao-{i}.webp"
        limpa.save(fora, "WEBP", quality=84, method=6)
        volta = Image.open(fora)
        assert not volta.getexif() and not {"exif", "xmp", "icc_profile"} & set(volta.info), f"sobrou metadado em {fora}"
        print(fora, im.size, f"{fora.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
