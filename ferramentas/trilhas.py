"""Grava as músicas dos outros ambientes do jogo (jogo/musica/*.mp3). A da loja sai de musica.py.

Músicas originais, compostas para o Kamera Mori. Cada uma é uma partitura curta (acordes, melodia e forma) e um
jeito de acompanhar. Instrumentos: FluidR3 GM (licença MIT). Os efeitos (sala, eco, coro) são os de musica.py.

Precisa do mesmo que musica.py. Uso, na raiz do repositório: python3 ferramentas/trilhas.py [nome ...]
"""
import random, re, subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import mido
import numpy as np
from scipy.io import wavfile

from musica import SF2, SR, TPB, ajustar, coro, eco, filtro, midi, nivelar, panorama, sala

SAIDA = Path(__file__).resolve().parent.parent / "jogo/musica"
SEMITONS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
TIPOS = {   # intervalos da abertura a partir da fundamental, que fica com o baixo
    "maj9": (4, 7, 11, 14), "m9": (3, 7, 10, 14), "m7": (3, 7, 10, 12), "13": (4, 10, 14, 21), "9sus": (5, 7, 10, 14),
    "7b9": (4, 7, 10, 13), "m7b5": (3, 6, 10, 12), "add9": (4, 7, 12, 14), "5": (7, 12, 19),
}
BUMBO, ARO, CAIXA, VASSOURA, CHIMBAL, PEDAL, CONDUCAO, GANZA = 36, 37, 38, 40, 42, 44, 51, 70


