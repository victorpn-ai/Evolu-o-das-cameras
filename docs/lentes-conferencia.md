# Conferência independente dos dados de lentes

Branch `lentes-conferencia`. A conferência parou no limite de uso (erro 429) depois de 10 das 41 lentes previstas. Cada linha abaixo foi comparada com páginas que abri nesta sessão. As buscas devolvem só URLs, sem trechos: cada lente exige 1 a 2 `WebFetch`.

## Conferidas (10 lentes)

| Lente | Campo | Antes | Depois | Fonte | Status |
|---|---|---|---|---|---|
| EF 28-135 f/3.5-5.6 IS USM | `peso_g` | 540 | 540 | Canon Ásia e Canon EUA: 540 g (o 549 g do Canon Museum não foi aberto) | confirmado |
| idem | filtro, foco mín., `ab_min`, lâminas, construção, `vedada` | 72 / 0,5 / 36 / 6 / 16 em 12 / não | igual | Canon Ásia ("22~36", 6 lâminas, sem vedação) e Canon EUA | confirmado |
| EF 100 f/2.8 Macro USM | `peso_g` | 600 | 600 | Canon Europe e Wikipedia: 600 g (o 580 g não apareceu) | confirmado |
| idem | filtro, foco mín., `ab_min`, lâminas, construção | 58 / 0,31 / 32 / 8 / 12 em 8 | igual | Canon Europe e Wikipedia | confirmado |
| EF 100-400 L IS II USM | `peso_g` (sem colar) | 1570 | 1570 | Canon Europe traz só "1640 com colar"; o Canon Museum traz 1.570 g sem dizer se há colar | não confirmado (legenda "sem colar") |
| idem | `dica_usada` | atribuía 1.570 g (sem colar) à Canon Europe | cita 1.640 g (Europe, com colar) e 1.570 g (Museum, adotado) | Canon Europe, Canon Museum | corrigido |
| idem | filtro, foco mín., `ab_min`, lâminas, construção, ano | 77 / 0,98 / 40 / 9 / 21 em 16 / 2014 | igual | Canon Europe (f/32-38, 40 a 1/3 de stop), Canon Museum (dez/2014) | confirmado |
| EF 8-15 f/4L Fisheye USM | `vedada` | true | true | Canon Europe ("Dust/Moisture Resistance: Yes") e Canon Museum ("dust-proof and drip-proof"); a PetaPixel diverge, segundo a dica da lente | confirmado |
| idem | peso, foco mín., `ab_min`, lâminas, construção, ano | 540 / 0,15 / 22 / 7 / 14 em 11 / 2011 | igual | Canon Europe e Canon Museum (jul/2011) | confirmado |
| TS-E 24 f/3.5L II | `vedada` | null | **false** | Canon Ásia ("Anti-dust and Moisture: Not Supported") e The Digital Picture (sem vedação); a Canon Europe tem o título "Dust/moisture resistance" sem valor | corrigido |
| idem | peso, filtro, foco mín., `ab_min`, lâminas, construção, ano | 780 / 82 / 0,21 / 22 / 8 / 16 em 11 / 2009 | igual | Canon Europe, Canon Ásia, The Digital Picture | confirmado |
| EF 50 f/1.4 USM | `ab_min` | 22 | 22 | Canon Europe (f/22; 290 g, 58 mm, 0,45 m, 8 lâminas, 7 em 6). Essa página já constava em `fontes`: sem 2ª fonte | confirmado (só ficha oficial) |
| EF 85 f/1.8 USM | `ab_min` | 22 | 22 | Canon Europe (f/22; 425 g, 58 mm, 0,85 m, 8 lâminas, 9 em 7), fora de `fontes` | confirmado |
| EF 24-70 f/2.8L USM | `ab_min` | 22 | 22 | Canon Ásia e Imaging Resource (f/22; 950 g, 8 lâminas, 16 em 13; vedada) | confirmado |
| EF 50 f/1.8 STM | `ab_min` | 22 | 22 | Canon Europe (f/22 com passos de 1/3 de stop; 160 g, 49 mm, 0,35 m, 7 lâminas, 6 em 5): só ficha oficial | confirmado (só ficha oficial) |
| FD 50 f/1.4 S.S.C. | `peso_g` | 305 | 305 | Tabela "FD lens info" (web.mit.edu/dennis): 305 g, rosca 55, f/16, 0,45 m | confirmado |

