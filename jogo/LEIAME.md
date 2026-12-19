# Kamera Mori (jogo 3D)

Loja de câmeras usadas em 3D, para jogar no navegador do computador.
Link: https://victorpn-ai.github.io/Evolu-o-das-cameras/jogo/

Fica separado do site: nada aqui passa pelo `construir.py`. O service worker do site ignora a pasta `jogo/`.

## Arquivos
- `index.html`: tela de entrada e controles.
- `jogo.js`: a loja (armários de vidro, ilha no meio, caixotes de junk, balcão, bandeirinhas, papéis, luzes) e o andar em primeira pessoa. Se o navegador não deixar travar o mouse, olha-se arrastando.
- `modelos.js`: lista dos modelos 3D (.glb) e em que lugar da loja cada um fica.
- `modelos/`: onde ficam os arquivos .glb.
- `vendor/`: Three.js r187 (licença MIT em `vendor/LICENSE-three.txt`).

## Pôr uma câmera de verdade (GLB do Meshy ou do Sketchfab)
1. Copie o arquivo para `jogo/modelos/` (nome sem espaço, ex.: `canon-ae1.glb`).
2. Em `modelos.js`, adicione uma linha como os exemplos. Lugares: `balcao` (canto do fundo à direita), `vitrine-1` (ilha, lado direito), `vitrine-2` (parede direita), `vitrine-3` (parede esquerda), `junk` (caixotes).
3. O jogo ajusta o tamanho e apoia o modelo no lugar; a câmera provisória que estava ali some.

Quando você mira numa câmera de verdade aparece a dica; clique ou aperte E para pegar. Arrastar o mouse gira, a roda aproxima, F abre a câmera no site, clique ou E devolve. Esc com a câmera na mão deixa a ficha aberta para clicar no link. T alterna entre a textura original do Meshy e a simplificada. A ficha vem de `dados/cameras.json` (o mesmo arquivo do site), pelo id em `ficha`.

Veja o [checklist de qualidade](CHECKLIST-MESHY.md) e o [catálogo de modelos](modelos/CATALOGO.md). Os modelos atuais vieram do Meshy (imagem para 3D, ~30 créditos cada) e foram reduzidos com
`npx @gltf-transform/cli optimize entrada.glb saida.glb --simplify-ratio 0.07 --simplify-error 0.0004 --texture-compress webp --texture-size 2048 --compress quantize --instance false --flatten false`
(de ~100 MB para ~5 MB cada).

Para só testar um arquivo, arraste o .glb para a janela do jogo: ele aparece em cima do balcão (não fica salvo).
Prefira modelos com até uns 5 MB cada.

## Testar no computador
Na pasta do repositório: `python3 -m http.server`, depois abra http://localhost:8000/jogo/
