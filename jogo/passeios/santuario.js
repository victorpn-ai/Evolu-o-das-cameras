// Santuário Arakurayama Sengen, em Fujiyoshida: o grande portão, a escadaria (398 degraus de verdade, 28 aqui), o salão e o mirante,
// de onde se vê o pagode Chureito um pouco abaixo, a cidade no vale e o Monte Fuji.
import * as THREE from "three";
import * as B from "./base.js";
import { gerador } from "../estoque.js";

// O pátio de baixo (z > -6), a escada (de -6 a -20) e o pátio de cima. O pagode fica depois do mirante, na encosta que desce.
const Z0 = -6, Z1 = -19, ALTO = 4.2, DEG = 28;
const PAG = { x: 5.8, z: -49, y: -4.4 }, SALAO = { x: -10.2, z: -30.2 }, MIRANTE = -32.4;

export function montar({ cena, renderer, sit }) {
  const acaso = gerador(83), rnd = (a, b) => a + acaso() * (b - a);
  const tem = (id) => sit.eventos.includes(id), neve = sit.tempo === "neve", est = sit.estacao, feira = tem("tori"), ano = tem("anonovo");
  const ceu = B.ceuELuz(cena, renderer, { hora: sit.hora, tempo: sit.tempo, giro: sit.hora === "tarde" ? -62 : 118, alcance: 36, centro: [0, 2, -20], nevoa: .0028, mudar: ano ? { alto: 0x4f77b8, meio: 0xd9b39a, hor: 0xffd6a0, sol: 0xffc07a, alt: 14, f: 4.2 } : {} });
  const { noite } = ceu, L = B.criarLotes(cena);
  const rampa = (z) => ALTO * THREE.MathUtils.clamp((Z0 - z) / (Z0 - Z1), 0, 1);
  const degrau = (z) => { const k = (Z0 - z) / (Z0 - Z1) * DEG; return ALTO * THREE.MathUtils.clamp(Math.ceil(k), 0, DEG) / DEG; };
  // morro dos lados da escada; no alto, o pátio plano; atrás dele a encosta desce para o vale
  const solo = (x, z) => { const ax = Math.abs(x + (z < Z1 - 3 ? 2.5 : 0)), patio = z < Z1 ? 19 : 2.1; let y = rampa(z); if (ax > patio) y += Math.min(3.2, (ax - patio) * .42) * THREE.MathUtils.smoothstep(-z, -14, 2); if (z < MIRANTE - 1) { y -= Math.min(33, Math.pow(MIRANTE - 1 - z, 1.15) * .5); const p = Math.max(Math.abs(x - PAG.x), Math.abs(z - PAG.z)); y = THREE.MathUtils.lerp(PAG.y, y, THREE.MathUtils.smoothstep(p, 5, 9)); } return y + (ax > patio + 1 ? Math.sin(x * .7) * Math.cos(z * .6) * .18 : 0); };

  const grama = neve ? ["#e9eff5", ["#ffffff", "#d5e0ea", "#f4f8fb"]] : est === 3 ? ["#7b7250", ["#94875f", "#655e40"]] : ["#4f6b38", ["#64843f", "#3c552a", "#7a8f4e"]];
  const mChao = new THREE.MeshStandardMaterial({ map: B.chaoTex(grama[0], grama[1], rnd, { traco: neve ? 0 : 8 }), roughness: .96, vertexColors: true });
  const tinta = new THREE.Color(tem("sakura") ? 0xffd9e4 : 0xffffff).multiplyScalar(tem("sakura") ? 1.35 : 1), rubra = new THREE.Color(2.4, .95, .6);
  B.terreno(cena, mChao, [-70, 70, -110, 22], 150, 140, solo, 3, (x, z, c) => { c.copy(tinta); if (tem("momiji")) c.lerp(rubra, .3 + .3 * Math.sin(x * .8) * Math.sin(z * .9)); });
  const pedraTex = B.chaoTex(neve ? "#d5dbe2" : "#8f8b82", neve ? ["#eef2f6", "#b9c2cb"] : ["#a39e93", "#716e67", "#b4afa3", "#7d8272"], rnd);
  const mPedra = new THREE.MeshStandardMaterial({ map: pedraTex, roughness: .92 }), mPedraE = new THREE.MeshStandardMaterial({ map: pedraTex, color: 0xa9a59c, roughness: .92 });
  // lajes do pátio de baixo e de cima
  const lajes = (x0, x1, z0, z1, y) => { for (let x = x0; x < x1 - .1; x += 1.1) for (let z = z0; z < z1 - .1; z += .74) L.bloco(x + .55, y - .06 + rnd(-.006, .006), z + .37, 1.07, .1, .71, acaso() < .5 ? mPedra : mPedraE, { metros: 1.7, sombra: false }); };
  lajes(-1.65, 1.65, Z0, 9.2, 0); lajes(-1.65, 1.65, -28.4, Z1, ALTO); lajes(-3.4, 9.6, -28.5, -25.6, ALTO); lajes(-12.2, -3.4, -25.4, -23.3, ALTO);
  for (let i = 0; i < DEG; i++) { const z = Z0 - (i + .5) * (Z0 - Z1) / DEG; L.bloco(0, ALTO * i / DEG - .1, z, 3.7, ALTO / DEG + .1, (Z0 - Z1) / DEG + .05, i % 2 ? mPedra : mPedraE, { metros: 1.7 }); }
  for (const s of [-1, 1]) L.por(new THREE.BoxGeometry(.34, .5, Math.hypot(Z0 - Z1, ALTO) + .5), mPedra, B.matriz(s * 2, ALTO / 2 + .1, (Z0 + Z1) / 2, Math.atan2(ALTO, Z0 - Z1), 0, 0), { metros: 1.7 });

  // ---------- portões ----------
  const M = { vermelho: B.mat(0xd2401f, .45), preto: B.mat(0x1c1a1a, .5), escuro: B.mat(0x4a2c1e, .75), branco: B.mat(0xf1ece0, .9), ouro: B.mat(0xd0a548, .32, .9), telha: new THREE.MeshStandardMaterial({ color: neve ? 0xf3f7fb : 0x3c4448, roughness: .72, side: THREE.DoubleSide }), neve: B.mat(0xf6f9fc, .9) };
  B.torii(L, 0, 0, -2.4, 5.4, 0, M);
  B.torii(L, 0, ALTO, Z1 - .9, 3.75, 0, M); // o do alto da escada, que emoldura o Fuji

  // ---------- mirante: um tablado de madeira em degraus, com guarda-corpo ----------
  { const mTab = new THREE.MeshStandardMaterial({ map: B.chaoTex(neve ? "#e6ecf2" : "#9b7f5f", neve ? ["#fff", "#cfd9e3"] : ["#b09170", "#7c6349", "#c0a383"], rnd, { traco: 22 }), roughness: .85 }), mAco = B.mat(0x6b5a4a, .6, .3);
    for (let i = 0; i < 27; i++) L.bloco(3.1, ALTO - .06, -28.75 - i * .137, 13, .12, .125, mTab, { metros: 1.2 }); L.bloco(3.1, ALTO - 3.2, MIRANTE - .02, 13, 3.1, .3, mPedraE, { metros: 1.7 });
    for (const [a, b] of [[[-3.4, MIRANTE], [9.6, MIRANTE]], [[9.6, MIRANTE], [9.6, -28.7]]]) { for (const h of [.55, 1.05]) L.barra([a[0], ALTO + h, a[1]], [b[0], ALTO + h, b[1]], h > 1 ? .045 : .025, mAco); const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.6); for (let i = 0; i <= n; i++) L.cilindro(a[0] + (b[0] - a[0]) * i / n, ALTO, a[1] + (b[1] - a[1]) * i / n, .035, .035, 1.05, mAco); }
    // corrimão da escada e a placa com o nome dela
    for (const s of [-1, 1]) { L.barra([s * 1.72, .95, Z0 + .2], [s * 1.72, ALTO + .95, Z1], .03, mAco); for (let i = 0; i <= 7; i++) { const z = Z0 - i / 7 * (Z0 - Z1); L.cilindro(s * 1.72, rampa(z) - .1, z, .025, .025, 1.05, mAco); } }
    const mPl = new THREE.MeshStandardMaterial({ map: B.letreiro(["咲くや姫階段 三九八段"], { w: 128, h: 1024, fundo: "#c9a87c", cor: "#2a1a12", emPe: true, fonte: B.MINCHO }), roughness: .85 }); L.por(new THREE.BoxGeometry(.3, 2.3, .07), mPl, B.matriz(2.75, 1.45, Z0 + .7)); }

  // ---------- pagode de cinco andares ----------
  const py = PAG.y; L.bloco(PAG.x, py - 3, PAG.z, 7.4, 3.6, 7.4, mPedra, { metros: 1.7 });
  let y = py + .6;
  for (let k = 0; k < 5; k++) { const w = 4.5 - k * .42, h = 1.62 - k * .06;
    L.bloco(PAG.x, y, PAG.z, w - .5, h, w - .5, M.branco); for (let i = 0; i <= 3; i++) for (const s of [-1, 1]) { const o = (i / 3 - .5) * (w - .5); L.bloco(PAG.x + o, y, PAG.z + s * (w - .5) / 2, .16, h, .16, M.vermelho); L.bloco(PAG.x + s * (w - .5) / 2, y, PAG.z + o, .16, h, .16, M.vermelho); }
    for (const yy of [.32, h - .25]) L.bloco(PAG.x, y + yy, PAG.z, w - .4, .13, w - .4, M.vermelho);
    if (k) { L.bloco(PAG.x, y - .02, PAG.z, w + .35, .08, w + .35, M.vermelho); for (const s of [-1, 1]) { L.bloco(PAG.x, y + .4, PAG.z + s * (w + .3) / 2, w + .35, .05, .05, M.vermelho); L.bloco(PAG.x + s * (w + .3) / 2, y + .4, PAG.z, .05, .05, w + .35, M.vermelho); for (let i = 0; i <= 8; i++) { const o = (i / 8 - .5) * (w + .3); L.bloco(PAG.x + o, y, PAG.z + s * (w + .3) / 2, .04, .44, .04, M.vermelho); L.bloco(PAG.x + s * (w + .3) / 2, y, PAG.z + o, .04, .44, .04, M.vermelho); } } }
    for (const [f, dy] of [[.25, .02], [.7, .14], [1.15, .26]]) L.bloco(PAG.x, y + h + dy - .06, PAG.z, w - .4 + f, .1, w - .4 + f, k % 2 ? M.vermelho : M.escuro);
    L.por(B.telhado(w + 2.6, w + 2.6, .95, { topo: .5, bico: .3, passos: 8 }), M.telha, B.matriz(PAG.x, y + h + .2, PAG.z)); L.por(B.telhado(w + 2.5, w + 2.5, .3, { topo: .5, bico: .28, passos: 8 }), M.escuro, B.matriz(PAG.x, y + h + .12, PAG.z));
    y += h + .92; }
  L.cilindro(PAG.x, y - .5, PAG.z, .05, .09, 4, M.ouro); for (let i = 0; i < 9; i++) L.por(new THREE.TorusGeometry(.34 - i * .02, .035, 6, 18).rotateX(Math.PI / 2), M.ouro, B.matriz(PAG.x, y + .5 + i * .24, PAG.z)); L.por(new THREE.SphereGeometry(.12, 12, 9), M.ouro, B.matriz(PAG.x, y + 3.5, PAG.z));
  const topoPagode = y;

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
  const lados = []; for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, z = 10 - i * 1.3, x = s * rnd(5, 8.5); lados.push([x, solo(x, z), z, rnd(.9, 1.3)]); }
  const longe = []; for (let i = 0; i < 44; i++) { const s = i % 2 ? 1 : -1, z = rnd(-52, 12), x = s * rnd(18, 36) + (z < -22 ? s * 6 : 0); longe.push([x, solo(x, z), z, rnd(1.1, 1.9)]); }
  const perto = neve ? "neve" : tem("sakura") ? "sakura" : tem("momiji") ? "momiji" : ["broto", "verde", "verde", null][est], lp = noite ? .015 : .07;
  B.arvores(cena, lados.filter((_, i) => i % 3), { forma: tem("momiji") ? "bordo" : "sakura", folha: perto, semente: 6, luzPropria: tem("sakura") && !noite ? .16 : lp, densidade: neve ? .55 : 1.1 });
  B.arvores(cena, lados.filter((_, i) => i % 3 === 0).map(([x, , z, e]) => [x * 1.35, solo(x * 1.35, z), z, e * 1.2]), { forma: "alta", folha: neve ? "neve" : "verde", semente: 8, luzPropria: lp });
  B.arvores(cena, longe.filter((_, i) => i % 2), { forma: "alta", folha: neve ? "neve" : tem("momiji") ? "momiji" : est === 2 ? "seca" : "verde", semente: 14, luzPropria: lp, densidade: .8 });
  B.arvores(cena, longe.filter((_, i) => i % 2 === 0), { forma: "pinho", folha: "pinho", semente: 15, luzPropria: lp, moldes: 2 });
  B.arvores(cena, [[-15.5, -23, 1.2], [13.4, -25.5, 1.2], [12.5, -36.5, 1.1], [-7.5, -40, 1.1], [13.8, -46, 1.25], [-3.2, -50, 1.1], [14, -55, 1.2], [1, -58, 1.15], [-9, -57, 1.2]].map(([x, z, e]) => [x, solo(x, z), z, e]), { forma: tem("momiji") ? "bordo" : "sakura", folha: perto, semente: 23, moldes: 2, luzPropria: tem("sakura") && !noite ? .16 : lp, densidade: neve ? .55 : 1.2 });
  if (!neve) B.capim(cena, 5000, [-9, 9, -8, 8], solo, (x, z) => Math.abs(x) > 2.3, est === 3 ? ["#94875f", "#7b7250"] : ["#5d7f3a", "#4f6b38", "#7a8f4e"], { alto: .13 });
  // vale com a cidade de Fujiyoshida, montes e o Fuji
  { const o = new THREE.Mesh(new THREE.PlaneGeometry(1600, 800).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: neve ? 0xdfe6ee : est === 3 ? 0x77725c : est === 2 ? 0x7d7a55 : 0x66785a, roughness: 1 })); o.position.set(0, -31.2, -490); cena.add(o); }
  B.mata(cena, Array.from({ length: 90 }, (_, i) => { const x = rnd(-260, 260), z = i % 3 ? rnd(-480, -380) : rnd(-150, -95); return [x, i % 3 ? -34 : -40 + rnd(-3, 3), z, i % 3 ? rnd(14, 26) : rnd(8, 14)]; }), neve ? ["#dfe7ee", "#c7d2dc"] : tem("momiji") ? ["#8a4a2c", "#a86a38", "#5d6135"] : est === 3 ? ["#6b6650", "#565844"] : ["#4d6b45", "#5f7f52", "#3d5a3f"]);
  B.predios(cena, Array.from({ length: 260 }, (_, i) => [rnd(-230, 230), rnd(-380, -130), rnd(5, 11), rnd(5, 11), i % 14 ? rnd(3, 7) : rnd(9, 16)]), { noite, y: -31, tarde: sit.hora === "tarde" });
  if (!ceu.fechado) { const f = B.fuji(cena, -85, -900, 215, { neve: est === 1 ? .1 : .45, cor: noite ? 0x141a33 : sit.hora === "tarde" ? 0x6f6a93 : 0x5f7fae, topo: noite ? 0x59658f : sit.hora === "tarde" || ano ? 0xffd9c0 : 0xf4f8fc }); f.position.y -= 34; f.material.emissive = new THREE.Color(noite ? 0x1d1f3e : 0x9fb8d6); f.material.emissiveIntensity = noite ? 1 : .22; }

  // ---------- noite, feira e Ano-Novo ----------
  const anim = [], assuntos = [{ nome: "Portões vermelhos", p: [0, ALTO + 2.6, Z1 - .9], r: 2 }, { nome: "Grande portão", p: [0, 4.6, -2.4], r: 2.6 }, { nome: "Pagode", p: [PAG.x, PAG.y + 8, PAG.z], r: 5 }, { nome: "Salão do santuário", p: [SALAO.x, ALTO + 3, SALAO.z + 2], r: 4 }, { nome: "Cão-leão de pedra", p: [-2.55, 1.5, -4.3], r: .55 }, { nome: "Cão-leão de pedra", p: [2.55, 1.5, -4.3], r: .55 }, { nome: "Placas de desejos", p: [6.2, ALTO + 1.2, -23.4], r: 1.2 }];
  if (!ceu.fechado) assuntos.push({ nome: "Monte Fuji", p: [-85, 70, -900], r: 120, longe: true });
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
  const povo = B.gente(cena, [{ pts: [[0, 8], [0, -4], [0, -20], [0, -28]], n: cheio ? 30 : noite ? 5 : 9, larg: 1, vel: cheio ? .6 : .85 }, { pts: [[-2.6, -28.6], [8.4, -28.6]], n: cheio ? 12 : 5, larg: 1.6, vel: .7 }, { pts: [[-10.2, -24.4], [-3, -24.2], [0, -21]], n: 5, larg: .7, vel: .7 }], { chao, semente: 9, chuva: sit.tempo === "chuva", neve, quimonos: ano ? .7 : feira ? .35 : .15 });
  if (tem("sakura")) B.caindo(cena, "petala", { n: 700 }).claridade(noite ? .16 : 1); if (tem("momiji")) B.caindo(cena, "folha", { n: 200 }).claridade(noite ? .12 : 1); if (neve) B.caindo(cena, "neve", { n: 2600 }).claridade(noite ? .3 : 1); if (sit.tempo === "chuva") B.caindo(cena, "chuva", { n: 2600 }).claridade(noite ? .25 : .8);

  const obst = [[-2.55, -4.3, .5], [2.55, -4.3, .5], [6.2, -23.4, 1.2], [2.75, Z0 + .7, .25], [-2.9, -21.4, .4], [2.9, -21.4, .4], [-12.7, -24.6, .5], [-7.7, -24.6, .5]];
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
    ceu, ev: feira ? 5.6 : ceu.ev, inicio: { x: 0, z: 7.2, giro: 0 }, saida: [0, 0, 9.6], assuntos, espelhos: [], chao,
    posicionar(t) { povo.posicionar(t); for (const f of anim) f(t); },
    livre(x, z, r = .25) {
      if (z > 8.8 || z < MIRANTE + .25 + r) return false;
      if (z > Z0) { if (Math.abs(x) > (feira ? 2.3 : 4.6) - r) return false; if (Math.abs(z + 2.4) < .4 && Math.abs(Math.abs(x) - 1.95) < .4 + r) return false; }
      else if (z > Z1 - .4) { if (Math.abs(x) > 1.6 - r) return false; }
      else if (x < -14 || x > 9.5 - r || (x < -3.4 + r && z < -25) || Math.abs(z - Z1 + .9) < .35 && Math.abs(Math.abs(x) - 1.35) < .3 + r) return false;
      return !obst.some(([a, b, k]) => Math.hypot(x - a, z - b) < k + r * .5);
    },
  };
}
