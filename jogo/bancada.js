// Tela da bancada em casa: testar e consertar, comprar ferramentas e vender online. As regras ficam em oficina.js.
import { NOTAS, defeitoDe } from "./achados.js";
import { iene } from "./carteira.js";
import { semDefeito } from "./balcao.js";
import {
  FERRAMENTAS, MARCA, QUEBRA, IMPREVISTOS, TETO, TRABALHOS, PRECOS, TAXA, FRETE, tem, comprarFerramenta, conhecidos, pareceValer, podeTestar, testarEmCasa,
  nivel, material, restamTrabalhos, dificuldade, riscoDeImprevisto, impedeTrabalho, comecarTrabalho, errarPasso, terminarTrabalho,
  reputacao, vagas, proximaVaga, anunciadas, precoOnline, liquido, chance, anunciar, tirarAnuncio,
} from "./oficina.js";
import { situacao, mercado, diaDe, DIAS_NO_GRAFICO } from "./demanda.js";
import { custoConserto } from "./balcao.js";
import { jogar } from "./minijogos.js";
import { escapou, ajuda } from "./sorte.js";
import { ABERTOS, abertos, enviadas, combina, recusa, pagamento, enviar, desistir, textoDo } from "./compradores.js";

const ABAS = [["bancada", "Bancada"], ["ferramentas", "Ferramentas"], ["online", "Vender online"], ["pedidos", "Pedidos"]];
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

