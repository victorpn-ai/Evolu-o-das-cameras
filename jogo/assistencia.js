// Assistência técnica do Tanaka-san, numa oficina na rua, ao lado da escada da loja: avaliar (pago) e consertar.
// Aqui ficam as regras e a tela; o lugar em 3D está em tecnica3d.js e a fachada em escada.js.
//
// Regras, para ajustar num lugar só:
// - O Tanaka-san só abre câmera que já é sua, e diz os defeitos e o valor de verdade. Esse é o risco do jogo: a certeza só vem depois de pagar.
// - A avaliação custa uma parte fixa mais uma parte do preço que você pagou, até um teto (AVALIACAO).
// - Se faltar dinheiro, ele aceita o que você tiver. Sem isso, quem zerou a carteira não poderia vender nada.
import { NOTAS, defeitoDe, veredito } from "./achados.js";
import { iene } from "./carteira.js";
import { cem, custoConserto, semDefeito } from "./balcao.js";

export const TECNICO = "Tanaka-san";
export const AVALIACAO = { fixo: 500, parte: .05, teto: 8000 };
export const custoAvaliacao = (preco) => Math.min(AVALIACAO.teto, cem(AVALIACAO.fixo + preco * AVALIACAO.parte));
export const custoDaMinha = (s, c) => Math.min(s.dinheiro, custoAvaliacao(c.pago));

// Devolve quanto custou, ou null se não deu.
export function avaliarMinha(s, c) {
  if (c.inspecionado || c.anuncio) return null;
  const v = custoDaMinha(s, c); s.dinheiro -= v; c.inspecionado = true; return v;
}
const lista = (nomes) => nomes.length ? nomes.join(", ").replace(/, ([^,]*)$/, " e $1").toLowerCase() : "nenhum defeito";
export const falaLaudo = (nomes, pago, valor) => `${TECNICO} achou: ${lista(nomes)}. Vale ${iene(valor)}, e você pagou ${iene(pago)}. ${veredito(pago, valor).txt}`;

// ---------- tela (usa a mesma janela e o mesmo estilo do balcão) ----------
function el(tag, txt, classe) { const e = document.createElement(tag); if (txt) e.textContent = txt; if (classe) e.className = classe; return e; }
function botao(txt, acao, dados = {}, classe = "") { const b = el("button", txt, classe); b.dataset.acao = acao; Object.assign(b.dataset, dados); return b; }
const etiquetaNota = (id) => NOTAS[id] && `${NOTAS[id].jp} ${NOTAS[id].pt}`;

export function desenharAssistencia(raiz, s) {
  raiz.replaceChildren(el("h2", "Assistência técnica · 修理"), el("div", `Carteira ${iene(s.dinheiro)}`, "bl-resumo"));
  raiz.append(el("div", `${TECNICO} abre a peça e diz tudo: os defeitos e quanto ela vale. Cobra ${iene(AVALIACAO.fixo)} mais ${AVALIACAO.parte * 100}% do preço, no máximo ${iene(AVALIACAO.teto)}. Só atende peça sua: a que ainda não foi paga, ele não abre. O conserto fica pronto no dia seguinte.`, "bl-fraco"));
  if (!s.compras.length) { raiz.append(el("p", "Você ainda não tem nenhuma peça. Compre uma na loja, aqui embaixo, e volte.")); return; }

  raiz.append(el("h3", "Suas peças", "bl-titulo")); const l = el("div", "", "bl-lista");
  s.compras.map((c, i) => [c, i]).reverse().forEach(([c, i]) => {
    const card = el("div", "", "bl-card");
    card.append(el("b", c.nome, "bl-nome"), el("div", [etiquetaNota(c.nota), `pagou ${iene(c.pago)}` + (c.consertos ? ` + ${iene(c.consertos)} de conserto` : ""), c.inspecionado && `vale ${iene(c.valor)}`].filter(Boolean).join(" · "), "bl-fraco"));
    if (c.anuncio) card.append(el("div", "Anunciada online: tire o anúncio em casa para mexer nela aqui.", "bl-fraco"));
    else if (!c.inspecionado) { const bs = el("div", "", "bl-botoes"); bs.append(botao(`Avaliar por ${iene(custoDaMinha(s, c))}`, "avaliar", { i }, "bl-forte")); card.append(bs); }
    else if (!c.defeitos?.length) card.append(el("div", "Sem defeitos.", "bl-fraco"));
    if (c.inspecionado) for (const id of c.defeitos || []) {
      const d = defeitoDe(c.tipo, id), custo = custoConserto(c, id), li = el("div", "", "bl-defeito");
      const nome = el("span", d?.txt || id); if (d) nome.append(el("div", d.pista, "bl-fraco")); li.append(nome); // liga a pista ao nome do defeito
      if (c.conserto?.defeitos.includes(id)) li.append(el("i", "na oficina"));
      else if (custo === null) li.append(el("i", "sem conserto"));
      else { const b = botao(`Consertar ${iene(custo)}`, "consertar", { i, id }); b.disabled = custo > s.dinheiro || !!c.anuncio; li.append(el("i", `passa a valer ${iene(semDefeito(c, id).valor)}`), b); }
      card.append(li);
    }
    l.append(card);
  });
  raiz.append(l);
}
