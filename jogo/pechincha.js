// Pechinchar com o Mori-san: você mostra um defeito que achou, e ele baixa o preço conforme o tamanho do problema.
//
// Regras, para ajustar num lugar só:
// - Só vale para peça na sacola, e só com o que você já descobriu: o que está à vista, as pistas dos testes ou o laudo do Tanaka-san.
// - O jogador escolhe o que mostrar. Mostrar uma coisa normal como se fosse defeito gasta a paciência dele.
// - O desconto é uma parte do que aquele defeito tira do valor (PARTE). No junk é menor: o preço já conta com defeito.
// - Dá para insistir uma vez por defeito: se colar, desce mais (INSISTIR); se não, metade do desconto volta para o preço.
// - O sorteio usa a semente da visita, e tudo fica no save: recarregar a página não dá outra chance.
import { gerador } from "./estoque.js";
import { cem } from "./balcao.js";
import { iene } from "./carteira.js";
import { testesDe, testesFeitos, pistasDe, aVista } from "./inspecao.js";
import { temLaudo } from "./assistencia.js";

export const PACIENCIA = 3;                         // quantas mancadas ele aguenta por visita
export const PARTE = { normal: .6, junk: .35 };     // parte da perda de valor que vira desconto
export const MAXIMO = { normal: .5, junk: .35 };    // desconto total de uma peça
export const INSISTIR = { mais: 1.4, chance: .5, comLaudo: .8 };

const tipo = (est) => est.junk ? "junk" : "normal";
export const paciencia = (s) => s.paciencia ?? PACIENCIA;
const ficha = (s, est) => (s.pechinchas ||= {})[est.n] ||= { de: est.precoNum, por: est.precoNum, usados: [] };
// Põe na peça o preço combinado (também ao recarregar a página).
export function aplicarCombinado(s, est) {
  const p = s.pechinchas?.[est.n]; if (!p || p.por === p.de) return;
  est.precoDe = p.de; est.precoNum = p.por; est.preco = iene(p.por);
}
// O que dá para mostrar a ele nesta peça: [{ txt, defeito }], com defeito null quando a pista é de coisa normal.
export function argumentos(s, est) {
  const usados = s.pechinchas?.[est.n]?.usados || [], defeitos = est.estado.defeitos;
  const l = temLaudo(s, est) ? defeitos.map(d => ({ txt: d.txt, defeito: d }))
    : [...new Set([...aVista(est.estado), ...testesDe(est).filter(t => testesFeitos(s, est).includes(t.id)).flatMap(t => pistasDe(est, t))])].map(txt => ({ txt, defeito: defeitos.find(d => d.pista === txt) || null }));
  return l.filter(a => !usados.includes(a.defeito?.id || a.txt));
}
const limitar = (est, p, v) => Math.max(cem(p.de * (1 - MAXIMO[tipo(est)])), cem(v));
// Mostra um argumento. Devolve { k: "nada" } (não era defeito), { k: "limite" } ou { k: "desceu", antes, mais }, com mais = preço se insistir, ou null.
export function mostrar(s, est, a) {
  const p = ficha(s, est); p.usados.push(a.defeito?.id || a.txt);
  if (!a.defeito) { s.paciencia = paciencia(s) - 1; return { k: "nada" }; }
  const antes = p.por, corte = p.de * (1 - a.defeito.mult) * PARTE[tipo(est)];
  p.por = Math.min(antes, limitar(est, p, antes - corte)); if (p.por === antes) return { k: "limite" };
  const mais = limitar(est, p, antes - corte * INSISTIR.mais);
  aplicarCombinado(s, est);
  return { k: "desceu", antes, mais: mais < p.por ? mais : null };
}
export function insistir(s, est, { antes, mais }) {
  const p = s.pechinchas[est.n], sorte = gerador((s.semente ^ Math.imul(est.n + 1, 0x9e3779b1) ^ p.usados.length * 7919) >>> 0)();
  const colou = sorte < (temLaudo(s, est) ? INSISTIR.comLaudo : INSISTIR.chance);
  if (colou) p.por = mais; else { p.por = Math.min(antes, cem((antes + p.por) / 2)); s.paciencia = paciencia(s) - 1; }
  if (p.por === p.de) { delete est.precoDe; est.precoNum = p.de; est.preco = iene(p.de); }
  aplicarCombinado(s, est);
  return colou;
}

