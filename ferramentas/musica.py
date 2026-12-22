"""Grava a trilha de fundo do jogo (jogo/musica/kamera-mori.mp3) a partir da partitura escrita aqui embaixo.

Música original, estilo city pop, composta para o Kamera Mori. Instrumentos: FluidR3 GM (licença MIT) e um
sintetizador feito neste arquivo (a melodia do refrão).

Precisa de: apt install fluidsynth fluid-soundfont-gm ffmpeg   e   pip install numpy scipy mido
Uso, na raiz do repositório: python3 ferramentas/musica.py   (--pistas PASTA guarda cada instrumento separado)
"""
import random, re, subprocess, sys, tempfile, warnings
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import mido
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt

SAIDA = Path(__file__).resolve().parent.parent / "jogo/musica/kamera-mori.mp3"
SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"
SR, BPM, TPB = 44100, 106, 480
S16 = 60 / BPM / 4          # duração de uma semicolcheia, em segundos
SUINGUE = 0.10              # atraso das semicolcheias ímpares
sorte = random.Random(1983)
warnings.filterwarnings("ignore", category=wavfile.WavFileWarning)   # o fluidsynth grava um bloco extra no .wav

# ---------------------------------------------------------------- partitura
NOTAS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def midi(nome):
    letra, acid, oitava = re.fullmatch(r"([A-G])([#b]?)(\d)", nome).groups()
    return 12 * (int(oitava) + 1) + NOTAS[letra] + {"#": 1, "b": -1, "": 0}[acid]


# acorde: (baixo, quinta do baixo, abertura do piano elétrico)
ACORDES = {k: (midi(b), midi(q), [midi(n) for n in v.split()]) for k, (b, q, v) in {
    "Gmaj9": ("G1", "D2", "B3 D4 F#4 A4"), "A13": ("A1", "E2", "G3 B3 C#4 F#4"),
    "A/G": ("G1", "E2", "A3 C#4 E4 F#4"), "A13sus": ("A1", "E2", "G3 B3 D4 F#4"),
    "A13b9": ("A1", "E2", "G3 Bb3 C#4 F#4"), "F#m7": ("F#1", "C#2", "A3 C#4 E4 F#4"),
    "F#7#5": ("F#1", "D2", "A#3 D4 E4 F#4"), "Bm9": ("B1", "F#2", "A3 C#4 D4 F#4"),
    "B7b9": ("B1", "F#2", "A3 C4 D#4 F#4"), "Em9": ("E1", "B1", "G3 B3 D4 F#4"), "Em7": ("E1", "B1", "G3 B3 D4 E4"),
    "Dmaj9": ("D2", "A2", "F#3 A3 C#4 E4"), "Am9": ("A1", "E2", "G3 B3 C4 E4"),
    "D13": ("D2", "A2", "F#3 B3 C4 E4"), "Bbmaj9": ("Bb1", "F2", "A3 C4 D4 F4"),
    "C13": ("C2", "G2", "Bb3 D4 E4 A4"),
}.items()}

INTRO = "Gmaj9 | A/G | F#m7 | Bm9 | Em9 | F#m7 | Gmaj9 | A13sus"
VERSO = "Gmaj9 | A13 | F#m7 | Bm9 | Em9 | A13 | Dmaj9 | Am9 D13"
PONTE = "Em7 | F#m7 | Gmaj9 | A13sus | Bbmaj9 | C13 | A13sus | A13b9"
REFRAO = "Gmaj9 | F#7#5 | Bm9 | Am9 D13 | Gmaj9 | A13 | F#m7 B7b9 | Em9 A13"
REFRAO_FIM = "Gmaj9 | F#7#5 | Bm9 | Am9 D13 | Gmaj9 | A13 | Dmaj9 | Dmaj9"

