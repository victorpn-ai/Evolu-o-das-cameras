"""Grava os efeitos do jogo (jogo/sons/*.mp3): a voz do Mori-san e os obturadores do teste de disparo.

Obturadores: sintetizados aqui, peça por peça (trava, espelho, cortinas, relojoaria dos tempos lentos).
Voz: gerada pelo modelo aberto Kokoro-82M (licença Apache 2.0), voz japonesa jm_kumo. Créditos em jogo/LEIAME.md.

Precisa de: ffmpeg   e   pip install numpy scipy kokoro-onnx "misaki[ja]"
Os arquivos kokoro-v1.0.onnx e voices-v1.0.bin (350 MB, fora do repositório) vêm de
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
Uso, na raiz do repositório: python3 ferramentas/sons.py [PASTA_DO_KOKORO]   (sem a pasta, refaz só os obturadores)
"""
import subprocess, sys
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, resample_poly, sosfilt

SAIDA = Path(__file__).resolve().parent.parent / "jogo/sons"
SR = 44100
sorte = np.random.default_rng(1974)


def passa(x, tipo, hz, ordem=2):
    return sosfilt(butter(ordem, hz, tipo, fs=SR, output="sos"), x)


def sala(x, seg=.22, quanto=.10):
    """A loja é apertada e forrada de coisas: reflexo curto e abafado."""
    n = int(seg * SR)
    ir = passa(sorte.standard_normal(n) * 10 ** (-3 * np.arange(n) / n), "low", 3800, 1)
    x = np.concatenate([x, np.zeros(n)])
    return x + quanto * fftconvolve(x, ir / np.sqrt((ir ** 2).sum()))[:len(x)]


def gravar(nome, x, pico):
    x = x / np.abs(x).max() * pico
    x[-400:] *= np.linspace(1, 0, 400)
    SAIDA.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-codec:a", "libmp3lame", "-b:a", "96k",
                    str(SAIDA / f"{nome}.mp3")], input=x.astype(np.float32).tobytes(), check=True)
    print(f"{nome}.mp3 · {len(x) / SR:.2f} s")


# ---------------------------------------------------------------- obturadores
def batida(modos, estalo, brilho=5000, dura=.16):
    """Uma peça batendo na outra. modos: [(Hz, decaimento em s, força)]; estalo: força do ruído do contato."""
    n = int(dura * SR)
    t = np.arange(n) / SR
    x = sum(f * np.sin(2 * np.pi * hz * sorte.uniform(.985, 1.015) * t + sorte.uniform(0, 6.28)) * np.exp(-t / d) for hz, d, f in modos)
    ruido = sorte.standard_normal(n)
    x = x + estalo * (passa(ruido, "band", [900, brilho]) * np.exp(-t / .0045) * 1.6 + passa(ruido, "high", 5000) * np.exp(-t / .0016))
    return x * np.minimum(1, t / .0004)


TRAVA = lambda: batida([(2300, .004, .10), (3900, .003, .06)], .16, 7000, .05)                                   # o botão solta a trava
ESPELHO = lambda f=1: f * batida([(175, .024, .75), (390, .017, .5), (820, .010, .3), (1650, .007, .16)], .55, 4200)  # espelho bate no topo
CORTINA = lambda f=1: f * batida([(640, .009, .28), (1450, .008, .26), (2750, .006, .16)], .60, 6500, .09)
LAMINA = lambda f=1: f * batida([(2100, .006, .20), (3600, .005, .20), (5400, .003, .10)], .30, 8000, .05)         # obturador central, miúdo


def montar(dura, eventos):
    x = np.zeros(int(dura * SR))
    for t, som in eventos:
        i = int(t * SR)
        x[i:i + len(som)] += som[:len(x) - i]
    return x


def relojoaria(dura, bate=62, fraqueja=False):
    """O zumbido das engrenagens que seguram o obturador aberto. fraqueja: a mola cansada vai parando."""
    eventos, t = [], .012
    while t < dura - .01:
        k = t / dura
        eventos.append((t, sorte.uniform(.7, 1) * batida([(3100, .003, .10), (4700, .002, .08)], .10, 8000, .02)))
        t += (1 / bate) * sorte.uniform(.93, 1.07) * (1 + (2.6 * k ** 1.5 + (.8 * sorte.random() if sorte.random() < .15 else 0) if fraqueja else 0))
    return 1.8 * montar(dura, eventos)


