"""Grava os sons de ambiente do jogo (jogo/sons/ambiente/*.mp3), usados por jogo/ambiente.js.

Três origens: sintetizados aqui (sinos, trem, cancela, fogos, grilos, pássaros do Japão, relógio), vozes do Kokoro-82M
(a conversa ao fundo da rua e o aviso da estação) e gravações CC0 do OpenGameArt (água, ondas, vento, chuva, cigarras,
pássaros, estrada, passos). Créditos em jogo/LEIAME.md.

Precisa de: ffmpeg, fluidsynth, fluid-soundfont-gm  e  pip install numpy scipy mido  (vozes: kokoro-onnx pyopenjtalk)
Uso, na raiz do repositório: python3 ferramentas/ambientes.py [--gravacoes PASTA] [--kokoro PASTA] [nome ...]
Sem --gravacoes ou --kokoro, refaz só o que não depende deles. PASTA das gravações: os arquivos de GRAVACOES abaixo.
"""
import argparse, subprocess, tempfile
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, resample_poly, sosfilt

SAIDA = Path(__file__).resolve().parent.parent / "jogo/sons/ambiente"
SR = 44100
LACO = 20        # segundos de cada fundo contínuo; ambiente.js usa o mesmo número
SOBRA = .15      # o laço grava um pouco a mais nas pontas, porque o mp3 desloca o começo do som
GRAVACOES = {    # nome aqui: arquivo em opengameart.org/sites/default/files (todos CC0)
    "folhas": "park_ambience_wind.wav", "passaros": "birds-isaiah658_0.ogg", "cigarras": "082526-cicadasounds2_0.ogg", "agua": "park_ambience_river.wav",
    "ondas": "VistulaShort_0.mp3", "chuva": "amb_rain_loop_1.ogg", "estrada": "sfx_100_v2/sfx100v2_loop_highway.ogg",
    "madeira": "sfx_100_v2/sfx100v2_footstep_wood_0{}.ogg", "pedra": "Fantozzi-footsteps/ogg/Fantozzi-Stone{}.ogg", "areia": "Fantozzi-footsteps/ogg/Fantozzi-Sand{}.ogg",
    "metal": "sfx_100_v2/sfx100v2_metal_0{}.ogg",
}
sorte = np.random.default_rng(1974)
args = None


def seg(s): return np.arange(int(s * SR)) / SR
def ruido(s): return sorte.standard_normal(int(s * SR))
def db(v): return 10 ** (v / 20)


def passa(x, tipo, hz, ordem=2):
    return sosfilt(butter(ordem, hz, tipo, fs=SR, output="sos"), x, axis=0)


def sala(x, s=1.5, quanto=.3, claro=4000):
    n = int(s * SR)
    ir = passa(sorte.standard_normal(n) * 10 ** (-3 * np.arange(n) / n), "low", claro, 1)
    x = np.concatenate([x, np.zeros(n)])
    return x + quanto * fftconvolve(x, ir / np.sqrt((ir ** 2).sum()))[:len(x)]


def montar(s, eventos):
    x = np.zeros(int(s * SR))
    for t, som in eventos:
        i = int(t * SR)
        som = som[:max(0, len(x) - i)]
        x[i:i + len(som)] += som
    return x


def ler(nome, *partes, canais=1, de=0, dura=None):
    p = args.gravacoes / GRAVACOES[nome].format(*partes)
    corte = ["-ss", str(de)] + (["-t", str(dura)] if dura else [])
    b = subprocess.run(["ffmpeg", "-v", "error", *corte, "-i", str(p), "-ac", str(canais), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(b, np.float32).astype(float)
    return x.reshape(-1, 2) if canais == 2 else x


def gravar(nome, x, pico=.8, taxa="64k", rms=None):
    x = x / np.abs(x).max() * pico if rms is None else np.tanh(x / np.sqrt((x ** 2).mean()) * db(rms))
    canais = 2 if x.ndim == 2 else 1
    SAIDA.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", str(canais), "-i", "-", "-codec:a", "libmp3lame", "-b:a", taxa,
                    str(SAIDA / f"{nome}.mp3")], input=x.astype(np.float32).tobytes(), check=True)
    print(f"{nome}.mp3 · {len(x) / SR:.1f} s · {(SAIDA / f'{nome}.mp3').stat().st_size // 1000} KB", flush=True)


