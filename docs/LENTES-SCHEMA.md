# Dados das lentes — formato e regras

Os dados ficam em `dados/lentes/*.json` (um arquivo por grupo; arquivos que começam com `_` são ignorados no site). Cada arquivo é uma **lista** de objetos. O `construir.py` junta todos em `DADOS.lentes` e **recusa o build** se houver erro. Valide enquanto trabalha:

```
python3 ferramentas/validar_lentes.py dados/lentes/seu-arquivo.json
```

Exemplo de formato: `dados/lentes/_exemplo.json` (não é dado real; confira tudo antes de reaproveitar qualquer valor).

## Campos obrigatórios (todos devem existir; use `null` quando não se aplica ou não se sabe)
| Campo | Tipo / valores | Observação |
|---|---|---|
| `id` | texto `^[a-z0-9][a-z0-9-]{2,48}$`, único em todos os arquivos | ex.: `ef-50-f18-ii`, `nikkor-ai-s-105-f25` |
| `nome` | texto | nome completo e oficial, como a fabricante grafa (ex.: "Canon EF 50mm f/1.8 II") |
| `marca` | texto | fabricante da lente (Canon, Nikon, Sigma, Tamron, Zeiss, Helios…) |
| `encaixe` | um nome canônico (lista abaixo) | uma entrada por **versão de encaixe** (a mesma lente em dois encaixes = duas entradas, ids diferentes) |
| `tipo` | `"fixa"` ou `"zoom"` | |
| `focal_min`, `focal_max` | número (mm **reais**, não equivalentes) | fixa: iguais |
| `ab_max` | número | abertura máxima **na ponta larga** (f/1.8 → `1.8`) |
| `ab_max_tele` | número | abertura máxima **na ponta tele**; fixa e zoom de abertura constante: igual a `ab_max` |
| `ab_min` | número | abertura mais fechada (ex.: 22) |
| `cobertura` | `full frame`, `APS-C`, `APS-H`, `Micro 4/3`, `Four Thirds`, `1 polegada`, `médio formato 645`, `médio formato 6x6`, `médio formato 6x7`, `médio formato 44x33`, `meio-quadro` | círculo de imagem para o qual a lente foi projetada |
| `ano` | inteiro | lançamento (da versão listada) |
| `ano_fim` | inteiro ou `null` | fim de produção, se conhecido |
| `peso_g` | inteiro | gramas (sem tampas) |
| `filtro_mm` | inteiro ou `null` | rosca do filtro; `null` se não tem |
| `dist_min_foco_m` | número | distância mínima de foco em metros |
| `foco` | `"manual"`, `"motor no corpo"`, `"motor na lente"` | |
| `motor` | texto ou `null` | tecnologia (USM anel, USM micro, STM, AF-S/SWM, HSM, micromotor, parafuso no corpo…) |
| `estabilizacao` | texto ou `null` | ex.: "IS, 4 stops (CIPA)", "VR II, 4 stops" |
| `lamelas` | inteiro ou `null` | lâminas do diafragma |
| `construcao` | texto ou `null` | ex.: "6 elementos em 5 grupos" |
| `vedada` | `true`, `false` ou `null` | vedação contra poeira e umidade |
| `uso` | lista de 1–5 itens de: `retrato, paisagem, rua, esporte, vida-selvagem, casamento, viagem, arquitetura, macro, astrofotografia, video, produto, baixa-luz, uso-geral, documental` | |
| `resumo` | texto 80–520 caracteres, pt-BR | informativo e neutro, sem adjetivos de marketing |
| `pontos_fortes` | lista de 2–5 textos curtos | |
| `pontos_fracos` | lista de 1–5 textos curtos | seja honesto |
| `dica_usada` | texto | o que checar ao **comprar usada**, específico do modelo quando houver (problemas conhecidos, versão a preferir) |
| `preco` | objeto (abaixo) | |
| `fontes` | lista de ≥2 `{ "t": "título", "u": "https://..." }` | só URLs que você realmente abriu ou viu em resultado de busca |
| `confianca` | `"alta"` (especificações conferidas em ≥2 fontes independentes) ou `"media"` | |

### `preco`
```
"preco": { "usd": [mín, máx],            // faixa típica de lente USADA em bom estado, em US$, mercado internacional (eBay vendidos, KEH, MPB…)
           "ref": "de onde vem a faixa",
           "data": "AAAA-MM",
           "vistos": [ { "m": "br"|"jp"|"us", "min": n, "max": n,   // na moeda local: R$, ¥ ou US$
                         "fonte": "Mercado Livre", "url": "https://...", "data": "AAAA-MM-DD", "obs": "opcional" } ] }
```
`vistos` é opcional (pode ser `[]`) e só aceita preços **realmente vistos** em anúncio ou loja, com link e data de quando foram vistos. O site mostra o selo "✓ visto" só quando existe preço visto no mercado.