# melodia: nota.duração em semicolcheias (r = pausa); cada compasso soma 16
M_INTRO = "r16 | r16 | r16 | r16 | B4.6 D5.2 F#5.8 | A5.6 F#5.2 E5.8 | D5.6 E5.2 F#5.4 A5.4 | B5.10 r6"
M_VERSO_1 = """r4 B4.2 D5.2 F#5.3 E5.3 D5.2 | E5.6 C#5.2 B4.2 A4.6 | r4 A4.2 C#5.2 E5.3 D5.3 C#5.2 | D5.3 C#5.3 A4.2 F#4.8 |
 r4 G4.2 B4.2 D5.3 E5.3 F#5.2 | G5.3 F#5.3 E5.2 C#5.4 B4.4 | A4.10 r2 F#4.2 A4.2 | C5.3 B4.3 A4.2 E5.4 D5.4"""
M_VERSO_2 = """r4 B4.2 D5.2 F#5.3 E5.3 D5.2 | E5.6 C#5.2 B4.2 A4.6 | r4 A4.2 C#5.2 E5.3 F#5.3 A5.2 | F#5.3 D5.3 C#5.2 B4.8 |
 r2 B4.2 D5.2 E5.2 G5.3 F#5.3 E5.2 | F#5.3 E5.3 C#5.2 E5.8 | F#5.3 E5.3 D5.2 A4.8 | r8 A4.2 B4.2 C5.2 D5.2"""
M_PONTE = """G5.6 F#5.2 E5.2 B4.6 | A5.6 F#5.2 E5.2 C#5.6 | B5.3 A5.3 F#5.2 D5.8 | E5.3 D5.3 B4.2 D5.8 |
 D5.4 F5.4 A5.3 G5.3 F5.2 | E5.3 G5.3 A5.2 G5.4 A5.4 | A5.12 r4 | r4 E5.2 F#5.2 G5.2 A5.2 Bb5.2 C#6.2"""
M_REFRAO_1 = """F#5.3 A5.3 B5.2 D6.3 B5.3 A5.2 | A#5.6 F#5.2 E5.2 F#5.6 | r2 D5.2 F#5.2 A5.2 C#6.3 B5.3 A5.2 |
 G5.3 E5.3 C5.2 D5.3 E5.3 F#5.2 | F#5.3 A5.3 B5.2 D6.3 E6.3 D6.2 | C#6.3 B5.3 A5.2 E5.4 F#5.4 |
 A5.3 E5.3 F#5.2 D#5.3 F#5.3 A5.2 | G5.3 F#5.3 E5.2 E5.2 F#5.2 C#5.4"""
M_REFRAO_2 = """F#5.3 A5.3 B5.2 D6.3 B5.3 A5.2 | A#5.6 F#5.2 E5.2 F#5.6 | r2 D5.2 F#5.2 A5.2 C#6.3 B5.3 A5.2 |
 G5.3 E5.3 C5.2 D5.3 E5.3 F#5.2 | F#5.3 A5.3 B5.2 D6.3 E6.3 D6.2 | C#6.3 B5.3 A5.2 E5.4 F#5.4 |
 A5.3 F#5.3 E5.2 F#5.8 | r16"""
M_SOLO = """r2 F#5.1 G5.1 F#5.2 D5.2 B4.2 A4.2 B4.4 | C#5.2 E5.2 F#5.2 A5.4 F#5.2 E5.4 |
 r2 E5.1 F#5.1 A5.2 C#6.2 B5.2 A5.2 F#5.4 | D6.3 C#6.3 A5.2 B5.8 | r2 B5.2 G5.2 E5.2 D5.2 E5.2 G5.2 B5.2 |
 A5.3 F#5.3 G5.2 E5.2 C#5.2 E5.4 | F#5.1 E5.1 D5.2 E5.2 F#5.2 A5.8 | G5.2 E5.2 C5.2 E5.2 F#5.2 A5.2 B5.4"""
