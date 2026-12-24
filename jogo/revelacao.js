// Revelar filmes em casa e montar o mural: as regras e a tela (tecla R, a tábua sobre a banheira ou o mural da sala).
//
// - Rolo na câmera ou já tirado: revela em casa, no tanque, ou deixa no laboratório do bairro (caro, sem erro, pronto amanhã).
// - No tanque são 4 etapas: enrolar o filme no escuro, acertar a temperatura, pôr os frascos na ordem e o relógio (minijogos.js).
//   Enrolar mal amassa um quadro, e frasco trocado apaga vários: essas fotos se perdem de verdade (PERDE). Água fora do ponto
//   e relógio errado só marcam as fotos: agitar mal deixa manchas; despejar cedo apaga, e tarde dá contraste e grão.
//   O estrago vale na hora, mesmo se você guardar o filme no meio e levar ao laboratório depois.
// - Filme velho, do junk, é quebradiço: mais difícil e com mais chance de imprevisto. O laboratório nunca erra.
// - Sem nenhum erro, a foto vira cópia de mestre: nota maior, e a encomenda paga mais (pedidos.js).
// - As fotos reveladas vão para a caixa de fotos, e dali para o mural da parede (laboratorio3d.js).
// Os dados e as imagens ficam em fotos.js. O rolo esquecido no junk vem de rolo-achado.js.
import { iene } from "./carteira.js";
import { jogar } from "./minijogos.js";
import { gerador } from "./estoque.js";
import { escapou, ajuda } from "./sorte.js";
import { roloDe, tirarRolo, revelarRolo, anotarFoto, apagarFoto, blobDaFoto, guardarImagem, enderecoDaFoto } from "./fotos.js";
import { prontos } from "./pedidos.js";
import { fotosDoRolo, historiaDo } from "./rolo-achado.js";

export const QUIMICA = 600, LABORATORIO = 2500;  // por rolo
export const VAGAS = 15, COLUNAS = 5;            // espaços do mural
const VOLTA = 15000, MARCAS = [.16, .34, .52, .70], DESPEJAR = .9, JANELA = .035, FIM = 1.06; // o relógio do tanque: uma volta, em ms, e as marcas nela

export const PERDE = { quadro: 1, frasco: .4, maximo: .6 }; // fotos perdidas: por quadro amassado, por frasco trocado (parte do rolo) e no total
export const MESTRE = 8;                         // pontos a mais na nota da foto
const IMPREVISTO = { novo: .12, velho: .35 };    // chance de o filme travar na espiral
const RECEITA = ["Revelador", "Interruptor", "Fixador"], SOBRAS = ["Detergente", "Chá frio"];
const PRATICA = [0, 3, 8, 15];                   // filmes revelados em casa para cada nível de prática

// ---------- regras ----------
export const pratica = (s) => PRATICA.findLastIndex(n => (s.filmesCasa || 0) >= n);
const fotosNo = (rolo) => rolo.fotos.length || rolo.poses;
// Estraga n fotos do rolo (ainda por revelar). Devolve quantas se perderam agora.
export function perder(rolo, n) {
  const antes = rolo.perdidas || 0, max = Math.max(1, Math.floor(fotosNo(rolo) * PERDE.maximo));
  rolo.perdidas = Math.min(max, antes + Math.max(1, Math.round(n)));
  return rolo.perdidas - antes;
}
// Os rolos que dá para revelar: os tirados da câmera, os que estão numa câmera sua com pelo menos uma foto e os de câmera já vendida.
export function porRevelar(s) {
  const donas = new Map(s.compras.filter(c => c.rolo).map(c => [c.rolo, c]));
  return (s.rolos || []).filter(r => r.estado === "usado" || (r.estado === "camera" && r.fotos.length)).map(rolo => ({ rolo, compra: rolo.estado === "camera" ? donas.get(rolo.id) || null : null }));
}
export const noLaboratorio = (s) => (s.rolos || []).filter(r => r.estado === "revelando");
export const revelados = (s) => (s.rolos || []).filter(r => r.estado === "revelado").length;
export const visiveis = (s) => (s.fotos || []).filter(f => f.revelada);
export const noMural = (s) => visiveis(s).filter(f => Number.isInteger(f.mural));
const soltar = (s, { rolo, compra }) => { if (compra) tirarRolo(s, compra); else rolo.estado = "usado"; };