def solto(nome, x, pico=.8):
    x = x.copy()
    x[-600:] *= np.linspace(1, 0, 600)
    gravar(nome, x, pico)


def laco(nome, x, rms=-24, emenda=2.0, taxa="80k"):
    """Emenda o fim no começo e grava SOBRA segundos repetidos de cada lado: o jogo repete de .1 a .1 + LACO sem ouvir a costura."""
    n, f, s = LACO * SR, int(emenda * SR), int(SOBRA * SR)
    assert len(x) >= n + f, (nome, len(x) / SR)
    x = x[:n + f].copy()
    a = np.sqrt(np.linspace(0, 1, f))
    if x.ndim == 2: a = a[:, None]
    x[:f] = x[:f] * a + x[n:] * a[::-1]
    x = x[:n]
    gravar(nome, np.concatenate([x[-s:], x, x[:s]]), rms=rms, taxa=taxa)


def gira(eventos, dura=LACO):
    """Laço de sons soltos: o que passa do fim cai no começo, então a repetição é exata."""
    n = dura * SR
    x = np.zeros(n)
    for t, som in eventos:
        i = int(t * SR)
        np.add.at(x, (np.arange(len(som)) + i) % n, som)
    return np.concatenate([x, x[:2 * SR]])


def nivelar(x, janela=2.0):
    """Tira os altos e baixos lentos de uma gravação de campo."""
    n = int(janela * SR)
    m = x if x.ndim == 1 else x.mean(1)
    pontos = range(0, len(m), SR // 20)
    e = np.interp(np.arange(len(m)), pontos, [np.sqrt((m[max(0, i - n // 2):i + n // 2] ** 2).mean()) + 1e-6 for i in pontos])
    g = np.clip((np.median(e) / e) ** .7, .2, 4)
    return x * (g if x.ndim == 1 else g[:, None])


# ================================================================ fundos contínuos
def f_loja():
    """Geladeira de bebidas, reator das lâmpadas e o ar parado do subsolo."""
    t = seg(LACO)                          # frequências com número inteiro de voltas em 20 s: emenda exata
    x = sum(a * np.sin(2 * np.pi * hz * t + f) for hz, a, f in ((50, .5, 0), (100, 1, 1), (150, .22, 2), (200, .35, .5), (300, .16, 1.2), (400, .08, 2.1), (100.05, .6, 0)))
    ar = passa(ruido(LACO + 2), "low", 420, 1) * 1.1 + passa(ruido(LACO + 2), "band", [900, 2400], 1) * .10
    laco("loja", np.concatenate([x, x[:2 * SR]]) * .32 + ar, -34, taxa="48k")


def tique(forca, hz): return forca * sum(a * np.sin(2 * np.pi * hz * k * seg(.05)) * np.exp(-seg(.05) / d) for k, a, d in ((1, 1, .006), (1.63, .6, .004), (2.4, .4, .002)))
def f_relogio(): laco("relogio", sala(gira([(i, tique(.8 if i % 2 else 1, 2300 if i % 2 else 2050)) for i in range(LACO)]), .3, .3)[:(LACO + 2) * SR], -40, taxa="48k")


def f_cidade():
    """A cidade de longe: estrada gravada, abafada pela distância, e o ronco grave de tudo junto."""
    a = ler("estrada")
    k = 2 * SR
    e = np.sqrt(np.linspace(0, 1, k))
    junta = np.concatenate([a[:-k], a[-k:] * e[::-1] + a[:k] * e, a[k:]])      # a gravação tem 16 s
    y = np.stack([junta[:22 * SR], np.roll(junta, 7 * SR)[:22 * SR]], 1)
    y = passa(passa(y, "low", 1300, 1), "high", 45)
    laco("cidade", y / y.std() + passa(sorte.standard_normal((22 * SR, 2)), "low", 160, 1) * 2.2, -27)


def f_folhas(): laco("folhas", nivelar(passa(ler("folhas", canais=2, de=60, dura=23), "high", 180)), -31)
def f_passaros(): laco("passaros", passa(ler("passaros", canais=2, de=2, dura=23), "high", 900), -30)
def f_cigarras(): laco("cigarras", nivelar(passa(ler("cigarras", de=5, dura=23), "high", 1500)), -30)
def f_agua(): laco("agua", nivelar(passa(ler("agua", canais=2, de=40, dura=23), "high", 120)), -28)
def f_chuva(): laco("chuva", nivelar(passa(ler("chuva", canais=2, de=20, dura=23), "high", 150)), -26)


def f_ondas():
    """Ondas de rio alargadas para mar: mais graves e indo e vindo a cada 10 s."""
    x = resample_poly(ler("ondas", canais=2, de=30, dura=16), 3, 2, axis=0)[:22 * SR]
    vai = .45 + .55 * np.sin(np.pi * ((seg(22) / 10) % 1)) ** 2
    laco("ondas", passa(nivelar(x), "low", 5200, 1) * vai[:, None], -25)


def f_vento():
    """Vento frio: ruído com a frequência passeando devagar."""
    t = seg(22)
    faixas = [passa(ruido(22), "band", [c * .8, c * 1.25]) * (.5 + .5 * np.sin(2 * np.pi * t * v / LACO + f)) ** 2 for c, v, f in ((260, 2, 0), (420, 3, 1.7), (650, 1, 3.2), (900, 4, 4.4))]
    laco("vento", sum(faixas), -30, taxa="48k")


def f_grilos():
    """Noite de verão: o suzumushi (grilo-sino), dois ou três respondendo de lados diferentes."""
    lados = []
    for lado in range(2):
        ev = []
        for hz, cada, t0, f in ((4050, 4, .3, .9), (4350, 5, 2.1, .6)) if lado else ((4180, 5, 1.2, .9), (3900, 4, 2.6, .5)):
            for i in range(LACO // cada):
                d = seg(1.7)
                ev.append((t0 + i * cada, f * np.sin(2 * np.pi * hz * d) * (.5 + .5 * np.sin(2 * np.pi * 23 * d - 1.57)) ** 1.5 * np.sin(np.pi * d / 1.7) ** .7))
        lados.append(gira(ev))
    x = np.stack(lados, 1)
    laco("grilos", x + .35 * x[:, ::-1] + passa(sorte.standard_normal(x.shape), "band", [3000, 7000]) * .012, -34)


def f_cancela():
    """O "kan-kan" da passagem de nível: dois sinos elétricos desencontrados, 130 batidas por minuto."""
    d = seg(.45)
    sino = lambda a: sum(f * np.sin(2 * np.pi * hz * a * d) for hz, f in ((750, 1), (706, .9), (1500, .25), (2240, .12))) * np.exp(-d / .17) * np.minimum(1, d / .002)
    n = 43
    laco("cancela", gira([(i * LACO / n, sino(1)) for i in range(n)] + [(i * LACO / n + .03, .35 * sino(.985)) for i in range(n)]), -24, taxa="48k")


def fonemas(texto):
    """Texto japonês nos símbolos que o Kokoro lê."""
    import pyopenjtalk
    troca = {"sh": "ɕ", "ch": "ʨ", "j": "ʥ", "ts": "ʦ", "r": "ɾ", "f": "ɸ", "u": "ɯ", "U": "ɯ", "I": "i", "N": "ɴ", "cl": "ʔ", "y": "j", "g": "ɡ", "pau": ", ", "ry": "ɾʲ", "ky": "kʲ", "gy": "ɡʲ", "ny": "ɲ", "hy": "ç", "my": "mʲ", "by": "bʲ", "py": "pʲ"}
    return "".join(troca.get(p, p) for p in pyopenjtalk.g2p(texto).split())


def falar(texto, voz, velocidade=1.0):
    from kokoro_onnx import Kokoro
    falar.k = getattr(falar, "k", None) or Kokoro(str(args.kokoro / "kokoro-v1.0.onnx"), str(args.kokoro / "voices-v1.0.bin"))
    x, sr = falar.k.create(fonemas(texto), voice=voz, speed=velocidade, is_phonemes=True)
    return resample_poly(x, 147, 80)       # 24 para 44,1 kHz


CONVERSA = ["ねえ、つぎはどこにいく？", "もうおなかすいたよ、ラーメンたべようか。", "きのうのえいが、すごくおもしろかったね。", "ちょっとまって、しゃしんをとるから。",
            "あしたのあさ、えきのまえであいましょう。", "このみせ、まえからきになってたんだ。", "そうそう、それでね、せんせいがわらってさ。", "でんしゃ、まだまにあうかな。"]


def f_multidao():
    """Conversa ao fundo: 48 trechos de vozes sintéticas, longe e misturados até não se entender nenhuma palavra."""
    vozes = ["jm_kumo", "jf_gongitsune", "jf_nezumi", "jf_tebukuro"]
    base = [falar(t, vozes[i % 4], 1.05) for i, t in enumerate(CONVERSA)]
    lados = [[], []]
    for i in range(48):
        x, tom = base[i % len(base)], int(sorte.integers(86, 116))
        x = resample_poly(x, 100, tom) * sorte.uniform(.25, 1) ** 1.5
        p, t = sorte.random(), sorte.uniform(0, LACO)
        lados[0].append((t, x * np.cos(p * 1.57)))
        lados[1].append((t + .004, x * np.sin(p * 1.57)))
    y = np.stack([sala(gira(l), 1.6, 1.1, 2500)[:22 * SR] for l in lados], 1)
    laco("multidao", passa(passa(y, "low", 1900, 1), "high", 160), -28)


# ================================================================ sons soltos
def sino(parciais, dura, ataque=.003):
    t = seg(dura)
    return sum(a * np.sin(2 * np.pi * hz * t + sorte.uniform(0, 6)) * np.exp(-t / d) for hz, a, d in parciais) * np.minimum(1, t / ataque)


def s_porta():
    """O sininho da porta da loja: duas batidas de latão."""
    g = lambda k, f: f * sino([(1960 * k, 1, .35), (4130 * k, .5, .22), (6420 * k, .3, .12), (2010 * k, .5, .3)], 1.2)
    solto("porta", sala(montar(1.6, [(.02, g(1, 1)), (.13, g(1.19, .7)), (.27, g(1, .55)), (.42, g(1.19, .35)), (.6, g(1, .18))]), .3, .2), .5)


def s_furin():
    """Fūrin, o sino de vidro da varanda, quando venta."""
    g = lambda f: f * sino([(2790, 1, .9), (2806, .7, .8), (6900, .35, .3), (11200, .12, .1)], 2.4)
    solto("furin", sala(montar(3.6, [(.02, g(1)), (.31, g(.5)), (.52, g(.75)), (1.2, g(.35))]), .8, .15), .4)


def s_sinodotemplo():
    """Bonshō: o sino grande, com o batimento lento que fica no ar."""
    x = sino([(98, 1, 3.4), (98.9, .8, 3.2), (163, .7, 1.8), (246, .55, 1.2), (331, .4, .8), (478, .25, .5), (702, .12, .25)], 9, .006)
    batida = montar(9, [(0, passa(ruido(.12), "low", 500) * np.exp(-seg(.12) / .03) * .8)])
    solto("sino-templo", sala(x + batida, 2.5, .4, 1800)[:int(9.5 * SR)] * np.minimum(1, (9.5 - seg(9.5)) / 3), .8)


def s_bambu():
    """Shishi-odoshi: o bambu que enche, vira e bate na pedra."""
    t = seg(.35)
    toc = sum(a * np.sin(2 * np.pi * hz * t) * np.exp(-t / d) for hz, a, d in ((410, 1, .045), (890, .5, .03), (1570, .25, .015))) + passa(ruido(.35), "band", [600, 3000]) * np.exp(-t / .006) * .5
    solto("bambu", sala(montar(.9, [(.02, toc), (.19, toc * .22)]), 1.2, .35), .6)


def trem(dura, junta, claro, perto):
    """Trem elétrico passando: ronco, zunido do motor que desce quando ele se afasta, e as juntas do trilho a cada truque."""
    t = seg(dura)
    env = np.exp(-((t - dura / 2) / (dura * .26)) ** 4)
    x = passa(ruido(dura), "low", claro, 1) * 1.0 + passa(ruido(dura), "band", [claro, claro * 2.5], 1) * .25
    doppler = 1.06 - .12 / (1 + np.exp(-(t - dura / 2) * 1.2))
    x += .10 * sum(np.sin(2 * np.pi * np.cumsum(hz * doppler) / SR) / (i + 1) for i, hz in enumerate((262, 524, 787, 1310))) * perto
    toc = passa(ruido(.12), "band", [90, 700]) * np.exp(-seg(.12) / .022) * 5
    ev, k = [], dura * .16
    while k < dura * .84:
        ev += [(k, toc), (k + .13, toc * .85)]
        k += junta
    return (x + montar(dura, ev)) * env


def s_trem(): solto("trem", passa(sala(trem(13, .62, 420, .5), 1.5, .5, 1200), "low", 1500, 1), .7)
def s_trempasa(): solto("trem-perto", sala(trem(9, .46, 1100, 1), .8, .15), .9)


def s_tremantigo():
    """Trem antigo: apito a vapor de três notas e a máquina bufando cada vez mais rápido."""
    ap = lambda d: sum(np.sin(2 * np.pi * hz * (1 + .004 * np.sin(2 * np.pi * 5 * seg(d))) * seg(d)) for hz in (311, 370, 466, 622)) * np.minimum(1, np.minimum(seg(d) / .12, (d - seg(d)) / .25)) * .25 + passa(ruido(d), "band", [500, 4000]) * .10 * np.minimum(1, (d - seg(d)) / .2)
    ev, k, passo, i = [(.1, ap(.7)), (1.1, ap(1.9))], 2.6, .62, 0
    while k < 13:
        d = seg(min(.4, passo * 1.1))
        ev.append((k, passa(ruido(len(d) / SR + .001)[:len(d)], "band", [120, 1800], 1) * np.exp(-d / .07) * np.minimum(1, d / .012) * (1.5 if i % 4 == 0 else .95) * min(1, (13.4 - k) / 5)))
        k, passo, i = k + passo, max(.23, passo * .965), i + 1
    solto("trem-antigo", sala(montar(13.8, ev), 1.8, .35, 2600), .85)


def s_semaforo():
    """Sinal de pedestres de Tóquio: "piyo, piyo" e "kakkō" de um lado e do outro da rua."""
    def pio(a, b, d, f=1):
        t = seg(d)
        return f * np.sin(2 * np.pi * np.cumsum(np.interp(t, [0, d * .35, d], [a, b, a * .82])) / SR) * np.sin(np.pi * t / d) ** .6
    ev = []
    for i in range(4): ev += [(i * 1.5 + .05, pio(2500, 3300, .11)), (i * 1.5 + .2, pio(2500, 3300, .11)), (i * 1.5 + .8, pio(2500, 3300, .11, .3)), (i * 1.5 + .95, pio(2500, 3300, .11, .3))]
    solto("semaforo", sala(montar(6.2, ev), 1.0, .3), .4)


def s_carros():
    for n, (dura, hz) in enumerate(((5, 900), (6.5, 600)), 1):
        t = seg(dura)
        env = 1 / (1 + ((t - dura * .5) / (dura * .11)) ** 2) - .045
        pneu = passa(ruido(dura), "band", [220, hz * 2], 1)
        motor = sum(np.sin(2 * np.pi * np.cumsum(58 * k * (1.05 - .1 / (1 + np.exp(-(t - dura / 2) * 3)))) / SR) / k for k in (1, 2, 3, 4)) * .16
        solto(f"carro-{n}", (pneu + motor) * np.clip(env, 0, 1) * np.minimum(1, np.minimum(t, dura - t) / .5), .7)


def s_fogos():
    """Hanabi: o assobio subindo, o estouro que chega pelo chão e o crepitar das faíscas."""
    for n, (assobio, crepita) in enumerate(((1.3, 0), (0, 1), (0, .3)), 1):
        d = 4.2
        t = seg(d)
        estouro = passa(ruido(d), "low", 130) * np.exp(-t / .32) * 5 + passa(ruido(d), "low", 900, 1) * np.exp(-t / .10) * 1.6 + np.sin(2 * np.pi * np.cumsum(38 + 45 * np.exp(-t / .06)) / SR) * np.exp(-t / .30) * 1.3
        faiscas = np.zeros(len(t))
        onde = sorte.integers(int(.35 * SR), int(2.6 * SR), int(260 * crepita))
        faiscas[onde] = sorte.normal(0, 1, len(onde)) * np.exp(-(onde / SR) / 1.1)
        x = estouro + passa(faiscas, "band", [1800, 7000]) * 7 * crepita
        if assobio:
            a = seg(assobio)
            x = montar(d + assobio, [(0, np.sin(2 * np.pi * np.cumsum(900 + 900 * (a / assobio) ** .5 + 25 * np.sin(2 * np.pi * 11 * a)) / SR) * .10 * np.sin(np.pi * a / assobio)), (assobio, x)])
        solto(f"fogo-{n}", sala(x, 2.4, .35, 900), .9)


def canto(trechos, dura):
    """Assobio de pássaro: trechos (início, duração, [Hz ao longo dele], força, tremulado em Hz)."""
    ev = []
    for t0, d, curva, f, trem_hz in trechos:
        t = seg(d)
        hz = np.interp(t, np.linspace(0, d, len(curva)), curva)
        s = np.sin(2 * np.pi * np.cumsum(hz * (1 + (.03 * np.sin(2 * np.pi * trem_hz * t) if trem_hz else 0))) / SR)
        ev.append((t0, f * s * np.minimum(1, np.minimum(t, d - t) / .018) * (1 - (.45 * (.5 + .5 * np.sin(2 * np.pi * trem_hz * t)) if trem_hz else 0))))
    return sala(montar(dura, ev), 1.6, .4, 5000)


def s_uguisu(): solto("uguisu", canto([(.05, .95, [1480, 1500, 1500], .8, 0), (1.06, .10, [2600, 3300], 1, 0), (1.18, .13, [3500, 2300, 2700], 1, 0), (1.34, .22, [3000, 2100, 1900], .9, 0)], 1.8), .5)
def s_tonbi(): solto("tonbi", canto([(.05, .55, [2300, 3300, 3250], 1, 0), (.62, 1.7, [3200, 2900, 2500, 2100], .8, 9)], 2.6), .45)


def s_ferramentas():
    for n in range(1, 4):
        a, b = ler("metal", 2 * n - 1), ler("metal", 2 * n)
        solto(f"ferramenta-{n}", sala(montar(1.1, [(.02, a / np.abs(a).max() * .6), (.45, b / np.abs(b).max())]), .35, .25), .4)


def s_estacao():
    """Vinheta de partida (melodia original, em sino eletrônico) e o aviso da plataforma."""
    notas = [(76, 0), (79, .22), (84, .44), (83, .66), (79, .88), (81, 1.1), (77, 1.32), (79, 1.54), (76, 1.76), (72, 1.98), (74, 2.2), (79, 2.42), (72, 2.75), (76, 2.75), (84, 2.75)]
    x = montar(5, [(t, sino([(440 * 2 ** ((n - 69) / 12) * k, a, d) for k, a, d in ((1, 1, .7), (2, .35, .4), (3, .12, .2), (4.02, .10, .12))], 2, .004)) for n, t in notas])
    x = x / np.abs(x).max()
    if args.kokoro:
        v = passa(falar("まもなく、でんしゃがまいります。きいろいせんのうちがわで、おまちください。", "jf_tebukuro", .95), "band", [380, 3600])
        x = montar(4.6 + len(v) / SR + .4, [(0, x * .8), (4.6, v / np.abs(v).max() * .8)])
    solto("estacao", sala(x, 1.3, .35, 3000), .75)


def s_passos():
    """Todos os passos num arquivo só: 6 pisos × 4 passos, meio segundo cada, com 50 ms de silêncio antes."""
    norma = lambda x: x / np.abs(x).max()
    abafa = lambda x, hz: norma(passa(x, "low", hz))
    pedra, areia = [norma(ler("pedra", p)) for p in ("L1", "R1", "L2", "R2")], [norma(ler("areia", p)) for p in ("L1", "R1", "L2", "R2")]
    madeira = [norma(ler("madeira", i)) for i in range(1, 5)]
    neve = [norma(passa(resample_poly(a, 4, 3), "band", [500, 5000]) * (.4 + np.abs(passa(sorte.standard_normal(len(resample_poly(a, 4, 3))), "low", 60)) * 9)) for a in areia]
    pisos = [[abafa(x, 2600) for x in madeira], [abafa(x, 420) for x in madeira], pedra, areia, [abafa(x, 1500) for x in areia], neve]   # madeira, tatame, pedra, cascalho, grama, neve
    x = montar(12, [((p * 4 + i) * .5 + .05, s[:int(.42 * SR)] * np.minimum(1, (min(len(s), int(.42 * SR)) - np.arange(min(len(s), int(.42 * SR)))) / 900)) for p, l in enumerate(pisos) for i, s in enumerate(l)])
    gravar("passos", x, .7, "80k")


def soundfont(eventos, dura):
    """Um instrumento do FluidR3 sozinho. eventos: {programa: [(início, duração, nota, força)]}"""
    import trilhas
    t = trilhas.Trilha(120)
    y = 0
    with tempfile.TemporaryDirectory() as tmp:
        for prog, ev in eventos.items():
            t.eventos[str(prog)] = ev
            y = y + t.pista(str(prog), prog, Path(tmp), dura).mean(1)
    return y


def s_violao():
    """O músico do cruzamento: violão de aço sozinho, um trecho original de 24 s."""
    ev, t = [], .1
    for baixo, notas in ((40, (64, 67, 71, 74, 71, 67)), (45, (64, 69, 72, 76, 72, 69)), (38, (66, 69, 72, 78, 74, 69)), (43, (67, 71, 74, 79, 74, 71)),
                         (36, (64, 67, 71, 76, 79, 76)), (45, (64, 69, 72, 71, 69, 64)), (47, (66, 69, 75, 78, 75, 69)), (40, (64, 67, 71, 76, 71, 67)),
                         (36, (64, 67, 72, 76, 74, 72)), (38, (66, 69, 74, 78, 76, 74)), (43, (67, 71, 74, 79, 78, 74)), (40, (71, 67, 64, 59, 64, 76))):
        ev.append((t, 1.9, baixo, 96))
        ev += [(t + i * .32 + sorte.normal(0, .006), 1.3, n, int(sorte.integers(70, 92)) + (12 if i in (0, 3) else 0)) for i, n in enumerate(notas)]
        t += 1.92
    solto("violao", sala(soundfont({25: ev}, 25.5), 1.2, .22), .8)


def s_gagaku():
    """O cortejo da noiva: o acorde parado do shō, a flauta e um tambor espaçado."""
    dura = 22
    t = seg(dura)
    folego = .55 + .45 * np.sin(2 * np.pi * t / 7.3 - 1.2)
    sho = sum(np.sin(2 * np.pi * hz * t + i) * (1 / (1 + i * .25)) + .3 * np.sin(4 * np.pi * hz * t) / (1 + i) for i, hz in enumerate((440, 493.9, 587.3, 659.3, 740, 880, 987.8))) * folego * .10
    mel = [(1, 3, 76, 78), (4.2, 1.1, 78, 76), (5.4, 2.8, 81, 82), (8.6, 2, 78, 76), (10.8, 1.2, 76, 74), (12.2, 3.2, 74, 80), (15.8, 1.4, 76, 78), (17.3, 3, 71, 70)]
    x = sho + soundfont({111: [(a, d, n - 12, f - 14) for a, d, n, f in mel], 77: [(a + .05, d, n, f) for a, d, n, f in mel], 116: [(a, 2, 38, 74) for a in (.4, 7.2, 14.6, 20)]}, dura)[:len(t)] * 4
    solto("gagaku", sala(x * np.minimum(1, np.minimum(t / 1.5, (dura - t) / 2.5)), 2.2, .45, 4000), .75)


TODOS = {n: f for n, f in list(globals().items()) if n[:2] in ("f_", "s_")}
DE_GRAVACAO = {"f_cidade", "f_folhas", "f_passaros", "f_cigarras", "f_agua", "f_chuva", "f_ondas", "s_ferramentas", "s_passos"}

if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--gravacoes", type=Path), p.add_argument("--kokoro", type=Path), p.add_argument("nomes", nargs="*")
    args = p.parse_args()
    for n, f in TODOS.items():
        if args.nomes and n[2:] not in args.nomes: continue
        if (n in DE_GRAVACAO and not args.gravacoes) or (n in ("f_multidao", "s_estacao") and not args.kokoro): continue
        f()
