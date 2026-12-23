// Tela da bancada em casa: testar e consertar, comprar ferramentas e vender online. As regras ficam em oficina.js.
import { NOTAS, defeitoDe } from "./achados.js";
import { iene } from "./carteira.js";
import { semDefeito } from "./balcao.js";
import {
  FERRAMENTAS, ESTRAGO, ACERTOS, TETO, TRABALHOS, PRECOS, TAXA, FRETE, tem, comprarFerramenta, conhecidos, pareceValer, podeTestar, testarEmCasa,
  nivel, material, restamTrabalhos, larguraAlvo, impedeTrabalho, comecarTrabalho, terminarTrabalho,
  reputacao, vagas, proximaVaga, anunciadas, precoOnline, liquido, chance, anunciar, tirarAnuncio,
} from "./oficina.js";
import { situacao, mercado, DIAS_NO_GRAFICO } from "./demanda.js";

const ABAS = [["bancada", "Bancada"], ["ferramentas", "Ferramentas"], ["online", "Vender online"]];
const IDA_E_VOLTA = [0, 2200, 1900, 1600]; // tempo do ponteiro na barra, em ms, por dificuldade
const pc = (v) => Math.round(v * 100) + "%";
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const nomeDefeito = (id, tipo) => (defeitoDe(tipo, id) || defeitoDe("camera", id) || defeitoDe("lente", id))?.txt || id;
function el(tag, txt, classe) { const e = document.createElement(tag); if (txt) e.textContent = txt; if (classe) e.className = classe; return e; }
function botao(txt, acao, dados = {}, classe = "") { const b = el("button", txt, classe); b.type = "button"; b.dataset.acao = acao; Object.assign(b.dataset, dados); return b; }

const porcento = (v) => { const p = Math.round((v - 1) * 100); return p > 0 ? `+${p}%` : p < 0 ? `−${-p}%` : "0%"; };
// Linha da procura de um modelo: selo, gráfico dos últimos dias e o motivo.
function linhaDemanda(s, c) {
  const d = situacao(s, c.id), l = el("div", "", "bn-demanda " + d.tipo);
  const x = (i) => 2 + i * 76 / (DIAS_NO_GRAFICO - 1), y = (v) => 12 - (v - 1) * 20; // 60% a 140% cabem em 24 de altura
  l.append(el("b", { alta: "▲ Em alta ", baixa: "▼ Em baixa ", normal: "Procura normal " }[d.tipo] + porcento(d.v)));
  l.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 80 24" role="img" aria-label="Procura nos últimos ${DIAS_NO_GRAFICO} dias: ${d.dias.map(porcento).join(", ")}"><path class="meio" d="M0 12H80"/><polyline points="${d.dias.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}"/><circle cx="${x(DIAS_NO_GRAFICO - 1)}" cy="${y(d.v).toFixed(1)}" r="2"/></svg>`);
  if (d.motivo) l.append(el("span", d.motivo));
  return l;
}