## Campos opcionais
`especial` (`macro`, `olho-de-peixe`, `tilt-shift`, `panqueca`, `catadioptrica`, `soft-focus`), `wiki` (título exato do artigo na Wikipédia em inglês, ou `null`; usado para buscar a foto), `kit_com` (ids de câmeras de `dados/cameras.json` com que a lente foi vendida em kit), `carater` (avaliações editoriais 1–5 ou `null`: `nitidez_aberta`, `vinheta_aberta` [5 = vinheta forte], `bokeh`, `aberracao_cromatica` [5 = muita], `flare`; mais `distorcao` em texto e `fontes` em texto — **só preencha com consenso de ≥2 testes/revisões**), `curiosidade`, `substitui` / `substituida_por` (nomes ou ids), `notas_adaptacao` (ex.: "no Sony E perde o foco automático").

## Encaixes canônicos (use exatamente estes nomes)
Canon EF · Canon EF-S · Canon RF · Canon RF-S · Canon EF-M · Canon FD · Canon FL · M39 (rosca) · Nikon F · Nikon Z · Nikon 1 (CX) · Sony E · Sony A (Minolta) · Minolta SR/MD · Leica M · Leica L · Leica R · Pentax K · Pentax Q · Micro Four Thirds · Four Thirds · Olympus OM · M42 (rosca) · Contax/Yashica C/Y · Fujifilm X · Fujifilm GF · Hasselblad V · Hasselblad H · Hasselblad XCD · Mamiya 645 · Mamiya RB · Mamiya RZ · Pentax 67 · Pentax 645 · Canon R · Nikon S · Olympus Pen F · Contax G · Contax N · Contax 645 · Leica S · Bronica ETR · Bronica SQ · Bronica GS · Mamiya 6 · Mamiya 7 · Mamiya TLR (C) · Rollei SL66 · Rollei 6000 · Pentacon Six (baioneta) · Hasselblad 1600F

(Sony FE usa `Sony E`; Nikon AF, AF-D, AF-S e AI/AI-S usam `Nikon F`; Canon EF-S só em câmeras APS-C.)

## Regras de qualidade (valem mais que a quantidade)
1. **Nunca invente dado.** Se não achar em fonte confiável, use `null` (ou deixe a lente de fora). Prefira fonte oficial da fabricante para as especificações (peso, rosca, distância mínima, construção, lâminas, ano) e confira com uma segunda fonte (Wikipédia, Photozone, LensTip, DPReview, Lensrentals, manuais). Se duas fontes discordam, use a oficial e diga na dica ou no resumo quando houver ambiguidade (versões diferentes de uma mesma lente são classificadas como lentes distintas).
2. Cada lente é **uma versão específica** (ex.: "Canon EF 50mm f/1.8 II", não "50mm f/1.8"). Versões diferentes têm peso, ano e construção diferentes.
3. Preços: faixa realista de lente **usada** em bom estado; não use preço de lente nova nem de anúncio absurdo. Preço visto = com link e data reais.
4. Texto em português do Brasil, neutro, útil para decidir uma compra. Sem copiar texto de terceiros (reescreva com suas palavras).
5. Variedade: primes e zooms, vintage manuais e modernas AF, kit e profissional, baratas e caras, marcas originais e terceiras (Sigma, Tamron, Tokina, Samyang/Rokinon, Voigtländer, Zeiss), e focais de 8 a 600 mm.

# Guia de lentes — `dados/guia_lentes.json`
```
{ "secoes": [ { "id": "focal", "titulo": "...", "resumo": "uma frase", "corpo": ["parágrafo", "..."],
                "formula": "texto opcional, ex.: ângulo de visão = 2·atan(largura do sensor / (2·focal))",
                "dica": "opcional", "ver_tambem": ["id de outra seção"] } ],
  "glossario": [ { "termo": "USM", "def": "..." } ],
  "checklist_usada": [ { "item": "Fungo", "como": "como verificar", "gravidade": "alta|media|baixa" } ],
  "usos": [ { "uso": "retrato", "focais_ff": "85–135 mm (equivalente em full frame)", "abertura": "f/1.4–f/2.8", "dica": "..." } ],
  "sensores": [ { "id": "ff", "nome": "Full frame", "w": 36, "h": 24, "crop": 1.0 } ],   // tamanhos reais em mm e fator de corte (APS-C Canon 1,6 e demais 1,5; Micro 4/3 2,0; 1″ 2,7; médio formato 44×33 0,79; 645 0,62; 6×6 0,55 …)
  "fontes": [ { "t": "...", "u": "https://..." } ] }
```
Texto simples (sem HTML); parágrafos curtos. `sensores` serve às calculadoras (campo de visão, equivalência, profundidade de campo).
