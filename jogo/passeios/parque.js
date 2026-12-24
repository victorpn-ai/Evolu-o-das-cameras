// Parque de Hirosaki, em Aomori: a ponte vermelha sobre o fosso, a muralha com o castelo de três andares na quina, o monte Iwaki
// ao longe, cerejeiras ou bordos na margem e a casa dos barcos.
import * as THREE from "three";
import * as B from "./base.js";
import { chover, chaoMolhado } from "./chuva.js";
import * as C from "./chegada.js";
import { criarProntos } from "./prontos.js";
import { criarMiudezas, VERMELHO } from "./miudezas.js";
import { gerador } from "../estoque.js";

const Y_AGUA = -.42;
// margem do lago: uma elipse torta à frente do jogador
const margem = (a) => 1 + .13 * Math.sin(a * 2 + .6) + .08 * Math.sin(a * 3 - 1);
const CX = 0, CZ = -21, RX = 17, RZ = 14;
const IWAKI = { x: -330, z: -860 };
const noLago = (x, z) => { const dx = (x - CX) / RX, dz = (z - CZ) / RZ; return Math.hypot(dx, dz) / margem(Math.atan2(dz, dx)); }; // < 1 = água
const PONTE = { z: -17, x0: -20, x1: 20, alto: 1.15, larg: 1.15 };
const MURO = { x: -9.5, z: -33.6, alto: 4.4, fim: 53, fundo: -72 }, CASTELO = { x: -2.6, z: -40.6 }; // a quina da muralha; dali para trás e para a direita é o pátio do castelo
const noPatio = (x, z) => x > MURO.x + 1.5 && x < MURO.fim - 1.5 && z < MURO.z - 1.5 && z > MURO.fundo;
// Tudo que fica à beira do fosso é posto pelo ângulo a e pela distância k (1 = linha d'água). O caminho ocupa de 1,13 a 1,35.
const beiraDe = (a, k) => [CX + Math.cos(a) * RX * margem(a) * k, CZ + Math.sin(a) * RZ * margem(a) * k];
const DENTRO = 1.13, FORA = 1.35, RUA = 12.4; // onde começa a calçada da rua, na entrada do parque
const PONTA = 24; // até onde se anda na calçada: dali em diante, obra
const VOLTA0 = -.62, VOLTA1 = 3.72; // o caminho dá a volta pela frente e, nas pontas, segue ao longo da muralha
const TRECHOS = [
  { larg: 3.4, pts: [[0, RUA], [0, 4], [0, -4.6]] }, // da rua até a volta do fosso
  { larg: 2.6, pts: [beiraDe(VOLTA1 - .05, 1.24), [-15.4, -34], [-15.8, -44], [-17.5, -58], [-20, -75]] }, // ao longo do lado esquerdo da muralha
  { larg: 2.6, pts: [beiraDe(VOLTA0 + .05, 1.24), [19.5, -30.4], [32, -30.6], [48, -30.4], [63, -29]] }, // ao longo da frente
  { larg: 2.5, pts: [[-18.3, PONTE.z], [-20.6, PONTE.z]] }, { larg: 2.5, pts: [[18.3, PONTE.z], [20.6, PONTE.z]] }, // cabeceiras da ponte
];
// a casa dos barcos fica do lado de fora do caminho, de frente para o píer
const PAV = (() => { const a = .72, [x, z] = beiraDe(a, FORA), [x1, z1] = beiraDe(a, FORA - .1), d = Math.hypot(x - x1, z - z1), nx = (x - x1) / d, nz = (z - z1) / d; return { a, x: x + nx * 2.5, z: z + nz * 2.5, nx, nz, giro: Math.atan2(-nx, -nz) }; })();
const PIER = (() => { const [x, z] = beiraDe(PAV.a, 1); return { x, z, giro: Math.atan2(PAV.nx, PAV.nz) }; })();
const noPier = (x, z) => { const dx = x - PIER.x, dz = z - PIER.z, v = dx * PAV.nx + dz * PAV.nz, u = dx * PAV.nz - dz * PAV.nx; return Math.abs(u) < .72 && v > -2.6 && v < 2.7; };
const noCaminho = (x, z, folga = 0) => { const a = Math.atan2((z - CZ) / RZ, (x - CX) / RX), d = noLago(x, z), f = folga / 15; return d > DENTRO - f && d < FORA + f && (a > VOLTA0 - .03 || a < VOLTA1 + .03 - Math.PI * 2) || TRECHOS.some(t => C.distLinha(x, z, t.pts) < t.larg / 2 + folga); };