export function mandarAoLaboratorio(s, item) {
  if (s.dinheiro < LABORATORIO) return false;
  soltar(s, item); s.dinheiro -= LABORATORIO; Object.assign(item.rolo, { estado: "revelando", diaPronto: s.dia + 1 });
  return true;
}
// Filmes que o laboratório já devolveu hoje. Devolve os rolos prontos.
export async function buscarNoLaboratorio(s) {
  const l = noLaboratorio(s).filter(r => s.dia >= r.diaPronto);
  for (const r of l) await revelar(s, r);
  return l;
}
// Revela de verdade: cria as fotos do rolo achado e marca o erro do tanque na imagem de cada uma. tempo: -1 (cedo) a 1 (tarde); manchas: 0 a 1.
export async function revelar(s, rolo, { tempo = 0, manchas = 0, mestre = false } = {}) {
  // os quadros perdidos ficam espalhados pelo rolo
  const n = fotosNo(rolo), k = Math.min(n, rolo.perdidas || 0), some = new Set(Array.from({ length: k }, (_, i) => Math.floor((i + .5) * n / k)));
  if (!rolo.achado) await Promise.all(rolo.fotos.filter((_, i) => some.has(i)).map(id => apagarFoto(s, id)));
  else if (!rolo.fotos.length) for (const [i, f] of (await fotosDoRolo(rolo)).entries()) {
    if (some.has(i)) continue;
    const blob = await emBlob(f.canvas), h = historiaDo(rolo);
    await anotarFoto(s, { dia: s.dia, lugar: "achado", lugarNome: h.titulo, legenda: f.legenda, ano: h.ano, camera: rolo.camera, tipo: "filme", cor: rolo.cor, w: f.w, h: f.h, rolo: rolo.id, revelada: false }, blob).gravada;
  }
  if (Math.abs(tempo) > .05 || manchas > .05) for (const id of rolo.fotos) { const b = await blobDaFoto(id); if (b) await guardarImagem(id, await marcar(b, tempo, manchas, +id.slice(1))); }
  if (mestre) for (const f of s.fotos || []) if (rolo.fotos.includes(f.id)) { f.mestre = true; if (f.nota) f.nota = Math.min(100, f.nota + MESTRE); }
  const antes = new Set(prontos(s).map(p => p.id)); revelarRolo(s, rolo);
  const novas = prontos(s).filter(p => !antes.has(p.id)); if (novas.length) globalThis.dispatchEvent?.(new CustomEvent("pedidos:prontos", { detail: { pedidos: novas } })); // o jogo avisa que já dá para pôr no correio
  return novas;
}
const emBlob = (c) => new Promise(ok => c.toBlob(ok, "image/jpeg", .88));
async function marcar(blob, tempo, manchas, semente) {
  const im = await createImageBitmap(blob), c = document.createElement("canvas"), W = c.width = im.width, H = c.height = im.height, x = c.getContext("2d", { willReadFrequently: true });
  x.drawImage(im, 0, 0); im.close();
  const d = x.getImageData(0, 0, W, H), p = d.data, al = gerador(semente), k = tempo < 0 ? 1 + tempo * .5 : 1 + tempo * .75, meio = tempo < 0 ? 118 + tempo * 22 : 128 - tempo * 8, sobe = Math.max(0, tempo) * 10, grao = Math.max(0, tempo) * 34;
  // manchas de agitação: faixas que descem dos furos do filme e um anel de líquido parado
  const cx = al() * W, cy = al() * H, raio = W * (.18 + al() * .2), fase = al() * 6;
  for (let i = 0, n = 0; i < p.length; i += 4, n++) {
    const px = n % W, py = n / W | 0; let m = 0;
    if (manchas) { const b = Math.min(py, H - py) / H, r = Math.hypot(px - cx, py - cy) / raio; m = manchas * (Math.max(0, 1 - b * 4.5) * (22 + 26 * Math.sin(px / W * 50 + fase)) + 26 * Math.exp(-(((r - 1) * 9) ** 2)) + (r < 1 ? -14 : 0)); }
    const gr = grao ? (al() + al() - 1) * grao : 0;
    for (let j = 0; j < 3; j++) p[i + j] = (p[i + j] - 128) * k + meio + sobe + m + gr;
  }
  x.putImageData(d, 0, 0); return emBlob(c);
}
// Põe a foto num espaço do mural; se havia outra lá, as duas trocam de lugar.
export function pendurar(s, foto, vaga) {
  const outra = noMural(s).find(f => f.mural === vaga);
  if (outra && outra !== foto) { if (Number.isInteger(foto.mural)) outra.mural = foto.mural; else delete outra.mural; }
  foto.mural = vaga;
}
export const vagaLivre = (s) => { const n = new Set(noMural(s).map(f => f.mural)); for (let i = 0; i < VAGAS; i++) if (!n.has(i)) return i; return -1; };
export const legendaDe = (f) => f.legenda || [f.evento, f.lugarNome].filter(Boolean).join(" · ") || "Sem título";

