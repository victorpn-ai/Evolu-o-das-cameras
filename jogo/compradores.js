// Pedidos de compradores pela internet: alguém procura uma peça, e você acha na loja, conserta se precisar e envia.
// Só as regras. A lista aparece no notebook de casa (bancada.js, aba Pedidos) e no celular, na loja (tecla O).
//
// - Chega um pedido novo na maioria dos dias, até ABERTOS ao mesmo tempo, com alguns dias de prazo.
// - Paga uma parte acima do valor da peça, até o limite do comprador, sem a taxa e o frete do anúncio comum.
// - O pacote sai na hora e a resposta vem no dia seguinte (receberOnline, em oficina.js). Se o comprador achar um defeito
//   que o pedido não aceita e você não viu, ele devolve: o pedido se perde, você paga o frete e a reputação cai.
// - Os pedidos saem do número do save e do dia, então recarregar a página não troca nada.
import { gerador, secao, faixaUsd, faixaLente, pesoIdade, pesoRaridade, marcaDe, DOLAR, MUSEU } from "./estoque.js";
import { defeitoDe } from "./achados.js";
import { cem } from "./balcao.js";
import { diaDe } from "./demanda.js";

export const ABERTOS = 3;
const CHANCE = .65, PRAZO = [3, 5];
const VALOR = [6000, 90000];       // valor de mercado das peças que os compradores procuram
const LIMITE = [1.15, 1.5];        // limite do comprador, sobre o valor da peça que serviu de modelo para o pedido
// estado: o que o comprador aceita. paga: quanto dá pelo valor da peça.
export const ESTADOS = {
  funciona: { txt: "funcionando, pode ter defeito leve", paga: [1.2, 1.35], parte: .55 },
  perfeita: { txt: "sem nenhum defeito", paga: [1.35, 1.55], parte: .25 },
  restauro: { txt: "aceita com defeito, para restaurar", paga: [1.15, 1.3], parte: .2 },
};
const SECOES = { slr: "SLR de filme", dslr: "DSLR", mirrorless: "Mirrorless", rf: "Telemétrica", medio: "Câmera clássica ou de médio formato", compacta: "Compacta" };
const GENTE = ["Haruka, de Nagoya", "Kenji, de Osaka", "Marta, de Lisboa", "Sofia, de São Paulo", "Lucas, do Porto", "Yuki, de Sapporo", "Emma, de Berlim", "Jonas, de Oslo", "Mei, de Taipei", "Daniel, de Curitiba", "Clara, de Lyon", "Takumi, de Fukuoka"];
const MOTIVOS = ["É para voltar a fotografar com filme.", "Quero dar de presente ao meu pai.", "Tive uma igual e me arrependi de vender.", "É para um curso de fotografia.", "Estou completando a minha coleção.", "Vou viajar e quero levar comigo.", "É para um cenário de cinema."];
const MOTIVO_RESTAURO = ["Restauro por hobby e gosto do desafio.", "Preciso de peças para outra igual."];

const um = (l, r) => l[r() * l.length | 0], entre = ([a, b], r) => a + (b - a) * r();
const mercado = (x) => { const f = x.encaixe ? faixaLente(x) : faixaUsd(x); return f ? (f[0] + f[1]) / 2 * DOLAR : 0; };
function sorteado(l, r) { const p = (x) => pesoIdade(x.y ?? x.ano) * pesoRaridade(x); let v = r() * l.reduce((t, x) => t + p(x), 0); for (const x of l) if ((v -= p(x)) <= 0) return x; return l.at(-1); }
const decada = (x) => Math.floor((x.y || 0) / 10) * 10;
const nomeDe = (c) => !c.b || c.b === "URSS" || c.n.includes(c.b) ? c.n : `${c.b} ${c.n}`;

// A peça do catálogo é o que o pedido procura? (sem olhar o estado)
export function combina(p, x) {
  if (!x || !!x.encaixe !== (p.tipo === "lente")) return false;
  if (p.modelo) return x.id === p.modelo;
  if (p.encaixe) return x.encaixe === p.encaixe;
  return secao(x) === p.secao && (!p.decada || decada(x) === p.decada) && (!p.marca || marcaDe(x) === p.marca);
}
export function textoDo(p) {
  const l = p.modelo ? p.nome : p.encaixe ? `Lente de encaixe ${p.encaixe}` : [SECOES[p.secao], p.marca, p.decada && `dos anos ${p.decada >= 2000 ? p.decada : p.decada - 1900}`].filter(Boolean).join(" ");
  return `${l}, ${ESTADOS[p.estado].txt}`;
}

