// Oficina em casa e venda online: só as regras (a tela fica em bancada.js e a mesa 3D em bancada3d.js).
//
// - Você começa com o kit básico, que conserta coisas simples. Cada ferramenta comprada abre novos defeitos,
//   e duas delas abrem as peças caras (TETO).
// - Um trabalho tem de 3 a 5 passos, de quatro tipos (minijogos.js), conforme a dificuldade do defeito.
//   O 1º erro deixa marca (a peça perde MARCA do valor) e o 2º quebra: ela perde QUEBRA, e aquele defeito passa a ser
//   só do Tanaka-san, mais caro. Depois de um erro dá para parar, com o material perdido.
// - No meio do trabalho pode surgir um imprevisto (IMPREVISTO), que é um passo a mais, difícil.
// - Em casa sai bem mais barato que com o Tanaka-san e na hora, mas ele nunca erra. Cabem poucos trabalhos por noite.
// - Online paga mais que a loja, mas pode demorar, tem taxa e frete, e defeito que você não contou volta como devolução.
import { defeitoDe } from "./achados.js";
import { gerador } from "./estoque.js";
import { custoConserto, semDefeito, cem, sair } from "./balcao.js";
import { demanda, pesoNaChance } from "./demanda.js";
import { enviadas, recusa } from "./compradores.js";

// ---------- ferramentas ----------
export const POR_NOITE = 3;    // trabalhos por dia
const MATERIAL = .3;           // parte do preço do Tanaka-san que você gasta em material
export const MARCA = .08;      // quanto do valor se perde no primeiro erro
export const QUEBRA = [0, .1, .2, .3];           // e no segundo, por dificuldade
export const IMPREVISTO = [0, .08, .18, .3];     // chance de imprevisto, por dificuldade; cada nível seu tira 3 pontos
export const CAPRICHO = .05;   // quanto a peça ganha se o conserto sai impecável
// conserta: defeitos que ela resolve. acha: defeitos que ela mostra no teste em casa (além dos que conserta).
// teto: valor da peça (sem defeito) até onde dá para mexer com ela.
export const FERRAMENTAS = [
  { id: "basico", nome: "Kit básico", desc: "Pano, cola, espuma nova e uma lanterna.", preco: 0, conserta: ["couro", "borracha", "vedacao"], acha: ["risco", "balsamo", "fungo", "nevoa", "poeira", "pilha"] },
  { id: "limpeza", nome: "Kit de contatos e sensor", desc: "Cotonetes, álcool isopropílico e espátulas de sensor.", preco: 5000, conserta: ["pilha", "sensor"] },
  { id: "chaves", nome: "Chaves de precisão", desc: "Chaves JIS, ventosa e chave de anéis, para abrir lentes.", preco: 12000, conserta: ["poeira", "foco", "fungo", "nevoa"] },
  { id: "eletronica", nome: "Multímetro e ferro de solda", desc: "Para achar o fio solto e soldar de novo.", preco: 25000, conserta: ["fotometro", "cartao", "tela", "liga"] },
  { id: "lupa", nome: "Microscópio de bancada", desc: "Para peças que valem mais, onde um escorregão custa caro.", preco: 30000, conserta: [], teto: 200000 },
  { id: "obturador", nome: "Testador de obturador", desc: "Mede cada velocidade e mostra onde o obturador prende.", preco: 45000, conserta: ["lentas", "obturador", "disparos"] },
  { id: "optica", nome: "Colimador", desc: "Alinha prisma, foco automático e diafragma.", preco: 70000, conserta: ["prisma", "oleo", "af"] },
  { id: "mestre", nome: "Bancada de mestre", desc: "Mesa antiestática e gabaritos de fábrica, para as peças mais caras.", preco: 120000, conserta: [], teto: Infinity, precisa: "lupa" },
];
export const TETO = 50000; // até quanto a peça pode valer sem ferramenta especial
const ferramenta = (id) => FERRAMENTAS.find(f => f.id === id);
export const tem = (s, id) => id === "basico" || !!s.ferramentas?.includes(id);
export const tetoDe = (s) => FERRAMENTAS.reduce((t, f) => f.teto && tem(s, f.id) ? Math.max(t, f.teto) : t, TETO);
export function comprarFerramenta(s, id) {
  const f = ferramenta(id);
  if (!f || tem(s, id) || f.preco > s.dinheiro || (f.precisa && !tem(s, f.precisa))) return 0;
  s.dinheiro -= f.preco; (s.ferramentas ||= []).push(id);
  return f.preco;
}

