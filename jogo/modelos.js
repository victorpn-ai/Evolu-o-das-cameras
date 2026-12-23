// Modelos 3D (.glb) das câmeras. A loja sorteia as câmeras do site (dados/cameras.json) a cada visita;
// toda câmera sorteada que tem uma linha aqui aparece com o modelo 3D no lugar do modelo provisório.
// As que têm modelo também vão para a prateleira "destaques do dono" (com a plaquinha vermelha).
//
// Para adicionar uma câmera: coloque o .glb em jogo/modelos/, avalie com CHECKLIST-MESHY.md,
// anote em modelos/CATALOGO.md e copie uma linha abaixo.
//
//   arquivo: caminho do .glb (dentro de jogo/)
//   ficha:   id da câmera em dados/cameras.json (é por ele que a loja acha o modelo)
//   tamanho: maior medida da câmera em metros (uma SLR com lente tem uns 0.15; uma compacta, uns 0.12)
//   giro:    quanto girar em graus, se ela aparecer de lado (opcional)
//   medidas: [largura, altura, fundo] em metros, já no tamanho acima (a loja reserva esse espaço; para ver os números,
//            rode ferramentas/conferir-atravessados.js com MEDIDAS=1)
//   distante: versão mais leve ainda, para mais de 2,2 m ou vista da rua (opcional, em modelos/distante/, ~3–20 mil triângulos)
//   longe:   versão mínima para a prateleira vista de longe (opcional, em modelos/longe/, ~15–35 mil triângulos)
//   perto:   versão comprimida que entra quando você chega a menos de ~1 m (modelos/perto/, ~100–300 mil)
//            a completa (arquivo) só carrega quando a câmera está na sua mão
//
// Nome e preço vêm do sorteio do estoque (estoque.js), não daqui.

export const MODELOS = [
  { arquivo: "modelos/a1.glb", distante: "modelos/distante/a1.glb", longe: "modelos/longe/a1.glb", perto: "modelos/perto/a1.glb", tamanho: 0.15, medidas: [0.15, 0.091, 0.088], ficha: "a1" },
  { arquivo: "modelos/eos3000n.glb", distante: "modelos/distante/eos3000n.glb", longe: "modelos/longe/eos3000n.glb", perto: "modelos/perto/eos3000n.glb", tamanho: 0.15, medidas: [0.15, 0.092, 0.07], ficha: "e3000n" },
  { arquivo: "modelos/eos40d.glb", distante: "modelos/distante/eos40d.glb", longe: "modelos/longe/eos40d.glb", perto: "modelos/perto/eos40d.glb", tamanho: 0.16, medidas: [0.16, 0.119, 0.096], ficha: "40d" },
  { arquivo: "modelos/sureshot80.glb", distante: "modelos/distante/sureshot80.glb", longe: "modelos/longe/sureshot80.glb", perto: "modelos/perto/sureshot80.glb", tamanho: 0.12, medidas: [0.12, 0.064, 0.052], ficha: "ss80" },
  { arquivo: "modelos/nf1.glb", distante: "modelos/distante/nf1.glb", longe: "modelos/longe/nf1.glb", perto: "modelos/perto/nf1.glb", tamanho: 0.15, medidas: [0.15, 0.104, 0.065], ficha: "nf1" },
  { arquivo: "modelos/nf3.glb", distante: "modelos/distante/nf3.glb", longe: "modelos/longe/nf3.glb", perto: "modelos/perto/nf3.glb", tamanho: 0.15, medidas: [0.15, 0.101, 0.073], ficha: "nf3" },
  { arquivo: "modelos/leicam3.glb", distante: "modelos/distante/leicam3.glb", longe: "modelos/longe/leicam3.glb", perto: "modelos/perto/leicam3.glb", tamanho: 0.14, medidas: [0.14, 0.076, 0.048], ficha: "leicam3" },
  { arquivo: "modelos/r28f.glb", distante: "modelos/distante/r28f.glb", longe: "modelos/longe/r28f.glb", perto: "modelos/perto/r28f.glb", tamanho: 0.15, medidas: [0.116, 0.15, 0.11], ficha: "r28f" },
  { arquivo: "modelos/m645.glb", distante: "modelos/distante/m645.glb", longe: "modelos/longe/m645.glb", perto: "modelos/perto/m645.glb", tamanho: 0.14, medidas: [0.14, 0.136, 0.134], ficha: "m645" },
  { arquivo: "modelos/nz6.glb", distante: "modelos/distante/nz6.glb", longe: "modelos/longe/nz6.glb", perto: "modelos/perto/nz6.glb", tamanho: 0.165, medidas: [0.133, 0.093, 0.165], ficha: "nz6" },
];