Também alterado, sem mudar valor: na EF 28-135, a `dica_usada` e a lista `fontes` passaram a citar a Canon EUA. Na TS-E 24 foi acrescentada a fonte The Digital Picture. A `confianca` não foi alterada em nenhuma lente.

**Total: conferidas 10 lentes (16 linhas acima); corrigidas 2 (TS-E 24: `vedada`; EF 100-400: texto da dica); não confirmadas 1 (EF 100-400: 1.570 g como peso sem colar).**

## Pendentes por limite de uso (31 lentes, nada alterado)

- Nikon (8): AF-S VR Micro 105 (peso 790 × 720); AF-S 70-200 VR II (elementos/grupos); Series E 50/1.8 (pesos preta e prateada); AF-S 85/1.8G (ano); AF-S 200-500 (colar); AF-S 24-70 G (vedada); `ano_fim` do Ai-S 85/1.4 e do AF 80-200/2.8D (os dois estão `null`; o resumo do 80-200 cita "produção até 2020" só segundo Ken Rockwell).
- Outras marcas (6): Sony FE 35/1.8; Panasonic Lumix G 20/1.7 II; Pentax DA 35/2.4; smc Pentax DA 18-55 WR; Minolta AF 50/1.7; Sony E 18-55 OSS. Aqui o `kit_com` nex5/nex7 **não foi verificado**: `cameras.json` não traz dados de kit. Mantido; se não for confirmado, remover.
- Médio formato, Leica e vintage (11): Hasselblad Planar CF 80; XCD 45; Pentax 67 105/2.4; Leica Elmar 50; Summicron-M 50; Nokton 40; Super-Takumar 50/1.4; Pancolar 50/1.8; Industar-22; Jupiter-8; Jupiter-9.
- Amostra da Parte B ainda sem conferir (6): af-nikkor-50-f18d, fuji-xc-15-45-f35-56-ois-pz, nikkor-ai-s-28-f28, pentax-645-fa-macro-120-f4, sigma-30-f14-dc-dn-e, sony-fe-50-f18. A amostra completa (70 lentes `alta`, posições 1, 8, 15, 22, 29, 36, 43, 50, 57, 64) também inclui ef-100-400, ef-50-f14-usm, ef-85-f18-usm (conferidas acima) e hasselblad-xcd-45-f35 (pendente).

## Parte C: lógica (`ferramentas/conferir_lentes_logica.py`)

O script confere ano × encaixe, cobertura × encaixe, peso e rosca, aberturas, nome × campos, texto × campos e `kit_com` × `cameras.json`. Resultado nas 106 lentes: **1 erro, 5 avisos**. Não há cobertura, peso, rosca ou `ab_max_tele` incoerentes.

- Erro, não corrigido: `olympus-zuiko-auto-s-50-f14-om` tem ano 1971, anterior ao encaixe OM (a Olympus M-1/OM-1 saiu em 1972, de memória: não verifiquei). O resumo atribui 1971 à AllPhotoLenses como "primeiro ano de produção". Vale checar.
- Suspeita sem prova: `helios-44-2-58-f2-m42` tem ano 1950 e `confianca: alta`. A família Helios-44 vem do Biotar, e o 44-2 pode ser variante posterior. Não verificado.
- Avisos (o resumo cita só o peso de outra versão): Summicron-M 50 (195 g × 240 g), Minolta AF 50/1.7 (174 g × 182 g), Pancolar (230 g × 220 g), Jupiter-9 (318 g × 360 g). O `voigtlander-color-skopar-21-f4-m` tem "8 elementos em 5 ou 6 grupos (as fontes divergem)" no campo `construcao`: melhor `null` ou o valor oficial.