// ---------- o que você sabe sobre a peça ----------
// Depois da avaliação do técnico (inspecionado) você sabe tudo. Antes, só o que o teste em casa mostrou (sabidos).
export const conhecidos = (c) => (c.defeitos || []).filter(d => c.inspecionado || c.sabidos?.includes(d));
const ocultos = (c) => (c.defeitos || []).filter(d => !conhecidos(c).includes(d));
const mult = (c, ids) => ids.reduce((m, d) => m * (defeitoDe(c.tipo, d)?.mult ?? 1), 1);
// Quanto a peça parece valer com o que você sabe: não entrega os defeitos que ainda estão escondidos.
export const pareceValer = (c) => cem((c.valor || 0) / mult(c, ocultos(c)));
// Testa com tudo o que você tem. Se não sobrar nada escondido, vale como avaliação completa.
export function testarEmCasa(s, c) {
  if (c.inspecionado || c.anuncio) return null;
  const pega = new Set(FERRAMENTAS.filter(f => tem(s, f.id)).flatMap(f => [...f.conserta, ...f.acha || []]));
  const antes = conhecidos(c).length;
  c.sabidos = c.defeitos.filter(d => pega.has(d));
  c.testadaCom = (s.ferramentas || []).length; // comprar ferramenta nova permite testar de novo
  if (!ocultos(c).length) c.inspecionado = true;
  return { novos: c.sabidos.length - antes, completo: c.inspecionado };
}
export const podeTestar = (s, c) => !c.inspecionado && !c.anuncio && !c.conserto && c.testadaCom !== (s.ferramentas || []).length;

