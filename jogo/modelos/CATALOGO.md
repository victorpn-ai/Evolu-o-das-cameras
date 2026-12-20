# Catálogo de modelos de câmera

Todos os modelos 3D do jogo, de onde vieram e como foram avaliados no
[checklist de qualidade](../CHECKLIST-MESHY.md). Para pôr um modelo na loja, veja `../modelos.js`.

Situação: **aprovado** (passou em todos os itens obrigatórios), **provisório** (está no jogo, mas falhou em
algum item ou foi feito com uma foto só) ou **reprovado** (não vai para o jogo).

| Câmera | Arquivo | Fotos usadas | Modo no Meshy | Tarefa no Meshy | Créditos | Tamanho | Situação |
|---|---|---|---|---|---|---|---|
| Canon A-1 | `a1.glb` | frente, trás e cima da mesma unidade: [Kamerastore](https://kamerastore.com/en-gb/products/canon-a-1-canon-fd-t162523) | multi-imagem, 3 fotos | 01a28f2e-aad9-76da-861b-e4b091814789 | 30 | 18 MB | aprovado |
| Canon EOS 3000N | `eos3000n.glb` | frente, trás e cima, corpo sem alça: fotos da câmera do Victor (19/12) | multi-imagem, 3 fotos | 01a28f52-3c3f-75a0-9fcf-91b3e14b5864 | 30 | 9 MB | aprovado (só corpo, com tampa) |
| Canon EOS 40D | `eos40d.glb` | frente, trás e cima, corpo sem alça: [Kamerastore](https://kamerastore.com/en-gb/products/canon-eos-40d-canon-ef-s-t163415) | multi-imagem, 3 fotos | 01a28f4a-ad0f-744c-9c08-c253fa64c4e4 | 30 | 20 MB | aprovado (só corpo, com tampa) |
| Canon Sure Shot 80 Tele | `sureshot80.glb` | frente e trás: [Retrospekt](https://retrospekt.com) (RC-VR-1051) | multi-imagem, 2 fotos | 01a28f48-120c-737f-b1a5-8eb50fb034f0 | 30 | 7,8 MB | aprovado |
| Canon New F-1 | `nf1.glb` | frente, trás e cima da mesma unidade, corpo com tampa: [Kamerastore](https://kamerastore.com/en-gb/products/canon-new-f-1-canon-fd-t161665) | multi-imagem, 3 fotos | 01a293c5-4798-7089-98c1-90d9b1d88983 | 30 | 14 MB | aprovado (só corpo, com tampa) |
| Nikon F3 (unidade F3P) | `nf3.glb` | frente, trás e cima da mesma unidade, corpo com tampa: [Kamerastore](https://kamerastore.com/en-gb/products/nikon-f3p-nikon-f-t156338) | multi-imagem, 3 fotos | 01a293c5-53ff-75b2-abca-0ee592b84e06 | 30 | 14 MB | aprovado (só corpo, com tampa) |
| Leica M3 | `leicam3.glb` | frente, trás e cima da mesma unidade, corpo com tampa: [Kamerastore](https://kamerastore.com/en-gb/products/leica-m3-silver-igemo-10150-leica-m-t126208) | multi-imagem, 3 fotos | 01a293c5-613d-7460-aa6b-5ed21f0a5a2c | 30 | 14 MB | aprovado (só corpo, com tampa) |
| Rolleiflex 2.8F | `r28f.glb` | frente, trás e os dois lados da mesma unidade: [Kamerastore](https://kamerastore.com/en-gb/products/rollei-rolleiflex-2-8f-k7f-tlr-t163533) | multi-imagem, 4 fotos | 01a293c5-6e24-71ea-8814-d5ff791c2e9b | 30 | 18 MB | aprovado (letreiro ROLLEIFLEX um pouco borrado) |
| Mamiya 645 | `m645.glb` | frente, 3/4 e trás da mesma unidade, em pé, com tampa: [Kamerastore](https://kamerastore.com/en-gb/products/mamiya-m645-mamiya-645-t164304) | multi-imagem, 3 fotos | 01a293d0-1edb-7656-8739-586b98fc0169 | 30 | 25 MB | aprovado (só corpo, com tampa) |
| Nikon Z 6 (com 24-70mm f/4) | `nz6.glb` | modelo pronto da comunidade do Meshy, licença CC0 ([post](https://www.meshy.ai/posts/nikon-z6-mirrorless-camera-24-70mm-lens-3d-model-01a16a5f-53cd-71e7-bbe8-a9ec423e4a68)), baixado pelo Victor | comunidade (Meshy 7.1) | 01a16a59-6cb8-735b-8959-e64405690854 | 0 | 7 MB | aprovado (com lente) |

## Avaliação da primeira leva (19/12/2026)

Feita com uma foto de frente só, então o Meshy teve que inventar a traseira e o topo.

- **Todas:** o visor / capô do prisma saiu distorcido (falha em item obrigatório). A traseira é inventada.
  Logos da frente legíveis. Reflexos "pintados" na lente e no corpo (a textura simplificada do jogo atenua).
- **EOS 3000N:** o prata ficou muito claro e liso; a foto de referência é da versão com data (DATE).
- **Sure Shot 80 Tele:** a foto é da versão japonesa (Autoboy BF80), com o nome diferente na frente.

Próximo passo: refazer as quatro no modo multi-imagem com fotos de frente, trás e lado da mesma unidade.

## Segunda leva (19/12/2026), multi-imagem

- **A-1 e Sure Shot 80 Tele:** prisma e formato corretos, marcações legíveis. Entraram no jogo.
- **EOS 40D:** a primeira tentativa (unidade com alça, tarefa 01a28f2e-c8cd-70bd-969c-a5365b639e92) saiu
  deformada porque o Meshy modelou a alça. Refeita com outra unidade sem alça: ficou boa.
- **EOS 3000N:** a tentativa multi-imagem (tarefa 01a28f2e-bc51-7131-a70e-b15741f54c3e) também modelou a alça
  e foi **reprovada**. Todas as fotos achadas na internet têm alça. Refeita com fotos que o Victor tirou da
  câmera dele (fundo branco, sem alça): ficou boa.
- **Lição:** foto com alça, lente com tampa solta ou mão segurando estraga o modelo. Use corpo sem alça.

Total gasto até aqui: 300 créditos (4 de foto única + 6 multi-imagem). Saldo: 345.

## Compressão nova (19/12/2026)

As 4 câmeras foram recompactadas a partir do original do Meshy, sem simplificar a malha (meshopt + WebP 4K).
A versão anterior perdia 93% da geometria e era a causa dos artefatos. Teste extra: uma A-1 em qualidade
máxima (40 créditos, tarefa 01a2908e-7338-72b3-b15f-2adc71e98546) ficou mais limpa, mas ainda não entrou no
jogo. Saldo: 305 créditos.

## Terceira leva (20/12/2026), clássicas do catálogo

Fotos da Kamerastore, corpo sem alça e com tampa, enviadas como arquivo para o Meshy (multi-imagem, 30 créditos cada).

- **New F-1, Nikon F3, Leica M3 e Rolleiflex 2.8F:** formato, visor e marcações corretos; o cromado da M3 aparece com a
  luz da loja. Entraram no jogo.
- **Mamiya 645** (tarefa 01a293c5-06c5-770c-b29f-59e09ebf2c71): **reprovada**. Uma das fotos era da câmera deitada (vista de baixo)
  e o Meshy montou o corpo girado, sem o visor de prisma e com o logo ilegível. Refeita com frente, 3/4 e traseira em pé (tarefa 01a293d0-1edb-7656-8739-586b98fc0169): ficou boa, com prisma e logo legível.
- AE-1, K1000 e OM-1 ficaram para depois: antes de gastar, procurar se já existem na comunidade do Meshy.

Total desta leva: 180 créditos. Saldo: 125.

- **Nikon Z 6:** veio pronta da comunidade do Meshy (CC0, sem gastar créditos). Regra do Victor: só usar modelos da comunidade que batem exatamente com uma câmera do catálogo; se faltar a câmera, incluir no catálogo.
