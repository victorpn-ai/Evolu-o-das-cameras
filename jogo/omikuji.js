// O papel da sorte (omikuji) no Sensō-ji, como lá: pagar ¥100, sacudir o tubo de metal até sair um palito, achar a gaveta com o
// mesmo número, abrir o papel e, se ele for de azar, amarrar no varal. As regras ficam em sorte.js; os balcões e os varais, em
// passeios/redor-do-sensoji.js e salao-do-sensoji.js (lugar.sorte e lugar.varais); as mãos, em maos.js.
import * as THREE from "three";
import { PAPEIS, OMIKUJI, tirarPalito, tirouHoje, guardarPapel, amarrarPapel, emKanji, rezouHoje } from "./sorte.js";
import { iene } from "./carteira.js";
import { audio } from "./sons.js";
import { criarMaos } from "./maos.js";
import { parciais, tinir } from "./oracao.js";

const SACUDIDAS = 4;
function el(tag, txt, classe) { const e = document.createElement(tag); if (txt) e.textContent = txt; if (classe) e.className = classe; return e; }
function botao(txt, acao, classe = "", tecla = "") { const b = el("button", txt, classe); b.type = "button"; b.dataset.acao = acao; if (tecla) b.append(el("kbd", tecla)); return b; }
const espera = (ms) => new Promise(ok => setTimeout(ok, ms));
// Os conselhos do papel: bons, do meio e de azar. São textos do jogo.
const CONSELHOS = {
  bom: { Desejo: "Vem, se você não apressar.", "Objeto perdido": "Está mais perto do que parece.", Viagem: "Boa. Leve filme de sobra.", Negócios: "Compre com calma e venda sorrindo." },
  meio: { Desejo: "Demora, mas não se perde.", "Objeto perdido": "Procure de novo onde já procurou.", Viagem: "Boa, se sair cedo.", Negócios: "Olhe duas vezes antes de comprar." },
  azar: { Desejo: "Ainda não. Guarde a ideia.", "Objeto perdido": "Aparece quando você parar de procurar.", Viagem: "Confira a bateria antes de sair.", Negócios: "Hoje, teste tudo antes de pagar." },
};