// ---------- conserto em casa ----------
// Dificuldade (1 a 3) e os passos de cada conserto: [tipo do minijogo, texto].
const M = "mira", F = "firmeza", O = "ordem", S = "sintonia";
const T = (dif, ...passos) => ({ dif, passos: passos.map(([tipo, txt]) => ({ tipo, txt })) });
export const TRABALHOS = {
  couro: T(1, [M, "Descolar a ponta solta"], [F, "Passar a cola fina"], [F, "Assentar o couro sem bolha"]),
  borracha: T(1, [F, "Limpar a cola velha"], [M, "Aplicar a fita nova"], [F, "Encaixar a borracha"]),
  vedacao: T(1, [F, "Raspar a espuma desfeita"], [M, "Cortar a tira nova"], [F, "Colar no trilho da porta"]),
  pilha: T(1, [M, "Soltar a crosta dos contatos"], [F, "Limpar com álcool"], [F, "Lixar de leve até brilhar"]),
  poeira: T(1, [O, "Soltar os parafusos do anel, na ordem"], [F, "Soprar entre os vidros"], [M, "Fechar o anel"]),
  sensor: T(2, [M, "Travar o espelho levantado"], [F, "Soprar a poeira solta"], [F, "Passar a espátula num só sentido"], [M, "Secar sem deixar marca"]),
  foco: T(2, [O, "Soltar os parafusos do anel de foco"], [F, "Tirar a graxa velha"], [M, "Entrar com a rosca no ponto certo"], [S, "Acertar o infinito"]),
  fungo: T(2, [O, "Tirar os vidros, guardando a ordem"], [F, "Limpar o fungo sem riscar"], [O, "Remontar os vidros na ordem"], [S, "Alinhar a imagem"]),
  nevoa: T(2, [O, "Tirar os vidros, guardando a ordem"], [F, "Tirar a película leitosa"], [O, "Remontar os vidros na ordem"], [S, "Alinhar a imagem"]),
  fotometro: T(2, [O, "Abrir a tampa de cima"], [M, "Achar o fio sem contato"], [F, "Soldar o fio novo"], [S, "Acertar a leitura de luz"]),
  cartao: T(2, [O, "Abrir a tampa sem forçar"], [F, "Desentortar os pinos"], [M, "Encaixar o cabo de volta"], [O, "Fechar os parafusos na ordem"]),
  tela: T(2, [F, "Aquecer e soltar a tela"], [O, "Soltar os parafusos do painel"], [M, "Prender o cabo chato"], [F, "Colar a tela nova"]),
  lentas: T(2, [O, "Chegar ao trem de engrenagens"], [F, "Limpar o óleo endurecido"], [M, "Soltar a mola no ponto certo"], [S, "Ajustar o tempo de 1 segundo"]),
  liga: T(3, [O, "Abrir o corpo na ordem"], [F, "Descarregar o flash com cuidado"], [M, "Achar o fusível queimado"], [F, "Soldar o fusível novo"], [O, "Fechar tudo na ordem"]),
  obturador: T(3, [O, "Abrir a caixa do espelho"], [M, "Soltar a cortina presa"], [F, "Limpar os trilhos"], [M, "Prender a mola"], [S, "Acertar a tensão das molas"]),
  disparos: T(3, [O, "Desmontar a caixa do espelho"], [F, "Tirar o obturador gasto"], [M, "Encaixar o conjunto novo"], [O, "Remontar na ordem"], [S, "Acertar os tempos"]),
  prisma: T(3, [O, "Tirar a tampa do prisma"], [F, "Soltar o prisma manchado"], [M, "Assentar o prisma novo"], [S, "Alinhar a imagem do visor"], [O, "Fechar os parafusos na ordem"]),
  oleo: T(3, [O, "Chegar às lâminas"], [F, "Desengordurar uma por uma"], [M, "Encaixar a primeira lâmina"], [O, "Remontar o diafragma na ordem"], [S, "Alinhar a imagem"]),
  af: T(3, [O, "Abrir sem romper o cabo"], [M, "Soltar o motor queimado"], [F, "Soldar o motor novo"], [O, "Fechar o cilindro na ordem"], [S, "Calibrar no colimador"]),
};
// O que pode acontecer no meio de um trabalho. É um passo a mais, sempre da dificuldade 3.
export const IMPREVISTOS = [
  { tipo: M, txt: "Um parafuso espanou! Pegue a fenda no ponto certo" },
  { tipo: F, txt: "Uma mola quer saltar! Segure sem apertar demais" },
  { tipo: O, txt: "As peças caíram na mesa! Ponha de volta na ordem" },
];
const NIVEIS = [[0, "Curioso"], [5, "Aprendiz"], [15, "Técnico"], [35, "Mestre"]];
export function nivel(s) {
  const n = s.consertosCasa || 0, i = NIVEIS.findLastIndex(([min]) => n >= min);
  return { i, nome: NIVEIS[i][1], proximo: NIVEIS[i + 1] || null, n };
}
const semNada = (c) => (c.valor || 0) / mult(c, c.defeitos || []); // valor sem defeito nenhum
export const material = (c, id) => { const v = custoConserto(c, id); return v === null ? null : cem(v * MATERIAL); };
export const restamTrabalhos = (s) => s.noite?.visita === s.visitas ? Math.max(0, POR_NOITE - s.noite.feitos) : POR_NOITE;
// Dificuldade real dos passos: peça cara pede mão mais firme (meio ponto a mais).
export const dificuldade = (s, c, id) => TRABALHOS[id].dif + (semNada(c) > TETO ? .5 : 0);
export const riscoDeImprevisto = (s, id) => Math.max(.03, IMPREVISTO[TRABALHOS[id].dif] - nivel(s).i * .03);
// Por que não dá para fazer este conserto em casa agora. { txt, ferramenta? } ou null se dá.
export function impedeTrabalho(s, c, id) {
  if (c.conserto) return { txt: "A peça está na oficina da loja." };
  if (c.anuncio) return { txt: "Tire o anúncio antes de mexer na peça." };
  if (!TRABALHOS[id] || material(c, id) === null) return { txt: "Sem conserto." };
  if (c.quebrados?.includes(id)) return { txt: "Quebrou na sua mão: agora só o Tanaka-san resolve." };
  const f = FERRAMENTAS.find(f => f.conserta.includes(id));
  if (!tem(s, f.id)) return { txt: `Precisa de: ${f.nome}.`, ferramenta: f.id };
  if (semNada(c) > tetoDe(s)) { const g = FERRAMENTAS.find(g => g.teto >= semNada(c)); return { txt: `Peça valiosa. Precisa de: ${g.nome}.`, ferramenta: g.id }; }
  if (!restamTrabalhos(s)) return { txt: "Chega por hoje: volte à bancada amanhã." };
  if (material(c, id) > s.dinheiro) return { txt: "Falta dinheiro para o material." };
  return null;
}
// Paga o material e gasta um trabalho da noite. Chamar antes do primeiro passo: sair no meio não devolve nada.
export function comecarTrabalho(s, c, id) {
  if (!conhecidos(c).includes(id) || impedeTrabalho(s, c, id)) return 0;
  const v = material(c, id);
  s.dinheiro -= v; c.consertos = (c.consertos || 0) + v;
  if (s.noite?.visita !== s.visitas) s.noite = { visita: s.visitas, feitos: 0 };
  s.noite.feitos++;
  return v;
}
// Um passo errado. erros: quantos já foram neste trabalho, contando este. O estrago vale na hora (quem chama salva),
// então fechar a página não desfaz. Devolve "marca" ou "quebrou" (o trabalho acabou).
export function errarPasso(c, id, erros) {
  const quebrou = erros >= 2;
  c.valor = cem(c.valor * (1 - (quebrou ? QUEBRA[TRABALHOS[id].dif] : MARCA)));
  if (quebrou) (c.quebrados ||= []).push(id); else c.marcas = (c.marcas || 0) + 1;
  return quebrou ? "quebrou" : "marca";
}
// Chegou ao fim. impecavel: nenhum erro e pelo menos metade dos passos na mosca.
export function terminarTrabalho(s, c, id, impecavel = false) {
  // junk que ficou sem defeito sobe de nota (semDefeito), então a peça passa a ter avaliação completa
  Object.assign(c, semDefeito(c, id));
  if (impecavel) c.valor = cem(c.valor * (1 + CAPRICHO));
  if (!c.defeitos.length) c.inspecionado = true;
  s.consertosCasa = (s.consertosCasa || 0) + 1;
}

