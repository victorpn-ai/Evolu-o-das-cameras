# Ficha técnica (`dados/fichas.json`)

Um objeto por câmera, com a chave igual ao `id` de `dados/cameras.json`. O `construir.py` recusa fichas com `id` inexistente.

| Campo | O que é |
|---|---|
| `mp` | Megapixels efetivos |
| `af` | Sistema de foco automático, em texto curto |
| `iso` | Faixa de ISO nativa, ex. `"100–51.200"` |
| `vid` | Vídeo máximo, ex. `"4K 60p (corte)"` ou `"Não grava vídeo"` |
| `ibis` | Stops de estabilização no corpo (`0` = não tem) |
| `g` | Peso em gramas, com bateria e cartão |
| `fps` | Rajada máxima, começando pelo número, ex. `"30 (10 mecânico)"` |
| `msrp` | Preço de lançamento do corpo nos EUA, em US$ |
| `ved` | Vedação contra poeira e respingos (`true`/`false`; ausente = não sabemos) |
| `ac` | `true` quando o dado ainda precisa de conferência |
| `src` | Link da página onde os números foram conferidos |

Sem `src`, os números vêm das especificações publicadas pelo fabricante no lançamento, compiladas à mão: confira antes de comprar.

**Nova no Brasil** é estimada no site: `msrp × câmbio × 1,45` (constante `IMPN` em `src/js/16-ficha.js`).

O comparador (`src/js/16-ficha.js`) aceita até 6 câmeras (`CMPMAX`) e tem link direto: `#c=a7iv,r6ii,nz6iii`.