// ---------- sons ----------
function chacoalhar() { const a = audio(); if (!a) return; for (let i = 0; i < 9; i++) { const f = 1500 + Math.random() * 1900; parciais([[f, .5], [f * 1.63, .3], [f * .41, .5]], .05 + Math.random() * .03, .045, i * .026 + Math.random() * .016); } }
const madeira = (v = .12) => parciais([[240, 1], [410, .6], [890, .3]], .1, v);
function folhear() { const a = audio(); if (!a) return; const n = a.ctx.sampleRate * .3 | 0, b = a.ctx.createBuffer(1, n, a.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(i / n * Math.PI) * (.4 + .6 * Math.abs(Math.sin(i / 900))); const f = a.ctx.createBufferSource(), q = a.ctx.createBiquadFilter(), g = a.ctx.createGain(); f.buffer = b; q.type = "highpass"; q.frequency.value = 2600; g.gain.value = .09; f.connect(q).connect(g).connect(a.saida); f.start(); }

// x: o mesmo de oracao.js. abrir("tirar", ponto) num balcão; abrir("amarrar", varal) num varal.
export function montarOmikuji(caixa, s, x) {
  caixa.innerHTML = `<section class="or-carta" role="dialog" aria-label="Papel da sorte"><button type="button" class="or-fechar" title="Fechar (Esc)" aria-label="Fechar">×</button><div class="or-miolo"></div></section>`;
  const raiz = caixa.querySelector(".or-miolo"), carta = caixa.querySelector(".or-carta"); let A = null, maos = null, fase = "", alvo = null, vez = 0, sacudidas = 0, passo = 0, ocupado = false, cena3 = null, errou = 0;
  const aberta = () => caixa.classList.contains("ver"), focar = () => (raiz.querySelector("[data-foco]:not(:disabled)") || raiz.querySelector("button:not(:disabled)"))?.focus({ preventScroll: true });
  const cabeca = (t, jp, sub) => { const h = el("h2", t); if (jp) h.append(el("span", jp)); raiz.append(h); if (sub) raiz.append(el("p", sub, "or-sub")); };
  const botoes = (...l) => { const d = el("div", "", "or-botoes"); d.append(...l); raiz.append(d); };

  // ---------- as telas ----------
  function desenhar() { raiz.replaceChildren(); carta.classList.toggle("so-gesto", ["sacudir", "saiu", "amarrar"].includes(fase)); TELAS[fase](); focar(); }
  const TELAS = {
    oferta() { cabeca("Tirar a sorte", "みくじ", "Ponha a moeda na caixa, sacuda o tubo até sair um palito e abra a gaveta com o número dele."); const b = botao(`Pôr ${iene(OMIKUJI)} na caixa`, "pagar", "or-forte"); b.disabled = s.dinheiro < OMIKUJI; b.dataset.foco = 1; raiz.append(el("p", b.disabled ? "Você está sem moedas para isso. Volte quando vender alguma coisa." : `Carteira: ${iene(s.dinheiro)}. Um papel por dia.`, "or-nota")); botoes(botao("Agora não", "sair"), b); },
    sacudir() { cabeca("Sacuda o tubo", ""); const b = botao("Sacudir", "sacudir", "or-forte or-gesto", "espaço"); b.append(el("em")); b.style.setProperty("--p", sacudidas / SACUDIDAS); b.dataset.foco = 1; raiz.append(b); },
    saiu() { cabeca("Saiu um palito", ""); },
    gaveta() { const { n } = s.sorteio, de = Math.floor((n - 1) / 20) * 20 + 1; cabeca("Ache a gaveta do seu número", "", errou ? "" : "Devolva o palito ao tubo e abra a gaveta com o mesmo desenho."); const p = el("div", "", "om-palito"); p.append(el("b", emKanji(n))); if (errou) p.append(el("span", `Essa era a ${errou}. O seu palito é o ${n}.`)); raiz.append(p); const g = el("div", "", "om-gavetas"); for (let i = de; i < de + 20; i++) { const b = botao(emKanji(i), "gaveta", i === errou ? "errada" : ""); b.dataset.n = i; b.setAttribute("aria-label", `Gaveta ${i}`); g.append(b); } raiz.append(g); },
    papel() {
      const { n, papel, onde } = s.sorteio, P = PAPEIS[papel], azar = papel === "kyo", c = CONSELHOS[azar ? "azar" : P.forca > 1 ? "bom" : "meio"]; cabeca("O seu papel da sorte", "御神籤");
      const f = el("div", "", "om-papel"), a = el("div"), dl = el("dl"); a.append(el("small", `第${emKanji(n)}`), el("b", P.jp), el("strong", P.nome)); for (const [k, v] of Object.entries(c)) dl.append(el("dt", k), el("dd", v)); f.append(a, el("p", P.txt), dl); raiz.append(f);
      if (P.forca > 1) raiz.append(el("p", rezouHoje(s) ? "Ele deixa o seu pedido de hoje um pouco mais forte." : "Se você rezar hoje no salão, ele deixa o pedido um pouco mais forte.", "or-nota"));
      if (onde === "mao") { const g = botao("Guardar", "guardar", azar ? "" : "or-forte"), v = botao("Levar até o varal", "levar", azar ? "or-forte" : ""); (azar ? v : g).dataset.foco = 1; botoes(...(azar ? [g, v] : [v, g])); }
      else { raiz.append(el("p", onde === "varal" ? "Ele ficou amarrado no varal. Amanhã dá para tirar outro." : "Está guardado com você. Amanhã dá para tirar outro.", "or-nota")); botoes(botao("Voltar a andar", "sair", "or-forte")); }
    },
    amarrar() { cabeca("Amarre o papel no varal", ""); const l = el("ol", "", "or-passos"); ["Dobrar", "Passar pela barra", "Dar o nó"].forEach((t, i) => { const li = el("li", t, i < passo ? "feito" : i === passo ? "agora" : ""); if (i === passo) li.setAttribute("aria-current", "step"); l.append(li); }); raiz.append(l); const b = botao(["Dobrar em tira", "Passar pela barra", "Dar o nó"][passo], "no", "or-forte or-gesto", "espaço"); b.dataset.foco = 1; b.disabled = ocupado; raiz.append(b); },
    amarrado() { cabeca("O azar fica aqui", "", s.sorteio.papel === "kyo" ? "Você deixou o papel com o templo, junto de muitos outros." : "O seu papel ficou no varal, junto de muitos outros."); if (s.prece?.dia === s.dia && s.prece.forca > 1) raiz.append(el("p", "O seu pedido de hoje ficou um pouco mais forte.", "or-nota")); const b = botao("Voltar a andar", "sair", "or-forte"); b.dataset.foco = 1; botoes(b); },
  };

  // ---------- o que se tem nas mãos: tubo, palito e papel ----------
  function montar3d() {
    const g = new THREE.Group(), tubo = new THREE.Group(), metal = new THREE.MeshStandardMaterial({ color: 0xc3c8cc, roughness: .32, metalness: .85, emissive: 0x8a9094, emissiveIntensity: .12, flatShading: true }), escuro = new THREE.MeshBasicMaterial({ color: 0x0b0b0b }), pau = new THREE.MeshStandardMaterial({ color: 0xe0bd7c, roughness: .7 });
    const c = document.createElement("canvas"); c.width = 128; c.height = 512; const q = c.getContext("2d"); q.fillStyle = "#b8231a"; q.fillRect(0, 0, 128, 512); q.fillStyle = "#fff4dc"; q.font = `800 84px "Yu Mincho","Noto Serif CJK JP",serif`; q.textAlign = "center"; [..."みくじ"].forEach((l, i) => q.fillText(l, 64, 150 + i * 120)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const rotulo = new THREE.Mesh(new THREE.PlaneGeometry(.045, .18), new THREE.MeshStandardMaterial({ map: t, roughness: .8, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .12 })); rotulo.position.set(0, 0, .0545);
    const corpo = new THREE.Mesh(new THREE.CylinderGeometry(.062, .062, .3, 6).rotateY(Math.PI / 6), metal), furo = new THREE.Mesh(new THREE.CircleGeometry(.009, 12).rotateX(-Math.PI / 2), escuro), palito = new THREE.Mesh(new THREE.BoxGeometry(.011, .2, .004), pau); furo.position.y = .151; palito.position.y = .02; palito.visible = false; tubo.add(corpo, rotulo, furo, palito);
    const papel = new THREE.Mesh(new THREE.PlaneGeometry(.12, .2), new THREE.MeshStandardMaterial({ color: 0xfaf6ea, roughness: .95, side: THREE.DoubleSide, emissive: 0xfaf6ea, emissiveIntensity: .12 })); papel.visible = false; g.add(tubo, papel); A.camera.add(g); g.position.set(0, -.02, -.5);
    return { g, tubo, palito, papel, fechar() { A.camera.remove(g); g.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } }); } };
  }
  function animar(ms, f) { const v = vez, t0 = performance.now(); return new Promise(ok => { const anda = () => { if (v !== vez || !aberta()) { ok(false); return; } const k = Math.min(1, (performance.now() - t0) / ms); f(k); k < 1 ? requestAnimationFrame(anda) : ok(true); }; anda(); }); }
  const suave = (k) => k * k * (3 - 2 * k);
  // a câmera desliza até (x, z) e olha para um ponto
  function ir(px, pz, olhar, ms = 600) { const cam = A.camera, de = cam.position.clone(), qd = cam.quaternion.clone(), ate = new THREE.Vector3(px, A.lugar.chao(px, pz) + 1.6, pz), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(ate, olhar, new THREE.Vector3(0, 1, 0))); return animar(ms, k => { const e = suave(k); cam.position.lerpVectors(de, ate, e); cam.quaternion.slerpQuaternions(qd, q, e); }); }

  async function sacudir() {
    if (ocupado) return; ocupado = true; chacoalhar(); maos.sacudir(); sacudidas++; raiz.querySelector(".or-gesto")?.style.setProperty("--p", sacudidas / SACUDIDAS);
    const { tubo, palito } = cena3; await animar(300, k => { tubo.position.y = Math.sin(k * Math.PI * 5) * .03 * (1 - k); tubo.rotation.z = Math.sin(k * Math.PI * 4) * .12 * (1 - k); }); if (!aberta()) return;
    if (sacudidas < SACUDIDAS) { ocupado = false; return; }
    fase = "saiu"; desenhar(); palito.visible = true; await animar(520, k => { tubo.rotation.x = suave(k) * 2.05; tubo.position.y = suave(k) * .05; }); madeira(.07); await animar(480, k => { palito.position.y = .02 + suave(k) * .19; }); await espera(650); if (!aberta()) return;
    ocupado = false; errou = 0; fase = "gaveta"; maos.pose("fora", 500); animar(400, k => { cena3.g.position.y = -.02 - k * .7; }).then(() => { if (cena3) cena3.tubo.visible = false; }); desenhar();
  }
  async function no() {
    if (ocupado) return; ocupado = true; const { papel } = cena3; raiz.querySelector(".or-gesto").disabled = true;
    if (passo === 0) { folhear(); await animar(700, k => { papel.scale.x = 1 - suave(k) * .8; papel.rotation.z = suave(k) * .5; }); }
    else if (passo === 1) { folhear(); maos.pose("barra", 500); await animar(650, k => { papel.position.set(0, .02 + suave(k) * .035, -.06 * suave(k)); papel.rotation.z = .5 + suave(k) * 1.05; }); }
    else { maos.sacudir(); madeira(.03); folhear(); await animar(500, k => { papel.scale.set(.2 * (1 - k * .6), 1 - k * .75, 1); }); papel.visible = false; const v = amarrarPapel(s, alvo.i, alvo.vagas); if (v != null) alvo.amarrar(v); x.aoMudar(); maos.pose("fora", 600); ocupado = false; fase = "amarrado"; desenhar(); return; }
    if (!aberta()) return; ocupado = false; passo++; desenhar();
  }

  // ---------- entradas ----------
  function agir(d) {
    if (d.acao === "sair") fechar();
    else if (d.acao === "pagar") { if (!tirarPalito(s)) return; tinir(100); x.aoMudar(); fase = "sacudir"; sacudidas = 0; cena3 = montar3d(); maos.pose("tubo", 500); const y = cena3.g.position.y; animar(500, k => { if (cena3) cena3.g.position.y = y - (1 - suave(k)) * .5; }); desenhar(); }
    else if (d.acao === "sacudir") sacudir();
    else if (d.acao === "gaveta") { const n = +d.n; madeira(); if (n !== s.sorteio.n) { errou = n; desenhar(); return; } folhear(); s.sorteio.aberto = true; x.aoMudar(); fase = "papel"; desenhar(); }
    else if (d.acao === "guardar") { guardarPapel(s); x.aoMudar(); fechar(); }
    else if (d.acao === "levar") { fechar(); x.avisar("Procure um varal de papéis: há dois ao pé da escadaria do salão e dois perto do portão.", 6000); }
    else if (d.acao === "no") no();
  }
  raiz.addEventListener("click", e => { const b = e.target.closest("button"); if (b && !b.disabled) agir(b.dataset); }); caixa.querySelector(".or-fechar").addEventListener("click", () => fechar());
  addEventListener("keyup", e => { if (aberta() && raiz.querySelector(".or-gesto") && (e.code === "Space" || e.code === "Enter")) e.preventDefault(); });
  function tecla(e) { if (e.code === "Escape") { if (!e.repeat) fechar(false); return; } if ((e.code === "Space" || e.code === "Enter") && raiz.querySelector(".or-gesto")) { e.preventDefault(); if (!e.repeat) raiz.querySelector(".or-gesto:not(:disabled)")?.click(); } }
  function abrir(modo, ponto) {
    A = x.ambiente(); alvo = ponto; vez++; ocupado = false; passo = 0; caixa.classList.add("ver"); maos = criarMaos(A.cena, A.camera); const antes = A.camera.position;
    if (modo === "amarrar") { fase = "amarrar"; cena3 = montar3d(); cena3.tubo.visible = false; cena3.papel.visible = true; cena3.g.position.y = -.05; maos.pose("papel", 600); const c = Math.cos(ponto.giro), t = Math.sin(ponto.giro), lado = Math.sign((antes.x - ponto.x) * t + (antes.z - ponto.z) * c) || 1; ir(ponto.x + t * lado * .95, ponto.z + c * lado * .95, new THREE.Vector3(ponto.x, 1.28, ponto.z)); }
    else { fase = !tirouHoje(s) ? "oferta" : s.sorteio.aberto ? "papel" : "gaveta"; errou = 0; ir(ponto.px, ponto.pz, new THREE.Vector3(ponto.x, ponto.y + .32, ponto.z)); }
    desenhar();
  }
  function fechar(porGesto = true) { if (!aberta()) return; caixa.classList.remove("ver"); vez++; maos?.fechar(); maos = null; cena3?.fechar(); cena3 = null; x.aoFechar?.(porGesto); }
  return { abrir, fechar, aberta, tecla };
}
