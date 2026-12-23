// Assistência técnica do Tanaka-san, na bancada perto da porta: avaliar (pago) e consertar.
//
// Regras, para ajustar num lugar só:
// - Ele avalia o que está na sacola (antes de você pagar) e o que já é seu. Diz os defeitos e o valor de verdade.
// - A avaliação custa uma parte fixa mais uma parte do preço da peça, até um teto (AVALIACAO).
// - Peça já comprada: se faltar dinheiro, ele aceita o que você tiver. Sem isso, quem zerou a carteira não poderia vender nada.
// - O laudo de uma peça da loja vale até o fim da visita (SAVE.laudos), e com ele a pechincha dá mais certo (pechincha.js).
import { NOTAS, defeitoDe, veredito } from "./achados.js";
import { iene } from "./carteira.js";
import { cem, custoConserto, semDefeito } from "./balcao.js";
import { criarVendedor } from "./vendedor.js";
import * as THREE from "three";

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

// ---------- o Tanaka-san e a bancada dele ----------
export const LUGAR_TECNICO = { x: 2.14, z: -1.38 }; // entre a bancada e a parede, virado para o corredor
export const BANCADA = { x0: 1.5, x1: 1.9, z0: -2.28, z1: -.48, alt: .93 };
const CORES = { camisa: 0x6f8f86, gola: 0x54716a, avental: 0x4a4038, calca: 0x39424e, sapato: 0x2a2624, cabelo: 0x2b2624, pele: 0xc98d68, rosado: 0xbf7058, oculos: 0x9a9a98 };

export function criarTecnico({ cena }) {
  return criarVendedor({ cena, lugar: LUGAR_TECNICO, giro: -Math.PI / 2, cores: CORES, avental: ["修理", "TANAKA"], visual: "tecnico" });
}
// caixa, quadro, placa e M vêm da loja (jogo.js)
export function montarBancadaTecnica({ caixa, quadro, placa, M, parede }) {
  const { x0, x1, z0, z1, alt } = BANCADA, xc = (x0 + x1) / 2, zc = (z0 + z1) / 2, cor = (c, extra) => new THREE.MeshStandardMaterial({ color: c, roughness: .7, flatShading: true, ...extra });
  caixa(x1 - x0, .035, z1 - z0, xc, alt - .0175, zc, M.madeira);
  caixa(.02, alt - .035, z1 - z0 - .04, x0 + .05, (alt - .035) / 2, zc, M.cinza);
  for (const z of [z0 + .04, z1 - .04]) caixa(x1 - x0 - .08, alt - .035, .02, xc + .02, (alt - .035) / 2, z, M.cinza);
  caixa(.3, .006, .5, xc, alt + .003, -1.38, M.tapeteVerde, false);
  const metal = cor(0x8b8f92, { metalness: .5, roughness: .4 }), preto = cor(0x24262a), vermelho = cor(0xa33a2c);
  // câmera aberta no meio do tapete, com a tampa e as chaves do lado
  caixa(.05, .07, .125, xc + .02, alt + .042, -1.38, preto); caixa(.045, .018, .115, xc + .02, alt + .086, -1.38, metal);
  caixa(.045, .004, .11, xc - .09, alt + .009, -1.24, metal, false);
  for (let i = 0; i < 4; i++) { caixa(.075, .007, .007, xc - .07, alt + .01, -1.5 - i * .025, metal, false); caixa(.045, .012, .012, xc - .01, alt + .012, -1.5 - i * .025, vermelho, false); }
  // o rádio que só pega uma estação
  caixa(.09, .14, .24, xc + .06, alt + .07, -1.98, vermelho); caixa(.004, .09, .1, xc + .012, alt + .07, -2.03, preto, false); caixa(.004, .03, .07, xc + .012, alt + .09, -1.92, metal, false);
  const antena = caixa(.005, .26, .005, xc + .06, alt + .26, -2.05, metal, false); antena.rotation.x = -.3;
  // luminária
  caixa(.12, .02, .12, xc + .06, alt + .01, -.74, preto); caixa(.014, .34, .014, xc + .06, alt + .19, -.74, metal);
  const braco = caixa(.014, .014, .3, xc + .06, alt + .36, -.88, metal); braco.rotation.x = 0;
  caixa(.09, .04, .12, xc + .06, alt + .34, -1.02, preto); caixa(.07, .004, .1, xc + .06, alt + .317, -1.02, M.luz, false);
  // placas: na frente da bancada e na parede atrás dele
  quadro(placa(["修理 · 査定", ["ASSISTÊNCIA TÉCNICA", .5]], { w: 512, h: 160, fundo: "#1e3c8c" }), .9, .28, x0 + .036, .62, -1.38, -Math.PI / 2);
  quadro(placa([[`AVALIAÇÃO ${iene(AVALIACAO.fixo)} + ${AVALIACAO.parte * 100}%`, .55], ["CONSERTOS", .45]], { w: 512, h: 160, fundo: "#f5d21a", cor: "#111" }), .62, .19, x0 + .036, .33, -1.38, -Math.PI / 2);
  quadro(placa(["カメラ修理", ["TANAKA · DESDE 1981", .45]], { w: 512, h: 160, fundo: "#fbfaf6", cor: "#1e3c8c", borda: "#1e3c8c" }), .74, .23, parede - .02, 1.93, -1.38, -Math.PI / 2);
}