M_FINAL = "B4.6 D5.2 F#5.8 | A5.6 F#5.2 E5.8 | D5.6 E5.2 F#5.4 A5.4 | A5.8 F#5.4 E5.4 | F#5.16 | r16"

# (nome, acordes, melodia, quem toca a melodia, transposição, intensidade 0..3)
FORMA = [
    ("intro", INTRO, M_INTRO, "metais", 0, 1),
    ("verso", VERSO, M_VERSO_1, "vibra", 0, 1),
    ("verso", VERSO, M_VERSO_2, "vibra", 0, 2),
    ("ponte", PONTE, M_PONTE, "vibra", 0, 2),
    ("refrao", REFRAO, M_REFRAO_1, "sinte", 0, 3),
    ("refrao", REFRAO_FIM, M_REFRAO_2, "sinte", 0, 3),
    ("solo", VERSO, M_SOLO, "solo", 0, 2),
    ("calma", VERSO, M_VERSO_1, "vibra", 0, 0),
    ("ponte", PONTE, M_PONTE, "vibra", 0, 2),
    ("refrao", REFRAO, M_REFRAO_1, "sinte", 1, 3),
    ("refrao", REFRAO_FIM, M_REFRAO_2, "sinte", 1, 3),
    ("final", "Em9 | F#m7 | Gmaj9 | A13sus | Dmaj9 | Dmaj9", M_FINAL, "metais", 1, 2),
]


def ler_acordes(texto):
    """Lista de compassos; cada um é [(semicolcheia de início, duração, acorde)]."""
    saida = []
    for c in texto.split("|"):
        nomes = c.split()
        d = 16 // len(nomes)
        saida.append([(i * d, d, ACORDES[n]) for i, n in enumerate(nomes)])
    return saida


def ler_melodia(texto):
    """[(semicolcheia, duração, nota)] a partir do começo da seção."""
    saida, t = [], 0
    for i, c in enumerate(texto.split("|")):
        inicio = t
        for simbolo in c.split():
            if simbolo[0] == "r":
                t += int(simbolo[1:])
                continue
            nota, d = simbolo.split(".")
            saida.append((t, int(d), midi(nota)))
            t += int(d)
        assert t - inicio == 16, f"compasso {i + 1} tem {t - inicio} semicolcheias: {c}"
    return saida


# ---------------------------------------------------------------- arranjo
# instrumento: (programa GM, é bateria)
INSTRUMENTOS = {
    "bateria": (0, True), "palmas": (0, True), "baixo": (36, False), "eletrico": (5, False), "guitarra": (27, False),
    "abafada": (28, False), "cordas": (50, False), "metais": (61, False), "vibra": (11, False), "solo": (26, False),
}
eventos = {k: [] for k in [*INSTRUMENTOS, "sinte"]}   # (início em s, duração em s, nota, força)


def tocar(quem, pos, dur, nota, forca, folga=.004):
    """pos e dur em semicolcheias desde o começo da música."""
    p = pos + (SUINGUE if int(pos) % 2 else 0)
    t = max(0, p * S16 + sorte.gauss(0, folga))
    f = int(max(1, min(127, forca + sorte.gauss(0, 4))))
    eventos[quem].append((t, max(.03, dur * S16), nota, f))


BUMBO, CAIXA, PALMA, CHIMBAL, ABERTO, ATAQUE, CONDUCAO, PANDEIRO, ARO = 36, 40, 39, 42, 46, 49, 51, 54, 37
TONS = [50, 47, 45, 43]


