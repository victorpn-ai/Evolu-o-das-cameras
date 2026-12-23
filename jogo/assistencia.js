// Assistência técnica do Tanaka-san, numa oficina na rua, ao lado da escada da loja: avaliar (pago) e consertar.
// Aqui ficam as regras e a tela; o lugar em 3D está em tecnica3d.js e a fachada em escada.js.
//
// Regras, para ajustar num lugar só:
// - O Mori-san deixa levar a sacola até lá sem pagar. O Tanaka-san avalia o que está nela e o que já é seu. Diz os defeitos e o valor de verdade.
// - A avaliação custa uma parte fixa mais uma parte do preço da peça, até um teto (AVALIACAO).
// - Peça já comprada: se faltar dinheiro, ele aceita o que você tiver. Sem isso, quem zerou a carteira não poderia vender nada.
// - O laudo de uma peça da loja vale até o fim da visita (SAVE.laudos), e com ele a pechincha dá mais certo (pechincha.js).
import { NOTAS, defeitoDe, veredito } from "./achados.js";
import { iene } from "./carteira.js";
import { cem, custoConserto, semDefeito } from "./balcao.js";

export const TECNICO = "Tanaka-san";
export const AVALIACAO = { fixo: 500, parte: .05, teto: 8000 };
export const custoAvaliacao = (preco) => Math.min(AVALIACAO.teto, cem(AVALIACAO.fixo + preco * AVALIACAO.parte));
export const custoDaMinha = (s, c) => Math.min(s.dinheiro, custoAvaliacao(c.pago));

export const temLaudo = (s, est) => !!s.laudos?.[est.n];
// Os dois devolvem quanto custou, ou null se não deu.
export function avaliarDaLoja(s, est) {
  const v = custoAvaliacao(est.precoNum); if (temLaudo(s, est) || v > s.dinheiro) return null;
  s.dinheiro -= v; (s.laudos ||= {})[est.n] = true; return v;
}
export function avaliarMinha(s, c) {
  if (c.inspecionado || c.anuncio) return null;
  const v = custoDaMinha(s, c); s.dinheiro -= v; c.inspecionado = true; return v;
}
const lista = (nomes) => nomes.length ? nomes.join(", ").replace(/, ([^,]*)$/, " e $1").toLowerCase() : "nenhum defeito";
export const textoLaudo = (est) => `${lista(est.estado.defeitos.map(d => d.txt)).replace(/^./, l => l.toUpperCase())}. Vale ${iene(est.valor)}.`;
export const falaLaudo = (nomes, preco, valor, comprada) => `${TECNICO} achou: ${lista(nomes)}. Vale ${iene(valor)}, e ${comprada ? "você pagou" : "a loja pede"} ${iene(preco)}. ` +
  (comprada ? veredito(preco, valor).txt : { achado: "Achado! Vale bem mais do que a etiqueta.", cilada: "Cilada: caro para o estado em que está.", justo: "Preço justo." }[veredito(preco, valor).k]);

// ---------- tela (usa a mesma janela e o mesmo estilo do balcão) ----------
function el(tag, txt, classe) { const e = document.createElement(tag); if (txt) e.textContent = txt; if (classe) e.className = classe; return e; }
function botao(txt, acao, dados = {}, classe = "") { const b = el("button", txt, classe); b.dataset.acao = acao; Object.assign(b.dataset, dados); return b; }
const etiquetaNota = (id) => NOTAS[id] && `${NOTAS[id].jp} ${NOTAS[id].pt}`;

// x: { sacola: [{nome, est}] }
export function desenharAssistencia(raiz, s, x) {
  raiz.replaceChildren(el("h2", "Assistência técnica · 修理"), el("div", `Carteira ${iene(s.dinheiro)}`, "bl-resumo"));
  raiz.append(el("div", `${TECNICO} abre a peça e diz tudo: os defeitos e quanto ela vale. Cobra ${iene(AVALIACAO.fixo)} mais ${AVALIACAO.parte * 100}% do preço, no máximo ${iene(AVALIACAO.teto)}. O conserto fica pronto na próxima visita.`, "bl-fraco"));
  if (!x.sacola.length && !s.compras.length) { raiz.append(el("p", "Você não trouxe nada. Pegue uma peça na loja, aperte C para pôr na sacola e volte aqui.")); return; }

  if (x.sacola.length) {
    raiz.append(el("h3", "Na sacola, ainda não pagas", "bl-titulo")); const l = el("div", "", "bl-lista");
    x.sacola.forEach(({ nome, est }, i) => {
      const card = el("div", "", "bl-card"), custo = custoAvaliacao(est.precoNum);
      card.append(el("b", nome, "bl-nome"), el("div", [etiquetaNota(est.estado?.nota), `a loja pede ${est.preco}`, temLaudo(s, est) && `vale ${iene(est.valor)}`].filter(Boolean).join(" · "), "bl-fraco"));
      if (temLaudo(s, est)) {
        for (const d of est.estado.defeitos) { const li = el("div", "", "bl-defeito"), n = el("span", d.txt); n.append(el("div", d.pista, "bl-fraco")); li.append(n); card.append(li); }
        card.append(el("div", est.estado.defeitos.length ? "Mostre o laudo ao Mori-san para pechinchar." : "Nenhum defeito.", "bl-fraco"));
      } else {
        const bs = el("div", "", "bl-botoes"), b = botao(`Avaliar por ${iene(custo)}`, "avaliar-sacola", { i }, "bl-forte"); b.disabled = custo > s.dinheiro;
        bs.append(b); if (b.disabled) bs.append(el("span", "Falta dinheiro.", "bl-ruim")); card.append(bs);
      }
      l.append(card);
    });
    raiz.append(l);
  }

  if (!s.compras.length) return;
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
