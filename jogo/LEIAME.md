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

Para só testar um arquivo, arraste o .glb para a janela do jogo: ele aparece em cima do balcão (não fica salvo).
Prefira modelos com até uns 5 MB cada.

## Testar no computador
Na pasta do repositório: `python3 -m http.server`, depois abra http://localhost:8000/jogo/
