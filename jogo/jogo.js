// Kamera Mori: loja de câmeras usadas em 3D (etapa 1: a loja e o andar em primeira pessoa).
// Medidas em metros. A loja vai de z = 0 (porta) até z = -12 (fundo); de x = -1.5 (parede esquerda) a 1.5 (direita).
import * as THREE from "three";
import { PointerLockControls } from "./vendor/addons/controls/PointerLockControls.js";
import { GLTFLoader } from "./vendor/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "./vendor/addons/environments/RoomEnvironment.js";
import { MODELOS } from "./modelos.js";

const LARG = 3.0, FUNDO = 12, ALT = 2.7, XE = -LARG / 2, XD = LARG / 2;
const OLHO = 1.6, RAIO = 0.25;

// ---------- motor ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = .95;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.prepend(renderer.domElement);

const cena = new THREE.Scene();
cena.background = new THREE.Color(0x14110e);
cena.fog = new THREE.Fog(0x14110e, 9, 22);
const pmrem = new THREE.PMREMGenerator(renderer);
cena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
cena.environmentIntensity = 0.35;

const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.03, 60);
camera.position.set(0, OLHO, -0.7);

// ---------- texturas desenhadas no código ----------
function telaCanvas(w, h, desenha) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  desenha(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
function ruido(g, w, h, n, a) {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? "0,0,0" : "255,255,255"},${Math.random() * a})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2); }
}
const texPiso = telaCanvas(512, 512, (g, w, h) => {
  const n = 4, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = 168 + Math.random() * 18 | 0; g.fillStyle = `rgb(${v},${v - 6},${v - 16})`; g.fillRect(i * s, j * s, s, s);
  }
  ruido(g, w, h, 9000, .08);
  g.strokeStyle = "rgba(60,50,40,.5)"; g.lineWidth = 3;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
});
texPiso.wrapS = texPiso.wrapT = THREE.RepeatWrapping; texPiso.repeat.set(LARG / 1.2, FUNDO / 1.2);
const texParede = telaCanvas(256, 256, (g, w, h) => { g.fillStyle = "#d9d1c2"; g.fillRect(0, 0, w, h); ruido(g, w, h, 4000, .05); });
texParede.wrapS = texParede.wrapT = THREE.RepeatWrapping; texParede.repeat.set(4, 2);
const texForro = telaCanvas(256, 256, (g, w, h) => {
  g.fillStyle = "#cfc9bd"; g.fillRect(0, 0, w, h); ruido(g, w, h, 5000, .06);
  g.strokeStyle = "#9d978b"; g.lineWidth = 4; g.strokeRect(0, 0, w, h);
});
texForro.wrapS = texForro.wrapT = THREE.RepeatWrapping; texForro.repeat.set(LARG / 0.6, FUNDO / 0.6);

function placa(linhas, { w = 512, h = 128, fundo = "#b8241c", cor = "#fff6e6", borda = null, fonte = "bold", inclina = 0 } = {}) {
  return telaCanvas(w, h, (g) => {
    g.fillStyle = fundo; g.fillRect(0, 0, w, h);
    if (borda) { g.strokeStyle = borda; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); }
    g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle";
    g.save(); g.translate(w / 2, h / 2); g.rotate(inclina);
    const tam = h / (linhas.length + 0.6);
    linhas.forEach((l, i) => {
      const [txt, esc = 1] = Array.isArray(l) ? l : [l];
      g.font = `${fonte} ${tam * esc | 0}px "Hiragino Sans","Yu Gothic","Noto Sans JP","Segoe UI",sans-serif`;
      g.fillText(txt, 0, (i - (linhas.length - 1) / 2) * tam * 1.05, w * .92);
    });
    g.restore();
  });
}

