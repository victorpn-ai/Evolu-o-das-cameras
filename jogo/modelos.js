// Lista de modelos 3D (.glb) que aparecem na loja.
// Para adicionar uma câmera: coloque o arquivo .glb na pasta jogo/modelos/ e copie uma linha abaixo.
//
//   arquivo: caminho do .glb (dentro de jogo/)
//   lugar:   onde ela fica. Opções: "balcao", "vitrine-1" (ilha, lado direito, 4 vagas), "vitrine-2", "vitrine-3", "junk"
//   tamanho: maior medida da câmera em metros (uma SLR com lente tem uns 0.15; uma compacta, uns 0.12)
//   giro:    quanto girar em graus, se ela aparecer de lado (opcional)
//   nome e preco: texto da etiqueta
//   ficha:   id da câmera em dados/cameras.json (a ficha que aparece quando você pega a câmera)
//
// Os quatro modelos abaixo foram gerados no Meshy (imagem para 3D) a partir das fotos de produto do
// Canon Camera Museum, e depois reduzidos com gltf-transform (malha simplificada, texturas WebP 2048).

export const MODELOS = [
  { arquivo: "modelos/a1.glb", lugar: "vitrine-1", tamanho: 0.15, nome: "Canon A-1", preco: "¥22,000", ficha: "a1" },
  { arquivo: "modelos/eos3000n.glb", lugar: "vitrine-1", tamanho: 0.15, nome: "Canon EOS 3000N", preco: "¥6,800", ficha: "e3000n" },
  { arquivo: "modelos/eos40d.glb", lugar: "vitrine-1", tamanho: 0.16, nome: "Canon EOS 40D", preco: "¥14,800", ficha: "40d" },
  { arquivo: "modelos/sureshot80.glb", lugar: "vitrine-1", tamanho: 0.12, nome: "Canon Sure Shot 80 Tele", preco: "¥4,980", ficha: "ss80" },
];