function criar(d, r, { cameras, lentes }) {
  const cabe = (x) => { const v = mercado(x); return v >= VALOR[0] && v <= VALOR[1] && !MUSEU.has(x.id); };
  const cams = cameras.filter(cabe), lens = lentes.filter(cabe), jeito = r(), p = { id: d, dia: d, ate: d + Math.round(entre(PRAZO, r)), quem: um(GENTE, r) };
  let x, bonus = 0;
  if (jeito < .2 && lens.length) {
    x = sorteado(lens, r); p.tipo = "lente"; if (lens.filter(l => l.encaixe === x.encaixe).length >= 3) p.encaixe = x.encaixe; else { p.modelo = x.id; p.nome = x.nome; }
  } else {
    x = sorteado(jeito < .4 ? cams.filter(c => (c.rr || 1) <= 2) : cams, r); p.tipo = "camera"; p.secao = secao(x);
    if (jeito < .4) { p.modelo = x.id; p.nome = nomeDe(x); bonus = .15; } // um modelo certo é mais difícil de achar
    else if (jeito < .7) p.decada = decada(x); else p.marca = marcaDe(x);
    // pedido com menos de 4 modelos possíveis fica largo demais para achar: pede só o tipo
    if (!p.modelo && cams.filter(c => combina(p, c)).length < 4) { delete p.decada; delete p.marca; }
  }
  let e = r(); p.estado = Object.keys(ESTADOS).find(k => (e -= ESTADOS[k].parte) < 0) || "funciona";
  p.paga = Math.round((entre(ESTADOS[p.estado].paga, r) + bonus) * 20) / 20;
  p.limite = Math.round(mercado(x) * (entre(LIMITE, r) + bonus) / 1000) * 1000;
  p.motivo = um(p.estado === "restauro" ? MOTIVO_RESTAURO : MOTIVOS, r);
  return p;
}

// Tira os vencidos e cria os que faltam até hoje. Devolve os que chegaram hoje. O primeiro chega no dia 2.
export function atualizarPedidosOnline(s, catalogo) {
  const hoje = diaDe(s), P = s.compradores ||= { ate: Math.max(1, hoje - 1), lista: [], feitos: 0, nasceu: Math.max(2, hoje) }, novos = [];
  P.lista = P.lista.filter(p => p.ate >= hoje);
  for (let d = Math.max(P.ate + 1, hoje - 2); d <= hoje; d++) {
    const r = gerador(((s.mundo ??= s.semente) ^ Math.imul(d + 11, 0x9e3779b1)) >>> 0);
    if (P.lista.length >= ABERTOS || (r() >= CHANCE && d !== P.nasceu)) continue;
    const p = criar(d, r, catalogo); P.lista.push(p); if (d === hoje) novos.push(p);
  }
  P.ate = Math.max(P.ate, hoje);
  return novos;
}
export const abertos = (s) => s.compradores?.lista || [];
export const enviadas = (s) => s.compras.filter(c => c.anuncio?.pedido);

// Quanto o comprador paga por uma peça que parece valer isso.
export const pagamento = (p, valor) => Math.min(p.limite, cem(valor * p.paga));
const serio = (tipo, ids) => ids.reduce((m, d) => m * (defeitoDe(tipo, d)?.mult ?? 1), 1) < .85;
// Os defeitos (ids) fazem o comprador recusar?
export const recusa = (p, tipo, ids) => p.estado === "perfeita" ? ids.length > 0 : p.estado === "funciona" ? serio(tipo, ids) : false;

export function enviar(s, c, p, valor) {
  if (c.anuncio || c.conserto || !abertos(s).includes(p) || (p.estado === "restauro" && !c.inspecionado)) return false;
  s.compradores.lista = s.compradores.lista.filter(x => x !== p);
  c.anuncio = { visita: s.visitas, pedido: p, preco: pagamento(p, valor) };
  return true;
}
// Desistir antes de dormir: o pedido volta para a lista.
export function desistir(s, c) { const p = c.anuncio?.pedido; if (!p) return; delete c.anuncio; s.compradores.lista.push(p); }