// ---------- materiais ----------
const M = {
  piso: new THREE.MeshStandardMaterial({ map: texPiso, roughness: .55 }),
  parede: new THREE.MeshStandardMaterial({ map: texParede, roughness: .9 }),
  forro: new THREE.MeshStandardMaterial({ map: texForro, roughness: .95 }),
  madeira: new THREE.MeshStandardMaterial({ color: 0x5a3b22, roughness: .6 }),
  madeiraClara: new THREE.MeshStandardMaterial({ color: 0x8a6a48, roughness: .65 }),
  movel: new THREE.MeshStandardMaterial({ color: 0x2b2824, roughness: .5 }),
  aluminio: new THREE.MeshStandardMaterial({ color: 0xb9bcc0, metalness: .9, roughness: .3 }),
  vidro: new THREE.MeshPhysicalMaterial({ color: 0xdfeee8, metalness: 0, roughness: .03, transparent: true, opacity: .14, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 2 }),
  feltro: new THREE.MeshStandardMaterial({ color: 0x3c1f1c, roughness: 1 }),
  papelao: new THREE.MeshStandardMaterial({ color: 0xa47a4a, roughness: .95 }),
  luz: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3dc, emissiveIntensity: 2.2 }),
  luzVitrine: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe2b0, emissiveIntensity: 1.6 }),
  rua: new THREE.MeshStandardMaterial({ color: 0x1d2630, emissive: 0x18222e, emissiveIntensity: .6 }),
};

const geoCaixa = new THREE.BoxGeometry(1, 1, 1);
function caixa(sx, sy, sz, x, y, z, mat, sombra = true) {
  const m = new THREE.Mesh(geoCaixa, mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z);
  m.castShadow = sombra; m.receiveShadow = true; cena.add(m); return m;
}
function plano(w, h, mat, x, y, z, ry = 0, rx = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; cena.add(m); return m;
}
function placaMesh(tex, w, h, x, y, z, ry = 0) {
  return plano(w, h, new THREE.MeshStandardMaterial({ map: tex, roughness: .7, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .18 }), x, y, z, ry);
}

// ---------- câmeras provisórias (instanciadas, ficam no lugar até chegarem os modelos GLB) ----------
// Cada câmera vira 4 peças: corpo, chapa de cima, lente e o "capô" do prisma. Tudo em poucas chamadas de desenho.
const PECAS = {
  corpo: { geo: new THREE.BoxGeometry(1, 1, 1), mat: new THREE.MeshStandardMaterial({ roughness: .55, metalness: .1 }) },
  topo: { geo: new THREE.BoxGeometry(1, 1, 1), mat: new THREE.MeshStandardMaterial({ roughness: .3, metalness: .85 }) },
  lente: { geo: new THREE.CylinderGeometry(1, 1, 1, 20).rotateX(Math.PI / 2), mat: new THREE.MeshStandardMaterial({ roughness: .35, metalness: .6 }) },
  etiqueta: { geo: new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), mat: new THREE.MeshStandardMaterial({ roughness: .9 }) },
};
const inst = Object.fromEntries(Object.keys(PECAS).map(k => [k, []]));
const PRETO = new THREE.Color(0x141414), PRATA = new THREE.Color(0xc9c9c4), CHAMPANHE = new THREE.Color(0xb9a888), CROMO = new THREE.Color(0xdadada), BRANCO = new THREE.Color(0xf4f1e8);
const _m = new THREE.Matrix4(), _p = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _e = new THREE.Euler();
let nCam = 0;
function peca(tipo, base, px, py, pz, sx, sy, sz, cor, id) {
  _p.compose(_v.set(px, py, pz), _q.identity(), _s.set(sx, sy, sz));
  inst[tipo].push({ m: base.clone().multiply(_p), cor, id });
}
function cameraProvisoria(x, y, z, giro = 0, opc = {}) {
  const r = Math.random(), tipo = opc.tipo || (r < .55 ? "slr" : r < .75 ? "rf" : "compacta");
  const id = nCam++;
  _e.set(opc.tombo || 0, giro, opc.rolo || 0);
  const base = new THREE.Matrix4().compose(_v.set(x, y, z), _q.setFromEuler(_e), _s.setScalar(opc.esc || 1));
  const cromada = Math.random() < .5;
  if (tipo === "compacta") {
    const cor = [PRETO, PRATA, CHAMPANHE][Math.random() * 3 | 0];
    peca("corpo", base, 0, .033, 0, .112, .066, .036, cor, id);
    peca("lente", base, .015, .036, .022, .019, .019, .012, PRETO, id);
  } else {
    const w = tipo === "slr" ? .142 : .136;
    peca("corpo", base, 0, .03, 0, w, .058, .05, PRETO, id);
    peca("topo", base, 0, .07, 0, w, .022, .048, cromada ? CROMO : PRETO, id);
    if (tipo === "slr") peca("topo", base, 0, .093, .002, .05, .026, .042, cromada ? CROMO : PRETO, id);
    const rl = tipo === "slr" ? .03 : .022, cl = tipo === "slr" ? .05 + Math.random() * .03 : .028;
    peca("lente", base, 0, .038, .025 + cl / 2, rl, rl, cl, Math.random() < .25 ? CROMO : PRETO, id);
  }
  if (opc.etiqueta !== false) peca("etiqueta", base, .04, .001, .055, .035, 1, .02, BRANCO, id);
  return id;
}
const camsOcultas = new Set();
const malhasInst = {};
function montarInstancias() {
  for (const [k, lista] of Object.entries(inst)) {
    const im = new THREE.InstancedMesh(PECAS[k].geo, PECAS[k].mat, lista.length);
    lista.forEach((it, i) => { im.setMatrixAt(i, it.m); im.setColorAt(i, it.cor); });
    im.castShadow = k !== "etiqueta"; im.receiveShadow = true;
    cena.add(im); malhasInst[k] = im;
  }
}
function esconderCameras(ids) {
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  for (const [k, lista] of Object.entries(inst)) {
    lista.forEach((it, i) => { if (ids.includes(it.id)) malhasInst[k].setMatrixAt(i, zero); });
    malhasInst[k].instanceMatrix.needsUpdate = true;
  }
  ids.forEach(i => camsOcultas.add(i));
}

