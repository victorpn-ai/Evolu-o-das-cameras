# Checklist de qualidade: modelos de câmera gerados no Meshy

Use esta lista para cada câmera nova e para cada versão refeita. Anote o resultado no
[catálogo](modelos/CATALOGO.md). Um modelo só sai de "provisório" quando passa em todos os itens
marcados como **obrigatório**.

## 1. Antes de gerar: as fotos

- [ ] **Obrigatório:** pelo menos uma foto de **frente** e uma de **trás** da mesma câmera. Sempre que der,
      junte também uma de **lado** e uma de **cima** (o Meshy aceita até 4 fotos no modo multi-imagem).
- [ ] Todas as fotos são da **mesma unidade**, com a **mesma lente**, e com a mesma luz.
- [ ] Fundo liso e claro (papel branco ou cinza), sem outros objetos no quadro.
- [ ] A câmera inteira aparece, sem cortar a lente ou o topo.
- [ ] **Sem alça** (o Meshy modela a alça junto e deforma o corpo), sem mão segurando e sem objetos em volta.
- [ ] Foto reta, na altura do meio da câmera (nem de cima nem de baixo), de longe e com zoom, para não
      deformar a perspectiva.
- [ ] Luz difusa (perto de uma janela, sem sol direto e sem flash), para não "pintar" reflexos no modelo.
- [ ] Pelo menos 1000 px no lado maior. Foto nítida, sem tremido.
- [ ] Anote a origem de cada foto (sua, site do fabricante, loja) no catálogo.

## 2. Ao gerar

- Com 2 a 4 fotos: `meshy multi-image-to-3d create --image-urls "frente.jpg,tras.jpg,lado.jpg"`.
  Com uma foto só: `meshy image-to-3d create --image-url foto.jpg` (o resultado fica "provisório").
- Textura ligada (`--should-texture true`), PBR ligado e `--remove-lighting true` (padrão).
- Custo de referência: 30 créditos por modelo de imagem para 3D (dezembro de 2026).
- Guarde o id da tarefa no catálogo.

## 3. Olhando o modelo (no jogo ou na miniatura do Meshy)

Forma:
- [ ] **Obrigatório:** o visor / capô do prisma tem forma de prisma, reto e simétrico, sem derreter nem entortar.
- [ ] **Obrigatório:** a lente é um cilindro redondo, centrado e reto em relação ao corpo.
- [ ] **Obrigatório:** proporção do corpo parecida com a real (largura × altura × profundidade).
- [ ] A traseira tem o que deve ter: ocular do visor, tela (nas digitais), alavanca de filme, porta.
- [ ] Botões, dials e sapata de flash aparecem e não estão fundidos uns nos outros.
- [ ] Sem buracos, pontas soltas ou "bolhas" na malha.

Textura:
- [ ] **Obrigatório:** logos e escritas principais legíveis (Canon, nome do modelo).
- [ ] Cores certas (preto, prata, cromado) e sem manchas de outra cor.
- [ ] Sem reflexo branco "pintado" na textura (se tiver, a textura simplificada do jogo ajuda).
- [ ] Traseira com textura coerente (não uma cópia borrada da frente).

## 4. Preparar para o jogo

- [ ] Reduzir com gltf-transform (comando no [LEIAME](LEIAME.md)). Meta: **até 6 MB** e até ~200 mil triângulos.
- [ ] Depois de reduzir, conferir de novo: logos ainda legíveis e visor ainda reto.
- [ ] No `modelos.js`: `tamanho` com a maior medida real em metros, `ficha` com o id de `dados/cameras.json`.
- [ ] No jogo: a frente da câmera aponta para o corredor (se não, ajuste `giro`).
- [ ] Pegar na mão e girar: nada some, nada fica transparente, a ficha certa aparece.
- [ ] Testar com a tecla T as duas texturas (original e simplificada).