// ---------- venda online ----------
export const TAXA = .1, FRETE = 800, DEVOLUCAO = 1500; // comissão do site, envio, e o frete de volta numa devolução
// Preço do anúncio (parte do que a peça parece valer, vezes a demanda do dia) e a chance de vender até o dia seguinte.
export const PRECOS = {
  rapido: { nome: "Vender logo", parte: .75, chance: .85 },
  justo: { nome: "Preço justo", parte: .9, chance: .55 },
  alto: { nome: "Esperar o comprador certo", parte: 1.1, chance: .2 },
};
export const reputacao = (s) => s.online?.pontos || 0;
const VAGAS = [[0, 2], [3, 3], [8, 4], [15, 5]]; // pontos → anúncios ao mesmo tempo
export const vagas = (s) => VAGAS.findLast(([p]) => reputacao(s) >= p)[1];
export const proximaVaga = (s) => VAGAS.find(([p]) => reputacao(s) < p) || null;
export const anunciadas = (s) => s.compras.filter(c => c.anuncio && !c.anuncio.pedido); // sem contar o que foi para um pedido (compradores.js)
export const precoOnline = (s, c, faixa) => cem(pareceValer(c) * PRECOS[faixa].parte * demanda(s, c.id));
export const liquido = (preco) => Math.round(preco * (1 - TAXA)) - FRETE;
// Peça com defeito sério conhecido demora mais; boa reputação e modelo procurado ajudam.
export const chance = (s, c, faixa) => Math.min(.95, PRECOS[faixa].chance * (mult(c, conhecidos(c)) >= .85 ? 1 : .6) * pesoNaChance(demanda(s, c.id), c.anuncio?.demanda) + Math.min(.15, reputacao(s) * .01));
export function anunciar(s, c, faixa) {
  if (c.anuncio || c.conserto || !PRECOS[faixa] || anunciadas(s).length >= vagas(s) || liquido(precoOnline(s, c, faixa)) <= 0) return false;
  c.anuncio = { visita: s.visitas, faixa, preco: precoOnline(s, c, faixa), demanda: demanda(s, c.id) };
  return true;
}
export function tirarAnuncio(c) { delete c.anuncio; }
// No começo da visita: vê o que aconteceu com cada anúncio. Usa a semente da visita, então recarregar não muda o resultado.
export function receberOnline(s) {
  const aleat = gerador(s.semente ^ 0x2f6e2b1), r = { vendidas: [], devolvidas: [], entregues: [], recusadas: [], recebido: 0 };
  for (const c of enviadas(s)) {
    if (c.anuncio.visita >= s.visitas) continue;
    const { pedido, preco } = c.anuncio; delete c.anuncio;
    s.online ||= { pontos: 0, vendas: 0 };
    if (recusa(pedido, c.tipo, c.defeitos || [])) {
      c.inspecionado = true; s.online.pontos = Math.max(0, s.online.pontos - 2); s.dinheiro = Math.max(0, s.dinheiro - DEVOLUCAO);
      r.recusadas.push(c); continue;
    }
    sair(s, c, preco, false); s.dinheiro += preco; s.online.pontos += 2; s.compradores.feitos = (s.compradores.feitos || 0) + 1;
    r.entregues.push(c); r.recebido += preco;
  }
  for (const c of anunciadas(s)) {
    if (c.anuncio.visita >= s.visitas) continue;
    c.anuncio.visita = s.visitas;
    if (aleat() >= chance(s, c, c.anuncio.faixa)) continue;
    const { preco } = c.anuncio;
    s.online ||= { pontos: 0, vendas: 0 };
    if (mult(c, ocultos(c)) < .85) { // o comprador achou um defeito que você não contou
      delete c.anuncio; c.inspecionado = true;
      s.online.pontos = Math.max(0, s.online.pontos - 2);
      s.dinheiro = Math.max(0, s.dinheiro - DEVOLUCAO);
      r.devolvidas.push(c); continue;
    }
    const v = liquido(preco);
    sair(s, c, v, false); s.dinheiro += v; s.online.pontos++; s.online.vendas++;
    r.vendidas.push(c); r.recebido += v;
  }
  return r;
}
