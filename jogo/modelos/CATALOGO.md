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