// ---------- vagas onde os modelos GLB entram ----------
// Cada vaga guarda a posição e as câmeras provisórias que somem quando um modelo ocupa o lugar.
const VAGAS = { balcao: [], "vitrine-1": [], "vitrine-2": [], "vitrine-3": [], junk: [] };
function vaga(lugar, x, y, z, giro, ids = []) { VAGAS[lugar]?.push({ x, y, z, giro, ids, livre: true }); }

// ---------- colisão ----------
const solidos = []; // retângulos no chão: [xmin, xmax, zmin, zmax]
function solido(x0, x1, z0, z1) { solidos.push([Math.min(x0, x1), Math.max(x0, x1), Math.min(z0, z1), Math.max(z0, z1)]); }

// ---------- a sala ----------
plano(LARG, FUNDO, M.piso, 0, 0, -FUNDO / 2, 0, -Math.PI / 2);
plano(LARG, FUNDO, M.forro, 0, ALT, -FUNDO / 2, 0, Math.PI / 2);
plano(FUNDO, ALT, M.parede, XE, ALT / 2, -FUNDO / 2, Math.PI / 2);
plano(FUNDO, ALT, M.parede, XD, ALT / 2, -FUNDO / 2, -Math.PI / 2);
plano(LARG, ALT, M.parede, 0, ALT / 2, -FUNDO);
caixa(.02, .12, FUNDO, XE + .01, .06, -FUNDO / 2, M.madeira, false);
caixa(.02, .12, FUNDO, XD - .01, .06, -FUNDO / 2, M.madeira, false);

// Frente: porta de vidro no meio e vitrines para a rua nos lados.
{
  const z = 0;
  caixa(LARG, .5, .08, 0, ALT - .25, z, M.movel, false);           // testeira
  caixa(.5, .55, .5, XE + .25, .275, z - .25, M.movel);             // base das vitrines da rua
  caixa(.5, .55, .5, XD - .25, .275, z - .25, M.movel);
  for (const sx of [-1, 1]) {
    const cx = sx * (LARG / 2 - .5);
    plano(1.0, ALT - 1.05, M.vidro, cx, .55 + (ALT - 1.05) / 2, z - .02);
    caixa(.03, ALT - .5, .05, sx * .5, (ALT - .5) / 2, z, M.aluminio, false);
  }
  plano(1.0, ALT - .5, M.vidro, 0, (ALT - .5) / 2, z - .02);         // porta
  caixa(.02, .3, .03, .4, 1.05, z - .05, M.aluminio, false);         // puxador
  plano(LARG + 8, ALT + 3, M.rua, 0, ALT / 2, z + 2.5);              // rua de noite lá fora
  // câmeras viradas para a rua nas vitrines da frente
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) cameraProvisoria(sx * (LARG / 2 - .12 - i * .1), .55, -.2 - (i % 2) * .15, Math.PI + (Math.random() - .5) * .4);
  solido(XE, XD, -.05, .5);
}

