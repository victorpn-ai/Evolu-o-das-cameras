# Luz e materiais do Sensō-ji

**Regra: mudou de lugar, tirou ou pôs parede, telhado, coluna, balcão ou lâmpada do salão ou do portão, rode `ferramentas/templo/gravar.sh` de novo.** Leva uns 2 minutos.

Precisa de `pip install numpy pillow embreex trimesh` e do Playwright com Chromium.

| Arquivo | Faz |
|---|---|
| `texturas.py` | baixa seis texturas CC0 do Poly Haven e as deixa neutras: a cor continua a de `jogo/passeios/sensoji.js` |
| `exportar.js` | monta o templo como no jogo, sem gente, e entrega triângulos, cores, lâmpadas, céu e sol |
| `gravar.py` | lança os raios e grava as caixas de pontos em `jogo/luz/templo-*.webp` |

Por que caixas de pontos, e não uma imagem por peça como na casa: o templo tem centenas de milhares de triângulos e gente andando. Lendo a luz pelo lugar, ela vale para tudo, até para quem passa, e não pede uma segunda coordenada em cada peça.

- `patio`: só quanto do céu cada canto enxerga. Vale de manhã, à tarde e à noite, porque o sol continua ao vivo.
- `salao` e `portao`: a luz em cor, uma de dia e outra de noite. A tarde usa a do dia.
- As lâmpadas gravadas estão na lista `gravadas`, em `jogo/passeios/templo.js`; elas não existem ao vivo.

## Guardiões Niō do portão
`nio.mjs` prepara os dois modelos do museu (espelha, reduz, pinta) e grava `jogo/modelos/rua/nio-a.glb` e `nio-un.glb`. Uso: `node nio.mjs <pasta com a/ e un/ baixados> <pasta de saída>`. Fonte e licença em `jogo/modelos/rua/CREDITOS.md`.

## Volta do templo (layout em volumes)
`jogo/passeios/volta-do-sensoji.js` só é montado com `esboco: true` na situação do passeio: é a proposta de layout atrás do salão e a leste do portão, à espera do ok. No jogo normal nada disso aparece.
