// O balcão do correio: a tela em que se escolhe a foto de cada encomenda e se põe o envelope na caixa (correio3d.js).
// Só desenha e responde aos cliques; as regras estão em pedidos.js e a janela é a da estação (passeio.js).
import { atualizarPedidos, candidatas, noFilme, textoDo, pistaDo, pagamento, temFundo, entregar, CAPRICHO } from "./pedidos.js";
import { enderecoDaFoto } from "./fotos.js";
import { iene } from "./carteira.js";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const MOSTRA = 6; // fotos por encomenda

export function criarEntrega(SAVE) {
  let escolhidas = {}, recibos = []; // id do pedido: id da foto; o que foi pago desde que a tela abriu
  const abrir = () => { escolhidas = {}; recibos = []; };

  function cartao(p) {
    const l = candidatas(SAVE, p), boas = l.filter(c => !c.faltas.length), filme = noFilme(SAVE, p); let id = escolhidas[p.id];
    if (!boas.some(c => c.foto.id === id)) id = escolhidas[p.id] = boas[0]?.foto.id; const foto = boas.find(c => c.foto.id === id)?.foto;
    const mais = foto ? [temFundo(foto, p) && `${p.fundo} aparece: mais ${iene(p.extra)}`, foto.mestre && `cópia de mestre: mais ${CAPRICHO * 100}%`].filter(Boolean).join(" · ") : "";
    const estado = foto ? "" : `<p class="co-falta">${l.length ? `Nenhuma foto serve ainda. A mais perto: ${esc(l[0].faltas.join("; "))}.` : filme ? "" : "Você ainda não tem foto desse lugar."}${filme ? ` ${filme === 1 ? "Há 1 foto de lá" : `Há ${filme} fotos de lá`} no filme: revele em casa para ver se serve.` : ""}</p>`;
    return `<li class="co-pedido${foto ? " pronto" : ""}"><div class="co-topo"><h3>${esc(p.cliente)}</h3><b>${iene(foto ? pagamento(p, foto) : p.paga)}</b></div>
      <p>${esc(textoDo(p))} <span class="es-peq">${p.ate === SAVE.dia ? "Último dia." : `Até o dia ${p.ate}.`}</span></p>${p.retrato && !foto ? `<p class="es-peq">${esc(pistaDo(p))}</p>` : ""}
      ${l.length ? `<div class="co-fotos" role="group" aria-label="Fotos para ${esc(p.cliente)}">${l.slice(0, MOSTRA).map(({ foto: f, faltas }) => `<button type="button" data-foto="${f.id}" data-pedido="${p.id}" class="${f.id === id ? "sim" : ""}" ${faltas.length ? "disabled" : ""} aria-pressed="${f.id === id}" title="${esc(faltas.length ? faltas.join("; ") : f.assuntos.join(", "))}"><img data-src="${f.id}" alt="${esc(f.assuntos.join(", ") || f.lugarNome)}"><span>${faltas.length ? "não serve" : `nota ${f.nota}`}</span></button>`).join("")}</div>` : ""}
      ${estado}${foto ? `<div class="co-envio">${mais ? `<span class="es-peq">${esc(mais)}</span>` : ""}<button type="button" class="co-enviar" data-enviar="${p.id}">Pôr no correio</button></div>` : ""}</li>`;
  }
  function html() {
    const l = [...atualizarPedidos(SAVE)].sort((a, b) => candidatas(SAVE, b).some(c => !c.faltas.length) - candidatas(SAVE, a).some(c => !c.faltas.length) || a.ate - b.ate);
    return `<div class="es-caixa correio" role="dialog" aria-labelledby="co-titulo"><header><span class="es-jr co-marca">〒</span><div><h2 id="co-titulo">Caixa de correio</h2><p>Escolha a foto de cada encomenda. O pagamento cai na hora.</p></div><span class="es-saldo">${iene(SAVE.dinheiro)}</span><button type="button" class="es-fechar" data-fechar aria-label="Fechar">×</button></header>
      ${recibos.length ? `<ul class="co-recibos" aria-live="polite">${recibos.map(r => `<li><b>+${iene(r.v)}</b> ${esc(r.txt)}</li>`).join("")}</ul>` : ""}
      ${l.length ? `<ul class="co-lista">${l.map(cartao).join("")}</ul>` : `<p class="co-vazio">Nenhuma encomenda aberta. Amanhã deve chegar outra pela internet, e às vezes alguém pede um retrato no meio de um passeio.</p>`}
      <footer><p>As encomendas também aparecem no painel da estação e na bolsa.</p><button type="button" class="es-ir" data-fechar>Voltar para a rua</button></footer></div>`;
  }
  // As miniaturas vêm do banco de imagens, depois de a tela estar pronta
  async function imagens(raiz) { for (const i of raiz.querySelectorAll("img[data-src]")) { const u = await enderecoDaFoto(i.dataset.src); if (u) i.src = u; } }
  // Devolve true se a foto foi enviada
  function clicar(d) {
    const p = (SAVE.pedidos?.lista || []).find(p => String(p.id) === (d.pedido ?? d.enviar)); if (!p) return false;
    if (d.foto) { escolhidas[p.id] = d.foto; return false; }
    const f = (SAVE.fotos || []).find(f => f.id === escolhidas[p.id]), v = f ? entregar(SAVE, p, f) : 0; if (!v) return false;
    recibos.unshift({ v, txt: p.retrato ? `${p.cliente} recebeu o retrato.` : `${p.cliente} recebeu a foto.` }); return true;
  }
  return { abrir, html, imagens, clicar };
}
