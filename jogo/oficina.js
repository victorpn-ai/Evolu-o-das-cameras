// Oficina em casa e venda online: só as regras (a tela fica em bancada.js e a mesa 3D em bancada3d.js).
//
// - Você começa com o kit básico, que conserta coisas simples. Cada ferramenta comprada abre novos defeitos,
//   e duas delas abrem as peças caras (TETO).
// - Um trabalho tem 3 passos de mira (bancada.js). Acertou 2 ou 3: consertada. Acertou 1: nada muda.
//   Errou os 3: a peça perde valor. O material é gasto de qualquer jeito.
// - Em casa sai bem mais barato que na oficina da loja, mas tem risco e cabem poucos trabalhos por noite.
// - Online paga mais que a loja, mas pode demorar, tem taxa e frete, e defeito que você não contou volta como devolução.
import { defeitoDe } from "./achados.js";
import { gerador } from "./estoque.js";
import { custoConserto, semDefeito, cem, sair } from "./balcao.js";
import { demanda, pesoNaChance } from "./demanda.js";

// ---------- ferramentas ----------
export const POR_NOITE = 3;    // trabalhos por visita
const MATERIAL = .35;          // parte do preço da oficina da loja que você gasta em material
export const ESTRAGO = .1;     // quanto do valor se perde ao errar os 3 passos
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
// Depois da avaliação do vendedor (inspecionado) você sabe tudo. Antes, só o que o teste em casa mostrou (sabidos).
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
// Dificuldade (1 a 3) e os 3 passos de cada conserto.
const T = (dif, ...passos) => ({ dif, passos });
export const TRABALHOS = {
  couro: T(1, "Descolar a ponta solta", "Passar a cola fina", "Assentar o couro sem bolha"),
  borracha: T(1, "Limpar a cola velha", "Aplicar a fita nova", "Encaixar a borracha"),
  vedacao: T(1, "Raspar a espuma desfeita", "Cortar a tira nova", "Colar no trilho da porta"),
  pilha: T(1, "Soltar a crosta dos contatos", "Limpar com álcool", "Lixar de leve até brilhar"),
  sensor: T(2, "Soprar a poeira solta", "Passar a espátula num só sentido", "Secar sem deixar marca"),
  poeira: T(1, "Soltar o anel da frente", "Soprar entre os vidros", "Fechar o anel"),
  foco: T(2, "Abrir o anel de foco", "Trocar a graxa velha", "Alinhar a rosca na volta"),
  fungo: T(2, "Tirar o grupo de vidros", "Limpar o fungo sem riscar", "Remontar os vidros na ordem"),
  nevoa: T(2, "Tirar o grupo de vidros", "Tirar a película leitosa", "Remontar os vidros na ordem"),
  fotometro: T(2, "Achar o fio sem contato", "Soldar o fio novo", "Acertar a leitura de luz"),
  cartao: T(2, "Abrir a tampa sem forçar", "Desentortar os pinos", "Encaixar o cabo de volta"),
  tela: T(2, "Aquecer e soltar a tela", "Trocar o painel", "Prender o cabo chato"),
  liga: T(3, "Descarregar o flash com cuidado", "Achar o fusível queimado", "Soldar o fusível novo"),
  lentas: T(2, "Chegar ao trem de engrenagens", "Limpar o óleo endurecido", "Ajustar a mola de 1 segundo"),
  obturador: T(3, "Soltar a cortina presa", "Limpar os trilhos", "Acertar a tensão das molas"),
  disparos: T(3, "Desmontar a caixa do espelho", "Trocar o conjunto do obturador", "Acertar os tempos"),
  prisma: T(3, "Tirar a tampa do prisma", "Trocar o prisma", "Alinhar a imagem do visor"),
  oleo: T(3, "Chegar às lâminas", "Desengordurar uma por uma", "Remontar o diafragma"),
  af: T(3, "Abrir sem romper o cabo", "Trocar o motor de foco", "Calibrar no colimador"),
};
export const ACERTOS = 2; // de 3, para o conserto dar certo
const NIVEIS = [[0, "Curioso"], [5, "Aprendiz"], [15, "Técnico"], [35, "Mestre"]];
export function nivel(s) {
  const n = s.consertosCasa || 0, i = NIVEIS.findLastIndex(([min]) => n >= min);
  return { i, nome: NIVEIS[i][1], proximo: NIVEIS[i + 1] || null, n };
}
const semNada = (c) => (c.valor || 0) / mult(c, c.defeitos || []); // valor sem defeito nenhum
export const material = (c, id) => { const v = custoConserto(c, id); return v === null ? null : cem(v * MATERIAL); };
export const restamTrabalhos = (s) => s.noite?.visita === s.visitas ? Math.max(0, POR_NOITE - s.noite.feitos) : POR_NOITE;
// Largura da área certa na barra (0 a 1): defeito difícil e peça cara encolhem, experiência alarga.
export const larguraAlvo = (s, c, id) => Math.max(.08, [0, .24, .18, .13][TRABALHOS[id].dif] - (semNada(c) > TETO ? .03 : 0) + nivel(s).i * .02);
// Por que não dá para fazer este conserto em casa agora. { txt, ferramenta? } ou null se dá.
export function impedeTrabalho(s, c, id) {
  if (c.conserto) return { txt: "A peça está na oficina da loja." };
  if (c.anuncio) return { txt: "Tire o anúncio antes de mexer na peça." };
  if (!TRABALHOS[id] || material(c, id) === null) return { txt: "Sem conserto." };
  const f = FERRAMENTAS.find(f => f.conserta.includes(id));
  if (!tem(s, f.id)) return { txt: `Precisa de: ${f.nome}.`, ferramenta: f.id };
  if (semNada(c) > tetoDe(s)) { const g = FERRAMENTAS.find(g => g.teto >= semNada(c)); return { txt: `Peça valiosa. Precisa de: ${g.nome}.`, ferramenta: g.id }; }
  if (!restamTrabalhos(s)) return { txt: "Chega por hoje: volte à bancada na próxima visita." };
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
export function terminarTrabalho(s, c, id, acertos) {
  if (acertos >= ACERTOS) {
    // junk que ficou sem defeito sobe de nota (semDefeito), então a peça passa a ter avaliação completa
    Object.assign(c, semDefeito(c, id));
    if (!c.defeitos.length) c.inspecionado = true;
    s.consertosCasa = (s.consertosCasa || 0) + 1;
    return "ok";
  }
  if (acertos) return "nada";
  c.valor = cem(c.valor * (1 - ESTRAGO));
  return "estrago";
}

// ---------- venda online ----------
export const TAXA = .1, FRETE = 800, DEVOLUCAO = 1500; // comissão do site, envio, e o frete de volta numa devolução
// Preço do anúncio (parte do que a peça parece valer, vezes a demanda do dia) e a chance de vender até a próxima visita.
export const PRECOS = {
  rapido: { nome: "Vender logo", parte: .75, chance: .85 },
  justo: { nome: "Preço justo", parte: .9, chance: .55 },
  alto: { nome: "Esperar o comprador certo", parte: 1.1, chance: .2 },
};
export const reputacao = (s) => s.online?.pontos || 0;
const VAGAS = [[0, 2], [3, 3], [8, 4], [15, 5]]; // pontos → anúncios ao mesmo tempo
export const vagas = (s) => VAGAS.findLast(([p]) => reputacao(s) >= p)[1];
export const proximaVaga = (s) => VAGAS.find(([p]) => reputacao(s) < p) || null;
export const anunciadas = (s) => s.compras.filter(c => c.anuncio);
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
  const aleat = gerador(s.semente ^ 0x2f6e2b1), r = { vendidas: [], devolvidas: [], recebido: 0 };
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