// Lado esquerdo: armários altos com portas de vidro, cheios de câmeras.
const ESQ_PROF = .45, Z_INI = -1.2, Z_FIM = -9.2;
{
  const x0 = XE, x1 = XE + ESQ_PROF, xm = (x0 + x1) / 2, h = 2.3, n = 4, lu = (Z_FIM - Z_INI) / n;
  for (let u = 0; u < n; u++) {
    const za = Z_INI + u * lu, zb = za + lu, zm = (za + zb) / 2, comp = Math.abs(lu);
    caixa(ESQ_PROF, .3, comp, xm, .15, zm, M.madeira);                // rodapé
    caixa(.02, h - .3, comp, x0 + .02, .3 + (h - .3) / 2, zm, M.movel, false); // fundo escuro
    caixa(ESQ_PROF, .04, comp, xm, h, zm, M.madeira);                 // tampo
    caixa(.03, h, .03, x1 - .015, h / 2, za, M.aluminio, false);      // montante
    caixa(ESQ_PROF, h - .3, .03, xm, .3 + (h - .3) / 2, za, M.madeira);
    plano(comp - .04, h - .32, M.vidro, x1, .3 + (h - .32) / 2, zm, Math.PI / 2);
    const prat = [.3, .62, .94, 1.26, 1.58, 1.9];
    prat.forEach((y, k) => {
      if (k > 0) caixa(ESQ_PROF - .04, .015, comp - .04, xm, y, zm, M.vidro, false);
      caixa(.006, .012, comp - .06, x1 - .03, y + .2, zm, M.luzVitrine, false); // fita de luz
      const qtd = 9 + (Math.random() * 3 | 0);
      for (let i = 0; i < qtd; i++) {
        const z = za - .12 - i * (comp - .2) / qtd + (Math.random() - .5) * .03;
        cameraProvisoria(x0 + .2 + (Math.random() - .5) * .05, y + .008, z, Math.PI / 2 + (Math.random() - .5) * .3);
      }
    });
  }
  caixa(.03, h, .03, x1 - .015, h / 2, Z_FIM, M.aluminio, false);
  solido(XE, x1, Z_INI, Z_FIM);
  // placas penduradas acima dos armários
  placaMesh(placa(["フィルム一眼レフ", ["FILM SLR · 一眼", .55]], { fundo: "#1f3b5c" }), .9, .22, x1 + .01, 2.48, -3, Math.PI / 2);
  placaMesh(placa(["レンジファインダー", ["RANGEFINDER", .55]], { fundo: "#1f3b5c" }), .9, .22, x1 + .01, 2.48, -7, Math.PI / 2);
}