// x: { catalogo(): [{ id, nome }] de tudo o que existe, ficha(c): a câmera ou lente do site de uma compra, avisar(txt, ms), aoMudar(): salva e atualiza a carteira, aoComprarFerramenta(): redesenha a mesa 3D, aoFechar(porGesto) }
export function montarTelaBancada(caixa, s, x) {
  let aba = "bancada", jogo = null;
  caixa.innerHTML = `<button type="button" class="bn-fechar" title="Fechar (B ou Esc)" aria-label="Fechar a bancada">×</button><div class="bn-miolo"></div>`;
  const raiz = caixa.querySelector(".bn-miolo");
  const aberta = () => caixa.classList.contains("ver");
  const i = (c) => s.compras.indexOf(c);

  function topo() {
    const abas = el("div", "", "bn-abas");
    for (const [id, nome] of ABAS) { const b = botao(nome + (id === "pedidos" && abertos(s).length ? ` (${abertos(s).length})` : ""), "aba", { aba: id }, id === aba ? "ativa" : ""); if (id === aba) b.setAttribute("aria-current", "page"); abas.append(b); }
    raiz.replaceChildren(el("h2", "Oficina em casa · 作業台"), el("div", `Carteira ${iene(s.dinheiro)}`, "bl-resumo"), abas);
  }
  function cartao(c, info) {
    const card = el("div", "", "bl-card"), nota = NOTAS[c.nota];
    card.append(el("b", c.nome, "bl-nome"), el("div", [nota && `${nota.jp} ${nota.pt}`, `pagou ${iene(c.pago)}` + (c.consertos ? ` + ${iene(c.consertos)} de conserto` : ""), info].filter(Boolean).join(" · "), "bl-fraco"));
    if (c.marcas) card.append(el("div", `${plural(c.marcas, "marca", "marcas")} de conserto feito em casa.`, "bl-fraco"));
    return card;
  }
  const valor = (c) => c.inspecionado ? `vale ${iene(c.valor)}` : `parece valer ${iene(pareceValer(c))}`;

  function desenharTrabalhos() {
    const nv = nivel(s), sobra = restamTrabalhos(s);
    raiz.append(el("p", `Nível ${nv.nome}` + (nv.proximo ? ` (${nv.n} de ${nv.proximo[0]} consertos para ${nv.proximo[1]})` : "") + ` · ${sobra ? `dá para fazer mais ${plural(sobra, "conserto", "consertos")} hoje` : "sem mais consertos hoje"}`, "bn-linha"));
    raiz.append(el("p", `Um erro deixa marca, e a peça perde ${pc(MARCA)} do valor. O segundo erro quebra: ela perde de ${pc(QUEBRA[1])} a ${pc(QUEBRA[3])}, e aquele defeito passa a ser só do Tanaka-san, mais caro. O material é gasto de qualquer jeito. O Tanaka-san cobra mais, mas nunca erra.`, "bl-fraco"));
    if (ajuda(s, "maos")) raiz.append(el("p", `Você rezou por mãos firmes: cada erro tem ${pc(ajuda(s, "maos"))} de chance de não deixar estrago.`, "bn-linha"));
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
          l.append(el("i", `${["", "fácil", "médio", "difícil"][TRABALHOS[id].dif]}, ${TRABALHOS[id].passos.length} passos` + (c.inspecionado ? `. Passa a valer ${iene(depois.valor)}. Tanaka-san: ${iene(custoConserto(c, id))}` : "")));
          l.append(botao(`Consertar, material ${iene(material(c, id))}`, "consertar", { i: i(c), id }, "bl-forte"));
        }
        card.append(l);
      }
      if (!c.inspecionado) {
        const pode = podeTestar(s, c), bs = el("div", "", "bl-botoes");
        card.append(el("div", pode ? "Ainda não testada em casa." : "Algo ainda parece errado, mas falta ferramenta para descobrir. O Tanaka-san, na rua da loja, avalia por um valor.", "bl-fraco bn-obs"));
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
    raiz.append(el("p", `O resultado sai no dia seguinte, depois de dormir. O site fica com ${pc(TAXA)} e o envio custa ${iene(FRETE)}. A procura de cada modelo muda com os dias e puxa o preço junto. Os defeitos que você conhece vão no anúncio. Se o comprador achar um defeito sério que você não viu, ele devolve a peça e a sua reputação cai.`, "bl-fraco"));
    raiz.append(quadroDoMercado());
    if (!s.compras.length) { raiz.append(el("p", "Você ainda não tem nada para anunciar.")); return; }
    const lista = el("div", "", "bl-lista"), livres = s.compras.filter(c => !c.anuncio && !c.conserto).reverse();
    for (const c of no) {
      const card = cartao(c, valor(c)); card.classList.add("bn-noar");
      const bs = el("div", "", "bl-botoes");
      bs.append(el("span", `No ar por ${iene(c.anuncio.preco)}. Você recebe ${iene(liquido(c.anuncio.preco))}.`), botao("Tirar o anúncio", "tirar", { i: i(c) }));
      card.append(linhaDemanda(s, c), bs, el("div", `Hoje, ${pc(chance(s, c, c.anuncio.faixa))} de chance por dia. O preço é o do dia em que você anunciou.`, "bl-fraco")); lista.append(card);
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
          b.append(el("b", p.nome), el("span", `${iene(preco)}, você recebe ${iene(Math.max(0, liquido(preco)))}`), el("span", `${pc(chance(s, c, id))} de chance por dia`));
          b.disabled = no.length >= v || liquido(preco) <= 0; bs.append(b);
        }
        card.append(bs);
      }
      lista.append(card);
    }
    raiz.append(lista);
  }

  // ---------- pedidos de compradores (compradores.js) ----------
  function desenharPedidos() {
    const l = abertos(s), fora = enviadas(s), hoje = diaDe(s);
    raiz.append(el("p", `${l.length} de ${ABERTOS} pedidos abertos · ${plural(s.compradores?.feitos || 0, "entregue", "entregues")}`, "bn-linha"));
    raiz.append(el("p", "Gente da internet procurando uma peça. Ache na loja, conserte se precisar e envie: paga acima do valor, sem taxa nem frete, e a resposta chega amanhã. Se o comprador achar um defeito que ele não aceita e você não viu, a peça volta e a sua reputação cai.", "bl-fraco"));
    if (!l.length && !fora.length) { raiz.append(el("p", "Nenhum pedido hoje. Quase todo dia chega um novo.")); return; }
    const lista = el("div", "", "bl-lista");
    for (const c of fora) {
      const card = cartao(c, valor(c)), bs = el("div", "", "bl-botoes"); card.classList.add("bn-noar");
      bs.append(el("span", `Enviada para ${c.anuncio.pedido.quem}, por ${iene(c.anuncio.preco)}.`), botao("Desistir do envio", "desistir", { i: i(c) })); card.append(bs); lista.append(card);
    }
    for (const p of l) {
      const card = el("div", "", "bl-card bn-pedido"), resta = p.ate - hoje;
      card.append(el("b", textoDo(p), "bl-nome"), el("div", `${p.quem}: “${p.motivo}”`, "bl-fraco"), el("div", `Paga ${pc(p.paga)} do valor da peça, até ${iene(p.limite)}. ${resta ? `Prazo: mais ${plural(resta, "dia", "dias")}.` : "Último dia."}`, resta ? "bn-serve" : "bn-serve bl-ruim"));
      const servem = s.compras.filter(c => !c.anuncio && !c.conserto && combina(p, x.ficha(c)));
      for (const c of servem) {
        const linha = el("div", "", "bl-defeito"), nao = recusa(p, c.tipo, conhecidos(c)); linha.append(el("span", `${c.nome}, ${valor(c)}`));
        if (nao) linha.append(el("i", `Ele não aceita com ${conhecidos(c).map(d => nomeDefeito(d, c.tipo).toLowerCase()).join(", ")}.`));
        else if (p.estado === "restauro" && !c.inspecionado) linha.append(el("i", "Ele quer a lista completa de defeitos: teste na bancada ou leve ao Tanaka-san."));
        else {
          if (!c.inspecionado) linha.append(el("i", "Pode ter defeito escondido.", "bl-ruim"));
          linha.append(botao(`Enviar por ${iene(pagamento(p, pareceValer(c)))}`, "enviar", { i: i(c), pedido: p.id }, "bl-forte"));
        }
        card.append(linha);
      }
      if (!servem.length) card.append(el("div", "Você ainda não tem nenhuma peça assim.", "bl-fraco bn-obs"));
      lista.append(card);
    }
    raiz.append(lista);
  }

  // ---------- o conserto: um minijogo por passo (minijogos.js) ----------
  function abrirJogo(c, id) {
    const t = TRABALHOS[id], passos = t.passos.slice(), risco = riscoDeImprevisto(s, id);
    // o imprevisto, se vier, entra depois de um passo sorteado
    const quando = Math.random() < risco ? 1 + Math.floor(Math.random() * (passos.length - 1)) : -1;
    jogo = { c, id, passos, quando, passo: 0, erros: 0, otimos: 0, feitos: [], fase: "passo" };
    raiz.replaceChildren(el("h2", nomeDefeito(id, c.tipo)), el("div", `${c.nome} · ${["", "fácil", "médio", "difícil"][t.dif]} · ${pc(risco)} de chance de imprevisto`, "bl-resumo"));
    const lista = el("ol", "", "bn-passos"), area = el("div", "", "bn-area"), txt = el("p", "", "bn-dica"), bs = el("div", "", "bl-botoes bn-escolha"); txt.setAttribute("aria-live", "polite");
    raiz.append(lista, area, txt, bs); Object.assign(jogo, { lista, area, txt, bs });
    caixa.scrollTop = 0; novoPasso();
  }
  function listar(j) {
    j.lista.replaceChildren(...j.passos.map((p, n) => { const li = el("li", p.txt, n < j.feitos.length ? { otimo: "certo capricho", bom: "certo", erro: "errado" }[j.feitos[n]] : n === j.passo && !j.fim ? "agora" : ""); if (p.imprevisto) li.classList.add("imprevisto"); return li; }));
  }
  function novoPasso() {
    const j = jogo, p = j.passos[j.passo]; j.fase = "passo"; j.bs.replaceChildren(); j.txt.className = "bn-dica"; listar(j);
    j.txt.textContent = p.imprevisto ? "Imprevisto! Um passo a mais, difícil." : j.erros ? "Outro erro quebra a peça." : "";
    j.mini = jogar(j.area, { tipo: p.tipo, dif: p.imprevisto ? 3 : dificuldade(s, j.c, j.id), nivel: nivel(s).i });
    j.mini.fim.then(({ r, porque }) => { if (jogo === j) resolver(j, r, porque); });
  }
  function resolver(j, r, porque) {
    j.feitos.push(r); j.passo++; if (r === "otimo") j.otimos++;
    const seguir = () => {
      if (j.passo === j.quando) { j.quando = -1; j.passos.splice(j.passo, 0, { ...IMPREVISTOS[Math.random() * IMPREVISTOS.length | 0], imprevisto: true }); }
      j.passo < j.passos.length ? novoPasso() : terminar(j);
    };
    if (r !== "erro") { listar(j); j.txt.textContent = r === "otimo" ? "Na mosca." : "Certo."; j.fase = "espera"; setTimeout(() => { if (jogo === j) seguir(); }, 750); return; }
    // a oração no templo: às vezes o erro não deixa estrago, e o trabalho segue
    if (escapou(s, "maos")) { j.otimos = -99; /* não quebrou, mas não é serviço impecável */ listar(j); j.txt.className = "bn-dica bn-bom"; j.txt.textContent = `${porque || "Errou."} Por sorte, não ficou marca nenhuma.`; j.fase = "espera"; setTimeout(() => { if (jogo === j) seguir(); }, 1900); return; }
    const como = errarPasso(j.c, j.id, ++j.erros); x.aoMudar(); // o estrago fica salvo na hora
    if (como === "quebrou") { acabar(j, "bl-ruim", `${porque} Quebrou. A peça perdeu ${pc(QUEBRA[TRABALHOS[j.id].dif])} do valor, e agora só o Tanaka-san conserta este defeito, por ${iene(custoConserto(j.c, j.id))}.`); return; }
    listar(j); j.fase = "escolha"; j.seguir = seguir; j.txt.className = "bn-dica bl-ruim";
    const falta = j.passos.length - j.passo;
    j.txt.textContent = `${porque || "Errou."} Ficou uma marca: a peça perdeu ${pc(MARCA)} do valor. ` + (falta ? `${falta === 1 ? "Falta 1 passo" : `Faltam ${falta} passos`}, e outro erro quebra de vez.` : "");
    if (!falta) { j.bs.replaceChildren(); setTimeout(() => { if (jogo === j) seguir(); }, 1600); j.fase = "espera"; return; }
    j.bs.replaceChildren(botao("Continuar", "seguir", {}, "bl-forte"), botao("Parar aqui", "parar"));
  }
  function terminar(j) {
    const antes = nivel(s).i, impecavel = !j.erros && j.otimos * 2 >= j.passos.length;
    terminarTrabalho(s, j.c, j.id, impecavel); x.aoMudar();
    acabar(j, "bn-bom", `${impecavel ? "Serviço impecável, melhor que o de fábrica!" : j.erros ? "Consertada, com uma marca de ferramenta." : "Consertada!"}${j.c.inspecionado ? ` Agora vale ${iene(j.c.valor)}.` : ""}` + (nivel(s).i > antes ? ` Você subiu para ${nivel(s).nome}: os passos ficaram mais fáceis.` : ""));
  }
  function acabar(j, classe, txt) { j.fim = true; j.fase = "fim"; listar(j); j.txt.className = "bn-dica " + classe; j.txt.textContent = txt; j.bs.replaceChildren(botao("Voltar à bancada", "parar", {}, "bl-forte")); }
  // parar no meio: a peça fica como está (com a marca, se houve erro), e o material já foi gasto
  function sairDoJogo() { jogo?.mini?.cancelar(); jogo = null; desenhar(); }

  function desenhar() { topo(); ({ bancada: desenharTrabalhos, ferramentas: desenharFerramentas, online: desenharOnline, pedidos: desenharPedidos })[aba](); }
  function abrir(qual = aba) { aba = qual; jogo = null; desenhar(); caixa.classList.add("ver"); caixa.scrollTop = 0; }
  // porGesto: o navegador deixa travar o mouse de novo depois de um clique ou tecla, menos o Esc
  function fechar(porGesto = true) { if (jogo) { sairDoJogo(); return; } caixa.classList.remove("ver"); x.aoFechar?.(porGesto); }
  function tecla(e) {
    if (e.code === "Escape") { if (!e.repeat) fechar(false); }
    else if (e.code === "KeyB" && !jogo) { if (!e.repeat) fechar(); }
    else if (jogo && (e.code === "Space" || e.code === "Enter")) { e.preventDefault(); if (e.repeat) return; if (jogo.fase === "escolha") jogo.seguir(); else if (jogo.fase === "fim") sairDoJogo(); }
  }
  caixa.addEventListener("click", e => {
    if (e.target.closest(".bn-fechar")) { fechar(); return; }
    const b = e.target.closest("button[data-acao]"); if (!b) return;
    const c = s.compras[+b.dataset.i], { acao, id } = b.dataset;
    if (acao === "aba") { aba = b.dataset.aba; desenhar(); caixa.scrollTop = 0; return; }
    if (acao === "parar") { sairDoJogo(); return; }
    if (acao === "seguir") { if (jogo?.fase === "escolha") jogo.seguir(); return; }
    if (acao === "consertar") { if (comecarTrabalho(s, c, id)) { x.aoMudar(); abrirJogo(c, id); } return; }
    if (acao === "testar") {
      const r = testarEmCasa(s, c);
      if (r) x.avisar((r.novos ? `Você achou: ${conhecidos(c).map(d => nomeDefeito(d, c.tipo).toLowerCase()).join(", ")}. ` : "Nenhum defeito novo. ") + (r.completo ? `Teste completo: vale ${iene(c.valor)}.` : "Mas algo ainda parece errado, e falta ferramenta para descobrir."), 6000);
    } else if (acao === "ferramenta") {
      if (comprarFerramenta(s, id)) { x.avisar(`${FERRAMENTAS.find(f => f.id === id).nome} na sua bancada.`); x.aoComprarFerramenta?.(); }
    } else if (acao === "anunciar") { if (anunciar(s, c, b.dataset.faixa)) x.avisar(`${c.nome} está no ar por ${iene(c.anuncio.preco)}.`); }
    else if (acao === "tirar") tirarAnuncio(c);
    else if (acao === "desistir") desistir(s, c);
    else if (acao === "enviar") { const p = abertos(s).find(p => p.id === +b.dataset.pedido); if (p && enviar(s, c, p, pareceValer(c))) x.avisar(`${c.nome} foi para ${p.quem}. A resposta chega amanhã, depois de dormir.`, 4500); }
    x.aoMudar(); desenhar();
  });
  return { abrir, fechar, aberta, tecla, trabalhando: () => jogo };
}

// Frase para o começo da visita, com o que aconteceu nos anúncios. r: o que receberOnline (oficina.js) devolveu.
export const noticiasOnline = (r) => [
  r.vendidas.length && `Vendeu online: ${r.vendidas.map(c => c.nome).join(", ")}.`,
  r.entregues.length && `Pedido entregue: ${r.entregues.map(c => c.nome).join(", ")}. O comprador pagou e gostou.`,
  r.recusadas.length && `O comprador recusou e devolveu, com defeito que você não viu: ${r.recusadas.map(c => c.nome).join(", ")}.`,
  r.devolvidas.length && `Devolvida pelo comprador, com defeito que não estava no anúncio: ${r.devolvidas.map(c => c.nome).join(", ")}.`,
  r.recebido && `Você recebeu ${iene(r.recebido)} pela internet.`,
].filter(Boolean).join(" ");
