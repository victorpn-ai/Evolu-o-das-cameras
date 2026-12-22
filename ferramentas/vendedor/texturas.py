#!/usr/bin/env python3
"""Texturas do vendedor: parte do avatar Male_Adult_09 da Microsoft Rocketbox (MIT) e veste a camiseta da loja.
Uso: python3 texturas.py <pasta Male_Adult_09/Textures> <pasta de saída>   (precisa de Pillow)"""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
ent, sai = sys.argv[1], sys.argv[2]
FONTE = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONTE_JP = sys.argv[3] if len(sys.argv) > 3 else None   # fonte com kanji, para カメラ森
abre = lambda n: Image.open(f"{ent}/m017_{n}.tga")

corpo = abre("body_color").convert("RGB")
def remendo(destino, origem, borda=24):
    """copia um pedaço liso do tecido (ou da pele) por cima do que sai, com borda macia"""
    x0, y0, x1, y1 = destino; ox, oy = origem; w, h = x1 - x0, y1 - y0
    m = Image.new("L", (w, h), 0); ImageDraw.Draw(m).rectangle((borda, borda, w - borda, h - borda), fill=255)
    corpo.paste(corpo.crop((ox, oy, ox + w, oy + h)), (x0, y0), m.filter(ImageFilter.GaussianBlur(borda / 2)))
remendo((860, 1080, 1200, 1450), (860, 420), 28)   # desenho do peito ← costas lisas
remendo((1080, 1610, 1290, 1710), (780, 1610), 16) # desenho da barra
# tatuagem do antebraço: a pele do outro braço, espelhada
braco = corpo.crop((1665, 1440, 1965, 1780)).transpose(Image.FLIP_LEFT_RIGHT)
m = Image.new("L", braco.size, 0); ImageDraw.Draw(m).rectangle((40, 40, 260, 300), fill=255)
corpo.paste(braco, (83, 1440), m.filter(ImageFilter.GaussianBlur(20)))
# estampa da loja no peito
e = Image.new("RGBA", (440, 240), (0, 0, 0, 0)); d = ImageDraw.Draw(e); cor = (240, 200, 60, 235)
if FONTE_JP: d.text((220, 70), "カメラ森", font=ImageFont.truetype(FONTE_JP, 84), fill=cor, anchor="mm")
d.text((220, 150), "KAMERA MORI", font=ImageFont.truetype(FONTE, 40), fill=cor, anchor="mm")
d.line((74, 184, 366, 184), fill=cor, width=5)
corpo.paste(e, (1024 - 220, 1120), e)
corpo.resize((1024, 1024), Image.LANCZOS).save(f"{sai}/corpo.png")
abre("body_normal").convert("RGB").resize((1024, 1024), Image.LANCZOS).save(f"{sai}/corpo_n.png")
abre("head_color").convert("RGB").save(f"{sai}/rosto.png")
abre("head_normal").convert("RGB").resize((1024, 1024), Image.LANCZOS).save(f"{sai}/rosto_n.png")
abre("opacity_color").resize((1024, 512), Image.LANCZOS).save(f"{sai}/cabelo.png")
# brilho do rosto (canal verde = aspereza): pele meio fosca, olho molhado
r = Image.new("RGB", (512, 512), (0, 150, 0)); ImageDraw.Draw(r).ellipse((100, 430, 182, 512), fill=(0, 40, 0)); r.save(f"{sai}/rosto_r.png")
