// Lista de modelos 3D (.glb) que aparecem na loja.
// Para adicionar uma câmera: coloque o arquivo .glb na pasta jogo/modelos/ e copie uma linha de exemplo abaixo,
// tirando as duas barras do começo.
//
//   arquivo: caminho do .glb (dentro de jogo/)
//   lugar:   onde ela fica. Opções: "balcao", "vitrine-1", "vitrine-2", "vitrine-3", "junk"
//   tamanho: maior medida da câmera em metros (uma SLR tem uns 0.14; uma compacta, uns 0.11)
//   giro:    quanto girar em graus, se ela aparecer de lado (opcional)
//   nome e preco: texto da etiqueta (opcional)

export const MODELOS = [
  // { arquivo: "modelos/canon-ae1.glb", lugar: "vitrine-1", tamanho: 0.14, nome: "Canon AE-1", preco: "¥18,000" },
  // { arquivo: "modelos/olympus-mju.glb", lugar: "junk", tamanho: 0.11, giro: 90, nome: "Olympus μ", preco: "¥1,000" },
];