// ---------- a tela ----------
const ABAS = [["revelar", "Revelar"], ["fotos", "Fotos"], ["mural", "Mural"]];
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
function el(tag, txt, classe) { const e = document.createElement(tag); if (txt) e.textContent = txt; if (classe) e.className = classe; return e; }
function botao(txt, acao, dados = {}, classe = "") { const b = el("button", txt, classe); b.type = "button"; b.dataset.acao = acao; Object.assign(b.dataset, dados); return b; }
function imagem(f, classe = "") { const i = el("img", "", classe); i.alt = legendaDe(f); i.width = f.w || 3; i.height = f.h || 2; enderecoDaFoto(f.id).then(u => { if (u) i.src = u; else i.alt = "A imagem se perdeu neste navegador."; }); return i; }

// x: { avisar(txt, ms), aoMudar(): salva e atualiza a carteira, aoPendurar(): refaz o mural 3D, aoRevelar(rolo), aoFechar(porGesto) }
export function montarTelaFotos(caixa, s, x) {
  let aba = "revelar", tanque = null, prova = null, vendo = null, vaga = null, ocupado = false, jogarFora = false;
  caixa.innerHTML = `<button type="button" class="bn-fechar" title="Fechar (R ou Esc)" aria-label="Fechar as fotos">×</button><div class="rv-miolo"></div>`;
  const raiz = caixa.querySelector(".rv-miolo"), aberta = () => caixa.classList.contains("ver"), foto = (id) => (s.fotos || []).find(f => f.id === id);
  // da mais nova para a mais velha, sem inverter a ordem dentro de um rolo
  const emOrdem = () => { const l = visiveis(s), g = new Map(); for (const f of l) { const k = f.rolo || f.id; if (!g.has(k)) g.set(k, []); g.get(k).push(f); } return [...g.values()].reverse().flat(); };

  function topo() {
    const abas = el("div", "", "bn-abas");
    for (const [id, nome] of ABAS) { const b = botao(nome, "aba", { aba: id }, id === aba ? "ativa" : ""); if (id === aba) b.setAttribute("aria-current", "page"); abas.append(b); }
    raiz.replaceChildren(el("h2", "Filmes e fotos · 現像"), el("div", `Carteira ${iene(s.dinheiro)}`, "bl-resumo"), abas);
  }

  function desenharRevelar() {
    const l = porRevelar(s), lab = noLaboratorio(s);
    if (!l.length && !lab.length) {
      raiz.append(el("p", "Nenhum filme para revelar.", "bn-linha"), el("p", "Fotografe com uma câmera de filme num passeio e traga o rolo para casa. E fique de olho nas câmeras de filme do junk: às vezes o dono antigo esqueceu um rolo dentro.", "bl-fraco"));
      return;
    }
    const lista = el("div", "", "bl-lista");
    for (const { rolo: r, compra } of l) {
      const card = el("div", "", "bl-card rv-rolo"), tubo = el("i", "", "rv-tubo" + (r.cor ? "" : " pb")), txt = el("div");
      txt.append(el("b", r.achado ? "Filme esquecido" : r.nome, "bl-nome"), el("div", r.achado ? `Estava dentro da ${r.camera?.nome || "câmera"}. Ninguém sabe o que tem nele.` + (r.velado ? " A porta foi aberta na loja, e a luz pegou uma parte." : "")
        : `${plural(r.fotos.length, "foto", "fotos")} de ${r.poses}, com a ${r.camera?.nome || "câmera"}` + (compra ? ". O filme ainda está na câmera: revelar agora encerra o rolo." : ""), "bl-fraco"));
      const bs = el("div", "", "bl-botoes"), casa = botao(`Revelar em casa, química ${iene(QUIMICA)}`, "tanque", { rolo: r.id }, "bl-forte"), fora = botao(`Deixar no laboratório, ${iene(LABORATORIO)}`, "laboratorio", { rolo: r.id });
      casa.disabled = s.dinheiro < QUIMICA; fora.disabled = s.dinheiro < LABORATORIO; bs.append(casa, fora);
      if (r.perdidas) txt.append(el("div", `${plural(r.perdidas, "foto já se perdeu", "fotos já se perderam")} na sua mão.`, "bl-ruim"));
      if (r.achado) txt.append(el("div", "Filme velho é quebradiço: em casa é mais difícil, e o que estragar não volta.", "bl-fraco"));
      if (casa.disabled) bs.append(el("span", `Faltam ${iene(QUIMICA - s.dinheiro)}`, "bl-fraco"));
      txt.append(bs); card.append(tubo, txt); lista.append(card);
    }
    for (const r of lab) { const card = el("div", "", "bl-card"); card.append(el("b", r.achado ? "Filme esquecido" : r.nome, "bl-nome"), el("div", "No laboratório do bairro. Fica pronto amanhã, depois de dormir.", "bl-fraco")); lista.append(card); }
    if (l.length) raiz.append(el("p", `Em casa sai barato, você vê na hora, e sem nenhum erro a foto ganha ${MESTRE} pontos de nota e a encomenda paga mais. Mas um erro pode perder fotos para sempre. O laboratório cobra mais, não erra e entrega amanhã.`, "bl-fraco"));
    if (l.length && ajuda(s, "filme")) raiz.append(el("p", `Você rezou por uma boa revelação: cada erro tem ${Math.round(ajuda(s, "filme") * 100)}% de chance de não estragar as fotos.`, "bn-linha"));
    raiz.append(lista);
  }

  // ---------- o tanque ----------
  const ponto = (t, r) => [110 + Math.sin(t * Math.PI * 2) * r, 110 - Math.cos(t * Math.PI * 2) * r];
  const arco = (t0, t1, r) => { const [a, b] = ponto(t0, r), [c, d] = ponto(t1, r); return `M${a} ${b}A${r} ${r} 0 0 1 ${c} ${d}`; };
  const ETAPAS = ["Enrolar o filme", "Acertar a água", "Separar os frascos", "Revelar no relógio"];
  // Uma etapa de minijogo. Devolve o resultado, ou null se o jogador guardou o filme.
  async function etapa(t, i, titulo, aviso, op) {
    raiz.replaceChildren(el("h2", titulo)); const passos = el("ol", "", "rv-etapas");
    ETAPAS.forEach((e, k) => { const li = el("li", e, k < i ? "feita" : k === i ? "agora" : ""); if (k === i) li.setAttribute("aria-current", "step"); passos.append(li); });
    const area = el("div", "", "bn-area"), txt = el("p", aviso, "bn-dica"); txt.setAttribute("aria-live", "polite"); raiz.append(passos, txt, area); caixa.scrollTop = 0;
    t.mini = jogar(area, { nivel: pratica(s), ...op });
    const { r, porque } = await t.mini.fim; return tanque === t ? { r, porque, txt } : null;
  }
  // mostra o que aconteceu e espera um pouco (mais, se foi ruim)
  async function contar(t, e, bom, ruim) { e.txt.textContent = e.r === "erro" ? [e.porque, ruim()].filter(Boolean).join(" ") : bom; if (e.r === "erro") e.txt.classList.add("rv-ruim"); await new Promise(ok => setTimeout(ok, e.r === "erro" ? 2800 : 1000)); return tanque === t; }
  const perdeu = (n) => n ? `${plural(n, "foto se perdeu", "fotos se perderam")}.` : "Por sorte, nenhuma foto a mais se perdeu.";
  async function abrirTanque(item) {
    if (s.dinheiro < QUIMICA) return;
    const { rolo } = item, velho = !!rolo.achado, dif = velho ? 3 : rolo.formato === "120" ? 1.5 : 2, t = tanque = { item, estado: "etapas", erros: 0, desvio: 0, feitas: MARCAS.map(() => null) };
    s.dinheiro -= QUIMICA; soltar(s, item); x.aoMudar(); // o filme sai da câmera, e a química já foi aberta
    caixa.classList.add("rv-escuro");
    const SALVO = "Por sorte, nenhuma foto se perdeu."; // a oração no templo (sorte.js)
    const amassar = () => { t.erros++; if (escapou(s, "filme")) return "O filme dobrou na espiral. " + SALVO; const n = perder(rolo, PERDE.quadro); x.aoMudar(); return "O filme dobrou na espiral. " + perdeu(n); };
    let e = await etapa(t, 0, "No escuro total", velho ? "O filme está seco e quebradiço. Empurre com calma." : "Empurre o filme na espiral com força constante.", { tipo: "firmeza", dif });
    if (!e || !await contar(t, e, "O filme entrou liso na espiral.", amassar)) return;
    if (Math.random() < IMPREVISTO[velho ? "velho" : "novo"]) {
      e = await etapa(t, 0, "O filme travou!", "Imprevisto: ele prendeu no meio da espiral. Solte sem rasgar.", { tipo: "mira", dif: velho ? 3 : 2.5 });
      if (!e || !await contar(t, e, "Soltou. Foi por pouco.", amassar)) return;
    }
    const graus = rolo.cor ? 38 : 20;
    e = await etapa(t, 1, "A água", `Filme ${rolo.cor ? "colorido" : "preto e branco"} pede ${graus} graus.`, { tipo: "temperatura", dif, graus });
    if (!e || !await contar(t, e, "Temperatura certa.", () => { t.erros++; if (escapou(s, "filme")) return "Por sorte, a diferença foi pequena e as fotos não sentem."; t.desvio = Math.random() < .5 ? -.45 : .45; return t.desvio < 0 ? "A química ficou fria: as fotos vão sair fracas." : "A química ficou quente: vai dar contraste e grão."; })) return;
    e = await etapa(t, 2, "Os frascos", `Ordem: ${RECEITA.join(", depois ").toLowerCase()}.`, { tipo: "frascos", dif, receita: RECEITA, sobras: SOBRAS });
    if (!e || !await contar(t, e, "Na ordem. Agora o relógio.", () => { t.erros++; if (escapou(s, "filme")) return SALVO + " Você lava e recomeça."; const n = perder(rolo, fotosNo(rolo) * PERDE.frasco); x.aoMudar(); return "A química errada comeu parte do filme. " + perdeu(n) + " Você lava e recomeça."; })) return;
    abrirRelogio(t);
  }
  function abrirRelogio(t) {
    t.estado = "pronto";
    raiz.innerHTML = `<h2>O relógio</h2><p class="rv-instrucao">Aperte <kbd>espaço</kbd> em cada marca verde para agitar o tanque. Na marca amarela, aperte para despejar o revelador.</p>
      <div class="rv-cena"><svg class="rv-relogio" viewBox="0 0 220 220" role="img" aria-label="Relógio de revelação com quatro marcas para agitar e uma para despejar">
      <circle cx="110" cy="110" r="104" class="aro"/><circle cx="110" cy="110" r="96" class="face"/>
      ${Array.from({ length: 60 }, (_, i) => { const [a, b] = ponto(i / 60, 94), [c, d] = ponto(i / 60, i % 5 ? 89 : 83); return `<path class="traco" d="M${a} ${b}L${c} ${d}"/>`; }).join("")}
      ${MARCAS.map(m => `<path class="agitar" d="${arco(m - JANELA, m + JANELA, 72)}"/>`).join("")}<path class="despejar" d="${arco(DESPEJAR - JANELA, DESPEJAR + JANELA, 72)}"/>
      <text x="110" y="160">20 °C</text><path class="ponteiro" d="M110 122V32"/><circle cx="110" cy="110" r="6" class="pino"/></svg>
      <div class="rv-tanque" aria-hidden="true"><i></i><b></b></div></div>
      <button type="button" class="bn-agora">Começar</button><p class="bn-dica" aria-live="polite">Última etapa. O relógio dá uma volta só.</p>`;
    const q = (c) => raiz.querySelector(c);
    Object.assign(t, { ponteiro: q(".ponteiro"), corpo: q(".rv-tanque"), botao: q(".bn-agora"), txt: q(".bn-dica"), arcos: [...raiz.querySelectorAll(".agitar")] });
    t.botao.addEventListener("pointerdown", e => { e.preventDefault(); apertar(); });
    caixa.scrollTop = 0;
  }
  const agoraNo = (t) => (performance.now() - t.t0) / VOLTA;
  function apertar() {
    const t = tanque; if (!t || ocupado) return;
    if (t.estado === "pronto") {
      t.estado = "correndo"; t.t0 = performance.now(); t.botao.textContent = "Agitar"; t.txt.textContent = "O revelador entrou. Espere a primeira marca.";
      const andar = () => {
        if (tanque !== t || t.estado !== "correndo") return;
        const k = agoraNo(t); t.ponteiro.setAttribute("transform", `rotate(${k * 360} 110 110)`);
        MARCAS.forEach((m, i) => { if (t.feitas[i] === null && k > m + JANELA) { t.feitas[i] = false; t.arcos[i].classList.add("errou"); t.txt.textContent = "Passou da marca sem agitar: pode manchar."; } });
        if (k > MARCAS.at(-1) + JANELA) t.botao.textContent = "Despejar";
        if (k >= FIM) { despejar(k); return; }
        requestAnimationFrame(andar);
      };
      andar(); return;
    }
    if (t.estado !== "correndo") return;
    const k = agoraNo(t);
    if (k > MARCAS.at(-1) + JANELA) { despejar(k); return; }
    t.corpo.classList.remove("mexe"); void t.corpo.offsetWidth; t.corpo.classList.add("mexe");
    const i = MARCAS.findIndex((m, j) => t.feitas[j] === null && Math.abs(k - m) <= JANELA);
    if (i >= 0) { t.feitas[i] = true; t.arcos[i].classList.add("certo"); t.txt.textContent = ["Isso. Sem pressa.", "Certo. O filme agradece.", "No ponto.", "Agora espere a marca amarela para despejar."][i]; }
    else { t.extras = (t.extras || 0) + 1; t.txt.textContent = "Fora da marca: agitar demais também mancha."; }
  }
  async function despejar(k) {
    const t = tanque, d = k - DESPEJAR; t.estado = "fim"; ocupado = true;
    const tempo = Math.abs(d) <= JANELA ? 0 : Math.max(-1, Math.min(1, d < 0 ? (d + JANELA) / .14 : (d - JANELA) / .11)), erros = t.feitas.filter(f => !f).length + Math.min(3, t.extras || 0);
    const como = { tempo: Math.max(-1, Math.min(1, tempo + t.desvio)), manchas: Math.min(1, erros / 4), mestre: !t.erros && !tempo && !erros };
    t.botao.disabled = true; t.txt.textContent = "Interruptor, fixador, água corrente…"; t.corpo.classList.add("lava");
    const { rolo } = t.item;
    await Promise.all([revelar(s, rolo, como), new Promise(ok => setTimeout(ok, 1500))]);
    // só agora o save: a página fechada no meio deixa o rolo por revelar, sem perder nada
    s.filmesCasa = (s.filmesCasa || 0) + 1; x.aoMudar(); ocupado = false; tanque = null; caixa.classList.remove("rv-escuro");
    mostrarProva(rolo, como); x.aoRevelar?.(rolo);
  }
  const veredito = ({ tempo, manchas, mestre }) => mestre ? `Revelação perfeita, da espiral ao relógio: cópia de mestre. As fotos ganham ${MESTRE} pontos, e as encomendas pagam mais por elas.` : (tempo < -.05 ? tempo < -.5 ? "Faltou revelação: as fotos saíram apagadas. " : "Faltou um pouco de revelação: as fotos saíram suaves. " : tempo > .05 ? tempo > .5 ? "Revelou demais: contraste forte e muito grão. " : "Revelou um pouco demais: ganhou contraste e grão. " : "Tempo perfeito. ")
    + (manchas > .5 ? "A agitação falhou, e o líquido deixou marcas." : manchas > .05 ? "Ficou uma marca leve de agitação nas bordas." : "Agitação perfeita, sem nenhuma mancha.");

  // ---------- a tira de negativos, que vira positivo foto por foto ----------
  function mostrarProva(rolo, como) {
    prova = rolo; aba = "revelar";
    const h = historiaDo(rolo), tira = el("div", "", "rv-tira"), fotos = rolo.fotos.map(foto).filter(Boolean);
    raiz.replaceChildren(el("h2", h ? h.titulo : "Folha de contato"), el("div", h ? `${rolo.cor ? "Filme colorido" : "Preto e branco"} de ${h.ano}, achado na ${rolo.camera?.nome || "câmera"}` : `${rolo.nome}, ${plural(fotos.length, "foto", "fotos")} com a ${rolo.camera?.nome || "câmera"}`, "bl-resumo"));
    if (como) raiz.append(el("p", veredito(como), "bn-linha rv-veredito"));
    if (rolo.perdidas) raiz.append(el("p", (rolo.perdidas === 1 ? "Uma foto se perdeu" : `${rolo.perdidas} fotos se perderam`) + ` na revelação${fotos.length ? "." : ": não sobrou nenhuma."}` + (h ? " Quem sabe outra cópia deste filme apareça um dia." : ""), "bn-linha bl-ruim rv-veredito"));
    fotos.forEach((f, i) => { const b = botao("", "ver", { foto: f.id }, "rv-quadro negativo"); b.append(imagem(f), el("span", h ? f.legenda : `${i + 1}A  ${legendaDe(f)}`)); tira.append(b); setTimeout(() => b.classList.remove("negativo"), 900 + i * 420); });
    raiz.append(tira);
    if (h && fotos.length) raiz.append(el("p", h.fim, "rv-fim"));
    const bs = el("div", "", "bl-botoes rv-acoes"); if (fotos.length && vagaLivre(s) >= 0) bs.append(botao("Pôr todas no mural", "todas", { rolo: rolo.id }, "bl-forte")); bs.append(botao("Voltar", "voltar")); raiz.append(bs);
    caixa.scrollTop = 0;
  }

  // ---------- as fotos ----------
  function cartao(f, acao = "ver") {
    const b = botao("", acao, { foto: f.id }, "rv-foto"); b.append(imagem(f), el("span", legendaDe(f)), el("small", (f.ano ? String(f.ano) : `Dia ${f.dia}`) + (Number.isInteger(f.mural) ? " · no mural" : "")));
    return b;
  }
  function desenharFotos() {
    const l = emOrdem(), escondidas = porRevelar(s).length;
    if (!l.length) { raiz.append(el("p", "A caixa de fotos está vazia.", "bn-linha"), el("p", escondidas ? "Você tem filme esperando na aba Revelar." : "As fotos dos passeios e dos filmes que você revelar ficam guardadas aqui.", "bl-fraco")); return; }
    raiz.append(el("p", plural(l.length, "foto", "fotos") + ". Clique em uma para ver de perto.", "bl-fraco"));
    const grade = el("div", "", "rv-grade"); for (const f of l) grade.append(cartao(f)); raiz.append(grade);
  }
  function verFoto(f) {
    vendo = f; jogarFora = false;
    const fig = el("figure", "", "rv-grande"), rolo = roloDe(s, f.rolo); fig.append(imagem(f));
    const leg = el("figcaption"); leg.append(el("b", legendaDe(f)));
    const det = f.ano ? [f.lugarNome, f.ano, `câmera: ${f.camera?.nome}`] : [`Dia ${f.dia}`, f.camera?.nome, f.lente, rolo?.nome, f.assuntos?.length && f.assuntos.join(", "), f.nota ? `nota ${f.nota}` : "", f.mestre && "cópia de mestre"];
    leg.append(el("span", det.filter(Boolean).join(" · "))); fig.append(leg);
    const bs = el("div", "", "bl-botoes rv-acoes");
    bs.append(Number.isInteger(f.mural) ? botao("Tirar do mural", "despendurar", { foto: f.id }) : botao("Pôr no mural", "pendurar", { foto: f.id }, "bl-forte"));
    const baixa = el("a", "Baixar", "rv-baixar"); baixa.download = `kamera-mori-${f.id}.jpg`; enderecoDaFoto(f.id).then(u => { if (u) baixa.href = u; }); bs.append(baixa, botao("Jogar fora", "fora", { foto: f.id }), botao("Voltar", "voltar"));
    raiz.replaceChildren(fig, bs); caixa.scrollTop = 0;
  }

  // ---------- o mural ----------
  function desenharMural() {
    const por = new Map(noMural(s).map(f => [f.mural, f])), livres = emOrdem().filter(f => !Number.isInteger(f.mural)), quadro = el("div", "", "rv-mural"); quadro.style.setProperty("--colunas", COLUNAS);
    raiz.append(el("p", vaga === null ? "Escolha um espaço do mural." : por.has(vaga) ? "Clique em outro espaço para mover esta foto, ou em uma foto de baixo para trocar." : "Agora escolha a foto que vai neste espaço.", "bn-linha"));
    for (let i = 0; i < VAGAS; i++) {
      const f = por.get(i), b = botao("", "vaga", { vaga: i }, "rv-vaga" + (i === vaga ? " escolhida" : "") + (f ? "" : " vazia")); b.setAttribute("aria-label", `Espaço ${i + 1}: ${f ? legendaDe(f) : "vazio"}`); b.setAttribute("aria-pressed", i === vaga);
      b.style.setProperty("--giro", ((i * 37) % 7 - 3) * .7 + "deg"); if (f) b.append(imagem(f)); else b.append(el("span", "+")); quadro.append(b);
    }
    raiz.append(quadro);
    if (vaga !== null && por.has(vaga)) { const bs = el("div", "", "bl-botoes rv-acoes"); bs.append(botao("Tirar do mural", "despendurar", { foto: por.get(vaga).id }), botao("Ver de perto", "ver", { foto: por.get(vaga).id })); raiz.append(bs); }
    if (livres.length) { raiz.append(el("h3", "Na caixa de fotos")); const grade = el("div", "", "rv-grade"); for (const f of livres) grade.append(cartao(f, "escolher")); raiz.append(grade); }
    else raiz.append(el("p", por.size ? "Todas as suas fotos já estão no mural." : "Você ainda não tem fotos. Revele um filme ou saia para fotografar.", "bl-fraco"));
  }

  function desenhar() { vendo = prova = null; topo(); ({ revelar: desenharRevelar, fotos: desenharFotos, mural: desenharMural })[aba](); }
  function abrir(qual, id) { aba = qual || (porRevelar(s).length ? "revelar" : visiveis(s).length ? "fotos" : "revelar"); vaga = null; const f = id && foto(id); if (f) { aba = "mural"; verFoto(f); } else desenhar(); caixa.classList.add("ver"); caixa.scrollTop = 0; }
  function sairDoTanque() { tanque?.mini?.cancelar(); tanque = null; caixa.classList.remove("rv-escuro"); desenhar(); }
  function fechar(porGesto = true) {
    if (ocupado) return;
    if (tanque) { x.avisar("Você guardou o filme. A química foi embora.", 4000); sairDoTanque(); return; }
    if (prova || vendo) { desenhar(); return; }
    caixa.classList.remove("ver"); x.aoFechar?.(porGesto);
  }
  function tecla(e) {
    if (e.code === "Escape") { if (!e.repeat) fechar(false); }
    else if (tanque) { if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); if (!e.repeat) apertar(); } }
    else if (e.code === "KeyR" && !e.repeat && !e.ctrlKey && !e.metaKey) { prova = vendo = null; fechar(); }
  }
  const pregar = () => { x.aoMudar(); x.aoPendurar?.(); };
  caixa.addEventListener("click", e => {
    if (ocupado) return;
    if (e.target.closest(".bn-fechar")) { fechar(); return; }
    const b = e.target.closest("button[data-acao]"); if (!b) return;
    const { acao } = b.dataset, f = foto(b.dataset.foto), item = porRevelar(s).find(r => r.rolo.id === b.dataset.rolo);
    if (acao === "aba") { aba = b.dataset.aba; vaga = null; desenhar(); caixa.scrollTop = 0; }
    else if (acao === "tanque" && item) abrirTanque(item);
    else if (acao === "laboratorio" && item) { if (mandarAoLaboratorio(s, item)) { x.aoMudar(); x.avisar("Você deixou o filme no laboratório do bairro. Fica pronto amanhã.", 4500); desenhar(); } }
    else if (acao === "ver" && f) verFoto(f);
    else if (acao === "voltar") desenhar();
    else if (acao === "todas") { for (const id of roloDe(s, b.dataset.rolo).fotos) { const g = foto(id), v = vagaLivre(s); if (g && !Number.isInteger(g.mural) && v >= 0) g.mural = v; } pregar(); aba = "mural"; desenhar(); }
    else if (acao === "pendurar" && f) { const v = vagaLivre(s); aba = "mural"; if (v < 0) { x.avisar("O mural está cheio. Escolha qual foto sai.", 3500); desenhar(); } else { pendurar(s, f, v); pregar(); vaga = v; desenhar(); } }
    else if (acao === "despendurar" && f) { delete f.mural; pregar(); vaga = null; aba = "mural"; desenhar(); }
    else if (acao === "vaga") {
      const v = +b.dataset.vaga, de = vaga === null ? null : noMural(s).find(g => g.mural === vaga);
      if (de && v !== vaga) { pendurar(s, de, v); pregar(); vaga = null; } else vaga = v === vaga ? null : v;
      const y = caixa.scrollTop; desenhar(); caixa.scrollTop = y;
    } else if (acao === "escolher" && f) { const v = vaga ?? vagaLivre(s); if (v < 0) { x.avisar("O mural está cheio. Escolha primeiro o espaço que vai trocar.", 3500); return; } pendurar(s, f, v); vaga = null; pregar(); const y = caixa.scrollTop; desenhar(); caixa.scrollTop = y; }
    else if (acao === "fora" && f) {
      if (!jogarFora) { jogarFora = true; b.textContent = "Clique de novo para jogar fora"; return; }
      const estava = Number.isInteger(f.mural); apagarFoto(s, f.id); x.aoMudar(); if (estava) x.aoPendurar?.(); aba = "fotos"; desenhar();
    }
  });
  return { abrir, fechar, aberta, tecla, trabalhando: () => tanque || ocupado };
}
