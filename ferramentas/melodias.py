"""Grava as melodias de partida das estações (jogo/sons/ambiente/melodia-*.mp3), usadas por jogo/melodias.js.

Tudo é sintetizado aqui, no timbre de sino eletrônico das plataformas japonesas. As melodias que a JR usa têm dono
(e não há gravação livre delas), então cada estação toca uma canção japonesa em domínio público ou uma melodia original:
  asakusa    Hana (花), Rentarō Taki, 1900. É a canção que toca de verdade na Asakusa da linha Ginza.
  santuario  Fuji no Yama (ふじの山), canção escolar do Ministério da Educação, 1910.
  mar        Umi (海, "matsubara tōku"), canção escolar do Ministério da Educação, 1913.
  parque     Sakura Sakura, tradicional.
  shibuya e rio: originais, feitas para o jogo.

Precisa de: ffmpeg  e  pip install numpy scipy. Uso, na raiz do repositório: python3 ferramentas/melodias.py [estação ...]
"""
import sys

import numpy as np

from ambientes import SR, montar, sala, sino, solto

TOM = {n: i for i, n in enumerate("C C# D D# E F F# G G# A A# B".split())}


def nota(n): return TOM[n[:-1]] + 12 * (int(n[-1]) + 1)
def hz(n): return 440 * 2 ** ((n - 69) / 12)


# (segundos por tempo, quanto a melodia sobe em semitons, melodia "nota:tempos", acordes [(tempo, notas)])
ESTACOES = {
    "asakusa": (.37, 12, "C4:1.5 C4:.5 F4:1 F4:1 G4:.5 F4:.5 E4:.5 D4:.5 C4:2 G4:1 G4:.75 A4:.25 A#4:1 G4:1 F4:2",
                [(0, "F3 A3 C4"), (4, "A#3 D4 F4"), (6, "F3 A3 C4"), (8, "C3 G3 A#3"), (10, "C3 E3 A#3"), (12, "F3 A3 C4")]),
    "santuario": (.36, 7, "C5:2 A4:1 F4:1 E4:1.5 E4:.5 A4:1 G4:1 F4:1 E4:1 D4:1.5 C4:.5 C4:2",
                  [(0, "F3 A3 C4"), (4, "C3 G3 E4"), (8, "F3 A3 C4"), (10, "G3 B3 F4"), (12, "C3 G3 E4")]),
    "mar": (.34, 7, "C5:2 A4:1 F4:.5 A4:.5 G4:1 C5:1 A4:3 D5:2 C5:1 A4:.5 A#4:.5 G4:1 A4:1 F4:2",
            [(0, "F3 A3 C4"), (3, "F3 A3 C4"), (4, "C3 G3 A#3"), (6, "F3 A3 C4"), (9, "A#3 D4 F4"), (11, "F3 A3 C4"), (13, "C3 E3 A#3"), (15, "F3 A3 C4")]),
    "parque": (.39, 5, "A4:1 A4:1 B4:2 A4:1 A4:1 B4:2 E4:1 F4:1 B4:.5 A4:.5 F4:1 E4:2",
               [(0, "A3 E4"), (2, "E3 B3"), (4, "A3 E4"), (6, "E3 B3"), (8, "A3 E4"), (10, "F3 A3"), (12, "E3 B3 E4")]),
    "shibuya": (.22, 0, "E5:1 G5:1 C6:1 B5:1 G5:1 A5:1 F5:1 G5:1 E5:1 C5:1 D5:1 G5:1.5 C6:2",
                [(0, "C4 G4"), (4, "F4 C5"), (6, "F4 A4"), (8, "C4 E4"), (10, "G3 F4"), (12.5, "C4 E4 G4")]),
    "rio": (.27, 0, "A5:1 F#5:1 D5:1 E5:1.5 F#5:.5 A5:1 B5:1 A5:1 F#5:1 G5:.5 F#5:.5 E5:1 C#5:1 D5:1 F#5:1 A5:1 D6:2",
            [(0, "D4 A4"), (3, "C#4 A4"), (6, "G3 D4"), (9, "A3 C#4 G4"), (12, "D4 F#4")]),
}


def tecla(n, vol, dura=2.4):  # a oitava de cima e os parciais tortos dão o brilho do sino
    return vol * sino([(hz(n) * k, a, d) for k, a, d in ((1, 1, .75), (2, .4, .4), (3, .13, .22), (4.02, .1, .12))], dura, .004)


def melodia(nome):
    passo, sobe, canto, acordes = ESTACOES[nome]
    ev, t = [], .05
    for x in canto.split():
        n, d = x.split(":")
        ev.append((t, tecla(nota(n) + sobe, 1)))
        t += float(d) * passo
    for quando, notas in acordes:  # os acordes entram abertos, uma nota de cada vez
        ev += [(.05 + quando * passo + i * .05, tecla(nota(n) + sobe, .26)) for i, n in enumerate(notas.split())]
    x = sala(montar(t + 1.1, ev), .9, .28, 3200)[:int((t + 1.1) * SR)]
    solto(f"melodia-{nome}", x * np.minimum(1, (len(x) - np.arange(len(x))) / (.8 * SR)), .75)


if __name__ == "__main__":
    for n in ESTACOES:
        if not sys.argv[1:] or n in sys.argv[1:]: melodia(n)
