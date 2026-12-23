// Santuário Arakurayama Sengen, em Fujiyoshida: o grande portão, a escadaria (398 degraus de verdade, 28 aqui), o salão e o mirante,
// de onde se vê o pagode Chureito um pouco abaixo, a cidade no vale e o Monte Fuji.
import * as THREE from "three";
import * as B from "./base.js";
import * as C from "./chegada.js";
import { criarProntos } from "./prontos.js";
import { gerador } from "../estoque.js";

// O pátio de baixo (z > -6), a escada (de -6 a -20) e o pátio de cima. O pagode fica depois do mirante, na encosta que desce.
const Z0 = -6, Z1 = -19, ALTO = 4.2, DEG = 28, RUA = 11; // RUA: a beira da calçada, onde fica o ponto de ônibus
const PAG = { x: 5.8, z: -49, y: -3.9 }, SALAO = { x: -10.2, z: -30.2 }, MIRANTE = -32.4;

export function montar({ cena, renderer, sit }) {
  const acaso = gerador(83), rnd = (a, b) => a + acaso() * (b - a);
  const tem = (id) => sit.eventos.includes(id), neve = sit.tempo === "neve", est = sit.estacao, feira = tem("tori"), ano = tem("anonovo");
  const ceu = B.ceuELuz(cena, renderer, { hora: sit.hora, tempo: sit.tempo, giro: sit.hora === "tarde" ? -62 : 118, alcance: 36, centro: [0, 2, -20], nevoa: .0028, mudar: ano ? { alto: 0x4f77b8, meio: 0xd9b39a, hor: 0xffd6a0, sol: 0xffc07a, alt: 14, f: 4.2 } : {} });
  const { noite } = ceu, L = B.criarLotes(cena);
  const prontos = criarProntos(cena, { noite: sit.hora === "noite" });
  const rampa = (z) => ALTO * THREE.MathUtils.clamp((Z0 - z) / (Z0 - Z1), 0, 1);
  const degrau = (z) => { const k = (Z0 - z) / (Z0 - Z1) * DEG; return ALTO * THREE.MathUtils.clamp(Math.ceil(k), 0, DEG) / DEG; };
  // morro dos lados da escada; no alto, o pátio plano; atrás dele a encosta desce para o vale
  const solo = (x, z) => { const ax = Math.abs(x + (z < Z1 - 3 ? 2.5 : 0)), patio = z < Z1 ? 19 : 2.1; let y = rampa(z); if (ax > patio) y += Math.min(3.2, (ax - patio) * .42) * THREE.MathUtils.smoothstep(-z, -10, 2); if (z < MIRANTE - 1) { y -= Math.min(33, Math.pow(MIRANTE - 1 - z, 1.15) * .5); const p = Math.max(Math.abs(x - PAG.x), Math.abs(z - PAG.z)); y = THREE.MathUtils.lerp(PAG.y, y, THREE.MathUtils.smoothstep(p, 5, 9)); } return y + (ax > patio + 1 ? Math.sin(x * .7) * Math.cos(z * .6) * .18 : 0); };

  const grama = neve ? ["#e9eff5", ["#ffffff", "#d5e0ea", "#f4f8fb"]] : est === 3 ? ["#7b7250", ["#94875f", "#655e40"]] : ["#4f6b38", ["#64843f", "#3c552a", "#7a8f4e"]];
  const mChao = new THREE.MeshStandardMaterial({ map: B.chaoTex(grama[0], grama[1], rnd, { traco: neve ? 0 : 8 }), roughness: .96, vertexColors: true });
  const tinta = new THREE.Color(tem("sakura") ? 0xffd9e4 : 0xffffff).multiplyScalar(tem("sakura") ? 1.35 : 1), rubra = new THREE.Color(2.4, .95, .6);
  B.terreno(cena, mChao, [-70, 70, -110, RUA + .05], 150, 128, solo, 3, (x, z, c) => { c.copy(tinta); if (tem("momiji")) c.lerp(rubra, .3 + .3 * Math.sin(x * .8) * Math.sin(z * .9)); });
  const pedraTex = B.chaoTex(neve ? "#d5dbe2" : "#8f8b82", neve ? ["#eef2f6", "#b9c2cb"] : ["#a39e93", "#716e67", "#b4afa3", "#7d8272"], rnd);
  const mPedra = new THREE.MeshStandardMaterial({ map: pedraTex, roughness: .92 }), mPedraE = new THREE.MeshStandardMaterial({ map: pedraTex, color: 0xa9a59c, roughness: .92 });
  // lajes do pátio de baixo e de cima
  const lajes = (x0, x1, z0, z1, y) => { for (let x = x0; x < x1 - .1; x += 1.1) for (let z = z0; z < z1 - .1; z += .74) L.bloco(x + .55, y - .06 + rnd(-.006, .006), z + .37, 1.07, .1, .71, acaso() < .5 ? mPedra : mPedraE, { metros: 1.7, sombra: false }); };
  lajes(-1.65, 1.65, Z0, RUA, 0); lajes(-1.65, 1.65, -28.4, Z1, ALTO); lajes(-3.4, 9.6, -28.5, -25.6, ALTO); lajes(-12.2, -3.4, -25.4, -23.3, ALTO);
  for (let i = 0; i < DEG; i++) { const z = Z0 - (i + .5) * (Z0 - Z1) / DEG; L.bloco(0, ALTO * i / DEG - .1, z, 3.7, ALTO / DEG + .1, (Z0 - Z1) / DEG + .05, i % 2 ? mPedra : mPedraE, { metros: 1.7 }); }
  for (const s of [-1, 1]) L.por(new THREE.BoxGeometry(.34, .5, Math.hypot(Z0 - Z1, ALTO) + .5), mPedra, B.matriz(s * 2, ALTO / 2 + .1, (Z0 + Z1) / 2, Math.atan2(ALTO, Z0 - Z1), 0, 0), { metros: 1.7 });

  // ---------- portões ----------
  const M = { vermelho: B.mat(0xd2401f, .45), preto: B.mat(0x1c1a1a, .5), escuro: B.mat(0x4a2c1e, .75), branco: B.mat(0xf1ece0, .9), ouro: B.mat(0xd0a548, .32, .9), telha: new THREE.MeshStandardMaterial({ color: neve ? 0xf3f7fb : 0x5f6f68, roughness: .72, side: THREE.DoubleSide }), neve: B.mat(0xf6f9fc, .9) };
  B.torii(L, 0, 0, -2.4, 5.4, 0, M);
  B.torii(L, 0, ALTO, Z1 - .9, 3.75, 0, M); // o do alto da escada, que emoldura o Fuji

  // ---------- mirante: um tablado de madeira em degraus, com guarda-corpo ----------
  { const mTab = new THREE.MeshStandardMaterial({ map: B.chaoTex(neve ? "#e6ecf2" : "#9b7f5f", neve ? ["#fff", "#cfd9e3"] : ["#b09170", "#7c6349", "#c0a383"], rnd, { traco: 22 }), roughness: .85 }), mAco = B.mat(0xc3c7ca, .28, .85), mTora = new THREE.MeshStandardMaterial({ map: B.chaoTex("#3b2c22", ["#4d3a2d", "#261b14", "#5a4535"], rnd, { traco: 20 }), roughness: .9 }), mCorte = B.mat(neve ? 0xf6f9fc : 0xb79a70, .9);
    for (let i = 0; i < 27; i++) L.bloco(3.1, ALTO - .06, -28.75 - i * .137, 13, .12, .125, mTab, { metros: 1.2 }); L.bloco(3.1, ALTO - 3.2, MIRANTE - .02, 13, 3.1, .3, mPedraE, { metros: 1.7 });
    for (const [a, b] of [[[-3.4, MIRANTE], [9.6, MIRANTE]], [[9.6, MIRANTE], [9.6, -28.7]]]) { for (const h of [.42, .84]) L.barra([a[0], ALTO + h, a[1]], [b[0], ALTO + h, b[1]], .05, mTora); const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .62); for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n, h = i % 5 ? 1.02 : 1.12, r = i % 5 ? .065 : .1; L.cilindro(x, ALTO, z, r, r * 1.05, h, mTora); L.cilindro(x, ALTO + h, z, r * .86, r * .9, .012, mCorte); } } // cerca de toras escuras, com a ponta clara
    // corrimão da escada e a placa com o nome dela
    for (const s of [-1, 1]) { for (const h of [.55, .95]) L.barra([s * 1.72, h, Z0 + .2], [s * 1.72, ALTO + h, Z1], .028, mAco); for (let i = 0; i <= 7; i++) { const z = Z0 - i / 7 * (Z0 - Z1); L.cilindro(s * 1.72, rampa(z) - .1, z, .025, .025, 1.05, mAco); } }
    const mPl = new THREE.MeshStandardMaterial({ map: B.letreiro(["咲くや姫階段 三九八段"], { w: 128, h: 1024, fundo: "#c9a87c", cor: "#2a1a12", emPe: true, fonte: B.MINCHO }), roughness: .85 }); L.por(new THREE.BoxGeometry(.3, 2.3, .07), mPl, B.matriz(2.75, 1.45, Z0 + .7));
    L.cilindro(-2.75, 0, Z0 + .7, .06, .07, 1.35, mTora); L.por(new THREE.BoxGeometry(1.05, .62, .05), mTora, B.matriz(-2.75, 1.2, Z0 + .77)); L.por(new THREE.PlaneGeometry(.88, .46), new THREE.MeshStandardMaterial({ map: B.letreiro(["位置図", "緩やかな遊歩道あります。"], { w: 512, h: 256, fundo: "#f4f5f2", cor: "#20262b" }), roughness: .7 }), B.matriz(-2.75, 1.2, Z0 + .8)); }

  // ---------- pagode de cinco andares ----------
  const py = PAG.y; L.bloco(PAG.x, py - 3, PAG.z, 7.4, 3.6, 7.4, mPedra, { metros: 1.7 });
  // Como o Chureito: telhas de cobre verde-acinzentado bem maiores que o corpo e quase do mesmo tamanho, beiral branco com caibros
  // vermelhos, sininho em cada canto e, no alto, um mastro escuro com nove anéis.
  const mCobre = new THREE.MeshStandardMaterial({ color: neve ? 0xf3f7fb : 0x7d8c7c, roughness: .6, metalness: neve ? 0 : .15, side: THREE.DoubleSide }), mBorda = B.mat(0x3f5f55, .6, .2), mSino = B.mat(0x2d3230, .5, .6);
  let y = py + .6;
  for (let k = 0; k < 5; k++) { const w = 3.5 - k * .14, R = 7.5 - k * .24, h = k ? 1.12 : 2.3, a = R / 2, bico = .42;
    L.bloco(PAG.x, y, PAG.z, w, h + .4, w, M.branco); for (let i = 0; i <= 3; i++) for (const s of [-1, 1]) { const o = (i / 3 - .5) * w; L.bloco(PAG.x + o, y, PAG.z + s * w / 2, .15, h + .3, .15, M.vermelho); L.bloco(PAG.x + s * w / 2, y, PAG.z + o, .15, h + .3, .15, M.vermelho); }
    for (const yy of k ? [.06, h - .16] : [.1, 1.2, h - .16]) L.bloco(PAG.x, y + yy, PAG.z, w + .12, .12, w + .12, M.vermelho);
    if (k) { const v = w + .95; L.bloco(PAG.x, y - .04, PAG.z, v, .09, v, M.vermelho); for (const s of [-1, 1]) { for (const yy of [.2, .42]) { L.bloco(PAG.x, y + yy, PAG.z + s * v / 2, v + .16, .045, .045, M.vermelho); L.bloco(PAG.x + s * v / 2, y + yy, PAG.z, .045, .045, v + .16, M.vermelho); } for (let i = 0; i <= 6; i++) { const o = (i / 6 - .5) * v; L.bloco(PAG.x + o, y, PAG.z + s * v / 2, .06, .5, .06, M.vermelho); L.bloco(PAG.x + s * v / 2, y, PAG.z + o, .06, .5, .06, M.vermelho); } } }
    const yt = y + h; L.por(B.telhado(R, R, .92, { topo: .44, bico, passos: 12 }), mCobre, B.matriz(PAG.x, yt + .2, PAG.z)); L.por(B.telhado(R - .06, R - .06, .5, { topo: .44, bico, passos: 12 }), M.branco, B.matriz(PAG.x, yt + .1, PAG.z));
    const beiral = (u) => bico * Math.pow(Math.abs(u), 5), n = 20; for (let g = 0; g < 4; g++) { const G = B.matriz(PAG.x, yt, PAG.z, 0, g * Math.PI / 2, 0), P = (geo, m, mx) => L.por(geo, m, G.clone().multiply(mx));
      for (let i = 0; i < n; i++) { const u0 = i / n * 2 - 1, u1 = (i + 1) / n * 2 - 1, x0 = u0 * a, x1 = u1 * a, b0 = beiral(u0), b1 = beiral(u1); P(new THREE.BoxGeometry(Math.hypot(x1 - x0, b1 - b0) + .02, .13, .08), mBorda, B.matriz((x0 + x1) / 2, .16 + (b0 + b1) / 2, a - .02, 0, 0, Math.atan2(b1 - b0, x1 - x0))); }
      for (let i = 0; i <= 22; i++) { const u = i / 22 * 2 - 1, x = u * (a - .12), dentro = Math.max(w / 2, Math.abs(x)), c = a - .1 - dentro; if (c < .15) continue; P(new THREE.BoxGeometry(.075, .085, c), M.vermelho, B.matriz(x, .09 + beiral(u) * .6 + .02, dentro + c / 2, 0, 0, 0)); } // caibros
      const d = a * Math.SQRT2, d0 = w / 2 * Math.SQRT2; P(new THREE.BoxGeometry(.15, .17, d - d0), M.vermelho, B.matriz(0, 0, 0, 0, Math.PI / 4, 0).multiply(B.matriz(0, .06 + bico * .42, (d + d0) / 2, -Math.atan2(bico * .9, d - d0), 0, 0))); P(new THREE.BoxGeometry(.17, .2, .05), M.branco, B.matriz(0, 0, 0, 0, Math.PI / 4, 0).multiply(B.matriz(0, .06 + bico * .87, d + .02))); P(new THREE.CylinderGeometry(.05, .085, .19, 10), mSino, B.matriz(0, 0, 0, 0, Math.PI / 4, 0).multiply(B.matriz(0, bico * .5 - .12, d - .35))); }
    y = yt + .78; }
  { const b = y + .28; L.bloco(PAG.x, b - .1, PAG.z, .95, .32, .95, mBorda); L.por(new THREE.SphereGeometry(.34, 16, 10), mSino, B.matriz(PAG.x, b + .3, PAG.z, 0, 0, 0, 1, .7, 1)); L.cilindro(PAG.x, b, PAG.z, .035, .07, 5.1, mSino);
    for (let i = 0; i < 9; i++) { const r = .33 - i * .013, yy = b + .85 + i * .3; L.por(new THREE.CylinderGeometry(r, r * .82, .11, 20), mSino, B.matriz(PAG.x, yy, PAG.z)); } for (let g = 0; g < 4; g++) for (let i = 0; i < 4; i++) L.por(new THREE.TorusGeometry(.12, .014, 5, 12), mSino, B.matriz(PAG.x, 0, PAG.z, 0, g * Math.PI / 4, 0).multiply(B.matriz(.13, b + 3.72 + i * .2, 0))); L.por(new THREE.SphereGeometry(.085, 12, 9), mSino, B.matriz(PAG.x, b + 4.75, PAG.z)); L.por(new THREE.ConeGeometry(.06, .3, 10), mSino, B.matriz(PAG.x, b + 5.1, PAG.z)); }

  // ---------- salão (haiden) ----------
  { const { x, z } = SALAO, b = ALTO; L.bloco(x, b - .2, z, 9.6, .95, 7, mPedra, { metros: 1.7 }); for (let i = 0; i < 4; i++) L.bloco(x, b + .2 - i * .19 - .1, z + 3.7 + i * .34, 3.6, .26, .36, mPedraE, { metros: 1.7 });
    L.bloco(x, b + .75, z - .5, 7.8, 3, 4.6, M.branco); for (let i = 0; i <= 6; i++) { const o = (i / 6 - .5) * 8.2; L.cilindro(x + o, b + .75, z + 2.5, .15, .16, 3.1, M.vermelho); L.cilindro(x + o, b + .75, z + 1.75, .1, .1, 3, M.vermelho); }
    const mPorta = B.mat(0x5a3a26, .7), mPapel = new THREE.MeshStandardMaterial({ color: 0xfff2d8, roughness: .9, emissive: 0xffc070, emissiveIntensity: noite ? 1.6 : .12 }); for (let i = 0; i < 6; i++) { const o = (i / 6 - .5) * 8.2 + .68; if (i === 2 || i === 3) continue; L.bloco(x + o, b + 1.3, z + 1.83, 1.1, 2, .04, mPapel); for (let k = 0; k < 4; k++) L.bloco(x + o - .55 + k * .366, b + 1.3, z + 1.86, .03, 2, .03, mPorta); for (let k = 0; k < 6; k++) L.bloco(x + o, b + 1.3 + k * .4, z + 1.86, 1.1, .025, .03, mPorta); }
    L.bloco(x, b + .8, z + 1.7, 2.6, 2.6, .1, B.mat(0x2a1a12, .9)); L.bloco(x, b + 3.6, z + 2.5, 8.8, .28, .22, M.vermelho); L.bloco(x, b + 3.9, z + 2.5, 9, .16, .3, M.escuro);
    L.por(B.telhado(12.4, 9.6, 3, { topo: .62, bico: .5 }), M.telha, B.matriz(x, b + 3.95, z)); L.por(B.telhado(12.2, 9.4, .5, { topo: .6, bico: .46 }), M.escuro, B.matriz(x, b + 3.85, z)); L.bloco(x, b + 6.8, z, 8, .42, .4, neve ? M.neve : M.preto); for (const s of [-1, 1]) L.bloco(x + s * 3.9, b + 6.9, z, .35, .7, .5, M.ouro);
    // corda grossa de palha e papéis em zigue-zague
    const palha = B.mat(0xcdb476, .95), c = new THREE.CatmullRomCurve3([[-2.4, 3.55], [-1.2, 3.12], [0, 3], [1.2, 3.12], [2.4, 3.55]].map(([a, h]) => new THREE.Vector3(x + a, b + h, z + 2.75))); L.por(new THREE.TubeGeometry(c, 40, .13, 9), palha); for (let i = 0; i < 4; i++) { const p = c.getPoint((i + 1) / 5); for (let k = 0; k < 3; k++) L.por(new THREE.BoxGeometry(.13, .15, .01), B.mat(0xfdfdf8, .9), B.matriz(p.x + (k % 2 ? .06 : -.02), p.y - .2 - k * .13, p.z, 0, 0, k % 2 ? .35 : -.35)); }
    L.bloco(x, b + .75, z + 3, 1.9, .75, .7, M.escuro); }

  // ---------- cães-leões, lanternas de pedra e placas de desejos ----------
  const guardiao = (x, z, s) => { // komainu: sentado, juba de caracóis e cauda em pé; olha um para o outro
    const b = solo(x, z), mP = B.mat(neve ? 0xe6eaee : 0xb3b0a4, .92), G = B.matriz(x, b + 1, z, 0, s * .5, 0), bola = (a, c, d, e, f = e, g = e) => L.por(new THREE.SphereGeometry(1, 12, 9), mP, G.clone().multiply(B.matriz(a, c, d, 0, 0, 0, e, f, g))); L.bloco(x, b, z, .72, 1, .95, mPedra, { metros: 1.7 });
    bola(0, .24, -.14, .2, .24, .24); bola(0, .42, .06, .17, .26, .16); for (const k of [-1, 1]) { bola(k * .1, .17, .2, .06, .2, .065); bola(k * .1, .04, .26, .075, .045, .1); bola(k * .16, .1, -.05, .09, .1, .19); bola(k * .1, .93, .03, .05, .06, .03); }
    bola(0, .75, .14, .165, .155, .16); bola(0, .68, .28, .11, .075, .1); bola(0, .745, .345, .045, .03, .035); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; bola(Math.sin(a) * .175, .7 + Math.cos(a) * .17, .03, .06); if (i % 2) bola(Math.sin(a) * .15, .62 + Math.cos(a) * .14, -.07, .07); } bola(0, .5, -.36, .1, .22, .08); bola(0, .72, -.36, .07); };
  guardiao(-2.55, -4.3, 1); guardiao(2.55, -4.3, -1); guardiao(-12.7, -24.6, 1); guardiao(-7.7, -24.6, -1);
  const mFogo = B.aceso(0xffb866, noite ? 5 : 1); const lanternaP = (x, z) => { const b = solo(x, z), p = (r0, r1, h, yy) => L.por(new THREE.CylinderGeometry(r0, r1, h, 6), mPedra, B.matriz(x, b + yy, z), { metros: 1 }); p(.26, .32, .2, .1); p(.1, .13, .95, .65); p(.28, .15, .16, 1.2); L.bloco(x, b + 1.28, z, .22, .25, .22, mFogo); for (const s of [-1, 1]) for (const t of [-1, 1]) L.bloco(x + s * .13, b + 1.28, z + t * .13, .06, .26, .06, mPedra); p(.06, .4, .24, 1.66); p(.02, .09, .14, 1.84); };
  for (const [x, z] of [[-3.1, 1.6], [3.1, 1.6], [-3.1, 5], [3.1, 5], [-2.9, -21.4], [2.9, -21.4]]) lanternaP(x, z);
  { const x = 6.2, z = -23.4, b = ALTO; for (const s of [-1, 1]) L.bloco(x + s * 1.3, b, z, .12, 1.9, .12, M.escuro); L.bloco(x, b + 1.95, z, 3, .1, .6, M.escuro); for (const h of [.8, 1.2, 1.6]) L.bloco(x, b + h, z, 2.5, .05, .05, M.escuro); const me = new THREE.MeshStandardMaterial({ map: B.letreiro(["合格", "祈願"], { w: 128, h: 96, fundo: "#dcb988", cor: "#3a241a", fonte: B.MINCHO }), roughness: .85 }); for (let i = 0; i < 40; i++) L.por(new THREE.BoxGeometry(.17, .12, .012), me, B.matriz(x - 1.15 + (i % 13) * .19 + rnd(-.03, .03), b + .72 + (i / 13 | 0) * .4, z + .04 + rnd(0, .05), rnd(0, .1), 0, rnd(-.12, .12))); }

  // ---------- árvores ----------
  const lados = []; for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, z = 9 - i * 1.27, x = s * rnd(5, 8.5); lados.push([x, solo(x, z), z, rnd(.9, 1.3)]); }
  const longe = []; for (let i = 0; i < 44; i++) { const s = i % 2 ? 1 : -1, z = rnd(-52, 8), x = s * rnd(18, 36) + (z < -22 ? s * 6 : 0); longe.push([x, solo(x, z), z, rnd(1.1, 1.9)]); }
  const perto = neve ? "neve" : tem("sakura") ? "sakura" : tem("momiji") ? "momiji" : ["broto", "verde", "seca", null][est], lp = noite ? .015 : .07;
  B.arvores(cena, lados.filter((_, i) => i % 3), { forma: tem("momiji") ? "bordo" : "sakura", folha: perto, semente: 6, luzPropria: tem("sakura") && !noite ? .16 : lp, densidade: neve ? .55 : 1.1 });
  B.arvores(cena, lados.filter((_, i) => i % 3 === 0).map(([x, , z, e]) => [x * 1.35, solo(x * 1.35, z), z, e * 1.2]), { forma: "alta", folha: neve ? "neve" : "verde", semente: 8, luzPropria: lp });
  B.arvores(cena, longe.filter((_, i) => i % 2), { forma: "alta", folha: neve ? "neve" : tem("momiji") ? "momiji" : est === 2 ? "seca" : "verde", semente: 14, luzPropria: lp, densidade: .8 });
  B.arvores(cena, longe.filter((_, i) => i % 2 === 0), { forma: "pinho", folha: "pinho", semente: 15, luzPropria: lp, moldes: 2 });
  B.arvores(cena, [[-15.5, -23, 1.2], [13.4, -25.5, 1.2], [12.5, -36.5, 1.1], [-7.5, -40, 1.1], [-3.2, -50, 1.1], [-9, -57, 1.2], [-13, -47, 1.15], [-15.5, -54, 1.25], [-6, -63, 1.2], [-20, -48, 1.2]].map(([x, z, e]) => [x, solo(x, z), z, e]), { forma: tem("momiji") ? "bordo" : "sakura", folha: perto, semente: 23, moldes: 2, luzPropria: tem("sakura") && !noite ? .16 : lp, densidade: neve ? .55 : 1.2 });
  // pinheiros atrás do pagode, como na foto do mirante; do outro lado, a encosta de cerejeiras
  B.arvores(cena, [[10.6, -54, 1.5], [13, -50, 1.35], [2.2, -57, 1.15], [16.5, -57, 1.6]].map(([x, z, e]) => [x, solo(x, z), z, e]), { forma: "pinho", folha: neve ? "neve" : "pinho", semente: 27, moldes: 2, luzPropria: lp });
  if (!neve) B.capim(cena, 5000, [-9, 9, -8, 8], solo, (x, z) => Math.abs(x) > 2.3, est === 3 ? ["#94875f", "#7b7250"] : ["#5d7f3a", "#4f6b38", "#7a8f4e"], { alto: .13 });
  // ---------- a chegada: rua do bairro, muro de pedra com a placa do santuário, casas e o morro coberto de mata ----------
  const anim = [], daRua = [], R = C.rua({ cena, L, prontos, M: C.materiais({ noite, neve, rnd }), anim, noite, neve, chuva: sit.tempo === "chuva", z0: RUA, ponto: { x: 5.4, nome: "浅間神社前", romaji: "Sengen Shrine" }, destino: "下吉田駅", cor: 0x1d5fa8, semente: 61, obst: daRua });
  { for (const s of [-1, 1]) { L.bloco(s * 33, 0, RUA - .5, 61, .8, .5, mPedra, { metros: 1.7 }); L.bloco(s * 2.35, 0, RUA - .5, .5, 1.5, .5, mPedraE, { metros: 1.7 }); }
    const mNome = new THREE.MeshStandardMaterial({ map: B.letreiro(["新倉富士浅間神社"], { w: 128, h: 640, fundo: "#a39e93", cor: "#1c1b19", emPe: true, fonte: B.MINCHO }), roughness: .9 }); L.bloco(-3.2, 0, RUA - .55, .62, 3.1, .5, mPedra, { metros: 1.7 }); for (const g of [0, Math.PI]) L.por(new THREE.PlaneGeometry(.5, 2.5), mNome, B.matriz(-3.2, 1.7, RUA - .55, 0, g, 0).multiply(B.matriz(0, 0, .256)));
    const mv = neve ? ["#e6edf4", "#d5dfe8"] : tem("momiji") ? ["#a86a38", "#8a4a2c", "#5d6135", "#c07a3a"] : est === 3 ? ["#6b6650", "#565844", "#4d5b42"] : est === 2 ? ["#8f7a3f", "#5d6b3a", "#a3803f"] : ["#4d6b45", "#5f7f52", "#3d5a3f"], morro = (x, z) => 7 + Math.max(0, Math.abs(x) - 55) * .22 * THREE.MathUtils.smoothstep(-z, -12, 25);
    B.mata(cena, Array.from({ length: 420 }, (_, i) => { const s = i % 2 ? 1 : -1, x = s * (46 + Math.pow(rnd(0, 1), .8) * 190), z = rnd(-46, 7), m = Math.abs(x) < 68 ? solo(x, z) : morro(x, z) * THREE.MathUtils.smoothstep(-z, -14, 6); return [x, m + 1.2, z, rnd(3.6, 7.5)]; }), mv, 63);
    const mLonge = new THREE.MeshStandardMaterial({ map: B.chaoTex(grama[0], grama[1], rnd), roughness: .97 }); C.moldura(L, [-70, 70, -34, RUA], -.05, mLonge, { lados: "xX", longe: 420 }); C.moldura(L, [-420, 420, RUA, R.zf], -.05, mLonge, { lados: "Z", longe: 600 });
    C.casinhas(cena, 420, (r) => { const x = (r() - .5) * 560, z = RUA + 34 + r() * 260; return (x % 30 + 30) % 30 < 5 ? null : [x, 0, z]; }, { noite, neve, semente: 64 }); C.casinhas(cena, 26, (r) => { const s = r() < .5 ? -1 : 1; return [s * (205 + r() * 60), 0, RUA + r() * 12]; }, { noite, neve, semente: 65 });
    // serras: Mitsutōge atrás de quem olha para o Fuji; do lado do Fuji, só morros baixos
    C.serras(cena, ceu, [{ raio: 1300, alt: 300, cor: neve ? 0xb9c8da : est === 2 ? 0x7d7a6a : 0x5b7a86, ar: .5, falha: (a) => .1 + .9 * THREE.MathUtils.smoothstep(Math.sin(a), -.45, .1) }, { raio: 760, alt: 110, cor: neve ? 0xc6d2dd : est === 2 ? 0x8a7046 : 0x4f6f58, ar: .32, falha: (a) => .05 + .95 * THREE.MathUtils.smoothstep(Math.sin(a), -.1, .25) }], { base: -34 }); }
  // vale com a cidade de Fujiyoshida, montes e o Fuji
  { const o = new THREE.Mesh(new THREE.PlaneGeometry(1600, 800).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: neve ? 0xdfe6ee : est === 3 ? 0x6b6a5e : est === 2 ? 0x6f6c56 : 0x5f6c57, roughness: 1 })); o.position.set(0, -31.2, -490); cena.add(o); }
  B.mata(cena, Array.from({ length: 90 }, (_, i) => { const x = rnd(-260, 260), z = i % 3 ? rnd(-480, -380) : rnd(-150, -95); return [x, i % 3 ? -34 : -40 + rnd(-3, 3), z, i % 3 ? rnd(8, 14) : rnd(8, 14)]; }), neve ? ["#dfe7ee", "#c7d2dc"] : tem("momiji") ? ["#8a4a2c", "#a86a38", "#5d6135"] : est === 3 ? ["#6b6650", "#565844"] : ["#4d6b45", "#5f7f52", "#3d5a3f"]);
  B.predios(cena, Array.from({ length: 130 }, (_, i) => [rnd(-230, 230), rnd(-380, -130), rnd(5, 11), rnd(5, 11), i % 14 ? rnd(3, 7) : rnd(9, 16)]), { noite, y: -31, tarde: sit.hora === "tarde" });
  { // o tapete de casas do vale: caixas pequenas em quarteirões, claras, com telhado escuro; à noite, janelas
    const n = 4200, geo = new THREE.BoxGeometry(1, 1, 1), casas = new THREE.InstancedMesh(geo, B.mat(0xffffff, .9), n), telhas = new THREE.InstancedMesh(geo, B.mat(0xffffff, .8), n), c = new THREE.Color(), acesas = []; let i = 0;
    for (let t = 0; t < n * 3 && i < n; t++) { const z = -125 - Math.pow(acaso(), .8) * 340, x = rnd(-1, 1) * (110 - z * .62); if (Math.abs(((x + z * .3) % 26 + 26) % 26) < 2.2 || Math.abs((z % 19 + 19) % 19) < 2 || Math.sin(x * .031) * Math.sin(z * .043) > .62) continue; // ruas e bosques
      const w = rnd(2.6, 5.2), d = rnd(2.6, 5), h = acaso() < .06 ? rnd(4, 8) : rnd(1.8, 3.4), g = acaso() < .5 ? .3 : .3 + Math.PI / 2; casas.setMatrixAt(i, B.matriz(x, -31.2 + h / 2, z, 0, g, 0, w, h, d)); casas.setColorAt(i, c.set([0xe9e6de, 0xd8d5cc, 0xf4f2ec, 0xc7bba8, 0xb9c0c4][acaso() * 5 | 0])); telhas.setMatrixAt(i, B.matriz(x, -31.2 + h + .25, z, 0, g, 0, w * 1.08, .5, d * 1.08)); telhas.setColorAt(i, c.set(neve ? 0xf1f5f9 : [0x4d5660, 0x6d7377, 0x5b4238, 0x3f5a73, 0x8d8f8e, 0x7a4a3a][acaso() * 6 | 0])); if (acaso() < .3) acesas.push([x, -31.2 + h * .55, z + d * .55, rnd(.7, 1.3)]); i++; }
    casas.count = telhas.count = i; casas.frustumCulled = telhas.frustumCulled = false; cena.add(casas, telhas);
    if (noite) { const o = new THREE.InstancedMesh(geo, B.aceso(0xffd59a, 1.5), acesas.length); acesas.forEach(([x, y, z, e], k) => o.setMatrixAt(k, B.matriz(x, y, z, 0, 0, 0, e, e * .7, .3))); o.frustumCulled = false; cena.add(o); } }
  if (!ceu.fechado) B.fuji(cena, -85, -900, 190, { hora: ano ? "tarde" : sit.hora, estacao: est, base: -36 });

  // ---------- noite, feira e Ano-Novo ----------
  const assuntos = [{ nome: "Portões vermelhos", p: [0, ALTO + 2.6, Z1 - .9], r: 2 }, { nome: "Grande portão", p: [0, 4.6, -2.4], r: 2.6 }, { nome: "Pagode", p: [PAG.x, PAG.y + 8, PAG.z], r: 5 }, { nome: "Salão do santuário", p: [SALAO.x, ALTO + 3, SALAO.z + 2], r: 4 }, { nome: "Cão-leão de pedra", p: [-2.55, 1.5, -4.3], r: .55 }, { nome: "Cão-leão de pedra", p: [2.55, 1.5, -4.3], r: .55 }, { nome: "Placas de desejos", p: [6.2, ALTO + 1.2, -23.4], r: 1.2 }];
  if (!ceu.fechado) assuntos.push({ nome: "Monte Fuji", p: [-85, 95, -900], r: 110, longe: true });
  if (tem("sakura")) assuntos.push({ nome: "Cerejeiras", p: [-5.5, 3.6, 2], r: 3 }, { nome: "Cerejeiras", p: [5.5, 3.6, 0], r: 3 }); if (tem("momiji")) assuntos.push({ nome: "Bordos vermelhos", p: [-5.5, 3, 2], r: 3 }, { nome: "Bordos vermelhos", p: [5.5, 3, 0], r: 3 });
  const luz = (x, y, z, cor, f, d) => { const l = new THREE.PointLight(cor, f, d, 1.6); l.position.set(x, y, z); cena.add(l); };
  if (noite) { luz(0, 2.4, 0, 0xffb868, 14, 16); luz(SALAO.x, ALTO + 3.4, SALAO.z + 5, 0xffbf78, 26, 20); for (const z of [-8.5, -13.5, -18]) luz(0, degrau(z) + 2.2, z, 0xff9a50, 7, 9); const s = new THREE.SpotLight(0xffd7a0, 260, 40, .5, .7, 1.4); s.position.set(PAG.x - 4, ALTO - 1.2, PAG.z + 14); s.target.position.set(PAG.x, PAG.y + 8, PAG.z); cena.add(s, s.target); }
  const chochin = (x, y, z, r, h, m) => L.por(B.geoLanterna(r, h), m, B.matriz(x, y, z, 0, rnd(-.4, .4), 0), { sombra: false });
  const mCho = (t, f, ti) => new THREE.MeshBasicMaterial({ map: B.texLanterna(t, f, ti), color: new THREE.Color(1, 1, 1).multiplyScalar(noite ? 1.25 : 1) }), mPreto = B.mat(0x17130f, .7);
  if (noite && !feira) for (let i = 0; i < 9; i++) for (const s of [-1, 1]) chochin(s * 2.35, 2.2, 7 - i * 1.02, .17, .42, i ? L.cho ||= mCho("御神燈") : L.cho ||= mCho("御神燈"));
  if (feira) { // paredes de lanternas dos dois lados e barracas
    const ms = [["酉の市", "#fff0c8", "#1c1511"], ["商売繁盛", "#fff6e0", "#a81c18"], ["森写真機", "#ffe2a8", "#1c1511"], ["福", "#ffd9a0", "#b3261e"]].map(a => mCho(...a));
    for (const s of [-1, 1]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 15; i++) chochin(s * 3.55, 2.55 + j * .56, 8.4 - i * .72, .22, .5, ms[(i * 3 + j) % 4]); for (let i = 0; i < 5; i++) L.bloco(s * 3.78, 0, 8.6 - i * 2.7, .09, 4.9, .09, mPreto); for (let j = 0; j < 5; j++) L.bloco(s * 3.7, 2.5 + j * .56, 3.2, .05, .05, 10.8, mPreto); }
    const toldos = [["#d8342c", "#fff", "たこ焼き"], ["#2f6fb8", "#fff", "かき氷"], ["#e9a92c", "#3a1a10", "りんご飴"], ["#c8342b", "#ffe9a8", "熊手"]];
    toldos.forEach(([f, c, t], i) => { const s = i % 2 ? 1 : -1, x = s * 2.85, z = 6.4 - (i >> 1) * 4.4; L.bloco(x, 0, z, .9, .85, 2.3, B.mat(0x8a6a48, .8)); const mt = new THREE.MeshStandardMaterial({ map: B.letreiro([t], { w: 512, h: 96, fundo: f, cor: c }), side: THREE.DoubleSide, roughness: .8, emissive: 0xffffff, emissiveMap: B.letreiro([t], { w: 512, h: 96, fundo: f, cor: c }), emissiveIntensity: .5 }); L.por(new THREE.PlaneGeometry(2.6, .48), mt, B.matriz(x - s * .62, 2.12, z, 0, -s * Math.PI / 2, 0)); L.por(new THREE.BoxGeometry(1.5, .04, 2.6), B.mat(f, .8), B.matriz(x + s * .05, 2.42, z, 0, 0, s * .1)); for (const q of [-1, 1]) L.bloco(x - s * .55, 0, z + q * 1.2, .05, 2.4, .05, mPreto); const bul = B.aceso(0xffe2b0, 7); for (let k = 0; k < 4; k++) L.por(new THREE.SphereGeometry(.05, 8, 6), bul, B.matriz(x - s * .35, 1.95, z - .9 + k * .6)); luz(x - s * .6, 1.9, z, 0xffc888, 7, 7);
      const cores = [0xd8342c, 0xf0b030, 0xfff4e0, 0x5aa04a]; for (let k = 0; k < 22; k++) L.por(new THREE.SphereGeometry(.055, 8, 6), B.mat(cores[k % 4], .4), B.matriz(x + rnd(-.35, .35), .9, z + rnd(-1, 1))); });
    // kumade: ancinhos da sorte
    for (let i = 0; i < 6; i++) { const x = 3.2, z = 1.2 + i * .34, b = 1.35 + (i % 2) * .3; L.por(new THREE.CircleGeometry(.17, 18), M.ouro, B.matriz(x - .2, b, z, 0, -Math.PI / 2, 0)); L.por(new THREE.SphereGeometry(.07, 10, 8), M.vermelho, B.matriz(x - .24, b, z)); }
    assuntos.unshift({ nome: "Parede de lanternas", p: [-3.5, 3.4, 3], r: 2.2 }, { nome: "Parede de lanternas", p: [3.5, 3.4, 3], r: 2.2 }, { nome: "Barraca de feira", p: [-2.85, 1.6, 6.4], r: 1.1 }, { nome: "Barraca de feira", p: [2.85, 1.6, 2], r: 1.1 }); }
  if (ano) { const mb = new THREE.MeshStandardMaterial({ map: B.letreiro(["謹賀新年"], { w: 128, h: 640, fundo: "#fbf7ee", cor: "#a81c18", emPe: true, fonte: B.MINCHO, borda: "#a81c18" }), roughness: .85, side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const z = 7.5 - i * 2.2; L.bloco(s * 2.25, 0, z, .05, 3.2, .05, mPreto); L.por(new THREE.PlaneGeometry(.5, 2.3), mb, B.matriz(s * 2.5, 1.95, z)); }
    const bam = B.mat(0x5f8f3a, .6); for (const s of [-1, 1]) { for (let k = 0; k < 3; k++) L.cilindro(s * 2.05 + (k - 1) * .11, .3, -3.2, .055, .055, 1.15 + (k === 1) * .35, bam); L.cilindro(s * 2.05, 0, -3.2, .24, .24, .5, B.mat(0xc9b06a, .95)); }
    assuntos.unshift({ nome: "Bandeiras de Ano-Novo", p: [-2.5, 2, 3], r: 1.4 }, { nome: "Bandeiras de Ano-Novo", p: [2.5, 2, 3], r: 1.4 }); }

  // ---------- gente ----------
  const chao = (x, z) => solo(x, z), cheio = feira || ano;
  const povo = B.gente(cena, [{ pts: [[0, RUA], [0, -4], [0, -20], [0, -28]], n: cheio ? 30 : noite ? 5 : 9, larg: 1, vel: cheio ? .6 : .85 }, { pts: [[-2.6, -28.6], [8.4, -28.6]], n: cheio ? 12 : 5, larg: 1.6, vel: .7 }, { pts: [[-10.2, -23.1], [-3, -23], [0, -21.6]], n: 5, larg: .4, vel: .7 }, { pts: [[-34, RUA + 1.4], [34, RUA + 1.4]], n: 4, larg: .22 }, { pts: [[-40, RUA + 10.32], [40, RUA + 10.32]], n: 5, larg: .16 }], { chao, semente: 9, chuva: sit.tempo === "chuva", neve, quimonos: ano ? .7 : feira ? .35 : .15 });
  if (tem("sakura")) B.caindo(cena, "petala", { n: 700 }).claridade(noite ? .16 : 1); if (tem("momiji")) B.caindo(cena, "folha", { n: 200 }).claridade(noite ? .12 : 1); if (neve) B.caindo(cena, "neve", { n: 2600 }).claridade(noite ? .3 : 1); if (sit.tempo === "chuva") B.caindo(cena, "chuva", { n: 2600 }).claridade(noite ? .25 : .8);

  const obst = [[-2.2, -5.2, .2], [-2.55, -4.3, .64], [2.55, -4.3, .64], [6.2, -23.4, 1.45], [2.75, Z0 + .7, .25], [-2.75, Z0 + .7, .4], [-2.9, -21.4, .4], [2.9, -21.4, .4], [-12.7, -24.6, .7], [-7.7, -24.6, .7], [-3.1, 1.6, .45], [3.1, 1.6, .45], [-3.1, 5, .45], [3.1, 5, .45], ...[...lados.map(([x, , z], i) => [i % 3 ? x : x * 1.35, 0, z]), ...longe].map(([x, , z]) => [x, z, .6]), ...daRua];
  if (sit.acontecimento === "noiva") { // casal à frente do grande portão
    const nx = -.75, nz = -.2, b = solo(nx, nz); B.pessoa(cena, nx, b, nz, .12, { camisa: 0xfbfaf6, faixa: 0xf1ece0, cabelo: 0xfbfaf6 }, { quimono: true, braco: "solto" }); B.pessoa(cena, nx + .72, b, nz + .05, -.12, { camisa: 0x1b1b20, faixa: 0xd9d6cc, cabelo: 0x120f0d }, { quimono: true });
    B.pessoa(cena, nx - .15, b, nz - .8, .05, { camisa: 0xb5281f, faixa: 0xf2efe4, cabelo: 0x120f0d }, { quimono: true }); L.barra([nx - .35, b + .9, nz - .55], [nx + .1, b + 2.75, nz - .3], .018, M.escuro); const gs = B.mat(0xc22a1f, .65, 0, { side: THREE.DoubleSide }); L.por(new THREE.ConeGeometry(1.05, .42, 20, 1, true), gs, B.matriz(nx + .12, b + 2.62, nz - .28, .08, 0, -.12));
    obst.push([nx + .2, nz - .2, 1.1]); assuntos.unshift({ nome: "Casamento tradicional", p: [nx + .35, b + 1.3, nz], r: .95, unico: true, retrato: true }); }
  if (sit.acontecimento === "raposa") { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xc9692c, roughness: .95, flatShading: true }), mb = B.mat(0xf4ece0, .95), mp = B.mat(0x2a1a14, .9), b = (geo, mt, x, y, z, a, c, d, rx = 0) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); o.scale.set(a, c, d); o.rotation.x = rx; o.castShadow = true; g.add(o); return o; }, ico = new THREE.IcosahedronGeometry(1, 2);
    b(ico, m, 0, .36, 0, .11, .115, .26); b(ico, mb, 0, .32, .12, .09, .1, .12); const cab = new THREE.Group(); cab.position.set(0, .52, .27); g.add(cab); const c = (geo, mt, x, y, z, a, cc, d, rx = 0) => { const o = b(geo, mt, x, y, z, a, cc, d, rx); cab.add(o); return o; }; c(ico, m, 0, 0, 0, .085, .078, .09); c(new THREE.ConeGeometry(1, 1, 7), mb, 0, -.02, .12, .042, .15, .038, Math.PI / 2); c(ico, mp, 0, -.015, .195, .014, .014, .014); for (const s of [-1, 1]) { c(new THREE.ConeGeometry(1, 1, 4), m, s * .05, .095, -.01, .032, .1, .02); c(ico, mp, s * .036, .02, .072, .01, .012, .01); }
    for (const [x, z] of [[-.055, .17], [.055, .17], [-.055, -.17], [.055, -.17]]) b(new THREE.CylinderGeometry(.022, .018, .32, 6), mp, x, .16, z, 1, 1, 1); b(ico, m, 0, .33, -.42, .065, .07, .22, -.3); b(ico, mb, 0, .27, -.6, .045, .05, .08, -.3);
    const rx = 1.15, rz = -4.9; g.position.set(rx, solo(rx, rz), rz); g.rotation.y = -.7; cena.add(g); anim.push(t => { cab.rotation.y = Math.sin(t * .5) * .5; cab.rotation.x = Math.max(0, Math.sin(t * .23)) * .3; }); assuntos.unshift({ nome: "Raposa no santuário", p: [rx, solo(rx, rz) + .4, rz], r: .42, unico: true }); obst.push([rx, rz, .5]); }
  L.fechar();

  return {
    pronto: prontos.pronto(), ceu, ev: feira ? 5.6 : ceu.ev, inicio: { x: .4, z: RUA + 1.2, giro: .03 }, ponto: true, saida: R.saida, assuntos, espelhos: [], chao,
    posicionar(t) { povo.posicionar(t); for (const f of anim) f(t); },
    livre(x, z, r = .25) {
      if (z > RUA - 1.2) { if (z < RUA + .3 ? Math.abs(x) > 2 - r : Math.abs(x) > 15 || z > RUA + 2.45 - r) return false; return !daRua.some(([a, b, k]) => Math.hypot(x - a, z - b) < k + r * .5); }
      if (z < MIRANTE + .25 + r) return false;
      if (z > Z0) { if (Math.abs(x) > (feira ? 2.3 : 4.6) - r) return false; if (Math.abs(z + 2.4) < .4 && Math.abs(Math.abs(x) - 1.95) < .4 + r) return false; }
      else if (z > Z1 - .4) { if (Math.abs(x) > 1.6 - r) return false; }
      else if (x < -14 || x > 9.5 - r || (x < -3.4 + r && z < -25) || Math.abs(z - Z1 + .9) < .35 && Math.abs(Math.abs(x) - 1.35) < .3 + r) return false;
      return !obst.some(([a, b, k]) => Math.hypot(x - a, z - b) < k + r * .5);
    },
  };
}