def bateria(b, i, n, nivel):
    ultimo = i == n - 1
    if i == 0 and nivel:
        tocar("bateria", b, 8, ATAQUE, 96)
    for s in range(16):                                    # chimbal em semicolcheias, acento no contratempo
        if ultimo and nivel >= 1 and s >= 10:
            break
        if nivel == 0 and s % 2:
            continue
        aberto = s == 14 and nivel >= 2 and i % 2
        forca = (70 if s % 4 == 2 else 58 if s % 4 == 0 else 38) + 4 * nivel
        tocar("bateria", b + s, 1, ABERTO if aberto else CHIMBAL, forca - (12 if aberto else 0))
    for s, f in {0: [(0, 78)], 1: [(0, 100), (8, 92), (10, 80)], 2: [(0, 104), (7, 78), (10, 98)],
                 3: [(0, 108), (3, 74), (8, 100), (10, 92)]}[nivel]:
        tocar("bateria", b + s, 1, BUMBO, f)
    for s in (4, 12):
        if ultimo and nivel and s == 12:
            continue
        tocar("bateria", b + s, 2, CAIXA if nivel else ARO, 108 if nivel else 70)
        if nivel == 3:
            tocar("palmas", b + s, 1, PALMA, 92)
    if nivel >= 2:
        for s, f in ((7, 30), (9, 34), (15, 28)):
            if not (ultimo and s > 9):
                tocar("bateria", b + s, 1, CAIXA, f)
    if nivel == 3:
        for s in range(0, 16, 2):
            tocar("palmas", b + s, 1, PANDEIRO, 66 if s % 4 == 2 else 44)
    if ultimo and nivel:                                   # virada
        for s, nota, f in [(10, CAIXA, 88), (11, CAIXA, 72), (12, TONS[0], 104), (13, TONS[1], 98), (14, TONS[2], 104), (15, TONS[3], 110)]:
            tocar("bateria", b + s, 1, nota, f)


def baixo(b, compasso, proximo, nome, nivel, tr):
    for j, (ini, d, (raiz, quinta, _)) in enumerate(compasso):
        alvo = compasso[j + 1][2][0] if j + 1 < len(compasso) else proximo
        chegada = alvo + (1 if alvo < raiz else -1)          # meio-tom antes do próximo acorde
        r8 = raiz + 12
        if nivel == 0:
            linha = [(0, 6, raiz, 84), (8, 5, quinta, 76), (14, 2, chegada, 72)]
        elif nome in ("refrao", "ponte"):
            linha = [(0, 2, raiz, 108), (2, 1, r8, 88), (3, 2, raiz, 92), (6, 1, r8, 100), (8, 2, raiz, 104),
                     (10, 1, r8, 92), (11, 2, quinta, 90), (14, 1, r8, 98), (15, 1, chegada, 88)]
        else:
            linha = [(0, 3, raiz, 106), (3, 1, raiz, 78), (6, 1.5, r8, 98), (8, 1, raiz, 70), (10, 2, quinta, 96),
                     (12, 1, r8, 90), (14, 1.6, chegada, 90)]
        if d == 8:
            linha = [(0, 2, raiz, 106), (3, 2, r8, 94), (6, 1.6, chegada, 90)]
        for s, dur, nota, f in linha:
            tocar("baixo", b + ini + s, dur * .92, nota + tr, f, .003)


def harmonia(b, compasso, i, nome, nivel, tr):
    for ini, d, (_, _, voz) in compasso:
        # piano elétrico: acorde na cabeça e resposta sincopada
        golpes = [(0, 7, 74), (7, 3, 62), (10, 5, 68)] if d == 16 else [(0, 5, 74), (6, 2, 62)]
        if nivel == 0:
            golpes = [(0, d * .95, 72)]
        for s, dur, f in golpes:
            for k, nota in enumerate(voz):
                tocar("eletrico", b + ini + s + k * .05, dur * .95, nota + tr, f - 3 * (k == 0))
        # guitarra limpa em semicolcheias (corte), com notas abafadas no meio
        if nivel:
            agudo = [n + 12 if n < 62 else n for n in voz][-3:]
            for s, tipo in ((2, "x"), (3, "x"), (4, "a"), (6, "a"), (7, "x"), (10, "a"), (11, "x"), (12, "a"), (14, "a"), (15, "x")):
                if s >= d or (nivel == 1 and s in (4, 12)):
                    continue
                for k, nota in enumerate(agudo):
                    tocar("guitarra" if tipo == "a" else "abafada", b + ini + s + k * .03, .8 if tipo == "a" else .4, nota + tr, 82 if tipo == "a" else 52)
        # cordas: notas longas, uma oitava acima no refrão
        if nome in ("ponte", "refrao", "calma", "final") or (nome == "intro" and i < 4):
            sobe = 12 if nome == "refrao" else 0
            for nota in voz[1:]:
                tocar("cordas", b + ini, d * .98, nota + tr + sobe, 70)
            if nome == "refrao":
                tocar("cordas", b + ini, d * .98, voz[0] + tr, 64)
        # metais: respostas curtas
        if nome == "refrao" and d == 16 and i % 4 in (1, 2):
            for s, dur in ((10, 1), (13, 2)):
                for nota in voz:
                    tocar("metais", b + s, dur, nota + tr + 12, 84)