// x: { catalogo(): [{ id, nome }] de tudo o que existe, avisar(txt, ms), aoMudar(): salva e atualiza a carteira, aoComprarFerramenta(): redesenha a mesa 3D, aoFechar(porGesto) }
export function montarTelaBancada(caixa, s, x) {
  let aba = "bancada", jogo = null;
  caixa.innerHTML = `<button type="button" class="bn-fechar" title="Fechar (B ou Esc)" aria-label="Fechar a bancada">×</button><div class="bn-miolo"></div>`;
  const raiz = caixa.querySelector(".bn-miolo");
  const aberta = () => caixa.classList.contains("ver");
  const i = (c) => s.compras.indexOf(c);

  function topo() {
    const abas = el("div", "", "bn-abas");
    for (const [id, nome] of ABAS) { const b = botao(nome, "aba", { aba: id }, id === aba ? "ativa" : ""); if (id === aba) b.setAttribute("aria-current", "page"); abas.append(b); }
    raiz.replaceChildren(el("h2", "Oficina em casa · 作業台"), el("div", `Carteira ${iene(s.dinheiro)}`, "bl-resumo"), abas);
  }
  function cartao(c, info) {
    const card = el("div", "", "bl-card"), nota = NOTAS[c.nota];
    card.append(el("b", c.nome, "bl-nome"), el("div", [nota && `${nota.jp} ${nota.pt}`, `pagou ${iene(c.pago)}` + (c.consertos ? ` + ${iene(c.consertos)} de conserto` : ""), info].filter(Boolean).join(" · "), "bl-fraco"));
    return card;
  }
  const valor = (c) => c.inspecionado ? `vale ${iene(c.valor)}` : `parece valer ${iene(pareceValer(c))}`;

  function desenharTrabalhos() {
    const nv = nivel(s), sobra = restamTrabalhos(s);
    raiz.append(el("p", `Nível ${nv.nome}` + (nv.proximo ? ` (${nv.n} de ${nv.proximo[0]} consertos para ${nv.proximo[1]})` : "") + ` · ${sobra ? `dá para fazer mais ${plural(sobra, "conserto", "consertos")} nesta visita` : "sem mais consertos nesta visita"}`, "bn-linha"));
    raiz.append(el("p", `Cada conserto tem 3 passos. Acerte ${ACERTOS} para dar certo. Se errar os 3, a peça perde ${pc(ESTRAGO)} do valor. O material é gasto de qualquer jeito.`, "bl-fraco"));
    if (!s.compras.length) { raiz.append(el("p", "A bancada está vazia. Compre alguma coisa na loja: o junk é ótimo para praticar.")); return; }
    const comTrabalho = s.compras.filter(c => !c.anuncio && !c.conserto && (!c.inspecionado || conhecidos(c).length));
    const fora = s.compras.length - comTrabalho.length, lista = el("div", "", "bl-lista");
    for (const c of comTrabalho.reverse()) {
      const card = cartao(c, valor(c));
      for (const id of conhecidos(c)) {
        const l = el("div", "", "bl-defeito"), nome = el("span", nomeDefeito(id, c.tipo)); l.append(nome);
        const imp = impedeTrabalho(s, c, id);
        if (imp) {
          l.append(el("i", imp.txt));
          if (imp.ferramenta) l.append(botao("Ver ferramenta", "aba", { aba: "ferramentas" }));
        } else {
          const depois = semDefeito(c, id);
          if (c.inspecionado) l.append(el("i", `passa a valer ${iene(depois.valor)}`)); else l.append(el("i", ["", "fácil", "médio", "difícil"][TRABALHOS[id].dif]));
          l.append(botao(`Consertar, material ${iene(material(c, id))}`, "consertar", { i: i(c), id }, "bl-forte"));
        }
        card.append(l);
      }
      if (!c.inspecionado) {
        const pode = podeTestar(s, c), bs = el("div", "", "bl-botoes");
        card.append(el("div", pode ? "Ainda não testada em casa." : "Algo ainda parece errado, mas falta ferramenta para descobrir. O Tanaka-san, na loja, avalia por um valor.", "bl-fraco bn-obs"));
        if (pode) { bs.append(botao("Testar com o que tenho", "testar", { i: i(c) })); card.append(bs); }
      }
      lista.append(card);
    }
    raiz.append(lista);
    if (fora) raiz.append(el("p", `${plural(fora, "peça está sem nada para fazer, anunciada ou na oficina da loja", "peças estão sem nada para fazer, anunciadas ou na oficina da loja")}.`, "bl-fraco"));
  }

  function desenharFerramentas() {
    raiz.append(el("p", `Cada ferramenta serve para certos defeitos. Peças que valem mais de ${iene(TETO)} pedem também o microscópio, e as mais caras, a bancada de mestre.`, "bl-fraco"));
    const lista = el("div", "", "bn-ferramentas");
    for (const f of FERRAMENTAS) {
      const minha = tem(s, f.id), card = el("div", "", "bl-card" + (minha ? " bn-minha" : ""));
      card.append(el("b", f.nome, "bl-nome"), el("div", f.desc, "bl-fraco"));
      card.append(el("div", f.teto ? `Abre: peças ${f.teto === Infinity ? "de qualquer valor" : `de até ${iene(f.teto)}`}` : `Conserta: ${f.conserta.map(d => nomeDefeito(d).toLowerCase()).join(", ")}`, "bn-serve"));
      if (minha) card.append(el("div", "✓ Na sua bancada", "bn-tenho"));
      else {
        const falta = f.precisa && !tem(s, f.precisa), b = botao(`Comprar por ${iene(f.preco)}`, "ferramenta", { id: f.id }, "bl-forte");
        b.disabled = falta || f.preco > s.dinheiro;
        const bs = el("div", "", "bl-botoes"); bs.append(b);
        if (falta) bs.append(el("span", `Antes: ${FERRAMENTAS.find(g => g.id === f.precisa).nome}`, "bl-fraco"));
        else if (b.disabled) bs.append(el("span", `Faltam ${iene(f.preco - s.dinheiro)}`, "bl-fraco"));
        card.append(bs);
      }
      lista.append(card);
    }
    raiz.append(lista);
  }

  // o que está subindo e caindo na internet hoje, inclusive o que você não tem: ajuda a escolher o que procurar na loja
  function quadroDoMercado() {
    const m = mercado(s, x.catalogo?.() || []), q = el("div", "", "bn-mercado"), meus = new Set(s.compras.map(c => c.id));
    for (const [tipo, nome] of [["alta", "▲ Mais procuradas hoje"], ["baixa", "▼ Em baixa hoje"]]) {
      const col = el("div", "", tipo), ul = el("ul"); col.append(el("b", nome), ul);
      for (const p of m[tipo]) { const li = el("li"); li.append(el("span", p.nome + (meus.has(p.id) ? " (você tem)" : "")), el("i", porcento(p.v))); ul.append(li); }
      if (!m[tipo].length) ul.append(el("li", "Nada fora do normal."));
      q.append(col);
    }
    return q;
  }
  function desenharOnline() {
    const no = anunciadas(s), v = vagas(s), prox = proximaVaga(s);
    raiz.append(el("p", `${no.length} de ${v} anúncios no ar · ${plural(reputacao(s), "ponto", "pontos")} de reputação` + (prox ? ` (com ${prox[0]}, cabem ${prox[1]} anúncios)` : ""), "bn-linha"));
    raiz.append(el("p", `O resultado sai quando você volta à loja em outro dia. O site fica com ${pc(TAXA)} e o envio custa ${iene(FRETE)}. A procura de cada modelo muda com os dias e puxa o preço junto. Os defeitos que você conhece vão no anúncio. Se o comprador achar um defeito sério que você não viu, ele devolve a peça e a sua reputação cai.`, "bl-fraco"));
    raiz.append(quadroDoMercado());
    if (!s.compras.length) { raiz.append(el("p", "Você ainda não tem nada para anunciar.")); return; }
    const lista = el("div", "", "bl-lista"), livres = s.compras.filter(c => !c.anuncio && !c.conserto).reverse();
    for (const c of no) {
      const card = cartao(c, valor(c)); card.classList.add("bn-noar");
      const bs = el("div", "", "bl-botoes");
      bs.append(el("span", `No ar por ${iene(c.anuncio.preco)}. Você recebe ${iene(liquido(c.anuncio.preco))}.`), botao("Tirar o anúncio", "tirar", { i: i(c) }));
      card.append(linhaDemanda(s, c), bs, el("div", `Hoje, ${pc(chance(s, c, c.anuncio.faixa))} de chance por visita. O preço é o do dia em que você anunciou.`, "bl-fraco")); lista.append(card);
    }
    for (const c of livres) {
      const card = cartao(c, valor(c)), sabe = conhecidos(c), bs = el("div", "", "bn-precos");
      card.append(linhaDemanda(s, c));
      if (sabe.length) card.append(el("div", `No anúncio: ${sabe.map(d => nomeDefeito(d, c.tipo).toLowerCase()).join(", ")}.`, "bl-fraco"));
      if (!c.inspecionado) card.append(el("div", "Pode ter defeito escondido. Teste na bancada ou leve ao Tanaka-san antes de anunciar.", "bl-ruim bn-obs"));
      if (liquido(precoOnline(s, c, "alto")) <= 0) card.append(el("div", "Vale tão pouco que o envio come o lucro.", "bl-fraco"));
      else {
        for (const [id, p] of Object.entries(PRECOS)) {
          const preco = precoOnline(s, c, id), b = botao("", "anunciar", { i: i(c), faixa: id });
          b.append(el("b", p.nome), el("span", `${iene(preco)}, você recebe ${iene(Math.max(0, liquido(preco)))}`), el("span", `${pc(chance(s, c, id))} de chance por visita`));
          b.disabled = no.length >= v || liquido(preco) <= 0; bs.append(b);
        }
        card.append(bs);
      }
      lista.append(card);
    }
    raiz.append(lista);
  }

  // ---------- o conserto: parar o ponteiro na área certa, 3 vezes ----------
  function abrirJogo(c, id) {
    const t = TRABALHOS[id];
    jogo = { c, id, t, passo: 0, acertos: 0, largura: larguraAlvo(s, c, id), parado: true };
    raiz.replaceChildren(el("h2", nomeDefeito(id, c.tipo)), el("div", c.nome, "bl-resumo"));
    const passos = el("ol", "", "bn-passos"); for (const p of t.passos) passos.append(el("li", p));
    const barra = el("div", "", "bn-barra"); barra.append(el("i"), el("b"));
    const b = el("button", "Agora", "bn-agora"); b.type = "button";
    b.addEventListener("pointerdown", e => { e.preventDefault(); apertar(); });
    const txt = el("p", "", "bn-dica"); txt.setAttribute("aria-live", "polite");
    raiz.append(passos, barra, b, txt);
    Object.assign(jogo, { passos, alvo: barra.children[0], ponteiro: barra.children[1], botao: b, txt });
    caixa.scrollTop = 0; novoPasso();
  }
  function novoPasso() {
    const j = jogo;
    j.inicio = Math.random() * (1 - j.largura - .1) + .05;
    j.alvo.style.left = j.inicio * 100 + "%"; j.alvo.style.width = j.largura * 100 + "%";
    j.passos.children[j.passo].className = "agora";
    j.txt.textContent = "Aperte espaço (ou clique em Agora) quando o ponteiro estiver na faixa verde.";
    j.t0 = performance.now(); j.parado = false;
    const andar = () => { if (jogo !== j || j.parado) return; j.ponteiro.style.left = onde(j) * 100 + "%"; requestAnimationFrame(andar); };
    andar();
  }
  const onde = (j) => { const f = (performance.now() - j.t0) / IDA_E_VOLTA[j.t.dif] % 1; return f < .5 ? f * 2 : 2 - f * 2; };
  function apertar() {
    const j = jogo; if (!j) return;
    if (j.fim) { sairDoJogo(); return; }
    if (j.parado) return;
    j.parado = true;
    const p = onde(j), ok = p >= j.inicio && p <= j.inicio + j.largura;
    j.ponteiro.style.left = p * 100 + "%";
    j.passos.children[j.passo].className = ok ? "certo" : "errado";
    if (ok) j.acertos++;
    j.txt.textContent = ok ? "Certo." : p < j.inicio === (performance.now() - j.t0) / IDA_E_VOLTA[j.t.dif] % 1 < .5 ? "Cedo demais." : "Tarde demais.";
    j.passo++;
    setTimeout(() => { if (jogo === j) j.passo < 3 ? novoPasso() : terminar(j); }, 700);
  }
  function terminar(j) {
    const antes = nivel(s).i, r = terminarTrabalho(s, j.c, j.id, j.acertos);
    j.fim = true; x.aoMudar();
    j.txt.className = "bn-dica " + (r === "ok" ? "bn-bom" : r === "estrago" ? "bl-ruim" : "");
    j.txt.textContent = r === "ok" ? `Consertada! ${j.c.inspecionado ? `Agora vale ${iene(j.c.valor)}.` : ""}` + (nivel(s).i > antes ? ` Você subiu para ${nivel(s).nome}: a faixa verde ficou maior.` : "")
      : r === "nada" ? "Não ficou bom, mas a peça está como antes. Dá para tentar de novo com material novo."
      : `A chave escapou e deixou marcas. A peça perdeu ${pc(ESTRAGO)} do valor.`;
    j.botao.textContent = "Voltar à bancada";
  }
  // sair no meio conta os passos que faltavam como errados: o material já foi gasto
  function sairDoJogo() { const j = jogo; if (j && !j.fim) terminar(j); jogo = null; desenhar(); }

  function desenhar() { topo(); ({ bancada: desenharTrabalhos, ferramentas: desenharFerramentas, online: desenharOnline })[aba](); }
  function abrir(qual = aba) { aba = qual; jogo = null; desenhar(); caixa.classList.add("ver"); caixa.scrollTop = 0; }
  // porGesto: o navegador deixa travar o mouse de novo depois de um clique ou tecla, menos o Esc
  function fechar(porGesto = true) { if (jogo) { sairDoJogo(); return; } caixa.classList.remove("ver"); x.aoFechar?.(porGesto); }
  function tecla(e) {
    if (e.code === "Escape") { if (!e.repeat) fechar(false); }
    else if (e.code === "KeyB" && !jogo) { if (!e.repeat) fechar(); }
    else if (jogo && (e.code === "Space" || e.code === "Enter")) { e.preventDefault(); if (!e.repeat) apertar(); }
  }
  caixa.addEventListener("click", e => {
    if (e.target.closest(".bn-fechar")) { fechar(); return; }
    const b = e.target.closest("button[data-acao]"); if (!b) return;
    const c = s.compras[+b.dataset.i], { acao, id } = b.dataset;
    if (acao === "aba") { aba = b.dataset.aba; desenhar(); caixa.scrollTop = 0; return; }
    if (acao === "consertar") { if (comecarTrabalho(s, c, id)) { x.aoMudar(); abrirJogo(c, id); } return; }
    if (acao === "testar") {
      const r = testarEmCasa(s, c);
      if (r) x.avisar((r.novos ? `Você achou: ${conhecidos(c).map(d => nomeDefeito(d, c.tipo).toLowerCase()).join(", ")}. ` : "Nenhum defeito novo. ") + (r.completo ? `Teste completo: vale ${iene(c.valor)}.` : "Mas algo ainda parece errado, e falta ferramenta para descobrir."), 6000);
    } else if (acao === "ferramenta") {
      if (comprarFerramenta(s, id)) { x.avisar(`${FERRAMENTAS.find(f => f.id === id).nome} na sua bancada.`); x.aoComprarFerramenta?.(); }
    } else if (acao === "anunciar") { if (anunciar(s, c, b.dataset.faixa)) x.avisar(`${c.nome} está no ar por ${iene(c.anuncio.preco)}.`); }
    else if (acao === "tirar") tirarAnuncio(c);
    x.aoMudar(); desenhar();
  });
  return { abrir, fechar, aberta, tecla, trabalhando: () => jogo };
}

// Frase para o começo da visita, com o que aconteceu nos anúncios. r: o que receberOnline (oficina.js) devolveu.
export const noticiasOnline = (r) => [
  r.vendidas.length && `Vendeu online: ${r.vendidas.map(c => c.nome).join(", ")} (${iene(r.recebido)}).`,
  r.devolvidas.length && `Devolvida pelo comprador, com defeito que não estava no anúncio: ${r.devolvidas.map(c => c.nome).join(", ")}.`,
].filter(Boolean).join(" ");