// Lado direito: vitrines baixas de vidro (balcões expositores) e prateleiras de lentes na parede.
const DIR_PROF = .6;
{
  const x1 = XD, x0 = XD - DIR_PROF, xm = (x0 + x1) / 2, n = 4, lu = (Z_FIM - Z_INI) / n, comp = Math.abs(lu);
  for (let u = 0; u < n; u++) {
    const za = Z_INI + u * lu, zb = za + lu, zm = (za + zb) / 2;
    caixa(DIR_PROF, .3, comp - .02, xm, .15, zm, M.movel);
    caixa(DIR_PROF - .02, .01, comp - .04, xm, .305, zm, M.feltro, false);
    caixa(DIR_PROF - .04, .012, comp - .06, xm, .64, zm, M.vidro, false);
    // caixilho de alumínio
    for (const zz of [za - .01, zb + .01]) for (const xx of [x0 + .01]) caixa(.02, .7, .02, xx, .65, zz, M.aluminio, false);
    caixa(.02, .02, comp - .02, x0 + .01, 1.0, zm, M.aluminio, false);
    plano(comp - .04, .69, M.vidro, x0, .655, zm, -Math.PI / 2);
    plano(DIR_PROF, comp - .04, M.vidro, xm, 1.0, zm, 0, -Math.PI / 2);
    for (const zz of [za - .01, zb + .01]) plano(DIR_PROF, .69, M.vidro, xm, .655, zz);
    caixa(.4, .008, .02, xm + .05, .99, zm, M.luzVitrine, false);
    const luzV = new THREE.PointLight(0xffd9a0, .5, 1.6, 2); luzV.position.set(xm, .95, zm); cena.add(luzV);
    // câmeras: andar de baixo e de cima. As 3 primeiras de cima de cada vitrine (1 a 3) podem virar vagas de GLB.
    for (const [y, nivel] of [[.31, 0], [.652, 1]]) {
      const qtd = 6;
      for (let i = 0; i < qtd; i++) {
        const z = za - .2 - i * (comp - .4) / (qtd - 1);
        const id = cameraProvisoria(xm + (nivel ? .02 : -.03), y, z, -Math.PI / 2 + (Math.random() - .5) * .3);
        if (nivel === 1 && u < 3 && i % 2 === 0) vaga(`vitrine-${u + 1}`, xm + .02, y, z, -Math.PI / 2, [id]);
      }
    }
  }
  solido(x0, XD, Z_INI, Z_FIM);
  // prateleiras de lentes e caixas na parede acima das vitrines
  const xs = XD - .14;
  for (const y of [1.35, 1.75, 2.15]) {
    caixa(.28, .02, Math.abs(Z_FIM - Z_INI), xs, y, (Z_INI + Z_FIM) / 2, M.madeiraClara);
    for (let z = Z_INI - .15; z > Z_FIM + .1; z -= .1 + Math.random() * .06) {
      if (Math.random() < .55) {
        const r = .028 + Math.random() * .014, h = .05 + Math.random() * .12;
        peca("lente", new THREE.Matrix4().compose(_v.set(xs + (Math.random() - .5) * .08, y + .01, z), _q.setFromEuler(_e.set(-Math.PI / 2, 0, 0)), _s.setScalar(1)), 0, 0, h / 2, r, r, h, Math.random() < .3 ? CROMO : PRETO, -1);
      } else {
        const cor = new THREE.Color().setHSL([.12, .0, .02, .58, .95][Math.random() * 5 | 0], .6, Math.random() < .4 ? .1 : .32);
        const sx = .08 + Math.random() * .04, sy = .1 + Math.random() * .1;
        peca("corpo", new THREE.Matrix4().makeTranslation(xs, y + .01 + sy / 2, z), 0, 0, 0, .14, sy, sx, cor, -1);
      }
    }
  }
  placaMesh(placa(["中古レンズ", ["USED LENSES", .55]], { fundo: "#3d5a2a" }), .9, .22, XD - .01, 2.48, -4.5, -Math.PI / 2);
}