def escrever():
    b, secoes = 0, []
    todos = [(ler_acordes(f[1]), f) for f in FORMA]
    for k, (compassos, (nome, _, mel, voz, tr, nivel)) in enumerate(todos):
        secoes.append((nome, b * S16))
        n = len(compassos)
        for i, comp in enumerate(compassos):
            pos = b + 16 * i
            if i + 1 < n:
                prox = compassos[i + 1][0][2][0]
            else:
                prox = todos[k + 1][0][0][0][2][0] + todos[k + 1][1][4] - tr if k + 1 < len(todos) else comp[0][2][0]
            if nome == "final" and i >= 4:                  # último acorde, soa e some
                if i == 4:
                    raiz, _, notas = comp[0][2]
                    tocar("baixo", pos, 24, raiz - 12 + tr, 104)
                    tocar("bateria", pos, 16, ATAQUE, 100), tocar("bateria", pos, 2, BUMBO, 108)
                    for j, nota in enumerate([*notas, notas[1] + 12]):
                        tocar("eletrico", pos + j * .25, 28, nota + tr, 78)
                        tocar("cordas", pos, 22, nota + tr, 66)
                continue
            nv = nivel + (nome == "intro" and i >= 4)
            if not (nome == "intro" and i < 2):             # a intro começa sem bateria nem baixo
                bateria(pos, i, 4 if nome == "final" else n, nv)
                baixo(pos, comp, prox, nome, nv, tr)
            harmonia(pos, comp, i, nome, nv, tr)
        for t, d, nota in ler_melodia(mel):
            nota += tr
            tocar(voz, b + t, d * .93, nota, 92, .006)
            if voz == "metais":
                tocar("metais", b + t, d * .9, nota - 12, 78, .006)
            if voz == "vibra" and nome == "ponte":
                tocar("solo", b + t, d * .9, nota - 12, 66, .006)
        b += 16 * n
    return b * S16 + 3.5, secoes