export function montar({ cena, renderer, sit }) {
  const acaso = gerador(41), rnd = (a, b) => a + acaso() * (b - a);
  const tem = (id) => sit.eventos.includes(id), neve = sit.tempo === "neve", est = sit.estacao;
  const ceu = B.ceuELuz(cena, renderer, { hora: sit.hora, tempo: sit.tempo, giro: sit.hora === "tarde" ? -38 : 72, alcance: 34, centro: [0, 0, -14], nevoa: .004 });
  const { noite } = ceu, L = B.criarLotes(cena), espera = [], anim = [];
  const prontos = criarProntos(cena, { noite: sit.hora === "noite" });

  // ---------- chão ----------
  const arco = (x) => { const t = Math.abs(x) / (PONTE.x1 - 1.5); return t >= 1 ? 0 : PONTE.alto * Math.pow(Math.cos(t * Math.PI / 2), 1.25); };
  const naPonte = (x, z) => Math.abs(z - PONTE.z) < PONTE.larg && Math.abs(x) < PONTE.x1 - 1.5;
  const solo = (x, z) => { if (noPatio(x, z)) return MURO.alto; const d = noLago(x, z); let y = -1.35 * THREE.MathUtils.smoothstep(1.06 - d, 0, .22); if (d > 1.5) y += Math.min(5, (d - 1.5) * 3.2) * THREE.MathUtils.smoothstep(-z, 22, 40); return y; };
  const grama = neve ? ["#e9eff5", ["#ffffff", "#d5e0ea", "#f4f8fb"]] : est === 3 ? ["#8a7f55", ["#a3956a", "#6f6a42", "#b5a878"]] : est === 2 ? ["#77793f", ["#8f8a4a", "#5d6a33", "#a98f4a"]] : ["#5d7f3a", ["#74984a", "#466a2c", "#8aa856"]];
  const mChao = new THREE.MeshStandardMaterial({ map: B.chaoTex(grama[0], grama[1], rnd, { traco: neve ? 0 : 9 }), vertexColors: true, roughness: .95 });
  const terra = new THREE.Color(neve ? 0xdfe6ee : 0xffe2bd), branco = new THREE.Color(1, 1, 1), petala = new THREE.Color(1.9, 1.35, 1.75), folha = new THREE.Color(2.3, .9, .55);
  B.terreno(cena, mChao, [-64, 64, -78, RUA], 214, 156, solo, 3.2, (x, z, c) => { c.copy(branco); if (tem("sakura")) c.lerp(petala, .3 + .3 * Math.sin(x * .9) * Math.sin(z * .7)); if (tem("momiji")) c.lerp(folha, .25 + .25 * Math.sin(x * .8 + 1) * Math.sin(z * .9)); if (noLago(x, z) < 1.03) c.multiplyScalar(.45); });
  if (!neve) B.capim(cena, 13000, [-17, 17, -8, RUA - .8], solo, (x, z) => noLago(x, z) > 1.09 && !noCaminho(x, z, .12) && Math.hypot(x - PAV.x, z - PAV.z) > 2.9, est === 3 ? ["#a3956a", "#8a7f55", "#b5a878"] : est === 2 ? ["#8f8a4a", "#77793f", "#a98f4a"] : ["#6f9845", "#5d7f3a", "#8aa856", "#4f7430"]);
  // caminho de saibro: malha própria, um pouco acima
  const mSaibro = new THREE.MeshStandardMaterial({ map: B.chaoTex(neve ? "#dbe2ea" : "#b9a888", neve ? ["#eef3f8", "#c9d3de"] : ["#cdbd9e", "#9c8b6c", "#d9ccb2"], rnd), roughness: .97 });
  { const p = [], uv = [], ix = [], N = 160; for (let i = 0; i <= N; i++) { const a = VOLTA0 + (VOLTA1 - VOLTA0) * i / N; for (const k of [DENTRO, FORA]) { const m = margem(a) * k, x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m; p.push(x, solo(x, z) + .018, z); uv.push(x / 2.4, z / 2.4); } if (i < N) { const b = i * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { ix.reverse(); g.setIndex(ix); g.computeVertexNormals(); } L.por(g, mSaibro);
    for (const t of TRECHOS) C.faixa(L, mSaibro, t.pts, t.larg, solo, { sobe: .012 }); }

  // ---------- pedras da margem ----------
  const mPedra = new THREE.MeshStandardMaterial({ map: B.chaoTex(neve ? "#b9c0c7" : "#77756e", ["#8d8a80", "#5b5a55", "#a09c90", "#6a7060"], rnd), roughness: .93, flatShading: true });
  for (let i = 0; i < 150; i++) { const a = rnd(0, 6.283), m = margem(a) * rnd(.985, 1.05), x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m; if (Math.abs(z - PONTE.z) < 1.5 && Math.abs(x) > 12 || Math.hypot(x - PIER.x, z - PIER.z) < 2 || z < MURO.z + .4 && x > MURO.x - .4) continue; const e = rnd(.16, .5); L.por(new THREE.IcosahedronGeometry(1, 1), mPedra, B.matriz(x, solo(x, z) + .1, z, rnd(0, 3), rnd(0, 6), 0, e * rnd(.8, 1.5), e * rnd(.5, .9), e), { metros: 1.2 }); }

  // ---------- ponte ----------
  const mVerm = B.mat(0xc2321f, .42), mVermE = B.mat(0x8f2417, .5), mTabua = new THREE.MeshStandardMaterial({ map: B.chaoTex("#8d6a4a", ["#a37c58", "#6e5038", "#b48c66"], rnd, { traco: 26 }), roughness: .8 }), mBronze = B.mat(0x39463f, .45, .6), mNeve = B.mat(0xf6f9fc, .9);
  { const n = 74, x0 = -PONTE.x1 + 1.5, passo = (PONTE.x1 - 1.5) * 2 / n;
    for (let i = 0; i < n; i++) { const xa = x0 + i * passo, xb = xa + passo, ya = arco(xa), yb = arco(xb), x = (xa + xb) / 2, y = (ya + yb) / 2, rz = Math.atan2(yb - ya, passo), c = Math.hypot(passo, yb - ya);
      L.por(new THREE.BoxGeometry(c * .94, .07, 2.5), mTabua, B.matriz(x, y - .02, PONTE.z, 0, 0, rz), { metros: 1.1 });
      for (const s of [-1, 1]) { const z = PONTE.z + s * 1.22; L.por(new THREE.BoxGeometry(c * 1.03, .3, .16), mVermE, B.matriz(x, y - .16, z, 0, 0, rz)); L.por(new THREE.BoxGeometry(c * 1.03, .09, .1), mVerm, B.matriz(x, y + .92, z, 0, 0, rz)); L.por(new THREE.BoxGeometry(c * 1.03, .05, .06), mVerm, B.matriz(x, y + .5, z, 0, 0, rz)); if (neve) L.por(new THREE.BoxGeometry(c * 1.03, .05, .12), mNeve, B.matriz(x, y + .99, z, 0, 0, rz)); }
      if (i % 6 === 0 || i === n - 1) for (const s of [-1, 1]) { const z = PONTE.z + s * 1.22; L.bloco(xa, ya - .3, z, .15, 1.42, .15, mVerm); L.por(new THREE.SphereGeometry(.085, 12, 9), mBronze, B.matriz(xa, ya + 1.2, z, 0, 0, 0, 1, 1.25, 1)); }
      if (i % 12 === 6) for (const s of [-1, 1]) L.cilindro(xa, -1.6, PONTE.z + s * .9, .13, .13, ya + 1.5, mVermE); }
  }
  // ---------- muralha de pedra e o castelo na quina ----------
  { const { x: mx, z: mz, alto } = MURO, h = alto + 1.7, incl = 1.15, pedras = B.textura(B.tela(512, 512, (g) => { g.fillStyle = "#4c4b46"; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 8; j++) for (let i = -1; i < 7; i++) { const x = i * 80 + (j % 2) * 38 + rnd(-6, 6), y = j * 64, w = rnd(68, 84), v = (neve ? 168 : 122) + rnd(-20, 22); g.fillStyle = `rgb(${v},${v - 2},${v - 9})`; g.beginPath(); g.moveTo(x + rnd(0, 7), y + rnd(1, 6)); g.lineTo(x + w - rnd(0, 7), y + rnd(1, 6)); g.lineTo(x + w - rnd(0, 5), y + 62 - rnd(0, 5)); g.lineTo(x + rnd(0, 5), y + 62 - rnd(0, 5)); g.fill(); g.fillStyle = "rgba(255,255,255,.07)"; g.fillRect(x + 8, y + 7, w - 18, 7); } }), true), mMuro = new THREE.MeshStandardMaterial({ map: pedras, roughness: .95, side: THREE.DoubleSide });
    // tronco de pirâmide: as quatro faces se inclinam para dentro e se encontram nas quinas, sem uma passar da outra
    const quina = (sx, sz, y) => { const k = incl * y / h; return [sx < 0 ? mx + k : MURO.fim - k, alto - h + y, sz > 0 ? mz - k : MURO.fundo + k]; };
    const face = (a, b, giro) => { const q = [quina(...a, 0), quina(...b, 0), quina(...b, h), quina(...a, h)], u = (p) => (giro ? p[2] : p[0]) / 5, g = new THREE.BufferGeometry(), o = [0, 1, 2, 0, 2, 3]; g.setAttribute("position", new THREE.Float32BufferAttribute(o.flatMap(i => q[i]), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(o.flatMap(i => [u(q[i]), q[i][1] / 5]), 2)); g.computeVertexNormals(); L.por(g, mMuro); };
    face([-1, 1], [1, 1], false); face([-1, -1], [-1, 1], true); face([1, 1], [1, -1], true); face([1, -1], [-1, -1], false);
    // pedras de quina: blocos compridos, alternando de lado, como nas muralhas de verdade
    const mQuina = B.mat(neve ? 0xb4b8bb : 0x74726b, .95), nq = 9; for (const sx of [-1, 1]) for (let i = 0; i < nq; i++) { const y0 = i / nq * h, q = quina(sx, 1, y0 + h / nq / 2), c = i % 2; L.bloco(q[0] - sx * (c ? .62 : .36), q[1] - h / nq / 2 + .012, q[2] - (c ? .36 : .62), c ? 1.32 : .8, h / nq - .024, c ? .8 : 1.32, mQuina); }
    { const xa = mx + incl - .04, xb = MURO.fim - incl + .04, zf = mz - incl + .04, zt = MURO.fundo + incl; L.bloco((xa + xb) / 2, alto - .3, zf - .3, xb - xa, .42, .6, mPedra, { metros: 1.5 }); for (const x of [xa + .3, xb - .3]) L.bloco(x, alto - .3, (zf + zt) / 2, .6, .421, zf - zt, mPedra, { metros: 1.5 }); }
    // três andares brancos, telhas de cobre esverdeado, seteiras estreitas e os frontões da face do fosso
    const { x: cx, z: cz } = CASTELO, mBr = B.mat(0xf4f2ea, .88), mCobre = new THREE.MeshStandardMaterial({ color: neve ? 0xf2f6fa : 0x6e8f84, roughness: .62, metalness: neve ? 0 : .15, side: THREE.DoubleSide }), mCobreE = B.mat(0x4c675e, .6, .2), mFresta = B.mat(0x23211f, .8), prisma = (w, a, p) => { const s = new THREE.Shape([[-w / 2, 0], [w / 2, 0], [0, a]].map(q => new THREE.Vector2(...q))); return new THREE.ExtrudeGeometry(s, { depth: p, bevelEnabled: false }); };
    // aba: duas águas finas de um frontão, com beiral; frontao(x, y, z, giro): vira para +z
    const frontao = (x, y, z, giro, w, a, p) => { const G = B.matriz(x, y, z, 0, giro, 0), por = (g, m, k) => L.por(g, m, G.clone().multiply(k)); por(prisma(w, a, p), mBr, B.matriz(0, 0, -p)); const c = Math.hypot(w / 2 + .35, a * (1 + .7 / w)), ang = Math.atan2(a, w / 2); for (const s of [-1, 1]) { por(new THREE.BoxGeometry(c, .13, p + .45), mCobre, B.matriz(s * (w / 4 + .1), a / 2 + .02, -p / 2 + .12, 0, 0, -s * ang)); por(new THREE.BoxGeometry(c, .16, .07), mBr, B.matriz(s * (w / 4 + .1), a / 2 - .1, .3, 0, 0, -s * ang)); } por(new THREE.BoxGeometry(.2, .2, p + .6), mCobreE, B.matriz(0, a + .1, -p / 2 + .15)); por(new THREE.BoxGeometry(.34, .34, .05), mCobreE, B.matriz(0, a * .42, .02)); };
    L.bloco(cx, alto - .2, cz, 10.4, 1.3, 9.2, mMuro, { metros: 5 }); let y = alto + 1.1;
    [[9.4, 8.2, 2.9], [7.5, 6.4, 2.35], [5.7, 4.7, 2.2]].forEach(([w, d, a], k) => {
      L.bloco(cx, y - (k ? .9 : 0), cz, w, a + (k ? .9 : 0), d, mBr); for (const yy of [.1, a - .28]) L.bloco(cx, y + yy, cz, w + .08, .1, d + .08, mBr);
      for (const s of [-1, 1]) { const nx = 7 - k * 2, nz = 5 - k; for (let i = 0; i < nx; i++) { if (k < 2 && s > 0 && Math.abs(i - (nx - 1) / 2) < 1.2) continue; const o = (i - (nx - 1) / 2) * (w - 1.2) / nx; L.bloco(cx + o, y + a * .36, cz + s * (d / 2 + .012), .2, .78, .04, mFresta); L.bloco(cx + o, y + a * .36, cz + s * (d / 2 + .03), .05, .78, .04, mBr); } for (let i = 0; i < nz; i++) { if (k < 2 && s < 0 && Math.abs(i - (nz - 1) / 2) < 1) continue; const o = (i - (nz - 1) / 2) * (d - 1.2) / nz; L.bloco(cx + s * (w / 2 + .012), y + a * .36, cz + o, .04, .78, .2, mFresta); L.bloco(cx + s * (w / 2 + .03), y + a * .36, cz + o, .04, .78, .05, mBr); } }
      // corpo saliente com frontão, na face do fosso e na da esquerda
      if (k < 2) { const q = 3.3 - k * .6; L.bloco(cx, y, cz + d / 2 + .35, q, a - .1, .9, mBr); L.bloco(cx - w / 2 - .35, y, cz, .9, a - .1, q, mBr); for (const o of [-.7, 0, .7]) { L.bloco(cx + o * (1 - k * .15), y + a * .34, cz + d / 2 + .81, .22, .8, .03, mFresta); L.bloco(cx - w / 2 - .81, y + a * .34, cz + o * (1 - k * .15), .03, .8, .22, mFresta); } }
      if (k < 2) { L.por(B.telhado(w + 2.1, d + 2.1, 1.35, { topo: .5, bico: .22 }), mCobre, B.matriz(cx, y + a - .05, cz)); L.por(B.telhado(w + 2, d + 2, .4, { topo: .5, bico: .2 }), mBr, B.matriz(cx, y + a - .15, cz)); const q = 3.3 - k * .6; frontao(cx, y + a - .02, cz + d / 2 + 1.05, 0, q + 1, 1.35 - k * .15, 1.9); frontao(cx - w / 2 - 1.05, y + a - .02, cz, -Math.PI / 2, q + 1, 1.35 - k * .15, 1.9); y += a + .95; }
      else { L.por(B.telhado(w + 2, d + 2, 2.1, { topo: .62, bico: .3 }), mCobre, B.matriz(cx, y + a - .05, cz)); L.por(B.telhado(w + 1.9, d + 1.9, .5, { topo: .6, bico: .27 }), mBr, B.matriz(cx, y + a - .16, cz)); L.bloco(cx, y + a + 1.95, cz, (w + 2) * .62, .3, .34, mCobreE); for (const s of [-1, 1]) { const px = cx + s * (w + 2) * .29; L.por(new THREE.ConeGeometry(.16, .75, 8), mCobreE, B.matriz(px, y + a + 2.55, cz, 0, 0, s * .35)); frontao(cx + s * ((w + 2) * .31 + .25), y + a + .95, cz, s * Math.PI / 2, 2.6, 1.1, .9); } } });
    // muro branco baixo que segue pela borda do pátio
    L.bloco(cx + 27, alto, mz - 2, 42, 1.15, .34, mBr); L.por(prisma(1.1, .35, 42).rotateY(Math.PI / 2), mCobre, B.matriz(cx + 6, alto + 1.13, mz - 2)); for (let i = 0; i < 20; i++) L.bloco(cx + 7.4 + i * 2.1, alto + .5, mz - 1.82, .16, .34, .03, mFresta); }
  // barcos a remo, amarrados perto do pavilhão e dois soltos no fosso
  if (!neve && est !== 3) { const cores = [0xf2efe6, 0x4f8fb8, 0xe6b43c, 0xc8503c], mDentro = B.mat(0x8d6a4a, .8); [[9.6, -9.7, .5], [11.2, -10.2, .42], [12.8, -10.9, .35], [-6.8, -23.6, 1.9], [7.4, -26.4, -1.1]].forEach(([x, z, g], i) => { const G = B.matriz(x, Y_AGUA - .1, z, 0, g, 0), s = new THREE.Shape([[-.42, -1.45], [.42, -1.45], [.58, -.3], [.46, .8], [0, 1.65], [-.46, .8], [-.58, -.3]].map(q => new THREE.Vector2(...q))), oco = new THREE.Shape(s.getPoints().map(q => q.clone().multiplyScalar(.88))), p = (geo, m, k = B.matriz(0, 0, 0)) => L.por(geo, m, G.clone().multiply(k)); const fundo = new THREE.ShapeGeometry(oco).rotateX(-Math.PI / 2); s.holes.push(oco); p(new THREE.ExtrudeGeometry(s, { depth: .42, bevelEnabled: false }).rotateX(-Math.PI / 2), B.mat(cores[i % 4], .5)); p(fundo, mDentro, B.matriz(0, .14, 0)); for (const q of [-.7, .1, .8]) p(new THREE.BoxGeometry(.9 - Math.abs(q) * .16, .04, .22), mDentro, B.matriz(0, .32, q)); for (const k of [-1, 1]) p(new THREE.CylinderGeometry(.016, .016, 1.7, 6).rotateX(Math.PI / 2), mDentro, B.matriz(k * .3, .45, .1, 0, k * .16, 0)); }); }

  // por onde se anda na grama; a cerca de corda acompanha esta borda
  const gramado = (x, z) => x > 14 && x < 26.4 && Math.abs(z + 30.6) < 1.25 || !(noLago(x, z) > 1.75 && !(z > -6 && Math.abs(x) < 11) || Math.abs(x) > 27 || z < MURO.z + (x > MURO.x - 2 ? 1.5 : 2.4));
  // ---------- pavilhão na margem direita: a casa dos barcos ----------
  const mEsc = B.mat(0x4a3324, .7), mTelha = new THREE.MeshStandardMaterial({ color: neve ? 0xf2f6fa : 0x4d5452, roughness: .8, side: THREE.DoubleSide });
  const py = solo(PAV.x, PAV.z), GP = B.matriz(PAV.x, py, PAV.z, 0, PAV.giro, 0), noPav = (x, y, z, w, h, d, m) => L.por(new THREE.BoxGeometry(w, h, d), m, GP.clone().multiply(B.matriz(x, y + h / 2, z)));
  noPav(0, -.1, 0, 3.8, .28, 3.8, mPedra); for (const s of [-1, 1]) for (const t of [-1, 1]) noPav(s * 1.45, .18, t * 1.45, .15, 2.2, .15, mEsc);
  for (const t of [-1, 1]) { noPav(0, 2.3, t * 1.45, 3.3, .14, .12, mEsc); noPav(t * 1.45, 2.3, 0, .12, .14, 3.3, mEsc); }
  noPav(0, .18, -1.38, 2.8, 2.1, .06, B.mat(0x7a5a40, .85)); noPav(-1.38, .18, -.4, .06, 2.1, 1.9, B.mat(0x7a5a40, .85)); noPav(0, .18, .75, 2.75, .95, .5, mTabua); noPav(0, 1.13, .75, 2.9, .06, .62, mEsc); // guichê
  for (let i = 0; i < 5; i++) L.por(new THREE.CylinderGeometry(.02, .02, 1.9, 6), mTabua, GP.clone().multiply(B.matriz(-.9 + i * .14, 1.15, -1.25, .08, 0, 0))); // remos de reserva
  L.por(B.telhado(4.9, 4.9, 1.35, { topo: .1, bico: .22 }), mTelha, GP.clone().multiply(B.matriz(0, 2.36, 0)));
  // píer: sai do caminho e entra na água, entre os barcos
  { const G = B.matriz(PIER.x, 0, PIER.z, 0, PIER.giro, 0), n = 21; for (let i = 0; i < n; i++) L.por(new THREE.BoxGeometry(1.5, .05, .24), mTabua, G.clone().multiply(B.matriz(0, .05, 2.6 - i * .26)), { metros: 1.1 }); for (const s of [-1, 1]) { L.por(new THREE.BoxGeometry(.1, .14, 5.4), mEsc, G.clone().multiply(B.matriz(s * .66, -.04, 0))); for (const z of [-2.5, -.6, 1.2]) L.por(new THREE.CylinderGeometry(.07, .07, 2, 8), mEsc, G.clone().multiply(B.matriz(s * .8, -.55, z))); } }
  // ---------- lanternas de pedra, bancos ----------
  const mLuz = B.aceso(0xffcf87, noite ? 5 : 1.1); const luzes = [];
  const lanterna = (x, z, e = 1) => { const y = solo(x, z), p = (r0, r1, h, yy, lados = 6) => L.por(new THREE.CylinderGeometry(r0 * e, r1 * e, h * e, lados), mPedra, B.matriz(x, y + yy * e, z), { metros: 1 }); p(.26, .32, .16, .08); p(.09, .12, .85, .58, 10); p(.3, .16, .16, 1.06); L.bloco(x, y + 1.14 * e, z, .26 * e, .27 * e, .26 * e, mLuz); for (const s of [-1, 1]) for (const t of [-1, 1]) L.bloco(x + s * .14 * e, y + 1.14 * e, z + t * .14 * e, .06 * e, .28 * e, .06 * e, mPedra); p(.07, .42, .24, 1.53); p(.02, .1, .16, 1.72); if (neve) p(.06, .4, .1, 1.63); luzes.push([x, y + 1.3 * e, z]); };
  // sempre fora do caminho
  const LANT = [[1.76, 1.43, 1.1], [1.36, 1.44, 1], [2.45, 1.43, 1], [.33, 1.43, 1.2], [2.94, 1.43, 1.2]].map(([a, k, e]) => [...beiraDe(a, k), e]); LANT.forEach(l => lanterna(...l));
  L.por(new THREE.BoxGeometry(1.9, .42, .05), new THREE.MeshStandardMaterial({ map: B.letreiro(["ボートのりば"], { w: 512, h: 112, fundo: "#f6f1e2", cor: "#1d3f6a", borda: "#1d3f6a" }), roughness: .8 }), GP.clone().multiply(B.matriz(0, 2.12, 1.56)));
  if (tem("sakura")) { const mBon = new THREE.MeshBasicMaterial({ map: B.texLanterna("さくら", "#ffd3de", "#a3264a", "#e2557c"), color: new THREE.Color(1, 1, 1).multiplyScalar(noite ? 1.5 : .95) }); for (const [x, z] of [[-2, 8.6], [2, 8.6], [-2, 5.6], [2, 5.6], [-2, 2.6], [2, 2.6], beiraDe(1.92, 1.39), beiraDe(1.16, 1.39), beiraDe(2.2, 1.39), beiraDe(1, 1.39)]) { const y = solo(x, z); L.cilindro(x, y, z, .03, .04, 1.75, mEsc); L.por(B.geoLanterna(.19, .5), mBon, B.matriz(x, y + 1.7, z), { sombra: false }); L.bloco(x, y + 2.2, z, .3, .05, .3, mEsc); } }
  const BANCOS = [1.2, 2.06, .5].map(a => { const [x, z] = beiraDe(a, 1.425), [x1, z1] = beiraDe(a, 1.2); return [x, z, Math.atan2(x - x1, z - z1)]; }), BANCO = { x: BANCOS[0][0], z: BANCOS[0][1] }; for (const [x, z, g] of BANCOS) { const y = solo(x, z), m = B.matriz(x, y, z, 0, g, 0); for (let i = 0; i < 4; i++) L.por(new THREE.BoxGeometry(1.7, .035, .1), mTabua, m.clone().multiply(B.matriz(0, .43, -.18 + i * .12)), { metros: 1 }); for (const s of [-1, 1]) L.por(new THREE.BoxGeometry(.08, .42, .44), mPedra, m.clone().multiply(B.matriz(s * .65, .21, 0)), { metros: 1 }); }
  // cerca baixa de bambu à beira do lago
  const mBambu = B.mat(neve ? 0xc9c4ae : 0xa99a5c, .7); for (let a = -.5; a < 3.6; a += .043) { if (Math.abs(a - PAV.a) < .08 || Math.abs(Math.sin(a) * RZ * margem(a) * 1.115 + CZ - PONTE.z) < 1.9) continue; /* abre no píer e na ponte */ const m = margem(a) * 1.115, x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m, m2 = margem(a + .043) * 1.115, x2 = CX + Math.cos(a + .043) * RX * m2, z2 = CZ + Math.sin(a + .043) * RZ * m2; const h = [x, solo(x, z) + .36, z], k = [x2, solo(x2, z2) + .36, z2]; L.barra([x, solo(x, z) - .1, z], h, .022, mBambu, { lados: 6 }); L.barra(h, k, .018, mBambu, { lados: 6 }); }

  // ---------- árvores ----------
  const beira = []; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283 + rnd(-.1, .1), m = margem(a) * rnd(1.46, 1.66), x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m; if ((Math.abs(x) < 4.2 && z > -8) || Math.hypot(x - PAV.x, z - PAV.z) < 4 || noCaminho(x, z, .9) || LANT.some(l => Math.hypot(x - l[0], z - l[1]) < 1.2) || BANCOS.some(b => Math.hypot(x - b[0], z - b[1]) < 1.5) || z > 5 || z < MURO.z + 3 && x > MURO.x - 3 && !(z < MURO.z - 3.5 && x > CASTELO.x + 9)) continue; beira.push([x, solo(x, z), z, rnd(.95, 1.35)]); }
  beira.push([-5.4, solo(-5.4, -2), -2, 1.15, .4], [8.9, solo(8.9, -1.6), -1.6, 1.05, 2]); for (const z of [2.2, 7.4]) for (const s of [-1, 1]) beira.push([s * 4.6, 0, z + s * .5, 1.05]); // a alameda da entrada
  const folhaDe = neve ? "neve" : tem("sakura") ? "sakura" : tem("momiji") ? "momiji" : ["broto", "verde", sit.dia % 40 > 25 || est === 2 && sit.dia % 40 < 27 ? "verde" : "seca", null][est];
  B.arvores(cena, beira, { forma: tem("momiji") ? "bordo" : "sakura", folha: folhaDe, semente: 5, densidade: tem("sakura") ? 1.35 : neve ? .55 : 1, luzPropria: noite ? .015 : tem("sakura") ? .16 : .07, casca: 0x4b3b33 });
  const fundo = []; for (let i = 0; i < 46; i++) { const x = rnd(-46, 46), z = rnd(-60, -38); if (Math.hypot(x - CASTELO.x, z - CASTELO.z) < 9.5 || x < -11 && x > -13 + z * .42 && x < z * .27 || x > -12 && x < -7 || noCaminho(x, z, 1) || x > 3 && x < 40 && z > -41.5) continue; /* deixa ver o castelo e o monte */ fundo.push([x, solo(x, z), z, rnd(1, 1.7)]); } for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, x = s * rnd(27, 46), z = rnd(-36, 6); if (noCaminho(x, z, 1)) continue; fundo.push([x, solo(x, z), z, rnd(1, 1.5)]); }
  const mistura = tem("sakura") ? ["sakura", "broto", "pinho"] : tem("momiji") ? ["momiji", "seca", "pinho"] : neve ? ["neve", "neve", "pinho"] : est === 2 ? ["seca", "verde", "pinho"] : est === 3 ? [null, "seca", "pinho"] : ["verde", "broto", "pinho"];
  mistura.forEach((f, k) => B.arvores(cena, fundo.filter((_, i) => i % 3 === k), { forma: f === "pinho" ? "pinho" : f === "momiji" ? "bordo" : "alta", folha: f, semente: 11 + k, densidade: .8, moldes: 2, luzPropria: noite ? .01 : .06 }));
  const pinhos = [[2.62, 1.47, 1, 1], [.2, 1.47, 1.1, 3]].map(([a, k, e, g]) => { const [x, z] = beiraDe(a, k); return [x, solo(x, z), z, e, g]; }); B.arvores(cena, pinhos, { forma: "pinho", folha: "pinho", semente: 21, moldes: 2, luzPropria: noite ? .01 : .05 });
  const cm = neve ? ["#dfe7ee", "#c7d2dc"] : tem("sakura") ? ["#e9c3cf", "#8aa35c", "#f0d3dc"] : tem("momiji") ? ["#a8452a", "#c4703a", "#6d6b3a"] : est === 3 ? ["#6f6550", "#5b5a45"] : ["#4d6b35", "#5f8040", "#3d5a30"];
  B.mata(cena, Array.from({ length: 60 }, () => [rnd(-85, 85), rnd(3, 6), rnd(-84, -64), rnd(5, 10)]).map(([x, y, z, e]) => x > -62 && x < -6 ? [x, y - 1.5, z, e * .4] : [x, y, z, e]), cm);
  // monte Iwaki, o "Fuji de Tsugaru": mais baixo e largo que o Fuji, com três picos separados e irregulares, e neve em manchas até a primavera
  if (!ceu.fechado) { const N = 110, H = 205, g = new THREE.PlaneGeometry(1500, 700, N, 50).rotateX(-Math.PI / 2), p = g.attributes.position, c = new Float32Array(p.count * 3), a = new THREE.Color(noite ? 0x10162c : sit.hora === "tarde" ? 0x6b6890 : 0x5b7ba6), b = new THREE.Color(noite ? 0x4a5880 : sit.hora === "tarde" ? 0xffdcc6 : 0xf3f8fc), k = new THREE.Color(), lim = [.42, .97, .93, .3][est];
    const alto = (x, z) => { const cone = (cx, h, r, e) => h * Math.pow(Math.max(0, 1 - Math.hypot(x - cx, z * 1.3) / r), e), an = Math.atan2(z, x); return Math.max(cone(0, H, 720, 2), cone(-118, H * .8, 640, 2.6), cone(104, H * .86, 660, 2.5), cone(38, H * .93, 560, 3.4)) * (1 + .05 * Math.sin(an * 11 + x * .03) + .03 * Math.sin(an * 37 + x * .05)); };
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = alto(x, z); p.setY(i, y); k.copy(a).lerp(b, THREE.MathUtils.smoothstep(y / H, lim + .16 + .22 * Math.sin(x * .075) * Math.sin(z * .06 + x * .034), lim + .2 + .22 * Math.sin(x * .075) * Math.sin(z * .06 + x * .034))); c.set([k.r, k.g, k.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.computeVertexNormals();
    const o = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, fog: false, emissive: noite ? 0x05070f : 0x9fb8d6, emissiveIntensity: noite ? 1 : .2 })); o.position.set(IWAKI.x, -6, IWAKI.z); o.rotation.y = Math.atan2(-IWAKI.x, -IWAKI.z); cena.add(o); }
  // ---------- em volta do parque: mata, bairro e serras ----------
  { const verdeLonge = est === 3 ? "#7d7560" : neve ? "#e9eff5" : est === 2 ? "#7d7a48" : "#63803f", mLonge = new THREE.MeshStandardMaterial({ map: B.chaoTex(verdeLonge, [verdeLonge, "#8a8a78", "#55683c"], rnd), roughness: .97 }); C.moldura(L, [-64, 64, -78, RUA], -.04, mLonge, { lados: "xXz" }); C.moldura(L, [-420, 420, RUA, RUA + C.LARGURA], -.05, mLonge, { lados: "xXZ" });
    const paraIwaki = (x, z) => { const a = Math.atan2(x, -z); return a > -.62 && a < -.12; }; // corredor livre para o monte
    const anel = []; for (let i = 0; i < 230 && anel.length < 96; i++) { const lado = i % 5, x = lado < 2 ? (lado ? 1 : -1) * rnd(48, 76) : rnd(-76, 76), z = lado < 2 ? rnd(-74, 6) : lado < 4 ? rnd(-104, -80) : rnd(3, 9); if (lado === 4 && Math.abs(x) < 14 || noCaminho(x, z, 1.2) || paraIwaki(x, z) && z < -60) continue; anel.push([x, x < -9 || x > 53 || z > -30 ? solo(Math.max(-63, Math.min(63, x)), Math.max(-77, z)) * (Math.abs(x) < 63 && z > -77 ? 1 : 0) : 0, z, rnd(1.1, 1.75)]); }
    mistura.forEach((f, k) => B.arvores(cena, anel.filter((_, i) => i % 3 === k), { forma: f === "pinho" ? "pinho" : f === "momiji" ? "bordo" : "alta", folha: f, semente: 41 + k, densidade: .62, moldes: 2, luzPropria: noite ? .01 : .06 }));
    B.mata(cena, Array.from({ length: 190 }, (_, i) => { const a = i / 190 * 6.283, q = rnd(84, 118), x = Math.cos(a) * q, z = -30 + Math.sin(a) * q; return [x, paraIwaki(x, z) ? .5 : rnd(2, 4), z, paraIwaki(x, z) ? rnd(2.5, 4) : rnd(5, 9)]; }).filter(([x, , z]) => z < 4), cm, 57);
    C.casinhas(cena, 900, (r) => { const a = r() * 6.283, q = 125 + Math.pow(r(), .7) * 330, x = Math.cos(a) * q, z = -20 + Math.sin(a) * q; return z > RUA - 6 && z < RUA + C.LARGURA + 12 && Math.abs(x) < 200 || x % 34 > -3 && x % 34 < 3 || paraIwaki(x, z) && r() < .5 ? null : [x, 0, z]; }, { noite, neve });
    C.serras(cena, ceu, [{ raio: 1500, alt: 210, cor: neve || est === 3 ? 0xb9c8da : 0x5d7ba0, ar: .55, falha: (a) => { const d = Math.abs(((a - Math.atan2(IWAKI.z, IWAKI.x) + Math.PI * 3) % (Math.PI * 2)) - Math.PI); return THREE.MathUtils.smoothstep(d, .45, .9) * .85 + .15; } }, { raio: 1050, alt: 95, cor: neve ? 0xaebdcc : est === 2 ? 0x7d7350 : 0x55735f, ar: .38 }]); }
  // a entrada: muro baixo de pedra com cerca viva, dois pilares com o nome e a rua
  { const pil = new THREE.MeshStandardMaterial({ map: B.letreiro(["弘前公園"], { w: 128, h: 512, fundo: "#8b8880", cor: "#1c1b19", emPe: true, fonte: B.MINCHO }), roughness: .9 }); for (const s of [-1, 1]) { L.bloco(s * 2.5, 0, RUA - .5, .72, 2.3, .72, mPedra, { metros: 1.4 }); L.bloco(s * 2.5, 2.3, RUA - .5, .9, .16, .9, mPedra, { metros: 1.4 }); L.bloco(s * 33, 0, RUA - .5, 60, .62, .5, mPedra, { metros: 1.4 }); } for (const g of [0, Math.PI]) L.por(new THREE.PlaneGeometry(.44, 1.75), pil, B.matriz(-2.5, 1.2, RUA - .5, 0, g, 0).multiply(B.matriz(0, 0, .368)));
    const viva = neve ? ["#f2f6fa", "#dfe8f0"] : est === 3 ? ["#5d6b45", "#4d5b3a"] : ["#476b33", "#527539", "#3f6130"]; B.mata(cena, Array.from({ length: 150 }, (_, i) => { const s = i % 2 ? 1 : -1; return [s * (3.6 + (i >> 1) * .8), .82, RUA - .52, rnd(.5, .62)]; }), viva, 58); }
  const piso = sit.tempo === "chuva" && chaoMolhado(cena, (x, z) => chao(x, z), { forca: .8 });
  const daRua = []; const R = C.rua({ cena, L, prontos, M: C.materiais({ noite, neve, rnd }), anim, noite, neve, chuva: sit.tempo === "chuva", agua: piso, z0: RUA, ponto: { x: 6.4, nome: "弘前公園前", romaji: "Hirosaki Park" }, destino: "中央弘前駅", cor: 0xb5342b, semente: 23, obst: daRua });
  for (const [x, lado] of [[-PONTA - .1, 1], [PONTA + .1, -1]]) C.cavalete(L, prontos, x, 0, RUA + 1.25, 2.3, lado, { noite, aviso: ["松剪定", "作業中"] }); // onde a calçada acaba para o jogador, há um motivo
  // o gramado fechado para a grama crescer: estacas com corda em volta de tudo por onde se anda, e obra onde o caminho segue ao longo da muralha
  { const mEst = B.mat(0x6b5138, .85), mCorda = B.mat(neve ? 0xd9d2c0 : 0xc9b684, .95), fim = (a) => { let q = 6; while (q < 60 && gramado(CX + Math.cos(a) * q, CZ + Math.sin(a) * q)) q += .1; return [CX + Math.cos(a) * (q + .4), CZ + Math.sin(a) * (q + .4)]; }; const corta = (a, b) => { for (let k = 1; k < 8; k++) for (const [i, j] of [[-.14, 0], [.14, 0], [0, -.14], [0, .14]]) if (gramado(a[0] + (b[0] - a[0]) * k / 8 + i, a[2] + (b[1] - a[2]) * k / 8 + j)) return true; return false; }; let ant = null, soma = 0, p0 = fim(0);
    const estaca = ([x, z]) => { const y = solo(x, z); L.cilindro(x, y - .2, z, .035, .042, .82, mEst, { lados: 7 }); return [x, y, z]; };
    for (let i = 0; i <= 1440; i++) { let p = fim(i / 1440 * Math.PI * 2); const passo = Math.hypot(p[0] - p0[0], p[1] - p0[1]), quina = ant && soma > .25 && corta(ant, p); soma += passo; if (i && soma < 1.9 && !quina) { p0 = p; continue; } if (quina) { const q = p; p = p0; p0 = q; soma = passo; } else { p0 = p; soma = 0; } if (p[1] > RUA - 1.4 || p[0] > 26 && Math.abs(p[1] + 30.5) < 1.6 || Math.hypot(p[0] - PAV.x, p[1] - PAV.z) < 2.9) { ant = null; continue; } const e = estaca(p); if (ant && Math.hypot(e[0] - ant[0], e[2] - ant[2]) < 4) for (const h of [.32, .54]) L.fio([ant[0], ant[1] + h, ant[2]], [e[0], e[1] + h, e[2]], .05, mCorda); ant = e; }
    C.cavalete(L, prontos, 27.5, solo(27.5, -30.5), -30.5, 2.6, -1, { noite, aviso: ["石垣修理", "工事中"] });
    const mPlaca = new THREE.MeshStandardMaterial({ map: B.letreiro(["芝生養生中", "立入禁止"], { w: 256, h: 160, fundo: "#f7f5ee", cor: "#2f5a34" }), roughness: .7 }); for (const a of [.18, 2.62, 3.95]) { const [x, z] = fim(a), y = solo(x, z), g = Math.atan2(CX - x, CZ - z); L.cilindro(x, y - .1, z, .025, .025, .9, mEst, { lados: 6 }); L.por(new THREE.BoxGeometry(.52, .33, .03), mPlaca, B.matriz(x, y + .78, z, -.12, g, 0)); } }
  // miudezas: a bicicleta encostada no muro, caixas ao lado das máquinas e o material de quem cuida dos barcos
  const miu = criarMiudezas(prontos, 23), ux = PAV.nz, uz = -PAV.nx, kit = [PAV.x + ux * 2.5 - PAV.nx * .5, PAV.z + uz * 2.5 - PAV.nz * .5], kitY = solo(...kit);
  miu.por("bicicleta-classica", -7.6, 0, RUA + .32, Math.PI / 2); miu.caixas(11.7, 0, RUA + .34, Math.PI / 2, 2); miu.engradados(12.3, 0, RUA + .32, 0, 3, VERMELHO); miu.engradados(...[kit[0], kitY, kit[1]], PAV.giro, 2); miu.por("balde-de-madeira", kit[0] + ux * .65, kitY, kit[1] + uz * .65); miu.por("regador", kit[0] - PAV.nx * .6, kitY, kit[1] - PAV.nz * .6, 1.2); miu.fechar();
  daRua.push([-8.2, RUA + .3, .38], [-7.6, RUA + .3, .38], [-7, RUA + .3, .38], [11.7, RUA + .3, .34], [12.3, RUA + .3, .34], [...kit, .45], [kit[0] + ux * .65, kit[1] + uz * .65, .4], [kit[0] - PAV.nx * .6, kit[1] - PAV.nz * .6, .35]);
  // arbustos podados
  const arb = Array.from({ length: 34 }, () => { const a = rnd(0, 6.283), m = margem(a) * 1.45, x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m; return [x, solo(x, z) + .1, z, rnd(.4, .8)]; }).filter(([x, , z]) => !noCaminho(x, z, .8) && Math.hypot(x - PAV.x, z - PAV.z) > 3.4 && !LANT.some(l => Math.hypot(x - l[0], z - l[1]) < 1.3) && !BANCOS.some(b => Math.hypot(x - b[0], z - b[1]) < 1.7) && !(z < MURO.z + 1.5 && x > MURO.x - 1.5)); B.mata(cena, arb, neve ? ["#f2f6fa"] : est === 3 ? ["#5d6b45", "#4d5b3a"] : ["#476b33", "#5a7d3c", "#c25a80"], 31);

  L.fechar();
  // ---------- água ----------
  const agua = B.espelho(cena, new THREE.PlaneGeometry(60, 50).rotateX(-Math.PI / 2).translate(CX, 0, CZ), Y_AGUA, { cor: noite ? 0x05090c : neve ? 0x2a3a40 : 0x1f3a30, ondas: sit.tempo === "chuva" ? .16 : .05, forca: 1.7, luz: ceu.fechado ? null : ceu.P.sol, dirSol: ceu.dir });
  if (tem("sakura")) { // hanaikada: as pétalas caídas formam uma jangada cor-de-rosa sobre o fosso
    const r = gerador(77), tx = B.textura(B.tela(1024, 1024, (g) => { for (let i = 0; i < 26; i++) { const x = r() * 1024, y = r() * 1024, R = 60 + r() * 150; for (let k = 0; k < 900; k++) { const a = r() * 6.283, d = Math.sqrt(r()) * R * (1 + .3 * Math.sin(a * 3 + i)); g.fillStyle = ["#ffe9f0", "#fbd0dd", "#f6bccd", "#fff6f9"][r() * 4 | 0]; g.globalAlpha = .55 + r() * .45; for (const ox of [0, -1024, 1024]) for (const oy of [0, -1024, 1024]) { g.beginPath(); g.ellipse(x + Math.cos(a) * d + ox, y + Math.sin(a) * d * .7 + oy, 2.6, 1.7, r() * 3, 0, 7); g.fill(); } } } }), true); tx.repeat.set(4, 3.4);
    const o = new THREE.Mesh(new THREE.PlaneGeometry(60, 50).rotateX(-Math.PI / 2).translate(CX, 0, CZ), new THREE.MeshStandardMaterial({ map: tx, transparent: true, depthWrite: false, roughness: 1 })); o.position.y = Y_AGUA + .012; o.receiveShadow = true; o.renderOrder = 2; cena.add(o); anim.push(t => tx.offset.set(t * .0011, Math.sin(t * .05) * .004)); }
  // ---------- luzes de verdade: duas, só à noite ----------
  if (noite) for (const [x, y, z] of [luzes[0], luzes[1]]) { const l = new THREE.PointLight(0xffb868, 9, 14, 1.7); l.position.set(x, y + .1, z + .35); cena.add(l); }
  if (noite) { // spots de baixo para cima nas copas
    for (const [x, z, tx, tz] of [[-4.2, -4.4, -6.2, -2], [6.4, -4.8, 8.4, -1.6], [17, -36.5, 17, -44]]) { const s = new THREE.SpotLight(tem("sakura") ? 0xffd5de : 0xffe0ae, 60, 24, .8, .8, 1.5); s.position.set(x, solo(x, z) + .3, z); s.target.position.set(tx, 5, tz); cena.add(s, s.target); }
    const s = new THREE.SpotLight(0xffe9c8, 230, 50, .5, .9, 1.4); s.position.set(-9, .4, -23.5); s.target.position.set(CASTELO.x, 11, CASTELO.z); cena.add(s, s.target); // o castelo iluminado
  }

  // ---------- gente ----------
  const chao = (x, z) => naPonte(x, z) ? arco(x) + .02 : noPier(x, z) ? .1 : solo(x, z);
  const volta = (a0, a1, k) => { const l = []; for (let i = 0; i <= 14; i++) { const a = a0 + (a1 - a0) * i / 14, m = margem(a) * k; l.push([CX + Math.cos(a) * RX * m, CZ + Math.sin(a) * RZ * m]); } return l; };
  const povo = B.gente(cena, [{ pts: [[-17, -17], [17, -17]], n: 0, visita: true }, { pts: [[-18, -17], [18, -17]], n: noite ? 4 : 7, larg: .7, vel: .7 }, { pts: volta(.27, 1.2, 1.24), n: 4, larg: .6, vel: .8 }, { pts: volta(1.95, 2.98, 1.24), n: 5, larg: .6, vel: .8 }, { pts: volta(3.3, 3.62, 1.24), n: 4, larg: .6 }, { pts: volta(5.8, 6.2, 1.24), n: 3, larg: .6 }, { pts: [[4.6, -38.4], [44, -38.4]], n: 7, larg: .7 }, { pts: [[14.5, -30.9], [25.6, -30.7]], n: 4, larg: .5 }, { pts: [[0, 11], [0, -2.5]], n: 3, larg: 1, vel: .8 }, { pts: [[-PONTA + 1.6, RUA + 1.4], [PONTA - 1.6, RUA + 1.4]], n: 4, larg: .22 }, { pts: [[-40, RUA + 10.32], [40, RUA + 10.32]], n: 6, larg: .16 }], { chao, semente: 4, chuva: sit.tempo === "chuva", neve, quimonos: tem("sakura") ? .3 : 0 });
  const obst = [[PAV.x, PAV.z, 2.5], ...BANCOS.map(([x, z]) => [x, z, .9]), ...LANT.map(([x, z]) => [x, z, .4]), ...[...beira, ...pinhos, ...fundo].map(([x, , z]) => [x, z, .55]), ...arb.map(([x, , z, e]) => [x, z, e]), ...daRua];
  // alguém parado para retrato: namorada(o) de casaco, na beira do lago
  const modelo = B.pessoa(cena, -1.35, solo(-1.35, -5.3), -5.3, .25, { camisa: tem("momiji") ? 0xe9dcc4 : 0xc8433a, calca: 0x2c3550, cabelo: 0x17110d }, { braco: sit.tempo === "chuva" ? "guarda" : "solto", guardaChuva: sit.tempo === "chuva" ? 0xd8b04a : null, cachecol: est === 3 ? 0x3d6a8a : null });
  obst.push([-1.35, -5.3, .45]);

  const assuntos = [
    { nome: "Ponte vermelha", p: [0, 1.4, PONTE.z], r: 4.5 }, { nome: "Castelo de Hirosaki", p: [CASTELO.x, 11.5, CASTELO.z], r: 6.5 }, { nome: "Pessoa à beira do lago", p: [-1.35, 1.35, -5.3], r: .7, retrato: true }, ...LANT.slice(0, 2).map(([x, z]) => ({ nome: "Lanterna de pedra", p: [x, 1.15, z], r: .8 })), { nome: "Pavilhão", p: [PAV.x, py + 1.8, PAV.z], r: 2.3 },
  ];
  if (!ceu.fechado && !noite) assuntos.push({ nome: "Monte Iwaki", p: [IWAKI.x, 80, IWAKI.z], r: 120, longe: true });
  if (tem("sakura")) assuntos.push({ nome: "Cerejeiras", p: [-5.4, 4, -2.6], r: 2.4 }, { nome: "Cerejeiras", p: [7.9, 3.8, -2.2], r: 2.4 }, { nome: "Cerejeiras", p: [0, 5, -37], r: 6 });
  if (tem("momiji")) assuntos.push({ nome: "Bordos vermelhos", p: [-5.4, 3, -2.6], r: 2.4 }, { nome: "Bordos vermelhos", p: [7.9, 2.8, -2.2], r: 2.4 });
  if (tem("sakura")) B.caindo(cena, "petala", { n: 900 }).claridade(noite ? .16 : 1); if (tem("momiji")) B.caindo(cena, "folha", { n: 160 }).claridade(noite ? .12 : 1);
  if (neve) B.caindo(cena, "neve", { n: 2600 }).claridade(noite ? .3 : 1); if (sit.tempo === "chuva") chover(cena, { luz: noite ? .45 : .85 });

  // ---------- acontecimentos ----------
  const ac = sit.acontecimento;
  if (ac === "gato") { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xd8883a, roughness: .95, flatShading: true }), mb = B.mat(0xf4ece0, .95), b = (x, y, z, a, c, d, mt = m) => { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), mt); o.position.set(x, y, z); o.scale.set(a, c, d); o.castShadow = true; g.add(o); return o; };
    const corpo = b(0, .1, 0, .2, .115, .14); b(.17, .11, .09, .082, .075, .078); b(.2, .085, .15, .04, .032, .03, mb); b(.06, .05, .13, .06, .035, .04, mb); for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.ConeGeometry(.026, .055, 4), m); o.position.set(.17 + s * .042, .19, .085); g.add(o); }
    const rabo = new THREE.Mesh(new THREE.TorusGeometry(.15, .028, 6, 14, 2.6), m); rabo.rotation.x = Math.PI / 2; rabo.position.set(-.03, .035, .05); rabo.rotation.z = 2.2; rabo.castShadow = true; g.add(rabo); for (let i = 0; i < 4; i++) b(-.12 + i * .07, .19 - Math.abs(i - 1.5) * .012, 0, .012, .025, .09, B.mat(0x9a5520, .95));
    g.position.set(BANCO.x - .25, solo(BANCO.x, BANCO.z) + .45, BANCO.z); g.rotation.y = -.2; cena.add(g); anim.push(t => { corpo.scale.y = .115 + Math.sin(t * 1.6) * .005; }); assuntos.unshift({ nome: "Gato no banco", p: [BANCO.x - .2, solo(BANCO.x, BANCO.z) + .56, BANCO.z], r: .3, unico: true }); }
  if (ac === "garca") { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xf7f7f2, roughness: .85 }), mp = B.mat(0x2a2620, .7), l = [];
    const corpo = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), m); corpo.scale.set(.12, .13, .27); corpo.position.set(0, .72, -.04); corpo.rotation.x = -.45; l.push(corpo); const pes = new THREE.CatmullRomCurve3([[0, .82, .14], [0, .98, .27], [0, 1.12, .2], [0, 1.28, .16], [0, 1.4, .24]].map(p => new THREE.Vector3(...p))); l.push(new THREE.Mesh(new THREE.TubeGeometry(pes, 24, .034, 10), m)); const cab = new THREE.Mesh(new THREE.SphereGeometry(.048, 14, 10), m); cab.position.set(0, 1.41, .26); cab.scale.z = 1.4; l.push(cab); const bi = new THREE.Mesh(new THREE.ConeGeometry(.016, .19, 8), B.mat(0xd89a2a, .5)); bi.rotation.x = Math.PI / 2 + .1; bi.position.set(0, 1.4, .41); l.push(bi); const cauda = new THREE.Mesh(new THREE.ConeGeometry(.08, .3, 8), m); cauda.rotation.x = -2; cauda.position.set(0, .62, -.32); l.push(cauda);
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .68, 6), mp); p.position.set(s * .04, .3, 0); l.push(p); } l.forEach(o => { o.castShadow = true; g.add(o); }); const gx = 4.6, gz = -9.7; g.position.set(gx, Y_AGUA - .02, gz); g.rotation.y = -1.1; g.scale.setScalar(1.05); cena.add(g); anim.push(t => { g.rotation.y = -1.1 + Math.max(0, Math.sin(t * .21)) * .35; }); assuntos.unshift({ nome: "Garça no lago", p: [gx, Y_AGUA + .95, gz], r: .75, unico: true }); }
  if (ac === "carpas") { const cores = [["#22252c", 2.4], ["#c8342b", 2], ["#2f6fb8", 1.7], ["#3d8a57", 1.4]]; const A = [-8.6, 7, -10.5], Bp = [9.4, 6.4, -10], mFio = B.mat(0x222222, .8);
    const L2 = B.criarLotes(cena); L2.fio(A, Bp, .3, mFio); for (const p of [A, Bp]) L2.cilindro(p[0], solo(p[0], p[2]) - .6, p[2], .04, .06, p[1] + .8, B.mat(0xd9d2bd, .6)); L2.fechar();
    for (let i = 0; i < 9; i++) { const [cor, c] = cores[i % 4], tex = B.textura(B.tela(512, 128, (g, w, h) => { g.fillStyle = cor; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 4; for (let x = 130; x < 460; x += 34) for (let y = -10; y < h + 20; y += 32) { g.beginPath(); g.arc(x + (y / 32 % 2 ? 17 : 0), y, 15, -1.4, 1.4); g.stroke(); } g.fillStyle = "#fff"; for (const y of [32, 96]) { g.beginPath(); g.arc(56, y, 19, 0, 7); g.fill(); } g.fillStyle = "#111"; for (const y of [32, 96]) { g.beginPath(); g.arc(58, y, 10, 0, 7); g.fill(); } g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(0, 0, 18, h); }));
      const N = 16, geo = new THREE.CylinderGeometry(.17, .17, c, 12, N, true).rotateZ(Math.PI / 2).translate(c / 2, 0, 0), base = geo.attributes.position.array.slice(), uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) { const a = uv.getX(k); uv.setXY(k, base[k * 3] / c, a); }
      const o = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: .8 })); o.castShadow = true; const f = (i + .7) / 9.4, y = A[1] + (Bp[1] - A[1]) * f - 1.2 * f * (1 - f); o.position.set(A[0] + (Bp[0] - A[0]) * f, y - .12, A[2] + (Bp[2] - A[2]) * f); o.rotation.y = -.75; cena.add(o);
      anim.push(t => { const p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const x = base[k * 3], q = x / c, afina = q < .75 ? 1 : 1 - (q - .75) * 1.6; p.setY(k, base[k * 3 + 1] * afina - q * q * .5 + Math.sin(q * 5 - t * 3.2 + i) * .13 * q); p.setZ(k, base[k * 3 + 2] * (q > .85 ? 1.5 : afina) + Math.sin(q * 4 - t * 2.6 + i * 2) * .16 * q); } p.needsUpdate = true; geo.computeVertexNormals(); }); }
    assuntos.unshift({ nome: "Koinobori", p: [0, 5.9, -10.2], r: 3.6, unico: true }); }
  if (ac === "vagalumes") { const n = 260, r = gerador(8), s = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) s[i] = r(); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("sorte", new THREE.BufferAttribute(s, 4));
    const o = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { tempo: B.TEMPO }, vertexShader: `attribute vec4 sorte; uniform float tempo; varying float a; void main(){ vec3 p = vec3((sorte.x - .5) * 24., -.1 + sorte.y * sorte.y * 2.6, -3.6 - sorte.z * 13.); p += vec3(sin(tempo * .5 + sorte.w * 40.), sin(tempo * .8 + sorte.x * 30.) * .4, cos(tempo * .43 + sorte.y * 50.)) * .7; a = pow(max(0., sin(tempo * (.9 + sorte.w) + sorte.z * 60.)), 2.); vec4 m = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; gl_PointSize = clamp(projectionMatrix[1][1] * 26. / -m.z, 2., 40.); }`,
      fragmentShader: `varying float a; void main(){ float d = length(gl_PointCoord - .5); float k = smoothstep(.5, 0., d); gl_FragColor = vec4(vec3(.72, 1., .28) * (k * k * k * 2.2 + k * .3), a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); o.frustumCulled = false; cena.add(o); assuntos.unshift({ nome: "Vaga-lumes", p: [0, .8, -9], r: 4, unico: true, luz: true }); }

  return {
    pronto: prontos.pronto(), ceu, ev: ceu.ev, inicio: { x: .7, z: RUA + 1.2, giro: .05 }, ponto: true, assuntos, espelhos: piso ? [agua, piso] : [agua], espera, chao,
    saida: R.saida,
    posicionar(t) { povo.posicionar(t); for (const f of anim) f(t); },
    livre(x, z, r = .25) {
      if (naPonte(x, z)) return Math.abs(z - PONTE.z) < PONTE.larg - r - .05;
      if (z > RUA - 1.5) { if (z < RUA + .35) { if (Math.abs(x) > 2.1 - r) return false; } else if (Math.abs(x) > PONTA - .5 - r || z > RUA + 2.45 - r) return false; return !daRua.some(([a, b, k]) => Math.hypot(x - a, z - b) < k + r * .5); }
      if (noPier(x, z)) return Math.abs((x - PIER.x) * PAV.nz - (z - PIER.z) * PAV.nx) < .72 - r * .5 && (x - PIER.x) * PAV.nx + (z - PIER.z) * PAV.nz > -2.4 + r;
      if (!gramado(x, z)) return false; const d = noLago(x, z); if (d < 1.15 && !(Math.abs(z - PONTE.z) < PONTE.larg - .2 && d > .9)) return false;
      return !obst.some(([a, b, k]) => Math.hypot(x - a, z - b) < k + r);
    },
  };
}
