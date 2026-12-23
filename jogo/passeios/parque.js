// Parque do lago: ponte vermelha em arco, margem com cerejeiras ou bordos, lanternas de pedra e um pavilhão.
import * as THREE from "three";
import * as B from "./base.js";
import { gerador } from "../estoque.js";

const Y_AGUA = -.42;
// margem do lago: uma elipse torta à frente do jogador
const margem = (a) => 1 + .13 * Math.sin(a * 2 + .6) + .08 * Math.sin(a * 3 - 1);
const CX = 0, CZ = -21, RX = 17, RZ = 14;
const noLago = (x, z) => { const dx = (x - CX) / RX, dz = (z - CZ) / RZ; return Math.hypot(dx, dz) / margem(Math.atan2(dz, dx)); }; // < 1 = água
const PONTE = { z: -17, x0: -20, x1: 20, alto: 1.75, larg: 1.15 };

export function montar({ cena, renderer, sit }) {
  const acaso = gerador(41), rnd = (a, b) => a + acaso() * (b - a);
  const tem = (id) => sit.eventos.includes(id), neve = sit.tempo === "neve", est = sit.estacao;
  const ceu = B.ceuELuz(cena, renderer, { hora: sit.hora, tempo: sit.tempo, giro: sit.hora === "tarde" ? -38 : 72, alcance: 34, centro: [0, 0, -14], nevoa: .004 });
  const { noite } = ceu, L = B.criarLotes(cena), espera = [];

  // ---------- chão ----------
  const arco = (x) => { const t = Math.abs(x) / (PONTE.x1 - 1.5); return t >= 1 ? 0 : PONTE.alto * Math.pow(Math.cos(t * Math.PI / 2), 1.25); };
  const naPonte = (x, z) => Math.abs(z - PONTE.z) < PONTE.larg && Math.abs(x) < PONTE.x1 - 1.5;
  const solo = (x, z) => { const d = noLago(x, z); let y = -1.35 * THREE.MathUtils.smoothstep(1.06 - d, 0, .22); if (d > 1.5) y += Math.min(5, (d - 1.5) * 3.2) * THREE.MathUtils.smoothstep(-z, 22, 40); return y; };
  const caminho = (x, z) => { const d = noLago(x, z); return Math.max(1 - Math.abs((d - 1.24) * 15) / 1.7, Math.abs(x) < 1.7 && z > -5 ? 1 : 0, Math.abs(z - PONTE.z) < 1.3 && d > 1 && d < 1.3 ? 1 : 0); };
  const grama = neve ? ["#e9eff5", ["#ffffff", "#d5e0ea", "#f4f8fb"]] : est === 3 ? ["#8a7f55", ["#a3956a", "#6f6a42", "#b5a878"]] : est === 2 ? ["#77793f", ["#8f8a4a", "#5d6a33", "#a98f4a"]] : ["#5d7f3a", ["#74984a", "#466a2c", "#8aa856"]];
  const mChao = new THREE.MeshStandardMaterial({ map: B.chaoTex(grama[0], grama[1], rnd, { traco: neve ? 0 : 9 }), vertexColors: true, roughness: .95 });
  const terra = new THREE.Color(neve ? 0xdfe6ee : 0xffe2bd), branco = new THREE.Color(1, 1, 1), petala = new THREE.Color(1.9, 1.35, 1.75), folha = new THREE.Color(2.3, .9, .55);
  B.terreno(cena, mChao, [-60, 60, -62, 14], 200, 130, solo, 3.2, (x, z, c) => { c.copy(branco); if (tem("sakura")) c.lerp(petala, .3 + .3 * Math.sin(x * .9) * Math.sin(z * .7)); if (tem("momiji")) c.lerp(folha, .25 + .25 * Math.sin(x * .8 + 1) * Math.sin(z * .9)); if (noLago(x, z) < 1.03) c.multiplyScalar(.45); });
  const NOBRE = (x, z) => { const d = noLago(x, z); return d > 1.09 && (d < 1.12 || d > 1.36) && !(Math.abs(x) < 1.75 && z > -.5); };
  if (!neve) B.capim(cena, 9000, [-13, 13, -8, 5], solo, NOBRE, est === 3 ? ["#a3956a", "#8a7f55", "#b5a878"] : est === 2 ? ["#8f8a4a", "#77793f", "#a98f4a"] : ["#6f9845", "#5d7f3a", "#8aa856", "#4f7430"]);
  // caminho de saibro: malha própria, um pouco acima
  const mSaibro = new THREE.MeshStandardMaterial({ map: B.chaoTex(neve ? "#dbe2ea" : "#b9a888", neve ? ["#eef3f8", "#c9d3de"] : ["#cdbd9e", "#9c8b6c", "#d9ccb2"], rnd), roughness: .97 });
  { const p = [], uv = [], ix = [], N = 160; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; for (const k of [1.13, 1.35]) { const m = margem(a) * k, x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m; p.push(x, solo(x, z) + .018, z); uv.push(x / 2.4, z / 2.4); } if (i < N) { const b = i * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { ix.reverse(); g.setIndex(ix); g.computeVertexNormals(); } L.por(g, mSaibro);
    L.por(new THREE.PlaneGeometry(3.4, 14).rotateX(-Math.PI / 2), mSaibro, B.matriz(0, .012, 6.4), { metros: 2.4 }); }

  // ---------- pedras da margem ----------
  const mPedra = new THREE.MeshStandardMaterial({ map: B.chaoTex(neve ? "#b9c0c7" : "#77756e", ["#8d8a80", "#5b5a55", "#a09c90", "#6a7060"], rnd), roughness: .93, flatShading: true });
  for (let i = 0; i < 150; i++) { const a = rnd(0, 6.283), m = margem(a) * rnd(.985, 1.05), x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m; if (Math.abs(z - PONTE.z) < 1.5 && Math.abs(x) > 12) continue; const e = rnd(.16, .5); L.por(new THREE.IcosahedronGeometry(1, 1), mPedra, B.matriz(x, solo(x, z) + .1, z, rnd(0, 3), rnd(0, 6), 0, e * rnd(.8, 1.5), e * rnd(.5, .9), e), { metros: 1.2 }); }

  // ---------- ponte ----------
  const mVerm = B.mat(0xc2321f, .42), mVermE = B.mat(0x8f2417, .5), mTabua = new THREE.MeshStandardMaterial({ map: B.chaoTex("#8d6a4a", ["#a37c58", "#6e5038", "#b48c66"], rnd, { traco: 26 }), roughness: .8 }), mOuro = B.mat(0xcaa24a, .3, .9), mNeve = B.mat(0xf6f9fc, .9);
  { const n = 74, x0 = -PONTE.x1 + 1.5, passo = (PONTE.x1 - 1.5) * 2 / n;
    for (let i = 0; i < n; i++) { const xa = x0 + i * passo, xb = xa + passo, ya = arco(xa), yb = arco(xb), x = (xa + xb) / 2, y = (ya + yb) / 2, rz = Math.atan2(yb - ya, passo), c = Math.hypot(passo, yb - ya);
      L.por(new THREE.BoxGeometry(c * .94, .07, 2.5), mTabua, B.matriz(x, y - .02, PONTE.z, 0, 0, rz), { metros: 1.1 });
      for (const s of [-1, 1]) { const z = PONTE.z + s * 1.22; L.por(new THREE.BoxGeometry(c * 1.03, .3, .16), mVermE, B.matriz(x, y - .16, z, 0, 0, rz)); L.por(new THREE.BoxGeometry(c * 1.03, .09, .1), mVerm, B.matriz(x, y + .92, z, 0, 0, rz)); L.por(new THREE.BoxGeometry(c * 1.03, .05, .06), mVerm, B.matriz(x, y + .5, z, 0, 0, rz)); if (neve) L.por(new THREE.BoxGeometry(c * 1.03, .05, .12), mNeve, B.matriz(x, y + .99, z, 0, 0, rz)); }
      if (i % 6 === 0 || i === n - 1) for (const s of [-1, 1]) { const z = PONTE.z + s * 1.22; L.bloco(xa, ya - .3, z, .15, 1.42, .15, mVerm); L.por(new THREE.SphereGeometry(.085, 12, 9), mOuro, B.matriz(xa, ya + 1.2, z, 0, 0, 0, 1, 1.25, 1)); }
      if (i % 12 === 6) for (const s of [-1, 1]) L.cilindro(xa, -1.6, PONTE.z + s * .9, .13, .13, ya + 1.5, mVermE); }
  }
  // ---------- pavilhão na margem direita ----------
  const mEsc = B.mat(0x4a3324, .7), mTelha = new THREE.MeshStandardMaterial({ color: neve ? 0xf2f6fa : 0x4d5452, roughness: .8, side: THREE.DoubleSide });
  const PAV = { x: 12.6, z: -4.3 }, py = solo(PAV.x, PAV.z);
  L.bloco(PAV.x, py - .1, PAV.z, 3.8, .28, 3.8, mPedra, { metros: 1.5 }); for (const s of [-1, 1]) for (const t of [-1, 1]) L.bloco(PAV.x + s * 1.45, py + .18, PAV.z + t * 1.45, .15, 2.2, .15, mEsc);
  for (const t of [-1, 1]) { L.bloco(PAV.x, py + 2.3, PAV.z + t * 1.45, 3.3, .14, .12, mEsc); L.bloco(PAV.x + t * 1.45, py + 2.3, PAV.z, .12, .14, 3.3, mEsc); } L.bloco(PAV.x + 1.2, py + .55, PAV.z, .4, .06, 2.6, mEsc); L.bloco(PAV.x, py + .55, PAV.z - 1.2, 2.2, .06, .4, mEsc);
  L.por(B.telhado(4.9, 4.9, 1.35, { topo: .1, bico: .22 }), mTelha, B.matriz(PAV.x, py + 2.36, PAV.z));
  // ---------- lanternas de pedra, bancos ----------
  const mLuz = B.aceso(0xffcf87, noite ? 5 : 1.1); const luzes = [];
  const lanterna = (x, z, e = 1) => { const y = solo(x, z), p = (r0, r1, h, yy, lados = 6) => L.por(new THREE.CylinderGeometry(r0 * e, r1 * e, h * e, lados), mPedra, B.matriz(x, y + yy * e, z), { metros: 1 }); p(.26, .32, .16, .08); p(.09, .12, .85, .58, 10); p(.3, .16, .16, 1.06); L.bloco(x, y + 1.14 * e, z, .26 * e, .27 * e, .26 * e, mLuz); for (const s of [-1, 1]) for (const t of [-1, 1]) L.bloco(x + s * .14 * e, y + 1.14 * e, z + t * .14 * e, .06 * e, .28 * e, .06 * e, mPedra); p(.07, .42, .24, 1.53); p(.02, .1, .16, 1.72); if (neve) p(.06, .4, .1, 1.63); luzes.push([x, y + 1.3 * e, z]); };
  lanterna(-2.9, -3.4, 1.1); lanterna(3.4, -4.6); lanterna(-14.5, -6.4); lanterna(17.8, -14.6, 1.2); lanterna(-18.4, -15, 1.2);
  const BANCO = { x: 5.7, z: -3.7 }; for (const [x, z, g] of [[BANCO.x, BANCO.z, -.12], [-7.6, -4.6, .25]]) { const y = solo(x, z), m = B.matriz(x, y, z, 0, g, 0); for (let i = 0; i < 4; i++) L.por(new THREE.BoxGeometry(1.7, .035, .1), mTabua, m.clone().multiply(B.matriz(0, .43, -.18 + i * .12)), { metros: 1 }); for (const s of [-1, 1]) L.por(new THREE.BoxGeometry(.08, .42, .44), mPedra, m.clone().multiply(B.matriz(s * .65, .21, 0)), { metros: 1 }); }
  // cerca baixa de bambu à beira do lago
  const mBambu = B.mat(neve ? 0xc9c4ae : 0xa99a5c, .7); for (let a = .95; a < 2.2; a += .043) { const m = margem(a) * 1.115, x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m, m2 = margem(a + .043) * 1.115, x2 = CX + Math.cos(a + .043) * RX * m2, z2 = CZ + Math.sin(a + .043) * RZ * m2; const h = [x, solo(x, z) + .36, z], k = [x2, solo(x2, z2) + .36, z2]; L.barra([x, solo(x, z) - .1, z], h, .022, mBambu, { lados: 6 }); L.barra(h, k, .018, mBambu, { lados: 6 }); }

  // ---------- árvores ----------
  const beira = []; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283 + rnd(-.1, .1), m = margem(a) * rnd(1.42, 1.62), x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m; if ((Math.abs(x) < 4.2 && z > -8) || Math.hypot(x - PAV.x, z - PAV.z) < 4 || z > 5) continue; beira.push([x, solo(x, z), z, rnd(.95, 1.35)]); }
  beira.push([-5.4, solo(-5.4, -2.6), -2.6, 1.15, .4], [7.9, solo(7.9, -2.2), -2.2, 1.05, 2]);
  const folhaDe = neve ? "neve" : tem("sakura") ? "sakura" : tem("momiji") ? "momiji" : ["broto", "verde", sit.dia % 40 > 25 || est === 2 && sit.dia % 40 < 27 ? "verde" : "seca", null][est];
  B.arvores(cena, beira, { forma: tem("momiji") ? "bordo" : "sakura", folha: folhaDe, semente: 5, densidade: tem("sakura") ? 1.35 : neve ? .55 : 1, luzPropria: noite ? .015 : tem("sakura") ? .16 : .07, casca: 0x4b3b33 });
  const fundo = []; for (let i = 0; i < 46; i++) { const x = rnd(-46, 46), z = rnd(-60, -38); fundo.push([x, solo(x, z), z, rnd(1, 1.7)]); } for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, x = s * rnd(27, 46), z = rnd(-36, 6); fundo.push([x, solo(x, z), z, rnd(1, 1.5)]); }
  const mistura = tem("sakura") ? ["sakura", "broto", "pinho"] : tem("momiji") ? ["momiji", "seca", "pinho"] : neve ? ["neve", "neve", "pinho"] : est === 2 ? ["seca", "verde", "pinho"] : est === 3 ? [null, "seca", "pinho"] : ["verde", "broto", "pinho"];
  mistura.forEach((f, k) => B.arvores(cena, fundo.filter((_, i) => i % 3 === k), { forma: f === "pinho" ? "pinho" : f === "momiji" ? "bordo" : "alta", folha: f, semente: 11 + k, densidade: .8, moldes: 2, luzPropria: noite ? .01 : .06 }));
  B.arvores(cena, [[-9.6, solo(-9.6, -6.6), -6.6, 1, 1], [15.8, solo(15.8, -8.6), -8.6, 1.1, 3]], { forma: "pinho", folha: "pinho", semente: 21, moldes: 2, luzPropria: noite ? .01 : .05 });
  const cm = neve ? ["#dfe7ee", "#c7d2dc"] : tem("sakura") ? ["#e9c3cf", "#8aa35c", "#f0d3dc"] : tem("momiji") ? ["#a8452a", "#c4703a", "#6d6b3a"] : est === 3 ? ["#6f6550", "#5b5a45"] : ["#4d6b35", "#5f8040", "#3d5a30"];
  B.mata(cena, Array.from({ length: 60 }, () => [rnd(-85, 85), rnd(3, 6), rnd(-84, -64), rnd(5, 10)]), cm);
  B.predios(cena, Array.from({ length: 16 }, (_, i) => [-110 + i * 15 + rnd(-4, 4), rnd(-170, -120), rnd(12, 20), 14, rnd(24, 62)]), { noite, tarde: sit.hora === "tarde" });
  // arbustos podados
  B.mata(cena, Array.from({ length: 34 }, () => { const a = rnd(0, 6.283), m = margem(a) * 1.4, x = CX + Math.cos(a) * RX * m, z = CZ + Math.sin(a) * RZ * m; return [x, solo(x, z) + .1, z, rnd(.4, .8)]; }).filter(([x, , z]) => Math.abs(x) > 3 || z < -9), neve ? ["#f2f6fa"] : est === 3 ? ["#5d6b45", "#4d5b3a"] : ["#476b33", "#5a7d3c", "#c25a80"], 31);

  L.fechar();
  // ---------- água ----------
  const agua = B.espelho(cena, new THREE.PlaneGeometry(60, 50).rotateX(-Math.PI / 2).translate(CX, 0, CZ), Y_AGUA, { cor: noite ? 0x05090c : neve ? 0x2a3a40 : 0x1f3a30, ondas: sit.tempo === "chuva" ? .16 : .05, forca: 1.7, luz: ceu.fechado ? null : ceu.P.sol, dirSol: ceu.dir });
  // ---------- luzes de verdade: duas, só à noite ----------
  if (noite) for (const [x, y, z] of [luzes[0], luzes[1]]) { const l = new THREE.PointLight(0xffb868, 9, 14, 1.7); l.position.set(x, y + .1, z + .35); cena.add(l); }
  if (noite) { // spots de baixo para cima nas copas
    for (const [x, z, tx, tz] of [[-4.2, -4.4, -6.2, -2], [6.4, -4.8, 8.4, -1.6], [0, -33, 0, -40]]) { const s = new THREE.SpotLight(tem("sakura") ? 0xffd5de : 0xffe0ae, 60, 24, .8, .8, 1.5); s.position.set(x, solo(x, z) + .3, z); s.target.position.set(tx, 5, tz); cena.add(s, s.target); }
  }

  // ---------- gente ----------
  const chao = (x, z) => naPonte(x, z) ? arco(x) + .02 : solo(x, z);
  const volta = (a0, a1, k) => { const l = []; for (let i = 0; i <= 14; i++) { const a = a0 + (a1 - a0) * i / 14, m = margem(a) * k; l.push([CX + Math.cos(a) * RX * m, CZ + Math.sin(a) * RZ * m]); } return l; };
  const povo = B.gente(cena, [{ pts: [[-18, -17], [18, -17]], n: noite ? 4 : 7, larg: .7, vel: .7 }, { pts: volta(.25, 1.2, 1.24), n: 4, larg: .6, vel: .8 }, { pts: volta(1.95, 3.1, 1.24), n: 5, larg: .6, vel: .8 }, { pts: volta(3.6, 5.9, 1.24), n: 9, larg: .8 }], { chao, semente: 4, chuva: sit.tempo === "chuva", neve, quimonos: tem("sakura") ? .3 : 0 });
  const obst = [[PAV.x, PAV.z, 2], [BANCO.x, BANCO.z, .9], [-7.6, -4.6, .9], [-2.9, -3.4, .4], [3.4, -4.6, .4], [-5.4, -2.6, .4], [7.9, -2.2, .4]];
  // alguém parado para retrato: namorada(o) de casaco, na beira do lago
  const modelo = B.pessoa(cena, -1.35, solo(-1.35, -4.5), -4.5, .25, { camisa: tem("momiji") ? 0xe9dcc4 : 0xc8433a, calca: 0x2c3550, cabelo: 0x17110d }, { braco: sit.tempo === "chuva" ? "guarda" : "solto", guardaChuva: sit.tempo === "chuva" ? 0xd8b04a : null, cachecol: est === 3 ? 0x3d6a8a : null });
  obst.push([-1.35, -4.5, .45]);

  const anim = [], assuntos = [
    { nome: "Ponte vermelha", p: [0, 1.6, PONTE.z], r: 4.5 }, { nome: "Pessoa à beira do lago", p: [-1.35, 1.35, -4.5], r: .7, retrato: true }, { nome: "Lanterna de pedra", p: [-2.9, 1.2, -3.4], r: .8 }, { nome: "Lanterna de pedra", p: [3.4, 1.1, -4.6], r: .8 }, { nome: "Pavilhão", p: [PAV.x, py + 1.8, PAV.z], r: 2.3 },
  ];
  if (tem("sakura")) assuntos.push({ nome: "Cerejeiras", p: [-5.4, 4, -2.6], r: 2.4 }, { nome: "Cerejeiras", p: [7.9, 3.8, -2.2], r: 2.4 }, { nome: "Cerejeiras", p: [0, 5, -37], r: 6 });
  if (tem("momiji")) assuntos.push({ nome: "Bordos vermelhos", p: [-5.4, 3, -2.6], r: 2.4 }, { nome: "Bordos vermelhos", p: [7.9, 2.8, -2.2], r: 2.4 });
  if (tem("sakura")) B.caindo(cena, "petala", { n: 900 }).claridade(noite ? .16 : 1); if (tem("momiji")) B.caindo(cena, "folha", { n: 160 }).claridade(noite ? .12 : 1);
  if (neve) B.caindo(cena, "neve", { n: 2600 }).claridade(noite ? .3 : 1); if (sit.tempo === "chuva") B.caindo(cena, "chuva", { n: 2600 }).claridade(noite ? .25 : .8);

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
    ceu, ev: ceu.ev, inicio: { x: 0, z: 1.6, giro: 0 }, assuntos, espelhos: [agua], espera, chao,
    saida: [0, 0, 6.4],
    posicionar(t) { povo.posicionar(t); for (const f of anim) f(t); },
    livre(x, z, r = .25) {
      if (naPonte(x, z)) return Math.abs(z - PONTE.z) < PONTE.larg - r - .05;
      const d = noLago(x, z); if (d < 1.1 && !(Math.abs(z - PONTE.z) < PONTE.larg - .2 && d > .9)) return false;
      if (d > 1.75 && !(z > -6 && Math.abs(x) < 9) || z > 5.6 || Math.abs(x) > 27) return false;
      return !obst.some(([a, b, k]) => Math.hypot(x - a, z - b) < k + r);
    },
  };
}