class Trilha:
    """Uma música em construção. Posições e durações em semicolcheias desde o começo."""

    def __init__(self, bpm, compasso=16, suingue=0.0, colcheia=False, semente=1):
        self.s16, self.comp, self.suingue, self.colcheia = 60 / bpm / 4, compasso, suingue, colcheia
        self.sorte, self.eventos, self.fim, self.conferir = random.Random(semente), {}, 0, []

    def tocar(self, quem, pos, dur, nota, forca, folga=.006):
        fora = pos % 4 == 2 if self.colcheia else int(pos) % 2 == 1
        t = (pos + (self.suingue if fora else 0)) * self.s16 + self.sorte.gauss(0, folga)
        f = int(max(1, min(127, forca + self.sorte.gauss(0, 4))))
        self.eventos.setdefault(quem, []).append((max(0, t), max(.03, dur * self.s16), int(nota), f))
        self.fim = max(self.fim, pos + dur)

    def acordes(self, texto):
        """[(posição, duração, fundamental no grave, abertura)]; a abertura anda o mínimo de um acorde para o outro."""
        saida, antes = [], None
        for i, c in enumerate(texto.split("|")):
            nomes = c.split()
            for j, n in enumerate(nomes):
                nota, tipo = re.fullmatch(r"([A-G][#b]?)(.*)", n).groups()
                raiz = (SEMITONS[nota[0]] + {"#": 1, "b": -1}.get(nota[1:], 0)) % 12
                classes = sorted({(raiz + k) % 12 for k in TIPOS[tipo]})
                opcoes = []
                for giro in range(len(classes)):
                    v, base = [], 52 + (classes[giro] - 52) % 12
                    for k in classes[giro:] + classes[:giro]:
                        base = v[-1] + 1 + (k - v[-1] - 1) % 12 if v else base
                        v.append(base)
                    opcoes += [v, [x + 12 for x in v]]
                centro = antes or [60, 63, 66, 69]
                voz = min(opcoes, key=lambda v: abs(np.mean(v) - np.mean(centro)) + .35 * abs(np.mean(v) - 63))
                antes, d = voz, self.comp // len(nomes)
                saida.append((i * self.comp + j * d, d, 28 + (raiz - 28) % 12, voz, [(raiz + k) % 12 for k in (0, *TIPOS[tipo])]))
        return saida

    def melodia(self, texto):
        saida, t = [], 0
        for i, c in enumerate(texto.split("|")):
            inicio = t
            for s in c.split():
                if s[0] == "r":
                    t += int(s[1:])
                    continue
                nota, d = s.split(".")
                saida.append((t, int(d), midi(nota)))
                t += int(d)
            assert t - inicio == self.comp, f"compasso {i + 1} soma {t - inicio}: {c}"
        return saida

    def cantar(self, quem, b, mel, forca=88, oitava=0, ligado=.94, acordes=None):
        for t, d, n in mel:
            self.tocar(quem, b + t, d * ligado, n + 12 * oitava, forca + (4 if t % 8 == 0 else 0), .010)
        for t, d, n in mel if acordes else ():   # nota longa um semitom acima de uma nota do acorde soa errada
            a = [x for x in acordes if x[0] <= t < x[0] + x[1]][0][4]
            if d >= self.comp / 4 and n % 12 not in a and (n - 1) % 12 in a:
                self.conferir.append((b // self.comp + t // self.comp + 1, n))

    def improviso(self, acordes, escala, meio=72, folego=.2):
        """Linha de colcheias: notas do acorde nos tempos, passagem pela escala (ou por semitom) entre elas."""
        saida, n, sobe = [], meio, 1
        for t, d, _, _, classes in acordes:
            for k in range(0, d, 4):
                if n > meio + 9: sobe = -1
                if n < meio - 7: sobe = 1
                if self.sorte.random() < .25: sobe = -sobe
                alvo = n + sobe
                while alvo % 12 not in classes: alvo += sobe
                if self.sorte.random() > folego:
                    longa = self.sorte.random() < .25
                    saida.append((t + k, 4 if longa else 2, alvo))
                    if not longa:
                        meio_passo = alvo + sobe
                        while meio_passo % 12 not in escala: meio_passo += sobe
                        saida.append((t + k + 2, 2, meio_passo))
                        alvo = meio_passo
                n = alvo
        return saida

    # ------------------------------------------------------------ som
    def pista(self, quem, prog, pasta, total):
        canal = 9 if prog < 0 else 0
        arq, trilha = mido.MidiFile(ticks_per_beat=TPB), mido.MidiTrack()
        arq.tracks.append(trilha)
        trilha.append(mido.Message("program_change", program=-prog - 1 if prog < 0 else prog, channel=canal))
        msgs = [m for t, d, n, f in self.eventos[quem] for m in ((t, 1, n, f), (t + d, 0, n, 0))]
        agora = 0
        for t, liga, n, f in sorted(msgs):
            tique = round(t * 2 * TPB)           # 120 bpm: meio segundo por tempo
            trilha.append(mido.Message("note_on" if liga else "note_off", note=n, velocity=f, time=tique - agora, channel=canal))
            agora = tique
        arq.save(pasta / f"{quem}.mid")
        subprocess.run(["fluidsynth", "-ni", "-q", "-R", "0", "-C", "0", "-g", "0.5", "-r", str(SR), "-O", "float", "-T", "wav",
                        "-F", str(pasta / f"{quem}.wav"), SF2, str(pasta / f"{quem}.mid")], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return ajustar(wavfile.read(pasta / f"{quem}.wav")[1].astype(np.float32), int(total * SR))

    def gravar(self, nome, titulo, mesa, cauda=2.2, claro=6500, seco=.8, radio=False, chiado=0, corte=None, db=-18):
        """mesa: {pista: (programa GM ou -1-programa da bateria, dB, lado -1..1, quanto vai para a sala, efeito)}"""
        assert set(mesa) == set(self.eventos), set(mesa) ^ set(self.eventos)
        total = self.fim * self.s16 + cauda + 1
        with tempfile.TemporaryDirectory() as tmp:
            mix = np.zeros((int(total * SR), 2), np.float32)
            manda = np.zeros_like(mix)
            for quem, (prog, nivel, lado, reverb, efeito) in mesa.items():
                x = self.pista(quem, prog, Path(tmp), total)
                x = filtro(x, "high", 35 if quem == "baixo" or prog < 0 or prog == 116 else 130)
                if "coro" in efeito: x = coro(x, mistura=.5)
                if lado: x = panorama(x, lado)
                x = nivelar(x, nivel)
                if "eco" in efeito: x = x + .5 * eco(x, self.s16 * 3)
                mix += x * seco if reverb > .3 else x
                manda += x * reverb
            mix += sala(manda, cauda, claro=claro)
            if corte: mix = filtro(mix, "low", corte, 1)
            if radio:                            # rádio de pilha em cima da bancada: um alto-falante só, sem grave nem brilho
                mono = filtro(filtro(mix.mean(1, keepdims=True), "high", 210), "low", 4200)
                mix = np.repeat(np.tanh(mono / np.abs(mono).max() * 1.8), 2, 1) * .5
            if chiado:                           # estalos de disco
                rng = np.random.default_rng(3)
                e = np.zeros(len(mix))
                onde = rng.integers(0, len(e), int(total * 9))
                e[onde] = rng.normal(0, 1, len(onde)) * rng.random(len(onde)) ** 3
                e = filtro(e[:, None], "band", [900, 6000])
                s = filtro(rng.standard_normal((len(mix), 1)), "band", [300, 5000])
                pico = np.abs(mix).max()
                mix = mix + (e / np.abs(e).max() * .09 + s / np.abs(s).max() * .011) * chiado * pico
            mix = np.tanh(mix / np.percentile(np.abs(mix), 99.95) * .85)
            some = int(1.6 * SR)
            mix[-some:] *= np.linspace(1, 0, some)[:, None] ** 2
            wavfile.write(Path(tmp) / "mix.wav", SR, mix.astype(np.float32))
            SAIDA.mkdir(parents=True, exist_ok=True)
            alvo = SAIDA / f"{nome}.mp3"
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(Path(tmp) / "mix.wav"), "-af", f"loudnorm=I={db}:TP=-1.5:LRA=11", "-ar", str(SR),
                            "-codec:a", "libmp3lame", "-b:a", "64k" if radio else "112k", *(["-ac", "1"] if radio else []),
                            "-metadata", f"title={titulo}", "-metadata", "artist=Kamera Mori", str(alvo)], check=True)
        choque = f" · notas em choque: {self.conferir}" if self.conferir else ""
        return f"{nome} · {total:.0f} s · {alvo.stat().st_size / 1e6:.2f} MB{choque}"


def forma(t, secoes):
    """Junta as seções: [(acordes, melodia ou None, opções)] vira [(início, acordes, melodia, opções, fundamental seguinte)]."""
    lidas, b = [], 0
    for ac, mel, op in secoes:
        a = t.acordes(ac)
        lidas.append([b, a, t.melodia(mel) if mel else None, op])
        b += t.comp * len(ac.split("|"))
    for i, s in enumerate(lidas):
        s.append((lidas[i + 1] if i + 1 < len(lidas) else lidas[0])[1][0][2])
    return lidas, b


def ultimo(t, b, ac, quem, forca=70, baixo="baixo"):
    """O acorde que encerra: soa e some antes de a música recomeçar."""
    _, _, raiz, voz, _ = t.acordes(ac)[0]
    if baixo: t.tocar(baixo, b, t.comp * 1.3, raiz, forca + 14)
    for q in quem:
        for k, n in enumerate(voz): t.tocar(q, b + k * .5, t.comp * 1.5, n, forca)


# ================================================================ as músicas
def rua():
    """Shibuya, última saída. Funk de fim de noite, sax alto."""
    t = Trilha(112, suingue=.08, semente=8)
    A = "Em9 | A13 | Dmaj9 | Gmaj9 | C#m7b5 | F#7b9 | Bm9 | Bm9"
    B = "Gmaj9 | A13 | F#m7 | Bm9 | Gmaj9 | A13 | Bm9 | F#7b9"
    a1 = "r4 G4.2 A4.2 B4.3 D5.3 B4.2 | C#5.6 B4.2 A4.4 F#4.4 | r2 F#4.2 A4.2 C#5.2 E5.5 C#5.3 | D5.6 B4.2 A4.2 F#4.6 | r4 G4.2 B4.2 E5.3 D5.3 B4.2 | C#5.6 A#4.2 G4.4 F#4.4 | "
    b1 = "B5.6 A5.2 F#5.4 D5.4 | E5.6 F#5.2 C#5.8 | A5.6 E5.2 C#5.4 E5.4 | F#5.6 D5.2 B4.8 | r2 D5.2 F#5.2 A5.2 B5.3 A5.3 F#5.2 | G5.3 F#5.3 E5.2 C#5.4 E5.4 | F#5.12 r4 | r4 C#5.2 E5.2 G5.2 F#5.2 E5.2 C#5.2"
    secoes, fim = forma(t, [("Bm9 | Bm9 | Gmaj9 | F#7b9", None, 1), (A, a1 + "D5.3 C#5.3 B4.2 F#4.8 | r16", 2), (A, a1 + "D5.3 F#5.3 E5.2 C#5.8 | B4.10 r6", 2),
                            (B, b1, 3), (A, None, 2), (B, b1, 3), ("Gmaj9 | A13 | Bm9 | F#7b9", None, 1)])
    for b, ac, mel, nivel, prox in secoes:
        n = sum(a[1] for a in ac)
        for k, (p, d, raiz, voz, _) in enumerate(ac):
            alvo = ac[k + 1][2] if k + 1 < len(ac) else prox
            for s, dur, nota, f in ((0, 2, raiz, 108), (3, 1, raiz, 84), (4, 1.5, raiz + 12, 92), (6, 1, raiz, 88), (8, 2, raiz + 7, 98), (11, 1, raiz + 12, 90), (12, 1, raiz + 10, 80), (14, 1.6, alvo + (1 if alvo < raiz else -1), 92)):
                t.tocar("baixo", b + p + s, dur * .9, nota, f, .003)
            for s, dur, f in ((0, 5, 72), (6, 2, 60), (10, 5, 66)):
                for i, x in enumerate(voz): t.tocar("eletrico", b + p + s + i * .05, dur, x, f)
            if nivel >= 2:
                for s in (2, 5, 7, 10, 13, 15):
                    for x in voz[-3:]: t.tocar("guitarra", b + p + s, .6, x + 12 if x < 66 else x, 74 if s in (5, 10, 13) else 48)
            if nivel == 3 or not mel:
                for x in voz: t.tocar("cordas", b + p, d * .98, x + (12 if nivel == 3 else 0), 62)
        for c in range(0, n, 16):
            vira = c == n - 16
            for s in (0, 4, 8, 12): t.tocar("bateria", b + c + s, 1, BUMBO, 104 if s % 8 == 0 else 88, .003)
            for s in range(16):
                if s % 2 == 0 or nivel >= 2: t.tocar("bateria", b + c + s, 1, 46 if s % 8 == 6 and nivel == 3 else CHIMBAL, 74 if s % 4 == 2 else 40)
            if nivel >= 2:
                for s in (4, 12): t.tocar("bateria", b + c + s, 1, VASSOURA, 104), t.tocar("bateria", b + c + s, 1, 39, 80)
            if vira:
                for s, x in ((13, 50), (14, 47), (15, 43)): t.tocar("bateria", b + c + s, 1, x, 96)
        if mel: t.cantar("sax", b, mel, 92, acordes=ac)
        elif nivel == 2: t.cantar("vibra", b, t.improviso(ac, {2, 4, 6, 7, 9, 11, 1}, 76), 84)
    ultimo(t, fim, "Bm9", ["eletrico", "cordas"])
    return t.gravar("rua", "Shibuya, última saída", {"baixo": (38, -20, 0, 0, ""), "bateria": (-1, -21, 0, .10, ""), "eletrico": (5, -25, 0, .2, "coro"),
                    "guitarra": (28, -33, .5, .12, "coro"), "cordas": (50, -31, 0, .3, "coro"), "sax": (65, -23, -.1, .28, "eco"), "vibra": (11, -25, -.3, .3, "eco")})


def oficina():
    """Rádio do Tanaka-san. Trio de jazz num rádio de pilha: piano, contrabaixo e vassourinhas."""
    t = Trilha(132, suingue=.67, colcheia=True, semente=5)
    A = "Gm9 | C13 | Fmaj9 | D7b9 | Gm9 | C13 | Fmaj9 | Am7 D7b9"
    B = "Cm9 | F13 | Bbmaj9 | Bbmaj9 | Am7 | D7b9 | Gm9 | C13"
    a = "r2 D5.2 F5.2 D5.2 Bb4.4 A4.4 | E5.6 D5.2 A4.4 r4 | r2 C5.2 A4.2 C5.2 E5.4 C5.4 | F#4.6 A4.2 C5.4 Eb5.4 | D5.6 Bb4.2 r2 A4.2 Bb4.2 D5.2 | E5.4 D5.2 Bb4.2 A4.4 G4.4 | A4.12 r4 | r16"
    c = "G5.6 Eb5.2 D5.4 Bb4.4 | A4.4 C5.4 Eb5.4 G5.4 | F5.10 D5.2 C5.4 | A4.8 r8 | E5.6 C5.2 A4.4 G4.4 | F#4.4 A4.4 C5.4 Eb5.4 | D5.12 r4 | r4 E5.4 D5.4 A4.4"
    secoes, fim = forma(t, [(A, a, 0), (A, a, 0), (B, c, 0), (A, a, 0), (A, None, 1), (B, None, 1), (A, a, 0)])
    for b, ac, mel, solo, prox in secoes:
        for k, (p, d, raiz, voz, classes) in enumerate(ac):
            alvo, r = ac[k + 1][2] if k + 1 < len(ac) else prox, raiz + 12 if raiz < 33 else raiz
            alvo = alvo + 12 if alvo < 33 else alvo
            passos = [r]                                  # baixo andando: fundamental, notas do acorde, e chega por meio-tom
            for _ in range(d // 4 - 2):
                perto = [x for x in range(31, 53) if x % 12 in classes and x != passos[-1]]
                x = passos[-1] + t.sorte.choice((3, 4, 5, -3, -4))
                passos.append(min(perto, key=lambda n: abs(n - x)))
            passos.append(alvo + t.sorte.choice((1, -1)))
            for i, x in enumerate(passos): t.tocar("baixo", b + p + i * 4, 3.7, x, 96 if i % 2 == 0 else 88)
            for s, dur in t.sorte.choice((((0, 3), (6, 2)), ((6, 6),), ((2, 2), (10, 4)), ((0, 8),))):
                if s < d:
                    for x in voz: t.tocar("piano", b + p + s, min(dur, d - s), x - (12 if x > 66 else 0), 50)
        for c0 in range(0, sum(a[1] for a in ac), 16):
            for s in (0, 4, 6, 8, 12, 14): t.tocar("bateria", b + c0 + s, 2, CONDUCAO, 62 if s in (4, 12) else 50)
            for s in (4, 12): t.tocar("bateria", b + c0 + s, 1, PEDAL, 62)
            for s in range(0, 16, 4): t.tocar("bateria", b + c0 + s, 3, VASSOURA, 40 if s % 8 else 30)
        linha = mel or t.improviso(ac, {5, 7, 9, 10, 0, 2, 4}, 74, .18)
        t.cantar("melodia", b, linha, 84, acordes=ac if mel else None)
    ultimo(t, fim, "Fmaj9", ["piano"], 56)
    return t.gravar("oficina", "Rádio do Tanaka-san", {"baixo": (32, -21, 0, .06, ""), "bateria": (-41, -29, 0, .12, ""), "piano": (0, -28, 0, .15, ""), "melodia": (0, -22, 0, .15, "")},
                    cauda=1.2, radio=True, chiado=.5, db=-19)


def casa():
    """Seis tatames. Lo-fi de madrugada: piano elétrico, violão de nylon e chiado de disco."""
    t = Trilha(76, suingue=.18, semente=6)
    A = "Abmaj9 | Gm7 | Cm9 | Bbm9 Eb13 | Abmaj9 | Bb9sus | Ebmaj9 | Ebmaj9"
    B = "Fm9 | Bb13 | Gm7 | C7b9 | Fm9 | Bb9sus | Ebmaj9 | Ebmaj9"
    a = "r4 C5.4 Eb5.6 C5.2 | D5.6 Bb4.2 G4.8 | r4 G4.2 Bb4.2 D5.4 C5.4 | Db5.6 C5.2 Bb4.4 G4.4 | r4 C5.4 Eb5.4 G5.4 | F5.6 Eb5.2 C5.8 | D5.4 Bb4.4 G4.8 | r16"
    c = "Ab4.4 C5.4 G5.6 F5.2 | D5.8 r4 G4.4 | Bb4.4 D5.4 F5.6 D5.2 | E5.6 Db5.2 Bb4.8 | Ab4.4 C5.4 Eb5.4 G5.4 | F5.8 Eb5.4 C5.4 | D5.4 G4.4 Bb4.8 | r16"
    secoes, fim = forma(t, [("Abmaj9 | Gm7 | Abmaj9 | Bb9sus", None, 0), (A, a, "violao"), (B, c, "violao"), (A, a, "piano"), ("Abmaj9 | Bb9sus | Ebmaj9 | Ebmaj9", None, 1)])
    for b, ac, mel, quem, _ in secoes:
        for p, d, raiz, voz, _ in ac:
            t.tocar("baixo", b + p, min(6, d * .9), raiz, 92), d == 16 and t.tocar("baixo", b + p + 7, 5, raiz, 80), t.tocar("baixo", b + p + d - 2, 1.8, raiz + 7, 70)
            for s, dur, f in ((0, d * .8, 66), (d - 5, 4, 50)):
                for i, x in enumerate(voz): t.tocar("eletrico", b + p + s + i * .16, dur, x, f, .012)
        if quem != 0:
            for c0 in range(0, sum(a[1] for a in ac), 16):
                for s, f in ((0, 88), (7, 60), (10, 80)): t.tocar("bateria", b + c0 + s + .1, 1, BUMBO, f)
                for s in (4, 12): t.tocar("bateria", b + c0 + s + .22, 1, ARO, 76)
                for s in range(0, 16, 2): t.tocar("bateria", b + c0 + s, 1, CHIMBAL, 46 if s % 4 == 2 else 34)
        if mel: t.cantar(quem, b, mel, 78, acordes=ac)
    ultimo(t, fim, "Ebmaj9", ["eletrico"], 60)
    return t.gravar("casa", "Seis tatames", {"baixo": (33, -22, 0, 0, ""), "bateria": (-1, -28, 0, .12, ""), "eletrico": (4, -23, 0, .22, "coro"), "violao": (24, -23, -.2, .25, "eco"), "piano": (0, -25, .2, .3, "eco")},
                    corte=5200, chiado=1, db=-20)


def parque():
    """O lago de manhã. Valsa leve de violão e flauta."""
    t = Trilha(100, compasso=12, semente=4)
    A = "Gadd9 | Bm7 | Cmaj9 | Gadd9 | Am9 | D9sus | Gadd9 | Gadd9 | Em9 | Bm7 | Cmaj9 | Gadd9 | Am9 | D13 | Gadd9 | Gadd9"
    B = "Cmaj9 | D13 | Bm7 | Em9 | Am9 | D9sus | Gmaj9 | D9sus"
    a = "D5.4 E5.4 G5.4 | F#5.6 D5.2 B4.4 | E5.8 G4.4 | D5.8 r4 | C5.4 E5.4 G5.4 | A5.6 G5.2 E5.4 | D5.12 | r12 | B5.6 A5.2 G5.4 | F#5.4 D5.8 | E5.4 G5.4 B5.4 | A5.2 G5.2 D5.8 | C5.4 E5.4 A5.4 | F#5.6 E5.2 D5.4 | G5.12 | r12"
    c = "G5.4 E5.4 B4.4 | A5.4 F#5.4 D5.4 | B5.8 A5.2 F#5.2 | G5.12 | E5.4 C5.4 B4.4 | D5.4 E5.4 G5.4 | F#5.8 D5.4 | r12"
    secoes, fim = forma(t, [("Gadd9 | Cmaj9 | Gadd9 | D9sus", None, 0), (A, a, 1), (B, c, 2), (A, a, 2), ("Cmaj9 | D9sus | Gadd9 | D9sus", None, 0)])
    for b, ac, mel, nivel, _ in secoes:
        for p, d, raiz, voz, _ in ac:
            t.tocar("violao", b + p, 11, raiz + 12, 76)
            for s, i in ((2, 0), (4, 1), (6, 2), (8, 3), (10, 1)): t.tocar("violao", b + p + s, 6, voz[i], 60 - s % 4 * 3)
            if nivel: t.tocar("baixo", b + p, 10, raiz + 12 if raiz < 33 else raiz, 74)
            if nivel == 2:
                for x in voz[:3]: t.tocar("cordas", b + p, 11.8, x, 56)
                t.tocar("sininho", b + p, 6, voz[3] + 12, 48), t.tocar("sininho", b + p + 8, 4, voz[1] + 24, 38)
        if mel: t.cantar("flauta" if nivel == 1 or len(ac) > 8 else "clarinete", b, mel, 80, 0 if nivel == 1 or len(ac) > 8 else -1, acordes=ac)
    ultimo(t, fim, "Gadd9", ["violao"], 58)
    return t.gravar("parque", "O lago de manhã", {"violao": (24, -22, .15, .2, ""), "baixo": (32, -24, 0, .05, ""), "cordas": (48, -31, 0, .4, ""), "sininho": (10, -33, -.4, .4, ""),
                    "flauta": (73, -23, -.1, .3, ""), "clarinete": (71, -23, .1, .3, "")}, cauda=2.4)


def santuario():
    """Portões vermelhos. Koto e shakuhachi na escala miyako-bushi, com muito silêncio."""
    t = Trilha(60, semente=9)
    k = "D4.2 A4.2 D5.4 Eb5.4 D5.4 | r8 A4.2 G4.2 Eb4.4 | G4.4 C5.4 D5.8 | r8 C5.2 A4.2 G4.4 | A4.2 D5.2 Eb5.2 G5.2 A5.8 | G5.4 Eb5.4 D5.8 | r4 C5.2 D5.2 G4.8 | D4.16"
    f = "r16 | A4.12 G4.4 | r4 C5.4 D5.8 | D5.16 | r8 Eb5.8 | D5.12 C5.4 | A4.4 G4.12 | A4.16"
    D = "D5 | D5 | C5 | G5 | D5 | D5 | C5 | D5"
    koto, shaku = t.melodia(k), t.melodia(f)
    for parte in range(3):
        b = parte * 128
        for p, d, raiz, voz, _ in t.acordes(D):
            t.tocar("fundo", b + p, 15.8, raiz + 12, 50), t.tocar("fundo", b + p, 15.8, raiz + 19, 44)
            if parte == 1:                             # o koto acompanha: grave solto e uma subida
                for i, x in enumerate((raiz + 12, raiz + 19, raiz + 24)): t.tocar("koto", b + p + i * 2, 8, x, 60 - i * 5, .02)
        if parte != 1:
            for s, d, n in koto:
                t.tocar("koto", b + s, d * 1.6, n, 86, .025)
                if d >= 8: [t.tocar("koto", b + s + 4 + i * (1.6 - .13 * i), 1.5, n, 34 + i * 4, .01) for i in range(5)]   # a nota repetida que acelera
        if parte:
            for s, d, n in shaku:
                t.tocar("shaku", b + s, d * .96, n, 80, .03)
                if d >= 8: t.tocar("shaku", b + s - .35, .4, n + (1 if n % 12 == 2 else 2 if n % 12 != 7 else 1), 52)
        t.tocar("sino", b, 16, 50, 52)
    ultimo(t, 384, "D5", ["koto"], 56, None)
    return t.gravar("santuario", "Portões vermelhos", {"fundo": (89, -33, 0, .5, "coro"), "koto": (107, -21, .15, .35, ""), "shaku": (77, -24, -.2, .45, ""), "sino": (14, -36, 0, .6, "")}, cauda=3.6, claro=4800, db=-20)


def rio():
    """Barco devagar. Bossa com violão de nylon e gaita."""
    t = Trilha(128, semente=3)
    A = "Amaj9 | F#7b9 | Bm9 | E13 | C#m7 | F#7b9 | Bm9 | E13"
    B = "Dmaj9 | G13 | C#m7 | F#m9 | Bm9 | E9sus | Amaj9 | Amaj9"
    a = "E5.6 C#5.2 B4.8 | r4 A#4.4 C#5.4 E5.4 | D5.6 C#5.2 A4.8 | r4 G#4.4 B4.4 C#5.4 | B4.6 G#4.2 E4.8 | r4 A#4.4 C#5.4 G5.4 | F#5.6 D5.2 C#5.8 | B4.12 r4"
    c = "F#5.6 E5.2 C#5.8 | E5.6 B4.2 D5.8 | E5.6 G#4.2 B4.8 | A4.4 C#5.4 G#5.8 | F#5.6 D5.2 B4.8 | A4.4 B4.4 D5.4 F#5.4 | E5.16 | r16"
    secoes, fim = forma(t, [("Amaj9 | Dmaj9 | Amaj9 | E9sus", None, 0), (A, a, "gaita"), (B, c, "gaita"), (A, None, "solo"), (B, c, "vibra"), (A, a, "gaita"), ("Bm9 | E9sus | Amaj9 | E9sus", None, 0)])
    for b, ac, mel, quem, _ in secoes:
        for k, (p, d, raiz, voz, _) in enumerate(ac):
            t.tocar("baixo", b + p, 5.6, raiz, 90), t.tocar("baixo", b + p + 6, 1.6, raiz + 7, 72), t.tocar("baixo", b + p + 8, 5.6, raiz + 7, 84), t.tocar("baixo", b + p + 14, 1.6, raiz, 72)
            for s in ((0, 6, 12) if k % 2 == 0 else (4, 10, 14)):
                for x in voz: t.tocar("violao", b + p + s, 2.6, x, 70)
        for c0 in range(0, sum(a[1] for a in ac), 16):
            for s in range(0, 16, 2): t.tocar("bateria", b + c0 + s, 1, GANZA, 58 if s % 4 == 0 else 40)
            if quem:
                for s in ((0, 6, 12) if c0 % 32 == 0 else (4, 10)): t.tocar("bateria", b + c0 + s, 1, ARO, 66)
                for s in (0, 6, 8, 14): t.tocar("bateria", b + c0 + s, 1, BUMBO, 58)
        if mel: t.cantar(quem, b, mel, 80, acordes=ac)
        elif quem: t.cantar("vibra", b, t.improviso(ac, {9, 11, 1, 2, 4, 6, 8}, 74, .3), 76)
    ultimo(t, fim, "Amaj9", ["violao"], 60)
    return t.gravar("rio", "Barco devagar", {"baixo": (32, -21, 0, 0, ""), "bateria": (-1, -30, 0, .15, ""), "violao": (24, -23, .2, .2, ""), "gaita": (22, -24, -.15, .3, "eco"), "vibra": (11, -24, -.2, .3, "eco")})


def shibuya():
    """Faixa de pedestres. Marimba em repetição e batida eletrônica leve, na pressa do cruzamento."""
    t = Trilha(120, semente=11)
    A = "Fmaj9 | Gadd9 | Am9 | Em7 | Fmaj9 | G9sus | Cmaj9 | Cmaj9"
    B = "Dm9 | G13 | Em7 | Am9 | Dm9 | G9sus | Cmaj9 | Cmaj9"
    a = "r4 E5.4 G5.4 A5.4 | B5.8 D5.8 | r4 C5.4 E5.4 B5.4 | G5.12 r4 | A5.6 G5.2 E5.4 C5.4 | D5.8 F5.4 A5.4 | G5.16 | r16"
    c = "A5.6 F5.2 E5.8 | B5.6 A5.2 E5.8 | G5.6 D5.2 B4.8 | C5.4 E5.4 B5.8 | A5.4 F5.4 C6.8 | A5.6 F5.2 D5.8 | E5.4 G5.12 | r16"
    secoes, fim = forma(t, [("Fmaj9 | Gadd9 | Am9 | Em7", None, 0), (A, a, 1), (A, a, 2), (B, c, 3), (A, a, 2), (B, c, 3), ("Fmaj9 | G9sus | Cmaj9 | Cmaj9", None, 0)])
    for b, ac, mel, nivel, _ in secoes:
        for p, d, raiz, voz, _ in ac:
            for s, i in enumerate((0, 2, 1, 3, 0, 2, 3, 1, 0, 3, 2, 1, 3, 0, 2, 3)):
                if s % 4 != 1 or nivel > 1: t.tocar("marimba", b + p + s, 1.4, voz[i], 78 if s % 3 == 0 else 54, .003)
            if nivel:
                for s in (0, 3, 6, 10, 12): t.tocar("baixo", b + p + s, 1.8, raiz + 12 if s in (6, 12) and raiz < 36 else raiz, 90)
            if nivel >= 2:
                for x in voz: t.tocar("fundo", b + p, 15.6, x, 54)
        for c0 in range(0, sum(a[1] for a in ac), 16):
            for s in range(2, 16, 4): t.tocar("bateria", b + c0 + s, 1, CHIMBAL, 62)
            if nivel:
                for s in ((0, 4, 8, 12) if nivel == 3 else (0, 10)): t.tocar("bateria", b + c0 + s, 1, BUMBO, 88)
                for s in (4, 12): t.tocar("bateria", b + c0 + s, 1, 39, 76)
        if mel: t.cantar("sininho", b, mel, 80, acordes=ac), nivel > 1 and t.cantar("sinte", b, mel, 70, -1)
    ultimo(t, fim, "Cmaj9", ["marimba"], 60)
    return t.gravar("shibuya", "Faixa de pedestres", {"baixo": (38, -21, 0, 0, ""), "bateria": (-26, -26, 0, .08, ""), "marimba": (12, -23, .15, .2, "eco"), "fundo": (89, -29, 0, .3, ""),
                    "sininho": (11, -23, -.1, .3, "eco"), "sinte": (80, -34, .2, .3, "coro")})


def mar():
    """Passagem de nível. Guitarra limpa e violão, tarde de vento na praia."""
    t = Trilha(104, suingue=.06, semente=12)
    A = "Emaj9 | G#m7 | Amaj9 | B9sus | Emaj9 | C#m9 | F#m9 | B13"
    B = "Amaj9 | B13 | G#m7 | C#m9 | F#m9 | B9sus | Emaj9 | Emaj9"
    a = "r4 G#4.4 B4.4 E5.4 | D#5.6 B4.2 F#4.8 | r4 C#5.4 E5.4 G#5.4 | F#5.8 E5.4 C#5.4 | D#5.6 E5.2 B4.8 | r4 G#4.4 C#5.4 D#5.4 | E5.6 C#5.2 A4.8 | B4.12 r4"
    c = "E5.4 C#5.4 G#5.8 | F#5.6 D#5.2 C#5.8 | B4.4 D#5.4 F#5.8 | E5.6 D#5.2 G#4.8 | A4.4 C#5.4 E5.4 G#5.4 | F#5.12 E5.4 | E5.16 | r16"
    secoes, fim = forma(t, [("Emaj9 | Amaj9 | Emaj9 | B9sus", None, 0), (A, a, 1), (B, c, 2), (A, a, 1), (B, c, 2), ("Amaj9 | B9sus | Emaj9 | B9sus", None, 0)])
    for b, ac, mel, nivel, _ in secoes:
        for p, d, raiz, voz, _ in ac:
            for s, f in ((0, 74), (4, 56), (6, 64), (10, 66), (12, 52), (14, 60)):          # batida de violão, para baixo e para cima
                for i, x in enumerate(voz if s % 4 == 0 else voz[::-1]): t.tocar("violao", b + p + s + i * .13, 2.2, x, f, .004)
            t.tocar("baixo", b + p, 5, raiz, 88), t.tocar("baixo", b + p + 6, 1.6, raiz, 72), t.tocar("baixo", b + p + 8, 6, raiz + 7, 80)
            if nivel == 2:
                for x in voz: t.tocar("orgao", b + p, 15.6, x, 50)
        for c0 in range(0, sum(a[1] for a in ac), 16):
            for s in range(0, 16, 2): t.tocar("bateria", b + c0 + s, 1, GANZA if nivel < 2 else CHIMBAL, 56 if s % 4 == 0 else 42)
            if nivel:
                for s in (0, 8, 10): t.tocar("bateria", b + c0 + s, 1, BUMBO, 84)
                for s in (4, 12): t.tocar("bateria", b + c0 + s, 1, CAIXA if nivel == 2 else ARO, 74)
        if mel: t.cantar("guitarra", b, mel, 86, acordes=ac), nivel == 2 and t.cantar("assobio", b, mel, 62)
    ultimo(t, fim, "Emaj9", ["violao"], 60)
    return t.gravar("mar", "Passagem de nível", {"baixo": (33, -21, 0, 0, ""), "bateria": (-1, -27, 0, .12, ""), "violao": (25, -25, .3, .15, ""), "orgao": (17, -33, 0, .3, "coro"),
                    "guitarra": (27, -22, -.15, .28, "coro eco"), "assobio": (78, -33, .1, .4, "")})


def noite():
    """Luzes na água. Piano e cordas ao fundo, para os passeios depois que escurece."""
    t = Trilha(66, semente=13)
    A = "Gbmaj9 | Ab9sus | Fm7 | Bbm9 | Ebm9 | Ab13 | Dbmaj9 | Dbmaj9"
    B = "Bbm9 | Fm7 | Gbmaj9 | Dbmaj9 | Ebm9 | Fm7 | Gbmaj9 | Ab9sus"
    a = "r4 Ab5.4 F5.4 Db5.4 | Eb5.6 Gb5.2 Db5.8 | C5.6 Eb5.2 Ab5.8 | F5.6 Db5.2 C5.8 | Bb4.4 Db5.4 F5.4 Gb5.4 | F5.6 Eb5.2 C5.8 | Ab4.12 r4 | r16"
    c = "Db6.6 C6.2 Ab5.8 | Eb5.6 F5.2 Ab5.8 | Bb5.6 Ab5.2 F5.8 | C6.4 Ab5.4 F5.8 | Gb5.4 F5.4 Db5.8 | C5.4 Eb5.4 Ab5.8 | Ab5.6 F5.2 Db5.8 | Eb5.16"
    secoes, fim = forma(t, [(A, a, 0), (B, c, 1), (A, a, 1)])
    for b, ac, mel, nivel, _ in secoes:
        for p, d, raiz, voz, _ in ac:
            for s, x in ((0, raiz + 12), (2, raiz + 19), (4, voz[0]), (6, voz[1]), (8, voz[2]), (10, voz[1]), (12, voz[3]), (14, voz[1])): t.tocar("piano", b + p + s, 15 - s, x, 54 if s else 66, .014)
            for x in voz: t.tocar("fundo", b + p, 15.7, x, 52)
            if nivel: t.tocar("celo", b + p, 15.5, raiz + 12, 60)
        t.cantar("canto", b, mel, 80, acordes=ac)
    ultimo(t, fim, "Dbmaj9", ["piano", "fundo"], 54, None)
    return t.gravar("noite", "Luzes na água", {"piano": (0, -25, .1, .3, ""), "canto": (0, -22, -.05, .35, "eco"), "fundo": (89, -31, 0, .4, "coro"), "celo": (42, -31, .2, .4, "")}, cauda=3.2, claro=5000, db=-20)


def festival():
    """Noite de feira. Matsuri-bayashi: flauta de bambu, shamisen, tambores e o prato de mão (atarigane)."""
    t = Trilha(126, suingue=.22, semente=14)
    a = "A5.2 A5.2 G5.2 A5.2 C6.4 A5.4 | G5.2 A5.2 G5.2 E5.2 D5.4 E5.4 | A5.2 C6.2 D6.4 C6.2 A5.2 G5.4 | A5.12 r4 | E5.2 E5.2 G5.2 A5.2 G5.4 E5.4 | D5.2 E5.2 G5.2 E5.2 D5.4 C5.4 | D5.2 E5.2 A5.4 G5.2 E5.2 D5.4 | E5.12 r4"
    c = "E6.4 D6.2 C6.2 D6.4 A5.4 | C6.2 D6.2 C6.2 A5.2 G5.4 A5.4 | E5.2 G5.2 A5.4 C6.2 A5.2 G5.4 | A5.12 r4 | D6.4 C6.2 A5.2 C6.4 G5.4 | A5.2 G5.2 E5.2 G5.2 E5.4 D5.4 | E5.2 G5.2 E5.2 D5.2 C5.4 D5.4 | A4.12 r4"
    ma, mc, solo = t.melodia(a), t.melodia(c), None
    b = 0
    for compassos, mel in ((4, solo), (8, ma), (8, mc), (4, solo), (8, ma), (8, mc), (2, solo)):
        for c0 in range(compassos):
            p = b + c0 * 16
            for s in range(16):                          # "tchan-tchiki": aberto no tempo, abafado no resto
                if s % 4 != 1: t.tocar("kane", p + s, 1.5 if s % 4 == 0 else .5, 81 if s % 4 == 0 else 80, 74 if s % 4 == 0 else 50)
            grave = (0, 6, 8, 14) if c0 % 2 == 0 else (0, 4, 6, 10, 12)
            for s in grave: t.tocar("taiko", p + s, 4, 41, 108 if s == 0 else 86, .008)
            for s in ((2, 3, 4, 7, 10, 11, 12, 15) if mel is None else (4, 10, 12)): t.tocar("miudo", p + s, 1, 62, 90 if s % 4 == 0 else 66)
        for s, d, n in mel or ():
            t.tocar("flauta", b + s, d * .93, n, 90)
            if d >= 4: t.tocar("flauta", b + s - .3, .32, n + (3 if n % 12 in (9, 4) else 2), 72)
            t.tocar("shamisen", b + s, d * .8, n - 12, 84)
            if d >= 4: t.tocar("shamisen", b + s + 2, 1.6, 57 if n % 12 in (9, 4, 0) else 55, 62)
        b += compassos * 16
    t.tocar("taiko", b, 8, 41, 118), t.tocar("kane", b, 4, 81, 80)
    return t.gravar("festival", "Noite de feira", {"kane": (-1, -31, .4, .2, ""), "taiko": (116, -20, 0, .25, ""), "miudo": (117, -28, -.3, .2, ""), "flauta": (72, -23, -.1, .3, ""), "shamisen": (106, -25, .2, .18, "")}, cauda=1.8)


MUSICAS = {f.__name__: f for f in (rua, oficina, casa, parque, santuario, rio, shibuya, mar, noite, festival)}


def fazer(nome):
    return MUSICAS[nome]()


if __name__ == "__main__":
    with ProcessPoolExecutor(4) as fila:
        for linha in fila.map(fazer, sys.argv[1:] or MUSICAS):
            print(linha, flush=True)