// ---------- a conversa ----------
// x: o mesmo de criarFalas (conversa.js), mais mudouPreco(). volta(txt): fala com as saídas de sempre.
export function falasDePechincha(x, volta) {
  const s = x.SAVE, sair = ["Deixa, obrigado", null];
  const CHEGA = "Por hoje chega de desconto, hein? Desse jeito eu é que saio devendo. Volte outro dia.";
  function comecar() {
    if (paciencia(s) <= 0) return volta(CHEGA);
    if (x.sacola.length === 1) return peca(x.sacola[0]);
    return { txt: "De qual peça estamos falando?", opcoes: [...x.sacola.slice(0, 8).map(i => [`${i.nome} (${i.est.preco})`, () => peca(i)]), sair] };
  }
  function peca(i, txt) {
    if (paciencia(s) <= 0) return volta(CHEGA);
    const as = argumentos(s, i.est), ja = !!s.pechinchas?.[i.est.n];
    if (!as.length) {
      if (ja) return volta(`Da ${i.nome}, ${i.est.preco} é o meu último preço.`);
      return volta(temLaudo(s, i.est) ? `O laudo do Tanaka diz que a ${i.nome} está perfeita. Se alguma coisa, eu devia era cobrar mais.` : `Baixar por quê? Me mostre um problema na ${i.nome} e a gente conversa. Faça os testes com ela na mão, ou peça um laudo ao Tanaka, aqui em cima, na rua.`);
    }
    return { txt: txt || `${i.nome}, ${i.est.preco}. ${i.est.junk ? "É junk, o preço já conta com defeito. Mas diga" : "E por que eu deveria baixar? Diga"}: o que você achou de errado?`, opcoes: [...as.slice(0, 8).map(a => [a.txt, () => usar(i, a)]), sair] };
  }
  const outra = (i) => argumentos(s, i.est).length && paciencia(s) > 0 ? [["Tem mais uma coisa…", () => peca(i, "Mais uma? Diga lá.")]] : [];
  function usar(i, a) {
    const r = mostrar(s, i.est, a); x.mudouPreco();
    if (r.k === "nada") {
      const fala = "Hm? Mas isso é normal. É assim mesmo que ela tem que ser.";
      return paciencia(s) > 0 ? { txt: `${fala} Não me faça perder tempo, hein?`, opcoes: [...outra(i), sair] } : volta(`${fala} ${CHEGA}`);
    }
    if (r.k === "limite") return volta(`Já baixei tudo o que dava. ${i.est.preco} e não se fala mais nisso.`);
    const grave = a.defeito.mult < .6 ? "Puxa, isso é sério. Passou por mim." : a.defeito.mult < .85 ? "É, tem razão. Isso eu não tinha visto." : "Isso é coisa pequena, mas tudo bem.";
    const op = [["Fechado, obrigado", () => volta(`Combinado: ${i.est.preco}. É só pagar quando quiser.`)]];
    if (r.mais) op.push([`Faz por ${iene(r.mais)}?`, () => insistiu(i, r)]);
    return { txt: `${grave} De ${iene(r.antes)}, faço por ${i.est.preco}.`, opcoes: [...op, ...outra(i)] };
  }
  function insistiu(i, r) {
    const ok = insistir(s, i.est, r); x.mudouPreco();
    return { txt: ok ? `Você é duro na queda… ${i.est.preco}, então. Só não conte para a minha esposa.` : `Aí não. Já estava bom, e você quis mais. Agora é ${i.est.preco}.`, opcoes: [["Está bem, combinado", () => volta("Combinado.")], ...outra(i)] };
  }
  return { comecar };
}