def disparo(tipo, seg, fraca=False):
    """Um disparo inteiro com o obturador aberto por seg segundos."""
    if tipo == "espelho":      # SLR: trava, espelho sobe, 1ª cortina, tempo, 2ª cortina, espelho desce
        ev = [(0, TRAVA()), (.022, ESPELHO(.85)), (.052, CORTINA(.7)), (.060 + seg, CORTINA(.8)), (.088 + seg, ESPELHO(1))]
    else:                      # telemétrica, compacta, TLR: só o obturador
        ev = [(0, TRAVA()), (.016, LAMINA(.8)), (.024 + seg, LAMINA(1))]
    if seg > .2:
        ev.append((.05, relojoaria(seg, fraqueja=fraca) * (1 if tipo == "espelho" else .45)))
    return montar(seg + .35, ev)


def teste_filme(tipo, seg, fraca=False):
    """O teste do jogo: um disparo em 1 s e outro em 1/1000."""
    a, b = disparo(tipo, seg, fraca), disparo(tipo, .001)
    return montar(.05 + seg + .55 + .4, [(.05, a), (.05 + seg + .55, b)])


def digital(tipo):
    """Liga, foca (dois bipes) e fotografa."""
    t = np.arange(int(.055 * SR)) / SR
    bipe = .16 * np.sin(2 * np.pi * 2050 * t) * np.minimum(1, np.minimum(t, .055 - t) / .004)
    motor = passa(sorte.standard_normal(int(.16 * SR)), "band", [1300, 3400]) * .07 * np.hanning(int(.16 * SR))
    if tipo == "espelho":
        ev = [(.95, ESPELHO(.8)), (.978, CORTINA(.6)), (1.012, CORTINA(.7)), (1.045, ESPELHO(.9)), (1.075, motor * 1.4)]
    elif tipo == "cortina":    # mirrorless: a cortina fecha, abre, fecha e abre de novo
        ev = [(.95, CORTINA(.7)), (.995, CORTINA(.8)), (1.02, CORTINA(.8)), (1.075, CORTINA(.6))]
    else:                      # compacta: um clique miúdo
        ev = [(.95, LAMINA(.5)), (.985, LAMINA(.6))]
    return montar(1.4, [(.03, TRAVA()), (.3, motor), (.48, bipe), (.58, bipe), *ev])


def obturadores():
    for tipo, pico in (("espelho", .8), ("central", .7)):
        gravar(f"disparo-{tipo}", sala(teste_filme(tipo, 1)), pico)
        gravar(f"disparo-{tipo}-lento", sala(teste_filme(tipo, 2.8, True)), pico)
    for tipo, pico in (("espelho", .7), ("cortina", .65), ("compacta", .5)):
        gravar(f"foto-{tipo}", sala(digital(tipo)), pico)
    gravar("mudo", sala(montar(.9, [(.05, TRAVA()), (.55, TRAVA())])), .3)    # travada: só o botão, duas vezes


# ---------------------------------------------------------------- voz
FALAS = {   # arquivo: (texto, velocidade)
    "irasshaimase": ("いらっしゃいませー。", .9),
    "arigatou-gozaimashita": ("ありがとうございました！", .88),
    "arigatou": ("ありがとう、またどうぞ。", .88),
}


def vozes(pasta):
    from kokoro_onnx import Kokoro
    from misaki import ja
    fonemas, kokoro = ja.JAG2P(), Kokoro(str(pasta / "kokoro-v1.0.onnx"), str(pasta / "voices-v1.0.bin"))
    for nome, (texto, velocidade) in FALAS.items():
        p = fonemas(texto)
        x, sr = kokoro.create(p if isinstance(p, str) else p[0], voice="jm_kumo", speed=velocidade * 1.07, is_phonemes=True)
        x = resample_poly(x, 147 * 107, 80 * 100)          # 24 para 44,1 kHz, e 7% mais grave: ele tem mais de 70 anos
        x = passa(x, "high", 90)
        gravar(nome, sala(x, .28, .16), .8)


if __name__ == "__main__":
    obturadores()
    if len(sys.argv) > 1:
        vozes(Path(sys.argv[1]).resolve())