// Caixas de junk: cestos de papelão no corredor (deixam a passagem apertada) e um carrinho no fundo.
function cestoJunk(x, z, w, d, h, yBase, giro = 0, lugar = "junk") {
  const g = new THREE.Group(); g.position.set(x, yBase, z); g.rotation.y = giro; cena.add(g);
  const t = .012;
  const lados = [[w, h, t, 0, h / 2, d / 2], [w, h, t, 0, h / 2, -d / 2], [t, h, d, w / 2, h / 2, 0], [t, h, d, -w / 2, h / 2, 0], [w, t, d, 0, t / 2, 0]];
  for (const [sx, sy, sz, px, py, pz] of lados) { const m = new THREE.Mesh(geoCaixa, M.papelao); m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.castShadow = m.receiveShadow = true; g.add(m); }
  // câmeras amontoadas e tortas lá dentro
  const qtd = Math.round(w * d * 110);
  const cos = Math.cos(giro), sin = Math.sin(giro);
  for (let i = 0; i < qtd; i++) {
    const lx = (Math.random() - .5) * (w - .12), lz = (Math.random() - .5) * (d - .1);
    const camada = i / qtd;
    const id = cameraProvisoria(x + lx * cos + lz * sin, yBase + .02 + camada * (h - .07), z - lx * sin + lz * cos, Math.random() * Math.PI * 2,
      { tombo: (Math.random() - .5) * 1.1, rolo: (Math.random() - .5) * 1.1, etiqueta: false });
    if (i > qtd - 4) vaga(lugar, x + lx * cos + lz * sin, yBase + h - .03, z - lx * sin + lz * cos, Math.random() * 6.28, [id]);
  }
}
{
  // dois cestos sobre um suporte baixo, encostados nos armários da esquerda
  const xc = XE + ESQ_PROF + .28;
  caixa(.5, .45, 1.2, xc, .225, -5.3, M.movel);
  cestoJunk(xc, -5.0, .46, .55, .22, .45);
  cestoJunk(xc, -5.6, .46, .55, .22, .45);
  solido(xc - .25, xc + .25, -5.9, -4.7);
  placaMesh(placa(["ジャンク", ["JUNK ¥500〜", .6]], { w: 256, h: 160, fundo: "#f2d23c", cor: "#1a1a1a", borda: "#1a1a1a", inclina: -.05 }), .32, .2, xc + .255, .62, -5.3, Math.PI / 2);
  // carrinho de junk no fundo do corredor
  caixa(.7, .04, .5, 0, .55, -9.65, M.aluminio);
  for (const [dx, dz] of [[-.32, -.22], [.32, -.22], [-.32, .22], [.32, .22]]) caixa(.025, .55, .025, dx, .275, -9.65 + dz, M.aluminio, false);
  cestoJunk(0, -9.65, .66, .46, .2, .57, 0);
  solido(-.38, .38, -9.92, -9.38);
  placaMesh(placa(["ジャンク箱", ["動作未確認 · ¥1,000", .5]], { w: 256, h: 140, fundo: "#f2d23c", cor: "#1a1a1a", borda: "#1a1a1a", inclina: .04 }), .3, .17, 0, .69, -9.39);
}

// Balcão do caixa no fundo, com a área dos funcionários atrás.
{
  const z0 = -10.2, z1 = -10.8, zm = (z0 + z1) / 2, x0 = XE, x1 = .7;
  caixa(x1 - x0, .92, z0 - z1, (x0 + x1) / 2, .46, zm, M.madeira);
  caixa(x1 - x0 + .04, .04, z0 - z1 + .06, (x0 + x1) / 2, .94, zm, M.madeiraClara);
  // tapete de feltro e caixa registradora
  caixa(.5, .006, .35, -.35, .963, zm + .05, M.feltro, false);
  caixa(.32, .14, .28, -1.1, 1.03, zm - .05, M.movel);
  caixa(.3, .05, .02, -1.1, 1.13, zm - .19, M.luzVitrine, false);
  for (let i = 0; i < 4; i++) vaga("balcao", -.55 + i * .17, .966, zm + .07, (Math.random() - .5) * .5);
  // corrente "STAFF ONLY" no vão
  caixa(XD - x1, .01, .01, (x1 + XD) / 2, .8, zm, new THREE.MeshStandardMaterial({ color: 0xc23b22 }), false);
  placaMesh(placa(["STAFF ONLY"], { w: 256, h: 64, fundo: "#c23b22" }), .3, .075, (x1 + XD) / 2, .74, zm + .01);
  solido(XE, XD, -FUNDO, z0);
  // fundo: estantes de caixas e placa da loja
  caixa(LARG, 2.2, .03, 0, 1.1, -FUNDO + .015, M.madeira, false);
  for (const y of [.5, .95, 1.4, 1.85]) caixa(LARG, .025, .32, 0, y - .0125, -FUNDO + .16, M.madeiraClara);
  for (const y of [.5, .95, 1.4, 1.85]) for (let x = XE + .12; x < XD - .1; x += .12 + Math.random() * .06) {
    const cor = new THREE.Color().setHSL([.12, .0, .02, .58, .95, .33][Math.random() * 6 | 0], .55, Math.random() < .4 ? .1 : .32);
    const sy = .14 + Math.random() * .16;
    peca("corpo", new THREE.Matrix4().makeTranslation(x, y + sy / 2, -FUNDO + .25), 0, 0, 0, .1, sy, .18, cor, -1);
  }
  placaMesh(placa(["カメラ森", ["KAMERA MORI · 中古カメラ", .42]], { w: 1024, h: 256, fundo: "#16120e", cor: "#e9b44c", borda: "#e9b44c" }), 1.8, .45, 0, 2.42, -FUNDO + .36);
  placaMesh(placa(["高価買取", ["COMPRAMOS SUA CÂMERA", .4]], { w: 256, h: 320, fundo: "#b8241c" }), .32, .4, XD - .01, 1.6, -10.6, -Math.PI / 2);
}

