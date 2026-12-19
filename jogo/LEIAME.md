# Kamera Mori (jogo 3D)

Loja de câmeras usadas em 3D, para jogar no navegador do computador.
Link: https://victorpn-ai.github.io/Evolu-o-das-cameras/jogo/

Fica separado do site: nada aqui passa pelo `construir.py`. O service worker do site ignora a pasta `jogo/`.

## Arquivos
- `index.html`: tela de entrada e controles.
- `jogo.js`: a loja (armários de vidro, ilha no meio, caixotes de junk, balcão, bandeirinhas, papéis, luzes) e o andar em primeira pessoa. Se o navegador não deixar travar o mouse, olha-se arrastando.
- `estoque.js`: o sorteio do estoque. Lê as câmeras do site (`dados/cameras.json`), separa por seção e entrega uma câmera para cada lugar da loja.
- `modelos.js`: lista dos modelos 3D (.glb), ligados à câmera do site pelo id da ficha.
- `modelos/`: onde ficam os arquivos .glb.
- `vendor/`: Three.js r187 (licença MIT em `vendor/LICENSE-three.txt`).

## Estoque sorteado
A cada visita a loja sorteia, entre as câmeras do site, o que vai em cada lugar, respeitando a seção:

| Lugar | O que vende |
|---|---|
| Armário da frente (一眼レフ SLR) | SLRs de filme 35 mm |
| Parede esquerda, perto da porta (レンズ LENSES) | só lentes |
| Parede esquerda, fundo (デジタル一眼 DSLR) | DSLRs |
| Fundo (レンジファインダー · 中判) | telemétricas e médio formato (TLR, Hasselblad...) |
| Parede direita (コンパクト COMPACT) | compactas de filme, digitais e instantâneas |
| Ilha, lado esquerdo (ミラーレス MIRRORLESS) | mirrorless |
| Ilha, lado direito (動作確認済 TESTED OK) | de tudo; a prateleira com plaquinha vermelha mostra as câmeras com modelo 3D |
| Caixotes de junk | as mais baratas (até US$ 150), por ¥500 a ¥3,000, no estado |
| Vitrine do balcão | as raridades (a partir de US$ 800) |

Câmera sem modelo 3D aparece com um modelo provisório da forma dela (SLR, DSLR, mirrorless, telemétrica,
compacta, médio formato ou TLR), e também dá para pegar e ver a ficha. Quando a câmera ganha um .glb em
`modelos.js`, ela aparece com o modelo 3D em qualquer lugar onde for sorteada. O preço sai da faixa
"usada hoje" do site convertida em iene. Para repetir um sorteio, abra `jogo/?semente=123`.

## Pôr uma câmera de verdade (GLB do Meshy ou do Sketchfab)
1. Copie o arquivo para `jogo/modelos/` (nome sem espaço, ex.: `canon-ae1.glb`).
2. Em `modelos.js`, adicione uma linha como os exemplos, com o id da câmera em `ficha`.
3. O jogo ajusta o tamanho e apoia o modelo no lugar; a câmera provisória que estava ali some.

Quando você mira numa câmera aparece a dica; clique ou aperte E para pegar. Arrastar o mouse gira, a roda aproxima, F abre a câmera no site, clique ou E devolve. Esc com a câmera na mão deixa a ficha aberta para clicar no link. T alterna entre a textura original do Meshy e a simplificada. A ficha vem de `dados/cameras.json` (o mesmo arquivo do site), pelo id em `ficha`.

Veja o [checklist de qualidade](CHECKLIST-MESHY.md) e o [catálogo de modelos](modelos/CATALOGO.md). Os modelos atuais vieram do Meshy (imagem para 3D, ~30 créditos cada) e foram reduzidos com
`npx @gltf-transform/cli optimize entrada.glb saida.glb --simplify-ratio 0.07 --simplify-error 0.0004 --texture-compress webp --texture-size 2048 --compress quantize --instance false --flatten false`
(de ~100 MB para ~5 MB cada).

Para só testar um arquivo, arraste o .glb para a janela do jogo: ele aparece em cima do balcão (não fica salvo).
Prefira modelos com até uns 5 MB cada.

## Testar no computador
Na pasta do repositório: `python3 -m http.server`, depois abra http://localhost:8000/jogo/
