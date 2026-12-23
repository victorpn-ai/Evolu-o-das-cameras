// Inspeção como jogo: os testes que o jogador escolhe, as pistas que eles mostram e o relógio da loja.
//
// Cada teste gasta minutos da tarde e revela só os defeitos ligados a ele (campo "teste" em achados.js).
// O jogo mostra a pista e não diz o nome do defeito, o valor nem se é bom negócio: isso só aparece na avaliação
// paga do técnico (assistencia.js). No modo livre (SAVE.livre) os testes não gastam tempo e a loja não fecha.
//
// Tudo o que mexe na dificuldade está aqui em cima: a duração da tarde e o preço de cada teste em minutos.
export const ABRE = 14 * 60;  // a visita começa às 14:00
export const TARDE = 240;     // e a loja fecha 4 horas depois: dá para uns 20 testes

// normal: o que aparece quando não há nada errado (sorteado pelo número da peça, para não mudar ao recarregar).
// costas: a peça vira de costas para você durante o teste.
export const TESTES = {
  luz: { nome: "Olhar contra a luz", min: 10, normal: ["O vidro está limpo e transparente até o fundo.", "A luz passa limpa, sem nada entre os vidros."] },
  disparo: { nome: "Disparar em 1 s e em 1/1000", min: 15, normal: ["Um clique longo e um seco, cada um no seu tempo.", "Os dois disparos soam bem diferentes, como deveriam."] },
  abrir: { nome: "Abrir a porta e a tampa da pilha", min: 15, costas: true, normal: ["Por dentro está tudo seco e limpo.", "A espuma ainda é macia e os contatos brilham."] },
  visor: { nome: "Olhar pelo visor", min: 10, costas: true, normal: ["A imagem é clara de ponta a ponta, e nada parece parado lá dentro.", "O visor está limpo e responde bem à luz."] },
  foto: { nome: "Ligar e fazer uma foto", min: 15, normal: ["Liga na hora, e a foto do teto sai lisa e gravada no cartão.", "Acende, foca e grava. A foto do teto está uniforme."] },
  menu: { nome: "Ver o menu e a tela", min: 10, costas: true, normal: ["Tela lisa. O contador de fotos marca uns 12 mil.", "Tela sem marcas. O contador de fotos marca uns 35 mil."] },
  aneis: { nome: "Girar os anéis", min: 10, normal: ["O foco corre macio, e as lâminas do diafragma estão secas e rápidas.", "Os anéis giram lisos, e o diafragma fecha num estalo."] },
  encaixar: { nome: "Encaixar numa câmera da loja", min: 15, normal: ["O motor gira e o foco trava rápido.", "O foco vai e volta sem hesitar."] },
};
for (const [id, t] of Object.entries(TESTES)) t.id = id;
const DE_FILME = ["luz", "disparo", "abrir", "visor"], DE_DIGITAL = ["foto", "menu"];
const MAIS_CURTO = Math.min(...Object.values(TESTES).map(t => t.min));

// "14:35" a partir dos minutos que já passaram na visita.
export const hora = (min) => { const t = ABRE + min; return `${t / 60 | 0}:${String(t % 60).padStart(2, "0")}`; };
export const daTempo = (s, teste) => !!s.livre || s.minutos + teste.min <= TARDE;
export const fechou = (s) => !s.livre && s.minutos + MAIS_CURTO > TARDE;

// Os testes que servem para uma peça do estoque, na ordem das teclas 1, 2, 3...
export function testesDe(est) {
  if (est.lente) return (est.lente.foco && est.lente.foco !== "manual" ? ["luz", "aneis", "encaixar"] : ["luz", "aneis"]).map(id => TESTES[id]);
  return (est.digital ? DE_DIGITAL : DE_FILME).map(id => TESTES[id]);
}
export const testesFeitos = (s, est) => s.testes[est.n] || [];
export function anotarTeste(s, est, teste) {
  (s.testes[est.n] ||= []).push(teste.id);
  if (!s.livre) s.minutos += teste.min;
}

// O que dá para notar só de pegar a peça na mão, sem gastar tempo.
export const aVista = (estado) => estado.defeitos.filter(d => !d.teste).map(d => d.pista);
// As pistas de um teste. Câmera que não liga e obturador travado escondem o resto do que o teste mostraria.
export function pistasDe(est, teste) {
  const ds = est.estado.defeitos, morta = ds.find(d => d.id === "liga");
  if (morta) return [morta.pista];
  const travado = teste.id === "disparo" && ds.find(d => d.id === "obturador");
  if (travado) return [travado.pista];
  const achadas = ds.filter(d => d.teste === teste.id).map(d => d.pista);
  return achadas.length ? achadas : [teste.normal[est.n % teste.normal.length]];
}