// Teto: calhas de lâmpadas fluorescentes e luzes pontuais ao longo do corredor.
{
  for (let z = -1; z > -FUNDO + .5; z -= 1.6) {
    for (const x of [-.55, .55]) {
      caixa(.16, .04, 1.25, x, ALT - .02, z, M.movel, false);
      caixa(.035, .035, 1.2, x, ALT - .05, z, M.luz, false);
    }
  }
  const pts = [-1.5, -4.2, -7, -9.8];
  pts.forEach((z, i) => {
    const l = new THREE.PointLight(0xfff0d8, 5.5, 0, 2); l.position.set(0, ALT - .2, z);
    if (i < 3) { l.castShadow = true; l.shadow.mapSize.set(512, 512); l.shadow.bias = -.004; l.shadow.radius = 3; l.shadow.camera.near = .1; l.shadow.camera.far = 8; }
    cena.add(l);
  });
  cena.add(new THREE.HemisphereLight(0xfff4e2, 0x3a2f24, .55));
  // placas penduradas atravessando o corredor
  placaMesh(placa(["中古カメラ", ["CÂMERAS USADAS", .45]], { fundo: "#b8241c" }), .9, .22, 0, 2.38, -2.4);
  placaMesh(placa(["掘り出し物", ["ACHADOS", .5]], { fundo: "#16120e", cor: "#e9b44c" }), .7, .18, 0, 2.38, -6.2);
}

montarInstancias();

// ---------- carregar modelos GLB ----------
const loader = new GLTFLoader();
const aviso = document.getElementById("aviso");
function avisar(txt, ms = 3500) { aviso.textContent = txt; aviso.classList.add("ver"); clearTimeout(avisar.t); avisar.t = setTimeout(() => aviso.classList.remove("ver"), ms); }

