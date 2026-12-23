// O rolo com fotos de verdade de uma viagem ao Japão (rolo-achado.js). Enquanto `fotos` estiver vazio, ele não aparece no jogo.
//
// Para pôr fotos: python3 ferramentas/fotos-do-rolo.py pasta-das-fotos
// O script tira os metadados (lugar, data, aparelho), acerta o tamanho e grava jogo/rolos/japao-1.webp, japao-2.webp…
// Depois, uma linha aqui por foto: ["legenda curta", "japao-1.webp"]. O ideal são seis.
export const JAPAO = {
  id: "japao", ano: 2026, cor: true, titulo: "Uma viagem ao Japão",
  fim: "Quem tirou estas também entrou numa loja de câmeras usadas e saiu com uma Canon A-1.",
  fotos: [],
};
