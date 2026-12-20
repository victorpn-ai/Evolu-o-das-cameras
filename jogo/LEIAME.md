# Kamera Mori (jogo 3D)

Loja de câmeras usadas em 3D, para jogar no navegador do computador.
Link: https://victorpn-ai.github.io/Evolu-o-das-cameras/jogo/

Fica separado do site: nada aqui passa pelo `construir.py`. O service worker do site ignora a pasta `jogo/`.

## Arquivos
- `index.html`: tela de entrada e controles.
- `jogo.js`: a loja (armários de vidro, ilha no meio, caixotes de junk, balcão, bandeirinhas, papéis, luzes) e o andar em primeira pessoa. Se o navegador não deixar travar o mouse, olha-se arrastando.
- `estoque.js`: o sorteio do estoque. Lê as câmeras (`dados/cameras.json`) e as lentes do site (`dados/lentes/*.json`), separa por seção e entrega uma peça para cada lugar da loja, com mais chance para as antigas.
- `achados.js`: nota da etiqueta, defeitos escondidos, valor de verdade e compatibilidade de montagem entre lente e câmera.
- `modelos.js`: lista dos modelos 3D (.glb), ligados à câmera do site pelo id da ficha.
- `modelos/`: onde ficam os arquivos .glb.
- `vendor/`: Three.js r187 (licença MIT em `vendor/LICENSE-three.txt`).

## Estoque sorteado
A cada visita a loja sorteia, entre as câmeras do site, o que vai em cada lugar, respeitando a seção:

| Lugar | O que vende |
|---|---|
| Armário da frente (ミラーレス MIRRORLESS) | mirrorless |
| Parede esquerda, perto da porta (レンズ LENSES) | só lentes (as 106 do site) |
| Parede esquerda, fundo (デジタル一眼 DSLR) | DSLRs |
| Fundo (レンジファインダー · 中判) | telemétricas e médio formato (TLR, Hasselblad...) |
| Parede direita (コンパクト COMPACT) | compactas de filme, digitais e instantâneas |
| Ilha, lado esquerdo (一眼レフ SLR) | SLRs de filme 35 mm |
| Ilha, lado direito (動作確認済 TESTED OK) | de tudo; a prateleira com plaquinha vermelha mostra as câmeras com modelo 3D |
| Caixotes de junk | câmeras e lentes baratas (até US$ 150), por ¥500 a ¥3,000, no estado. 5% de chance de cair uma raridade |
| Vitrine do balcão | as raridades (a partir de US$ 800) e, na prateleira de cima, lentes caras (a partir de US$ 600) |

A fileira da frente de cada armário mistura câmeras e lentes do site, e as lentes em pé no fundo também são do estoque: tudo dá para pegar e inspecionar.
Cada peça tem a sua etiqueta, com o nome, a nota em japonês (美品, 良品, 並品, ジャンク) e o preço. As etiquetas são desenhadas em poucas texturas grandes (`montarEtiquetas`).
Os caixotes de junk ficam numa bancada baixa, inclinados para o corredor, para dar para ver dentro.
Peça junk ou com marcas de uso aparece empoeirada, e lente com fungo ou névoa tem o vidro um pouco leitoso: é a pista para inspecionar.
O sorteio dá mais peso às peças antigas (antes de 1980 valem 6, até 1995 valem 4, até 2008 valem 1,5, depois 0,5 e 0,3),
então a loja tem mais câmera de filme que digital. Os armários de DSLR e mirrorless têm menos câmeras e mais lentes.

Câmera sem modelo 3D aparece com um modelo provisório da forma dela (SLR, DSLR, mirrorless, telemétrica,
compacta, médio formato ou TLR), e também dá para pegar e ver a ficha. Quando a câmera ganha um .glb em
`modelos.js`, ela aparece com o modelo 3D em qualquer lugar onde for sorteada. O preço sai da faixa
"usada hoje" do site convertida em iene. Para repetir um sorteio, abra `jogo/?semente=123`.

## Achados: estado, defeitos e inspeção
Cada peça sai do sorteio com uma nota de etiqueta (美品 Excelente, 良品 Bom, 並品 Com marcas de uso, ジャンク Junk) e,
às vezes, defeitos escondidos: fungo, névoa, obturador travado, fotômetro morto, prisma manchado, sensor sujo,
óleo nas lâminas, separação de bálsamo e outros (lista em `achados.js`). No junk quase tudo tem defeito; nas vitrines
só 16% (o vendedor deixou passar); nas raras, 6%.

Com a peça na mão, aperte **I** para inspecionar: ela vira contra a luz e, depois de um segundo e pouco, a ficha mostra
o que foi achado, o valor de verdade e o veredito (achado, preço justo ou cilada). Fungo, névoa e riscos aparecem
desenhados no vidro da lente. O preço da etiqueta varia de -15% a +20% em cima do valor de mercado.

## Lentes e compatibilidade
A ficha da lente mostra encaixe, focal, abertura e a dica de compra do site. A parte "Compatibilidade" diz se ela serve
na última câmera que você pegou (direto, com adaptador, com recorte ou não serve) e em quantas câmeras da loja ela encaixa.
A ficha da câmera diz quantas lentes da loja servem nela. As regras vêm da mesma tabela de flanges do site.
F abre a lente na aba Lentes do site.