function etiqueta(nome, preco) {
  const tex = placa([nome || "", [preco || "", .8]].filter(l => (Array.isArray(l) ? l[0] : l)), { w: 256, h: 96, fundo: "#fbf7ec", cor: "#1a1a1a", fonte: "600" });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(.07, .026), new THREE.MeshStandardMaterial({ map: tex, roughness: .9 }));
  m.rotation.x = -Math.PI / 2 + .35; return m;
}
// Ajusta o modelo para o tamanho pedido, apoia no chão da vaga e coloca na cena.
function colocarModelo(obj, { lugar = "balcao", tamanho = .14, giro = 0, nome, preco } = {}) {
  const lista = VAGAS[lugar] || VAGAS.balcao;
  const v = lista.find(v => v.livre) || lista[0];
  if (!v) return;
  v.livre = false;
  if (v.ids.length) esconderCameras(v.ids);
  const caixaB = new THREE.Box3().setFromObject(obj), dim = caixaB.getSize(new THREE.Vector3());
  const esc = tamanho / Math.max(dim.x, dim.y, dim.z, 1e-6);
  obj.scale.multiplyScalar(esc);
  caixaB.setFromObject(obj);
  const centro = caixaB.getCenter(new THREE.Vector3());
  const pivo = new THREE.Group();
  obj.position.sub(new THREE.Vector3(centro.x, caixaB.min.y, centro.z));
  pivo.add(obj);
  pivo.position.set(v.x, v.y + .002, v.z);
  pivo.rotation.y = v.giro + THREE.MathUtils.degToRad(giro);
  obj.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
  if (nome || preco) { const e = etiqueta(nome, preco); e.position.set(0, .001, tamanho * .55); pivo.add(e); }
  cena.add(pivo);
  return pivo;
}
for (const item of MODELOS) {
  loader.load(item.arquivo, g => colocarModelo(g.scene, item), undefined,
    () => avisar(`Não consegui abrir ${item.arquivo}. Confira o nome do arquivo em modelos.js.`, 6000));
}
// Arrastar um .glb para a janela: aparece em cima do balcão (só nesta visita, não fica salvo).
addEventListener("dragover", e => e.preventDefault());
addEventListener("drop", e => {
  e.preventDefault();
  const arq = [...(e.dataTransfer?.files || [])].find(f => /\.(glb|gltf)$/i.test(f.name));
  if (!arq) { avisar("Arraste um arquivo .glb"); return; }
  arq.arrayBuffer().then(buf => loader.parse(buf, "", g => {
    colocarModelo(g.scene, { lugar: "balcao", tamanho: .14, nome: arq.name.replace(/\.(glb|gltf)$/i, "") });
    avisar(`${arq.name} está no balcão, lá no fundo da loja.`);
  }, err => avisar("Esse arquivo não abriu: " + (err?.message || "formato inválido"), 6000)));
});

// ---------- andar em primeira pessoa ----------
const controles = new PointerLockControls(camera, document.body);
const entrada = document.getElementById("entrada"), mira = document.getElementById("mira");
entrada.addEventListener("click", () => controles.lock());
controles.addEventListener("lock", () => { entrada.style.display = "none"; mira.style.display = "block"; });
controles.addEventListener("unlock", () => { entrada.style.display = "flex"; mira.style.display = "none"; });

const teclas = {};
addEventListener("keydown", e => { teclas[e.code] = true; });
addEventListener("keyup", e => { teclas[e.code] = false; });
addEventListener("blur", () => { for (const k in teclas) teclas[k] = false; });

function livre(x, z) {
  if (x < XE + RAIO || x > XD - RAIO || z > -RAIO || z < -FUNDO + RAIO) return false;
  for (const [a, b, c, d] of solidos) if (x > a - RAIO && x < b + RAIO && z > c - RAIO && z < d + RAIO) return false;
  return true;
}
const frente = new THREE.Vector3(), lado = new THREE.Vector3();
let passo = 0;
let antes = performance.now();
function quadro() {
  const agora = performance.now(), dt = Math.min((agora - antes) / 1000, .05); antes = agora;
  if (controles.isLocked) {
    camera.getWorldDirection(frente); frente.y = 0; frente.normalize();
    lado.crossVectors(frente, camera.up);
    let f = (teclas.KeyW || teclas.ArrowUp ? 1 : 0) - (teclas.KeyS || teclas.ArrowDown ? 1 : 0);
    let l = (teclas.KeyD || teclas.ArrowRight ? 1 : 0) - (teclas.KeyA || teclas.ArrowLeft ? 1 : 0);
    if (f || l) {
      const vel = (teclas.ShiftLeft || teclas.ShiftRight ? 2.6 : 1.4) * dt, n = Math.hypot(f, l);
      const dx = (frente.x * f + lado.x * l) / n * vel, dz = (frente.z * f + lado.z * l) / n * vel;
      const p = camera.position;
      if (livre(p.x + dx, p.z)) p.x += dx;      // um eixo de cada vez: desliza na parede em vez de travar
      if (livre(p.x, p.z + dz)) p.z += dz;
      passo += vel * 7;
    }
    camera.position.y = OLHO + Math.sin(passo) * .012;
  }
  renderer.render(cena, camera);
}
renderer.setAnimationLoop(quadro);
addEventListener("resize", () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

// Para testes: window.loja expõe a cena e a função de colocar modelos.
window.loja = { cena, camera, colocarModelo, VAGAS };