# ---------------------------------------------------------------- som
def gravar_fluid(quem, pasta, total):
    prog, bat = INSTRUMENTOS[quem]
    canal = 9 if bat else 0
    arq = mido.MidiFile(ticks_per_beat=TPB)
    trilha = mido.MidiTrack()
    arq.tracks.append(trilha)
    trilha.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(BPM)))
    trilha.append(mido.Message("program_change", program=prog, channel=canal))
    msgs = []
    for t, d, nota, f in eventos[quem]:
        msgs += [(t, 1, nota, f), (t + d, 0, nota, 0)]
    agora = 0
    for t, liga, nota, f in sorted(msgs):
        tique = round(t / (60 / BPM) * TPB)
        trilha.append(mido.Message("note_on" if liga else "note_off", note=nota, velocity=f, time=tique - agora, channel=canal))
        agora = tique
    arq.save(pasta / f"{quem}.mid")
    subprocess.run(["fluidsynth", "-ni", "-q", "-R", "0", "-C", "0", "-g", "0.5", "-r", str(SR), "-O", "float", "-T", "wav",
                    "-F", str(pasta / f"{quem}.wav"), SF2, str(pasta / f"{quem}.mid")], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    _, x = wavfile.read(pasta / f"{quem}.wav")
    return ajustar(x.astype(np.float32), int(total * SR))


def ajustar(x, n):
    return x[:n] if len(x) >= n else np.vstack([x, np.zeros((n - len(x), 2), np.float32)])


def filtro(x, tipo, hz, ordem=2):
    return sosfilt(butter(ordem, hz, tipo, fs=SR, output="sos"), x, axis=0).astype(np.float32)


def sintetizador(total):
    """Melodia do refrão: duas ondas dente de serra e uma quadrada, vibrato que entra depois e filtro que abre no ataque."""
    n = int(total * SR)
    saida = np.zeros(n, np.float32)
    anterior, fim_anterior = None, -1.0
    for t, d, nota, forca in sorted(eventos["sinte"]):
        m = int((d + .25) * SR)
        x = np.arange(m) / SR
        alvo = float(nota)
        desliza = (anterior - alvo) * np.exp(-x / .018) if anterior is not None and t - fim_anterior < .08 else 0
        vibrato = .16 * np.clip((x - .22) / .25, 0, 1) * np.sin(2 * np.pi * 5.4 * x)
        hz = 440 * 2 ** ((alvo + desliza + vibrato - 69) / 12)
        som = np.zeros(m)
        for desafina, ganho, impares in ((-.05, .4, False), (.05, .4, False), (0, .3, True)):
            fase = 2 * np.pi * np.cumsum(hz * 2 ** (desafina / 12)) / SR
            for h in range(1, 15, 2 if impares else 1):       # soma de harmônicos: sem chiado de serrilhado
                corte = 1 / (1 + (h / (3.2 + 4 * np.exp(-x / .12))) ** 3)
                som += ganho * np.sin(h * fase) / h * corte
        env = np.minimum(1, x / .012) * (.72 + .28 * np.exp(-x / .18)) * np.clip(1 - (x - d) / .22, 0, 1) ** 2
        i = int(t * SR)
        fim = min(n, i + m)
        saida[i:fim] += (som * env * forca / 127)[:fim - i].astype(np.float32)
        anterior, fim_anterior = alvo, t + d
    return np.column_stack([saida, saida])


def coro(x, ms=(9, 13), prof=2.2, hz=.55, mistura=.5):
    """Chorus estéreo, o brilho das guitarras e pianos elétricos dos anos 80."""
    n = np.arange(len(x))
    lados = []
    for c, (atraso, fase) in enumerate(zip(ms, (0, np.pi / 2))):
        pos = n - (atraso + prof * np.sin(2 * np.pi * hz * n / SR + fase)) * SR / 1000
        lados.append(x[:, c] * (1 - mistura * .4) + mistura * np.interp(pos, n, x[:, c]))
    return np.column_stack(lados).astype(np.float32)


def eco(x, seg, volta=.35, vezes=4):
    saida, d = np.zeros_like(x), int(seg * SR)
    for k in range(1, vezes + 1):
        repete = x[:len(x) - d * k] * volta ** k
        saida[d * k:] += repete[:, ::-1] if k % 2 else repete
    return saida


def sala(x, seg, pre=.018, claro=6500):
    rng = np.random.default_rng(7)
    n = int(seg * SR)
    ir = rng.standard_normal((n, 2)) * 10 ** (-3 * np.arange(n) / n)[:, None]
    ir = filtro(filtro(ir, "low", claro, 1), "high", 220, 1)
    ir = np.vstack([np.zeros((int(pre * SR), 2)), ir / np.sqrt((ir ** 2).sum(0))]).astype(np.float32)
    return fftconvolve(x, ir, axes=0)[:len(x)].astype(np.float32)


def panorama(x, p):
    mono = x.mean(1)
    a = (p + 1) * np.pi / 4
    return np.column_stack([mono * np.cos(a), mono * np.sin(a)]).astype(np.float32) * 1.3


# nível de cada pista na mistura (dB RMS enquanto toca) e quanto vai para a sala
MESA = {"bateria": (-20, .10), "palmas": (-31, .25), "baixo": (-20.5, 0), "eletrico": (-25, .18), "guitarra": (-30, .12), "abafada": (-38, .05),
        "cordas": (-30, .30), "metais": (-28, .22), "vibra": (-24.5, .28), "solo": (-25.5, .25), "sinte": (-23.5, .22)}


def nivelar(x, db):
    blocos = np.sqrt((x[:len(x) // 4410 * 4410].reshape(-1, 4410, 2) ** 2).mean((1, 2)))
    ativo = blocos[blocos > blocos.max() * .03]
    return x * (10 ** (db / 20) / np.sqrt((ativo ** 2).mean()))


def principal():
    total, secoes = escrever()
    guardar = Path(sys.argv[sys.argv.index("--pistas") + 1]) if "--pistas" in sys.argv else None
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(4) as fila:
        sinte = fila.submit(sintetizador, total)
        p = dict(zip(INSTRUMENTOS, fila.map(lambda q: gravar_fluid(q, Path(tmp), total), INSTRUMENTOS)))
        p["sinte"] = sinte.result()
        p["baixo"] = filtro(p["baixo"], "high", 38)
        p["guitarra"] = panorama(coro(filtro(p["guitarra"], "high", 320)), .5)
        p["abafada"] = panorama(filtro(p["abafada"], "high", 400), .5)
        p["eletrico"] = coro(filtro(p["eletrico"], "high", 140), mistura=.6)
        p["cordas"] = coro(filtro(filtro(p["cordas"], "high", 260), "low", 7000), ms=(14, 21), mistura=.7)
        p["metais"] = filtro(p["metais"], "high", 200)
        p["vibra"] = panorama(p["vibra"], -.2)
        p["solo"] = panorama(coro(filtro(np.tanh(nivelar(p["solo"], -14) * 2.2), "low", 4800)), -.15)
        p["sinte"] = coro(p["sinte"], mistura=.45)
        mix = np.zeros((int(total * SR), 2), np.float32)
        manda = np.zeros_like(mix)
        for q, (db, reverb) in MESA.items():
            x = nivelar(p[q], db)
            if q in ("vibra", "solo", "sinte"):
                x = x + .55 * eco(x, S16 * 3)                # eco de colcheia pontuada
            mix += x
            manda += x * reverb
            if guardar:
                guardar.mkdir(parents=True, exist_ok=True)
                wavfile.write(guardar / f"{q}.wav", SR, x)
        mix += .9 * sala(manda, 1.9)
        mix = np.tanh(mix / np.percentile(np.abs(mix), 99.95) * .9)   # satura de leve, como fita
        some = int(2.5 * SR)
        mix[-some:] *= np.linspace(1, 0, some)[:, None] ** 2
        wavfile.write(Path(tmp) / "mix.wav", SR, mix.astype(np.float32))
        SAIDA.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(Path(tmp) / "mix.wav"), "-af",
                        "acompressor=threshold=-16dB:ratio=2:attack=25:release=180,equalizer=f=9000:t=h:w=6000:g=4,loudnorm=I=-16:TP=-1.5:LRA=9",
                        "-ar", str(SR), "-codec:a", "libmp3lame", "-b:a", "128k",
                        "-metadata", "title=Kamera Mori", "-metadata", "genre=City Pop", str(SAIDA)], check=True)
    print(f"{SAIDA} · {total:.0f} s · {SAIDA.stat().st_size / 1e6:.1f} MB")
    print(" ".join(f"{n}@{t:.0f}s" for n, t in secoes))


if __name__ == "__main__":
    principal()