## Comprar (carteira, sacola e caixa)
Você começa com ¥80,000 (`carteira.js`). Com a peça na mão, **C** põe na sacola (ela some da prateleira).
**Tab** mostra a sacola e as últimas compras; com a sacola aberta, o número da peça devolve ela à prateleira.
Para pagar, fique na frente do balcão do fundo, à direita, e aperte **B**. Se não der o dinheiro, o jogo avisa quanto falta.
As raridades da vitrine do balcão ficam trancadas: ao pegar, o vendedor abre a vitrine e te entrega.

Carteira, número de visitas, total gasto e compras ficam salvos no navegador (localStorage, chave `kameraMori.v1`).
A sacola não fica salva: o que não foi pago volta para a prateleira quando você sai.
Cada visita nova traz +¥5,000 (`MESADA`, provisório até dar para vender e consertar).
A ficha avisa quando você já tem aquela câmera ou lente. Para começar do zero, abra `jogo/?zerar=1`.

## Álbum da coleção e conquistas
**L** abre o álbum (`album.js`): todas as câmeras e lentes do site por seção da loja, das mais raras para as comuns,
com o progresso por nível de raridade. Peça comprada aparece acesa (com a nota e quanto você pagou), peça que você já
pegou na mão aparece meio apagada ("vista na loja") e o resto bem apagado. Filtros: tudo, só as minhas, faltam.
As 14 conquistas (primeira compra, garimpeiro, olho clínico, kit completo, lenda...) são conferidas a cada compra,
inspeção e peça vista, e ficam no mesmo save (`vistas`, `inspecoes`, `conquistas`).

## Casa: a estante da coleção
**H** leva para casa (`casa.js`): um quarto com uma estante de 5 prateleiras (cabem 60 peças diferentes) com o que
você comprou, das mais raras para as comuns, começando na altura dos olhos. Câmera com modelo 3D aparece com ele
(versão "perto"); as outras, com uma miniatura da forma delas. Cada peça tem etiqueta com nome, raridade, nota e
quantas você tem. Clique numa peça para ver a ficha; A/D anda de lado, W/S ou a roda aproximam; H volta para a loja.
Para ir para casa, a sacola precisa estar vazia (pague ou devolva).

## Pôr uma câmera de verdade (GLB do Meshy ou do Sketchfab)
1. Copie o arquivo para `jogo/modelos/` (nome sem espaço, ex.: `canon-ae1.glb`).
2. Em `modelos.js`, adicione uma linha como os exemplos, com o id da câmera em `ficha`.
3. O jogo ajusta o tamanho e apoia o modelo no lugar; a câmera provisória que estava ali some.

Quando você mira numa câmera ou lente aparece a dica; clique ou aperte E para pegar. Arrastar o mouse gira, I inspeciona, a roda aproxima, F abre a câmera no site, clique ou E devolve. Esc com a câmera na mão deixa a ficha aberta para clicar no link. T alterna entre a textura original do Meshy e a simplificada. A ficha vem de `dados/cameras.json` (o mesmo arquivo do site), pelo id em `ficha`.

Veja o [checklist de qualidade](CHECKLIST-MESHY.md) e o [catálogo de modelos](modelos/CATALOGO.md). Os modelos atuais vieram do Meshy (imagem para 3D, ~30 créditos cada) e foram compactados **sem perder geometria** com
`npx @gltf-transform/cli optimize entrada.glb saida.glb --simplify false --compress meshopt --texture-compress webp --texture-size 4096 --instance false --flatten false`
(de 50–120 MB para 8–20 MB cada). **Não use `--simplify`**: em 19/12 vimos que reduzir a malha (sobrava 7%)
era o que derretia bordas, botões e a frente da lente. O jogo abre esses arquivos com o decodificador meshopt
(`vendor/addons/libs/meshopt_decoder.module.js`, do Three.js r187).

O Meshy é a ferramenta principal dos modelos. Um modelo montado em código, com medidas reais (o "nível 2" da
comparação de 19/12), fica como recurso secundário, para quando o Meshy não der conta.

Para só testar um arquivo, arraste o .glb para a janela do jogo: ele aparece em cima do balcão (não fica salvo).
Modelos compactados como acima ficam entre 8 e 20 MB cada.

## Performance
- Sombras paradas: calculadas na montagem e quando algo muda (pegar, devolver, modelo novo), não a cada quadro.
- Modelos 3D em três níveis:
  - `modelos/longe/`: versão mínima da prateleira vista de longe (~15–35 mil triângulos, textura 512, <0,5 MB).
    Sai da versão "perto" com `optimize --simplify-ratio 0.12 --simplify-error 0.002 --compress meshopt --texture-compress webp --texture-size 512`.
  - `modelos/perto/`: versão comprimida, entra quando você chega a menos de ~1 m (~100–300 mil triângulos, textura 1K).
    Sai do original com `optimize --simplify-ratio 0.08 --simplify-error 0.001 --compress meshopt --texture-compress webp --texture-size 1024`.
  - `modelos/*.glb`: a completa, só enquanto a câmera está na sua mão; ao devolver, volta a comprimida.
- A mira testa uma caixa invisível em volta de cada modelo, não os triângulos dele, e só quando você se mexe.
- Resolução adaptativa: começa em até 1,5× e baixa sozinha até 0,75× se o jogo cair abaixo de ~45 quadros/s.
  Aperte P para ver quadros por segundo, resolução e triângulos.
- Vidro dos armários com material comum (o "físico" era mais caro e não mudava nada aqui).
- Numa vista de teste, os triângulos desenhados por quadro caíram de 116 milhões para 0,6 milhão.

## Testar no computador
Na pasta do repositório: `python3 -m http.server`, depois abra http://localhost:8000/jogo/
