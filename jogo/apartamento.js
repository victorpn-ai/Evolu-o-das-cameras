// O apartamento: um 1DK pequeno de prédio antigo no Japão. Entrada rebaixada (玄関), corredor com cozinha, banheiro de peça única
// (ユニットバス), sala com kotatsu e futon sobre tatame, e varanda. A estante e a mesa de trabalho entram pela casa.js.
//
//        x: XV ... XE ................ XD
//   ZF    [varanda][ estante | mesa    ]
//         [       ][ sala: kotatsu, TV ]
//   ZP              [futon]    vão ↓
//                    [banheiro][corredor e cozinha]
//   ZE                         [entrada, porta    ]
import * as THREE from "three";
import { LUGAR } from "./bancada3d.js";
import { mat, caixa, cano, torno, bola, cabo, placa, grupo, muro, pintar, madeira } from "./formas3d.js";

export const ZF = -.3;
const XE = -2.75, XD = 2.95, ZP = 3.25, TETO = 2.45, E = .1;   // E: espessura das paredes
const XC = 1.35, ZE = 6.6, ZG = 5.55, DEGRAU = .13;            // corredor começa em XC; ZG: onde o piso desce na entrada
const XB = -.45, ZB = 5.25;                                    // banheiro: de XB a XC, de ZP a ZB
const XV = -3.9, V0 = .15, V1 = 3.1;                           // varanda
const J0 = .5, J1 = 2.1, JH = 2.02;                            // porta de vidro da varanda
const VP = [1.62, 2.5], VB = [4.2, 4.95], VH = 2.02;           // vãos: sala/corredor (em x) e banheiro (em z)
const JP = `"Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif`;

const grao = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = Math.random() < .5 ? `rgba(90,70,45,${a})` : `rgba(255,255,255,${a * 1.6})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 2); } };
const rep = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

export function montarApartamento(cena) {
  const PAREDE = mat(0xffffff, .95, 0, { map: rep(pintar(512, 512, (g, w, h) => { g.fillStyle = "#e9e2d3"; g.fillRect(0, 0, w, h); grao(g, w, h, 9000, .05); })) });
  const PISO = mat(0xffffff, .42, 0, { map: madeira([26, 38, 37], [1, 1], 6) }), MADEIRA = mat(0xffffff, .5, 0, { map: madeira([27, 40, 40]) }), CLARA = mat(0xffffff, .55, 0, { map: madeira([33, 42, 62]) });
  const AZULEJO = mat(0xffffff, .22, 0, { map: rep(pintar(512, 512, (g, w, h) => { g.fillStyle = "#c9cdc6"; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = `hsl(90,8%,${90 + Math.random() * 5}%)`; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); } })) });
  const PEDRA = mat(0xffffff, .7, 0, { map: rep(pintar(512, 512, (g, w, h) => { g.fillStyle = "#77736b"; g.fillRect(0, 0, w, h); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = `hsl(35,6%,${43 + Math.random() * 9}%)`; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); } grao(g, w, h, 6000, .1); })) });
  const CONCRETO = mat(0x8f8c88, .95), BRANCO = mat(0xf1ede3, .55), LOUCA = mat(0xf7f6f2, .14), ESCURO = mat(0x222326, .6, .2), ACO = mat(0xbfc2c5, .3, .9), INOX = mat(0xd2d5d8, .24, .95), PRETO = mat(0x17181a, .35, .1), LATAO = mat(0xb08a45, .35, .85), VERMELHO = mat(0xb3322a, .55), LARANJA = mat(0xec8a1f, .6), VERDE = mat(0x3f7146, .65, 0, { side: THREE.DoubleSide });
  const VIDRO = mat(0x9fb6c8, .04, .2, { transparent: true, opacity: .1, depthWrite: false });
  const P = (x0, x1, z0, z1, y0 = 0, y1 = TETO, m = PAREDE) => muro(cena, x0, x1, y0, y1, z0, z1, m);

  // ---------- paredes, pisos e tetos ----------
  P(XE - E, XD + E, ZF - E, ZF); P(XD, XD + E, ZF, ZE + E, -DEGRAU);                                 // fundo e direita
  P(XE - E, XE, ZF, J0); P(XE - E, XE, J1, ZP + E); P(XE - E, XE, J0, J1, JH);                         // lado da varanda
  P(XE, VP[0], ZP, ZP + E); P(VP[1], XD, ZP, ZP + E); P(...VP, ZP, ZP + E, VH);                       // sala / corredor
  P(XC - E, XC, ZP + E, VB[0]); P(XC - E, XC, VB[1], ZE, -DEGRAU); P(XC - E, XC, ...VB, VH);           // corredor / banheiro
  P(XC - E, XD, ZE, ZE + E, -DEGRAU); P(XB - E, XB, ZP + E, ZB + E); P(XB, XC - E, ZB, ZB + E);
  muro(cena, XE, XD, -.06, 0, ZF, ZP + E, PISO, 2.4); muro(cena, XC, XD, -.06, 0, ZP + E, ZG, PISO, 2.4); caixa(cena, XD - XC, DEGRAU + .01, .05, (XC + XD) / 2, -DEGRAU, ZG, MADEIRA, .004);
  muro(cena, XC, XD, -DEGRAU - .06, -DEGRAU, ZG, ZE, PEDRA, .8);
  const TETOM = mat(0xf0ebdf, 1); muro(cena, XE, XD, TETO, TETO + .05, ZF, ZP + E, TETOM); muro(cena, XB - E, XD, TETO, TETO + .05, ZP + E, ZE, TETOM);
  // rodapés e moldura do teto da sala
  for (const [h, y] of [[.07, 0], [.04, TETO - .04]]) { caixa(cena, XD - XE, h, .014, (XE + XD) / 2, y, ZF + .007, MADEIRA, 0); caixa(cena, .014, h, ZP - ZF, XD - .007, y, (ZF + ZP) / 2, MADEIRA, 0); const w = (y ? XD : VP[0]) - XE; caixa(cena, w, h, .014, XE + w / 2, y, ZP - .007, MADEIRA, 0); }
  // batentes
  const batenteX = (x0, x1, z, h) => { for (const x of [x0, x1]) caixa(cena, .05, h, E + .04, x, 0, z, MADEIRA, .003); caixa(cena, x1 - x0 + .1, .05, E + .04, (x0 + x1) / 2, h, z, MADEIRA, .003); };
  batenteX(...VP, ZP + E / 2, VH); for (const z of VB) caixa(cena, E + .04, VH, .05, XC - E / 2, 0, z, BRANCO, .003); caixa(cena, E + .04, .05, VB[1] - VB[0] + .1, XC - E / 2, VH, (VB[0] + VB[1]) / 2, BRANCO, .003);

  // ---------- varanda ----------
  muro(cena, XV - .06, XE - E, -.2, -.06, V0, V1, CONCRETO); muro(cena, XV - .06, XE - E, TETO, TETO + .12, V0, V1, CONCRETO); for (const z of [V0 - .06, V1]) muro(cena, XV - .06, XE - E, -.2, TETO, z, z + .06, mat(0xcfc9bd, .95));
  caixa(cena, .07, .05, V1 - V0, XV, 1.02, (V0 + V1) / 2, ACO, .012); caixa(cena, .04, .04, V1 - V0, XV, .02, (V0 + V1) / 2, ACO, .004); for (let z = V0 + .06; z < V1; z += .105) caixa(cena, .016, .98, .016, XV, .05, z, ACO, 0);
  caixa(cena, .05, .05, J1 - J0, XE - E / 2, 0, (J0 + J1) / 2, ACO, .003); caixa(cena, .08, .05, J1 - J0, XE - E / 2, JH - .04, (J0 + J1) / 2, ACO, .003); for (const z of [J0 + .02, J1 - .02]) caixa(cena, .08, JH, .04, XE - E / 2, 0, z, ACO, .003);
  const folha = (x, z) => { for (const d of [-.39, .39]) caixa(cena, .028, JH - .08, .045, x, .04, z + d, ACO, .003); for (const y of [.04, JH - .1]) caixa(cena, .028, .06, .8, x, y, z, ACO, .003); const v = placa(cena, .74, JH - .16, x, JH / 2, z, VIDRO); v.rotation.y = Math.PI / 2; v.receiveShadow = false; };
  folha(XE - .035, J1 - .43); folha(XE - .068, J1 - .47); // as duas folhas corridas para o mesmo lado: a passagem fica aberta
  // cortinas franzidas, abertas
  const varao = cano(cena, .011, .011, 2.3, XE + .09, 0, (J0 + J1) / 2, ACO); varao.rotation.x = Math.PI / 2; varao.position.y = 2.16;
  for (const [z, L] of [[J0 - .16, .4], [J1 + .16, .46]]) { const geo = new THREE.PlaneGeometry(L, 2.06, 60, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / L + .5) * Math.PI * 14) * .024); geo.computeVertexNormals(); const c = new THREE.Mesh(geo, mat(0x7d8f86, 1, 0, { side: THREE.DoubleSide })); c.rotation.y = Math.PI / 2; c.position.set(XE + .09, 1.11, z); c.castShadow = c.receiveShadow = true; cena.add(c); }
  // varal com roupa, condensadora do ar, vasos e chinelos
  for (const x of [-3.5, -3.3]) { const v = cano(cena, .013, .013, V1 - V0, x, 0, (V0 + V1) / 2, INOX); v.rotation.x = Math.PI / 2; v.position.y = 2.1; }
  const pano = (z, w, h, cor, x = -3.5) => { const geo = new THREE.PlaneGeometry(w, h, 16, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 26 + z * 9) * .012 * (p.getY(i) < 0 ? 1.6 : .5)); geo.computeVertexNormals(); const o = new THREE.Mesh(geo, mat(cor, 1, 0, { side: THREE.DoubleSide })); o.rotation.y = Math.PI / 2; o.position.set(x, 2.1 - h / 2, z); cena.add(o); for (const d of [-w * .36, w * .36]) caixa(cena, .012, .05, .014, x, 2.08, z + d, VERMELHO, .003); };
  pano(2.42, .34, .62, 0xe8e4da); pano(2.82, .3, .5, 0x5f7fa3, -3.3);
  const cond = grupo(cena, -3.32, -.06, V1 - .22, Math.PI); caixa(cond, .72, .54, .27, 0, .05, 0, BRANCO, .02); for (const x of [-.25, .25]) caixa(cond, .06, .05, .27, x, 0, 0, ESCURO, 0); for (let i = 1; i < 6; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(i * .04, .004, 6, 36), ESCURO); a.position.set(-.12, .32, .14); cond.add(a); }
  const folhas = (pai, y, n, esc, r0 = .018) => { const fg = new THREE.PlaneGeometry(.055, .16, 4, 8), fp = fg.attributes.position; for (let i = 0; i < fp.count; i++) { const v = (fp.getY(i) + .08) / .16; fp.setX(i, fp.getX(i) * Math.sin(Math.PI * Math.min(1, v * .93 + .07)) ** .8); fp.setZ(i, -v * v * .07 + Math.abs(fp.getX(i)) * .35); fp.setY(i, v * .16); } fg.computeVertexNormals(); for (let i = 0; i < n; i++) { const a = i * 2.4, f = new THREE.Mesh(fg, VERDE); f.position.set(Math.cos(a) * r0, y + i * .004 * esc, Math.sin(a) * r0); f.rotation.set(0, Math.PI / 2 - a, 0); f.rotateX(1.05 - i * .055); f.scale.setScalar((.9 + (i % 4) * .15) * esc); f.castShadow = true; pai.add(f); } };
  const BARRO = mat(0xb8674a, .85), vaso = (x, y, z, e, n = 15) => { const v = grupo(cena, x, y, z); torno(v, [[0, 0], [.05 * e, 0], [.068 * e, .1 * e], [.072 * e, .11 * e], [.064 * e, .11 * e], [.06 * e, .09 * e], [0, .088 * e]], 0, 0, 0, BARRO); folhas(v, .09 * e, n, e, .018 * e); };
  vaso(-3.7, -.06, .36, 1.7); vaso(-3.42, -.06, .3, 1.25);

  // ---------- sala: futon sobre um tablado de tatame ----------
  const tatame = mat(0xffffff, .9, 0, { map: rep(pintar(512, 512, (g, w, h) => { g.fillStyle = "#b9b47c"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) { g.fillStyle = `rgba(${y % 8 ? "86,82,40" : "236,232,176"},.3)`; g.fillRect(0, y, w, 2); } grao(g, w, h, 7000, .09); })) });
  const FX0 = XE + .01, FX1 = -.66, FZ0 = 2.18; caixa(cena, FX1 - FX0, .2, ZP - FZ0 - .01, (FX0 + FX1) / 2, 0, (FZ0 + ZP) / 2, CLARA, .006); muro(cena, FX0 + .03, FX1 - .03, .2, .215, FZ0 + .03, ZP - .03, tatame, .5);
  const XM = (FX0 + FX1) / 2, FITA = mat(0x2f4a3a, .9); for (const z of [FZ0 + .05, ZP - .05]) caixa(cena, FX1 - FX0 - .06, .003, .035, XM, .215, z, FITA, 0); caixa(cena, .05, .003, ZP - FZ0 - .06, XM + .02, .215, (FZ0 + ZP) / 2, FITA, 0);
  const fz = (FZ0 + ZP) / 2 + .01; caixa(cena, 1.96, .1, .92, XM, .215, fz, mat(0xf3efe6, 1), .045); caixa(cena, 1.34, .1, .98, XM + .29, .285, fz, mat(0x3d5876, 1), .046); caixa(cena, .22, .105, .985, XM - .4, .288, fz, mat(0xeae5d8, 1), .046); const tr = caixa(cena, .3, .1, .5, XM - .77, .31, fz, mat(0xd9cfb8, 1), .046); tr.rotation.z = -.08;
  caixa(cena, .2, .035, .15, XM + .62, .385, fz - .2, mat(0x7c2f35, .8), .003); // livro largado na coberta

  // kotatsu: tampo, coberta que cai até o chão, almofadas e o que está em cima
  const KX = .3, KZ = 1.72, kot = grupo(cena, KX, 0, KZ), coberta = pintar(512, 512, (g, w, h) => { g.fillStyle = "#8e3f38"; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.strokeStyle = (x + y) % 2 ? "#e6c98f" : "#c98f62"; g.lineWidth = 4; for (const r of [28, 18, 8]) { g.beginPath(); g.arc(x * 64 + 32, y * 64 + 44, r, Math.PI, 0); g.stroke(); } } });
  { const geo = new THREE.PlaneGeometry(1.36, 1.36, 56, 56).rotateX(-Math.PI / 2), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), m = Math.max(Math.abs(x), Math.abs(z)), q = Math.max(0, m - .4) / .28, ang = Math.atan2(z, x); p.setY(i, .37 * (1 - q * q * (3 - 2 * q)) + .012 + (q > .05 ? Math.sin(ang * 22) * .014 * q * (1.2 - q) * 2.4 : 0)); } geo.computeVertexNormals(); const o = new THREE.Mesh(geo, mat(0xffffff, 1, 0, { map: coberta })); o.castShadow = o.receiveShadow = true; kot.add(o); }
  caixa(kot, .84, .035, .84, 0, .385, 0, MADEIRA, .01);
  caixa(cena, 1.9, .008, 1.72, KX, 0, KZ, mat(0xb9ab92, 1), .003);
  for (const [x, z, r, c] of [[-.82, .02, .05, 0x3f5f56], [.82, -.05, -.08, 0x3f5f56], [0, -.78, .03, 0xb98a3c]]) { const a = caixa(kot, .46, .075, .46, x, .01, z, mat(c, 1), .037); a.rotation.y = r; }
  const tj = grupo(kot, .2, .42, .16); torno(tj, [[0, 0], [.05, 0], [.095, .04], [.1, .048], [.092, .046], [.046, .008], [0, .006]], 0, 0, 0, MADEIRA); for (const [x, y, z] of [[-.035, .035, .02], [.035, .035, .025], [0, .035, -.04], [.003, .078, .002]]) { const m = bola(tj, .031, x, y, z, LARANJA); m.scale.y = .82; cano(tj, .004, .004, .004, x, y + .0245, z, VERDE, 6); } // mexericas
  for (const [x, z] of [[-.22, .22], [-.05, -.24]]) { const c = grupo(kot, x, .42, z); torno(c, [[0, 0], [.022, 0], [.03, .012], [.032, .06], [.029, .06], [.027, .013], [0, .01]], 0, 0, 0, mat(0x5a6f78, .35)); cano(c, .0275, .0275, .001, 0, .047, 0, mat(0x7c8432, .15)).castShadow = false; }
  const rev = caixa(kot, .21, .008, .28, -.2, .42, -.08, mat(0xffffff, .5, 0, { map: pintar(420, 560, (g, w, h) => { g.fillStyle = "#e8c23a"; g.fillRect(0, 0, w, h); g.fillStyle = "#1c1a16"; g.font = `900 84px ${JP}`; g.fillText("写真生活", 26, 104); g.fillRect(90, 220, 240, 150); g.fillRect(170, 180, 80, 50); g.fillStyle = "#8d9299"; g.beginPath(); g.arc(210, 298, 62, 0, 7); g.fill(); g.fillStyle = "#18243a"; g.beginPath(); g.arc(210, 298, 42, 0, 7); g.fill(); g.fillStyle = "#b3322a"; g.font = `700 38px ${JP}`; g.fillText("特集 中古カメラ", 60, 470); }) }), .001); rev.rotation.y = .3;
  caixa(kot, .045, .016, .16, .29, .42, -.2, PRETO, .006).rotation.y = -.5;

  // televisão num móvel baixo, com videogame
  const tv = grupo(cena, .03, 0, ZP - .19, Math.PI); caixa(tv, 1.2, .3, .32, 0, .04, 0, CLARA, .005); caixa(tv, 1.1, .04, .28, 0, 0, 0, ESCURO, 0); for (const x of [-.4, .4]) { caixa(tv, .37, .25, .012, x, .065, .16, MADEIRA, .003); cano(tv, .009, .009, .016, x * .66, .18, .172, LATAO, 14).rotation.x = Math.PI / 2; } caixa(tv, .38, .012, .28, 0, .19, .02, CLARA, 0); placa(tv, .38, .25, 0, .19, .161, PRETO); caixa(tv, .26, .05, .2, 0, .07, .07, mat(0xd6d4ce, .5), .008); caixa(tv, .24, .055, .18, 0, .2, .08, PRETO, .006);
  caixa(tv, .28, .015, .16, 0, .34, 0, PRETO, .005); caixa(tv, .05, .07, .03, 0, .35, -.02, PRETO, .004); caixa(tv, .78, .46, .035, 0, .4, 0, PRETO, .008);
  placa(tv, .745, .42, 0, .632, .0185, new THREE.MeshBasicMaterial({ map: pintar(960, 540, (g, w, h) => { // programa de viagem de trem
    const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, "#5da7dc"); c.addColorStop(.6, "#d8ecf2"); g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = "#6f8fb0"; g.beginPath(); g.moveTo(260, 330); g.lineTo(500, 110); g.lineTo(560, 110); g.lineTo(830, 330); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(500, 110); g.lineTo(560, 110); g.lineTo(610, 160); g.lineTo(560, 148); g.lineTo(528, 172); g.lineTo(492, 146); g.lineTo(450, 157); g.fill(); g.fillStyle = "#6fa04a"; g.fillRect(0, 325, w, 215); g.fillStyle = "#d8b83a"; for (let i = 0; i < 260; i++) g.fillRect(Math.random() * w, 400 + Math.random() * 140, 7, 5);
    g.fillStyle = "#e9e4d6"; g.fillRect(120, 300, 560, 74); g.fillStyle = "#c2442e"; g.fillRect(120, 342, 560, 18); g.fillStyle = "#24405a"; for (let i = 0; i < 12; i++) g.fillRect(138 + i * 45, 312, 32, 24); g.fillStyle = "rgba(20,24,40,.78)"; g.fillRect(40, 440, 640, 66); g.fillStyle = "#fff"; g.font = `700 40px ${JP}`; g.fillText("冬のローカル線 ひとり旅", 62, 487); g.font = "700 34px system-ui"; g.fillText("20:48", 838, 52); }) }));
  // ganchos com a bolsa de câmera e varal de fotos
  const gan = grupo(cena, .95, 1.72, ZP - .005, Math.PI); caixa(gan, .5, .08, .022, 0, 0, .011, MADEIRA, .005); for (let i = 0; i < 3; i++) cabo(gan, [[-.16 + i * .16, .05, .02], [-.16 + i * .16, .04, .06], [-.16 + i * .16, .01, .07], [-.16 + i * .16, .015, .095]], .005, ACO, 14);
  const bol = grupo(gan, 0, -.52, .11); caixa(bol, .26, .18, .11, 0, 0, 0, mat(0x5c5236, .95), .022); caixa(bol, .27, .1, .118, 0, .09, .002, mat(0x6b5f3f, .95), .02); caixa(bol, .03, .05, .01, 0, .075, .062, mat(0x4a2d1a, .7), .003); cabo(bol, [[-.12, .17, 0], [-.07, .4, -.03], [0, .53, -.04], [.07, .4, -.03], [.12, .17, 0]], .008, mat(0x3a3324, .95));
  const foto = (tipo) => pintar(420, 300, (g, w, h) => {
    const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, tipo === 1 ? "#d9d9d6" : "#8f8f8d"); c.addColorStop(1, "#f0efec"); g.fillStyle = c; g.fillRect(0, 0, w, h);
    if (tipo === 0) { g.fillStyle = "#f7f7f4"; g.beginPath(); g.arc(300, 85, 34, 0, 7); g.fill(); for (const [x, a, k] of [[210, 170, "#6d6d6b"], [90, 120, "#4d4d4c"], [360, 110, "#3d3d3c"]]) { g.fillStyle = k; g.beginPath(); g.moveTo(x - a * 1.7, h); g.lineTo(x, h - a); g.lineTo(x + a * 1.7, h); g.fill(); } }
    else if (tipo === 1) { g.fillStyle = "#3b3b3a"; g.beginPath(); g.moveTo(0, h); g.lineTo(185, 130); g.lineTo(235, 130); g.lineTo(w, h); g.fill(); g.fillStyle = "#1d1d1d"; g.fillRect(0, 20, 95, 260); g.fillRect(325, 0, 95, 280); g.fillRect(200, 122, 9, 40); g.beginPath(); g.arc(204, 116, 7, 0, 7); g.fill(); g.strokeStyle = "#222"; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(90, 40 + i * 9); g.quadraticCurveTo(210, 74 + i * 9, 330, 30 + i * 9); g.stroke(); } }
    else if (tipo === 2) { g.fillStyle = "#2a2a2a"; g.fillRect(0, 205, w, 95); g.fillStyle = "#575756"; g.fillRect(60, 95, 300, 115); g.fillStyle = "#e9e9e4"; for (let i = 0; i < 5; i++) g.fillRect(80 + i * 55, 118, 40, 38); g.fillStyle = "#111"; for (const x of [115, 305]) { g.beginPath(); g.arc(x, 212, 17, 0, 7); g.fill(); } }
    else { g.fillStyle = "#333"; g.fillRect(0, 230, w, 70); g.fillStyle = "#222"; for (const x of [110, 290]) g.fillRect(x, 70, 20, 190); g.fillRect(70, 62, 280, 18); g.fillRect(92, 104, 236, 12); }
  });
  const FOTOS = [0, 1, 2, 3].map(t => mat(0xffffff, .5, 0, { map: foto(t) }));
  { const g = grupo(cena, -1.55, 1.62, ZP - .012, Math.PI), y = (x) => -.09 * (1 - (x / .85) ** 2); cabo(g, [-.85, -.4, 0, .4, .85].map(x => [x, y(x), 0]), .002, ESCURO, 30); for (let i = 0; i < 6; i++) { const x = -.7 + i * .28; const f = grupo(g, x, y(x) - .16, .006); f.rotation.z = Math.sin(i * 2.3) * .05; placa(f, .2, .15, 0, .07, 0, BRANCO); placa(f, .18, .13, 0, .07, .001, FOTOS[i % 4]); caixa(f, .01, .035, .012, 0, .135, 0, CLARA, .002); } }
  // estante de livros baixa, com planta, daruma e gato da sorte
  const bx = grupo(cena, XD - .16, 0, 1.55, -Math.PI / 2); for (const x of [-.45, .45]) caixa(bx, .022, .78, .28, x, 0, 0, MADEIRA, .003); for (const y of [.04, .4, .77]) caixa(bx, .92, .022, .28, 0, y, 0, MADEIRA, .003); placa(bx, .9, .74, 0, .4, -.136, mat(0x4d3826, .9));
  const LOMBADAS = [0x8c2f2a, 0x2d4a63, 0xd8cfb8, 0x39583f, 0xc0862c, 0x26272b, 0xb9b2a2, 0x6b3d55].map(c => mat(c, .8)), OURO = mat(0xe9dfc4, .7); for (const y of [.062, .422]) for (let x = -.42, i = 0; x < (y < .1 ? .4 : .16); i++) { const l = .016 + (i * 7 % 5) * .005, h = .2 + (i * 5 % 7) * .014; const liv = caixa(bx, l, h, .19, x + l / 2, y, .01, LOMBADAS[(i * 3 + (y > .1)) % 8], .002); caixa(liv, l * .6, .012, .002, 0, h * .24, .096, OURO, 0); x += l + .002; }
  const FILME = [mat(0xe2b33a, .7), mat(0x3e7a4d, .7)]; for (let i = 0; i < 3; i++) caixa(bx, .13, .055, .13, .31 - (i % 2) * .008, .422 + i * .056, .02, FILME[i % 2], .004);
  vaso(XD - .16, .792, 1.28, 1); 
  const dar = grupo(bx, .02, .792, 0); torno(dar, [[0, 0], [.04, .003], [.055, .03], [.055, .06], [.045, .09], [.025, .108], [0, .113]], 0, 0, 0, VERMELHO); const rosto = bola(dar, .036, 0, .067, .027, mat(0xefdcc0, .7)); rosto.scale.set(1, .85, .8); for (const s of [-1, 1]) { const o = bola(dar, .0105, s * .014, .072, .052, LOUCA); o.scale.z = .5; if (s < 0) bola(dar, .0045, s * .014, .072, .057, PRETO); cabo(dar, [[s * .005, .088, .05], [s * .018, .092, .048], [s * .028, .085, .042]], .0024, PRETO, 8); } // um olho só: o desejo ainda não se realizou
  const gato = grupo(bx, .27, .792, .01); torno(gato, [[0, 0], [.045, 0], [.052, .03], [.044, .075], [.026, .09], [0, .095]], 0, 0, 0, LOUCA); bola(gato, .038, 0, .115, .004, LOUCA); for (const s of [-1, 1]) { const o = cano(gato, .0005, .014, .025, s * .023, .14, .002, LOUCA, 4); o.rotation.z = -s * .25; bola(gato, .0038, s * .013, .12, .039, PRETO); } cabo(gato, [[.036, .06, .012], [.052, .1, .018], [.049, .145, .02]], .011, LOUCA, 10); const col = new THREE.Mesh(new THREE.TorusGeometry(.027, .005, 8, 24), VERMELHO); col.position.set(0, .088, .002); col.rotation.x = Math.PI / 2; gato.add(col); bola(gato, .008, 0, .083, .031, LATAO); cano(gato, .017, .017, .004, -.012, .045, .046, LATAO, 20).rotation.x = Math.PI / 2;
  const quadro = (pai, x, y, z, tipo, l = .42) => { const q = grupo(pai, x, y, z); caixa(q, l, l * .76, .02, 0, 0, .01, ESCURO, .003); placa(q, l - .03, l * .76 - .03, 0, l * .38, .0206, BRANCO); placa(q, l * .7, l * .5, 0, l * .38, .0212, FOTOS[tipo]); };
  quadro(bx, -.24, 1.24, -.155, 0); quadro(bx, .24, 1.24, -.155, 1); quadro(cena, -2.05, 1.42, ZF, 2, .5);
  // relógio de parede e calendário
  const rel = grupo(cena, XD - .005, 1.86, 2.62, -Math.PI / 2); const ar0 = cano(rel, .14, .14, .03, 0, -.015, .015, MADEIRA, 48); ar0.rotation.x = Math.PI / 2; const mos = new THREE.Mesh(new THREE.CircleGeometry(.124, 48), mat(0xffffff, .4, 0, { map: pintar(512, 512, (g) => { g.fillStyle = "#f7f3e6"; g.fillRect(0, 0, 512, 512); g.translate(256, 256); g.fillStyle = "#222"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "600 52px system-ui"; for (let i = 1; i <= 12; i++) g.fillText(i, Math.sin(i * Math.PI / 6) * 196, -Math.cos(i * Math.PI / 6) * 196); g.lineCap = "round"; for (const [a, l, w] of [[8.8 / 12, 105, 15], [48 / 60, 160, 9]]) { g.lineWidth = w; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(a * 6.283) * l, -Math.cos(a * 6.283) * l); g.stroke(); } }) })); mos.position.z = .031; rel.add(mos);
  const cal = grupo(cena, XD - .004, 1.15, 2.62, -Math.PI / 2); placa(cal, .3, .42, 0, .2, .002, mat(0xffffff, .8, 0, { map: pintar(480, 672, (g, w, h) => { g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, w, h); const c = g.createLinearGradient(0, 0, 0, 290); c.addColorStop(0, "#27406e"); c.addColorStop(1, "#e59a86"); g.fillStyle = c; g.fillRect(0, 0, w, 290); g.fillStyle = "#51608f"; g.beginPath(); g.moveTo(30, 290); g.lineTo(215, 110); g.lineTo(262, 110); g.lineTo(450, 290); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(215, 110); g.lineTo(262, 110); g.lineTo(296, 142); g.lineTo(240, 156); g.lineTo(184, 141); g.fill(); g.fillStyle = "#1f1f1f"; g.font = `800 44px ${JP}`; g.fillText("12月", 24, 348); g.font = "600 27px system-ui"; for (let i = 0; i < 31; i++) { const k = i + 2; g.fillStyle = k % 7 === 0 ? "#c0392b" : "#333"; g.fillText(i + 1, 30 + k % 7 * 62, 410 + (k / 7 | 0) * 46); } }) }));
  // ar-condicionado e tripé
  const ar = grupo(cena, XE + .11, 2.17, 2.72, Math.PI / 2); caixa(ar, .78, .2, .2, 0, 0, 0, BRANCO, .03); caixa(ar, .7, .02, .05, 0, .006, .085, ESCURO, .004);
  const tri = grupo(cena, -2.2, 0, .1, .7); for (let i = 0; i < 3; i++) { const a = i * 2.094; cabo(tri, [[Math.cos(a) * .24, .01, Math.sin(a) * .24], [Math.cos(a) * .03, .98, Math.sin(a) * .03]], .011, ESCURO, 1); cabo(tri, [[Math.cos(a) * .14, .46, Math.sin(a) * .14], [Math.cos(a) * .03, .98, Math.sin(a) * .03]], .0145, ACO, 1); bola(tri, .016, Math.cos(a) * .24, .016, Math.sin(a) * .24, ESCURO); }
  cano(tri, .04, .034, .05, 0, .95, 0, ESCURO); cano(tri, .012, .012, .2, 0, .98, 0, ACO); caixa(tri, .07, .05, .06, 0, 1.16, 0, ESCURO, .01); cabo(tri, [[0, 1.18, -.03], [.03, 1.14, -.2]], .006, ESCURO, 1); caixa(tri, .07, .01, .06, 0, 1.21, 0, ACO, .002);
  // banquinho encaixado debaixo da mesa
  const ban = grupo(cena, LUGAR.x - .2, 0, LUGAR.z + .3); torno(ban, [[0, .43], [.15, .43], [.165, .445], [.165, .46], [.15, .475], [0, .478]], 0, 0, 0, MADEIRA); for (let i = 0; i < 4; i++) { const a = i * 1.571 + .785; cabo(ban, [[Math.cos(a) * .16, 0, Math.sin(a) * .16], [Math.cos(a) * .11, .44, Math.sin(a) * .11]], .014, MADEIRA, 1); }
  // luminária redonda de papel
  cano(cena, .05, .05, .02, KX, TETO - .02, KZ, BRANCO); cano(cena, .003, .003, .16, KX, TETO - .18, KZ, ESCURO, 8); const papel = bola(cena, .19, KX, TETO - .33, KZ, new THREE.MeshBasicMaterial({ color: 0xffeccb })); papel.scale.y = .8; papel.castShadow = false; for (let i = -4; i <= 4; i++) { const y = i * .033, r = .19 * Math.sqrt(Math.max(0, 1 - (y / .152) ** 2)), a = new THREE.Mesh(new THREE.TorusGeometry(r + .001, .0014, 6, 48), LATAO); a.rotation.x = Math.PI / 2; a.position.set(KX, TETO - .33 + y, KZ); cena.add(a); }

  // ---------- corredor e cozinha ----------
  const gel = grupo(cena, XD - .29, 0, 3.68, -Math.PI / 2); caixa(gel, .54, 1.02, .52, 0, .02, 0, mat(0xe4e7e6, .3), .014); caixa(gel, .54, .4, .52, 0, 1.05, 0, mat(0xe4e7e6, .3), .014); for (const [y, h] of [[.7, .28], [1.09, .2]]) caixa(gel, .018, h, .03, -.22, y, .27, INOX, .006);
  const mo = grupo(gel, 0, 1.45, 0); caixa(mo, .46, .27, .36, 0, 0, 0, BRANCO, .012); caixa(mo, .31, .2, .01, -.055, .035, .18, PRETO, .004); caixa(mo, .07, .02, .006, .175, .21, .182, mat(0x2bbd6a, .4, 0, { emissive: 0x2bbd6a, emissiveIntensity: .8 }), 0); for (const y of [.06, .13]) cano(mo, .018, .018, .014, .175, y, .186, ESCURO, 24).rotation.x = Math.PI / 2;
  for (const [x, y, w, h, c] of [[-.1, .9, .09, .12, 0xf2d23c], [.06, .82, .1, .07, 0xffffff], [.12, .95, .06, .06, 0xe78fa0], [-.02, .7, .13, .09, 0xcfe4f2]]) { const f = placa(gel, w, h, x, y, .2625, mat(c, .8)); f.rotation.z = Math.sin(x * 40) * .06; bola(gel, .007, x, y + h * .38, .265, VERMELHO); }
  const Z0 = 3.98, Z1 = 5.5, ZM = (Z0 + Z1) / 2, coz = grupo(cena, XD - .28, 0, ZM, -Math.PI / 2), L = Z1 - Z0;
  caixa(coz, L, .06, .5, 0, 0, -.02, ESCURO, 0); caixa(coz, L, .74, .54, 0, .06, 0, mat(0xd9cdb6, .5), .004); caixa(coz, L, .035, .58, 0, .8, .01, INOX, .004); for (let i = 0; i < 3; i++) { const w = L / 3; caixa(coz, w - .008, .7, .016, -L / 2 + w * (i + .5), .075, .276, CLARA, .004); caixa(coz, .13, .012, .02, -L / 2 + w * (i + .5), .71, .292, ACO, .004); }
  placa(coz, L, .72, 0, 1.195, -.274, AZULEJO).geometry.attributes.uv.array.forEach((v, i, a) => { a[i] = v * (i % 2 ? .9 : 1.9); });
  // fogão de duas bocas, com chaleira; pia, torneira, escorredor; panela de arroz e tábua
  const fog = grupo(coz, .48, .835, .02); caixa(fog, .52, .05, .42, 0, 0, 0, INOX, .008); for (const x of [-.13, .13]) { cano(fog, .036, .045, .016, x, .05, 0, ESCURO); const t = new THREE.Mesh(new THREE.TorusGeometry(.078, .005, 8, 32), PRETO); t.rotation.x = Math.PI / 2; t.position.set(x, .072, 0); fog.add(t); for (let i = 0; i < 4; i++) { const b = caixa(fog, .06, .007, .007, x + Math.cos(i * 1.571) * .055, .068, Math.sin(i * 1.571) * .055, PRETO, 0); b.rotation.y = -i * 1.571; } cano(fog, .018, .018, .018, x, .025, .212, ESCURO, 24).rotation.x = Math.PI / 2; }
  const cha = grupo(fog, .13, .078, 0); torno(cha, [[0, 0], [.075, 0], [.086, .02], [.08, .065], [.052, .098], [.03, .104], [0, .106]], 0, 0, 0, INOX); bola(cha, .01, 0, .115, 0, PRETO); cabo(cha, [[-.07, .04, 0], [-.105, .07, 0], [-.125, .1, 0]], .011, INOX, 12); cabo(cha, [[-.05, .09, 0], [-.045, .165, 0], [.045, .165, 0], [.05, .09, 0]], .006, PRETO, 24);
  const pia = grupo(coz, -.28, .836, .02); caixa(pia, .5, .003, .38, 0, 0, 0, mat(0x8d9195, .35, .9), 0); caixa(pia, .46, .002, .34, 0, .002, 0, mat(0x54585c, .4, .9), 0); cano(pia, .022, .022, .003, 0, .004, 0, ESCURO, 24); cabo(pia, [[0, 0, -.2], [0, .2, -.2], [0, .25, -.15], [0, .24, -.04], [0, .19, -.02]], .011, INOX, 30); caixa(pia, .06, .012, .014, .04, .1, -.2, INOX, .004);
  const esc = grupo(coz, -.62, .835, .02); caixa(esc, .22, .012, .36, 0, 0, 0, BRANCO, .004); for (let i = 0; i < 5; i++) { const p = cano(esc, .085, .085, .007, 0, .09, -.11 + i * .042, i % 2 ? LOUCA : mat(0x6f8aa8, .2), 32); p.rotation.x = Math.PI / 2 - .12; } torno(esc, [[0, 0], [.03, 0], [.055, .05], [.052, .05], [.027, .006], [0, .006]], .0, .014, .13, LOUCA);
  const arr = grupo(coz, .06, .835, -.08); caixa(arr, .24, .17, .24, 0, 0, 0, LOUCA, .06); caixa(arr, .1, .035, .01, 0, .05, .117, ESCURO, .004); cabo(arr, [[-.1, .13, 0], [-.09, .2, 0], [.09, .2, 0], [.1, .13, 0]], .006, INOX, 20);
  // armário de cima, exaustor, utensílios pendurados
  caixa(coz, .98, .56, .34, -.27, 1.62, -.1, mat(0xd9cdb6, .5), .004); for (const x of [-.515, -.025]) { caixa(coz, .482, .55, .014, x, 1.625, .076, CLARA, .004); caixa(coz, .012, .1, .02, x + (x < -.3 ? .2 : -.2), 1.66, .092, ACO, .003); }
  caixa(coz, .5, .26, .36, .49, 1.92, -.09, INOX, .006); caixa(coz, .54, .06, .46, .49, 1.86, -.04, INOX, .006);
  const bar = cano(coz, .006, .006, .8, -.27, 0, -.25, INOX, 12); bar.rotation.z = Math.PI / 2; bar.position.y = 1.5; [.18, .22, .16, .2].forEach((h, i) => { const x = -.55 + i * .16; caixa(coz, .012, h, .004, x, 1.49 - h, -.245, INOX, 0); if (i % 2) { const c = bola(coz, .034, x, 1.48 - h, -.24, INOX); c.scale.z = .4; } else caixa(coz, .06, .08, .004, x, 1.43 - h, -.245, i ? PRETO : INOX, .002); });
  caixa(coz, .6, .02, .04, -.27, 1.595, .02, new THREE.MeshBasicMaterial({ color: 0xfff6e0 }), 0);
  // tapete da cozinha, plafon, quadro de luz e interfone
  caixa(cena, .45, .008, 1.3, 2.12, 0, 4.7, mat(0x6f7f6a, 1), .003); for (const z of [4.55, 6.05]) { const p = cano(cena, .13, .13, .06, 2.05, TETO - .06, z, new THREE.MeshBasicMaterial({ color: 0xfff1d8 })); p.castShadow = false; cano(cena, .145, .145, .012, 2.05, TETO - .012, z, BRANCO); }
  caixa(cena, .02, .2, .15, XC + .01, 1.32, 5.12, BRANCO, .006); placa(cena, .1, .075, XC + .0205, 1.455, 5.12, PRETO).rotation.y = Math.PI / 2; caixa(cena, .03, .22, .36, XC + .015, 1.98, 5.9, BRANCO, .006);

  // ---------- entrada (玄関) ----------
  const YG = -DEGRAU, sap = grupo(cena, XC + .17, YG, 6.05, Math.PI / 2); caixa(sap, .86, 1.0, .32, 0, 0, 0, CLARA, .005); for (const x of [-.215, .215]) { caixa(sap, .42, .94, .014, x, .03, .162, MADEIRA, .004); caixa(sap, .012, .12, .02, x * .16, .5, .176, ACO, .003); }
  torno(sap, [[0, 0], [.03, 0], [.05, .05], [.045, .1], [.02, .15], [.024, .165], [.019, .165], [0, .13]], -.28, 1.0, 0, mat(0x2f5566, .25)); for (let i = 0; i < 4; i++) { const a = i * 1.7; cabo(sap, [[-.28, 1.14, 0], [-.28 + Math.cos(a) * .05, 1.3, Math.sin(a) * .05], [-.28 + Math.cos(a) * .12, 1.4 + i * .03, Math.sin(a) * .1]], .003, MADEIRA, 12); for (let k = 0; k < 5; k++) bola(sap, .011, -.28 + Math.cos(a) * (.05 + k * .016), 1.29 + k * (.026 + i * .006), Math.sin(a) * (.05 + k * .012), mat(0xf0b7c4, .8)); }
  torno(sap, [[0, 0], [.05, 0], [.08, .025], [.076, .025], [.047, .005], [0, .005]], .08, 1.0, .02, LOUCA); cabo(sap, [[.06, 1.012, .02], [.09, 1.02, .04], [.11, 1.012, .02]], .003, LATAO, 10);
  const sac = grupo(sap, .3, 1.0, 0, -.2); caixa(sac, .2, .24, .1, 0, 0, 0, mat(0xf5d21a, .7), .003); placa(sac, .17, .1, 0, .13, .0505, mat(0xffffff, .7, 0, { map: pintar(340, 200, (g, w, h) => { g.fillStyle = "#f5d21a"; g.fillRect(0, 0, w, h); g.fillStyle = "#15120c"; g.textAlign = "center"; g.font = `900 66px ${JP}`; g.fillText("カメラ森", w / 2, 92); g.font = "700 32px system-ui"; g.fillText("KAMERA MORI", w / 2, 150); }) })); cabo(sac, [[-.05, .24, .04], [-.04, .33, .03], [.04, .33, .03], [.05, .24, .04]], .004, ESCURO, 20);
  const sapato = (x, z, r, m, sola) => { const s = grupo(cena, x, YG, z, r); for (const d of [-.055, .055]) { const p = grupo(s, d, 0, 0); caixa(p, .085, .022, .26, 0, 0, 0, sola, .01); caixa(p, .08, .05, .13, 0, .018, -.06, m, .024); caixa(p, .078, .085, .13, 0, .018, .06, m, .024); caixa(p, .05, .004, .07, 0, .102, .062, PRETO, .002); } };
  sapato(1.98, 5.82, .06, mat(0x3b5a84, .9), LOUCA); sapato(2.78, 6.0, -.2, mat(0x4a2f20, .4), PRETO); for (const d of [-.05, .05]) { caixa(cena, .09, .02, .25, 2.05 + d, 0, 5.36, mat(0xa8b7a3, 1), .009); caixa(cena, .09, .04, .11, 2.05 + d, .01, 5.31, mat(0x8aa088, 1), .018); }
  torno(cena, [[0, 0], [.09, 0], [.095, .45], [.088, .45], [.083, .01], [0, .01]], 2.8, YG, 6.42, mat(0x6f7f8c, .4)); for (const [d, c] of [[-.025, 0x2b3f63], [.03, 0xa33a33]]) { const g = grupo(cena, 2.8 + d, YG + .02, 6.42); g.rotation.z = -d * 3; cano(g, .03, .01, .6, 0, 0, 0, mat(c, .7), 10); cabo(g, [[0, .6, 0], [0, .74, 0], [.02, .78, 0], [.045, .75, 0]], .007, MADEIRA, 16); }
  const pf = grupo(cena, 2.25, YG, ZE - .02, Math.PI); caixa(pf, .96, 2.1, .05, 0, 0, 0, ACO, .004); caixa(pf, .86, 2.04, .045, 0, .01, .012, mat(0x3f5a55, .45, .3), .004); cano(pf, .012, .012, .012, 0, 1.45, .036, LATAO, 20).rotation.x = Math.PI / 2; caixa(pf, .05, .17, .016, .36, .92, .04, ACO, .006); const mac = cano(pf, .009, .009, .12, .31, .95, .075, ACO, 20); mac.rotation.z = Math.PI / 2; cano(pf, .022, .022, .02, .36, 1.18, .042, ACO, 24).rotation.x = Math.PI / 2; caixa(pf, .24, .035, .016, 0, .85, .038, ACO, .004); cabo(pf, [[.36, 1.32, .04], [.3, 1.3, .06], [.2, 1.31, .045]], .004, ACO, 14);
  const porta = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, .3), new THREE.MeshBasicMaterial({ visible: false })); porta.position.set(2.25, 1, ZE - .1); porta.userData.abre = "porta"; cena.add(porta);

  // ---------- banheiro de peça única ----------
  const BX = mat(0xf0efe9, .3), bz0 = ZP + E, bx1 = XC - E; for (const [w, h, x, z, r] of [[bx1 - XB, TETO, (XB + bx1) / 2, bz0 + .006, 0], [ZB - bz0, TETO, XB + .006, (bz0 + ZB) / 2, Math.PI / 2], [bx1 - XB, TETO, (XB + bx1) / 2, ZB - .006, Math.PI]]) placa(cena, w, h, x, h / 2, z, BX).rotation.y = r;
  muro(cena, XB, XC - E, -.06, .004, bz0, ZB, AZULEJO, .8); caixa(cena, E + .02, .03, VB[1] - VB[0], XC - E / 2, 0, (VB[0] + VB[1]) / 2, ACO, .003); muro(cena, XB, XC - E, 2.2, 2.24, bz0, ZB, BX);
  const bw = .74, bl = 1.3; for (const [w, d, x, z] of [[.07, bl, XB + .035, bz0 + bl / 2], [.07, bl, XB + bw - .035, bz0 + bl / 2], [bw, .07, XB + bw / 2, bz0 + .035], [bw, .07, XB + bw / 2, bz0 + bl - .035]]) caixa(cena, w, .55, d, x, 0, z, LOUCA, .025); caixa(cena, bw - .1, .03, bl - .1, XB + bw / 2, .36, bz0 + bl / 2, mat(0x9fd0d2, .05, 0, { transparent: true, opacity: .75 }), 0); caixa(cena, bw - .1, .04, bl - .1, XB + bw / 2, .02, bz0 + bl / 2, LOUCA, 0);
  { const pato = grupo(cena, XB + .4, .395, bz0 + .55, .6), A = mat(0xf2c81e, .4); const c = bola(pato, .035, 0, .012, 0, A); c.scale.set(.85, .7, 1.1); bola(pato, .022, 0, .05, .02, A); const bi = bola(pato, .009, 0, .046, .043, LARANJA); bi.scale.y = .5; }
  const chuv = grupo(cena, XB + bw / 2, 0, bz0 + .02); cano(chuv, .012, .012, 1.0, .2, 1.0, .05, INOX, 16); cabo(chuv, [[.2, 1.9, .05], [.2, 1.95, .1], [.2, 1.93, .16]], .01, INOX, 12); cano(chuv, .045, .02, .04, .2, 1.89, .17, INOX); cabo(chuv, [[0, .75, .04], [.06, .55, .1], [.18, .8, .1], [.2, 1.2, .07], [.2, 1.86, .1]], .006, INOX, 40); caixa(chuv, .26, .05, .05, 0, .74, .03, INOX, .01);
  const cv = cano(cena, .01, .01, bl, XB + bw, 0, bz0 + bl / 2, INOX, 12); cv.rotation.x = Math.PI / 2; cv.position.y = 1.95; { const geo = new THREE.PlaneGeometry(.34, 1.5, 40, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 90) * .02); geo.computeVertexNormals(); const c = new THREE.Mesh(geo, mat(0xdfeaea, .7, 0, { side: THREE.DoubleSide, transparent: true, opacity: .9 })); c.rotation.y = Math.PI / 2; c.position.set(XB + bw, 1.2, bz0 + bl - .18); cena.add(c); }
  const vs = grupo(cena, .82, 0, bz0 + .02); caixa(vs, .38, .36, .17, 0, .4, .09, LOUCA, .03); caixa(vs, .34, .02, .15, 0, .76, .09, LOUCA, .008); torno(vs, [[0, 0], [.11, 0], [.12, .02], [.1, .18], [.17, .36], [.19, .4], [0, .4]], 0, 0, .38, LOUCA).scale.z = 1.25; const tam = torno(vs, [[0, 0], [.185, 0], [.19, .012], [.17, .03], [0, .035]], 0, .405, .38, BRANCO); tam.scale.z = 1.25; caixa(vs, .09, .05, .2, .23, .42, .36, BRANCO, .012); for (const c of [0, 1, 2]) caixa(vs, .02, .004, .02, .23, .47, .3 + c * .04, [mat(0x4c8fd0, .5), mat(0xe58aa0, .5), VERMELHO][c], 0);
  const rolo = cano(cena, .05, .05, .1, 1.18, .72, bz0 + .42, LOUCA); rolo.rotation.z = Math.PI / 2;
  const lav = grupo(cena, .28, 0, ZB - .02, Math.PI); caixa(lav, .5, .12, .36, 0, .72, .19, LOUCA, .04); const cuba = torno(lav, [[0, .001], [.15, .001], [.152, .0015], [0, .0016]], 0, .84, .21, mat(0xcfd3d2, .15)); cuba.scale.z = .8; cabo(lav, [[0, .84, .05], [0, .96, .05], [0, .98, .1], [0, .95, .15]], .01, INOX, 20); cano(lav, .02, .02, .7, 0, .02, .15, INOX, 16);
  caixa(lav, .5, .64, .03, 0, 1.2, .012, ACO, .006); placa(lav, .46, .6, 0, 1.52, .0285, mat(0xcfdfe6, .02, 1)); caixa(lav, .5, .014, .12, 0, 1.13, .06, BRANCO, .004); torno(lav, [[0, 0], [.028, 0], [.032, .09], [.029, .09], [.026, .006], [0, .006]], -.16, 1.144, .06, mat(0x7fb0b8, .2)); for (const [d, m] of [[-.01, VERMELHO], [.012, mat(0x3a78b8, .5)]]) { const e = cano(lav, .003, .003, .16, -.16 + d, 1.155, .06, m, 8); e.rotation.z = -d * 9; caixa(lav, .008, .025, .012, -.16 + d * 2.4, 1.3, .06, LOUCA, .002); } cano(lav, .025, .025, .12, .15, 1.144, .06, mat(0xe9e3cf, .4), 24);
  const lb = bola(cena, .09, .5, 2.14, 4.7, new THREE.MeshBasicMaterial({ color: 0xfffaf0 })); lb.castShadow = false; lb.scale.y = .6;
  // porta do banheiro aberta, encostada na parede de dentro
  caixa(cena, .035, 1.96, .7, XC - E - .03, .02, VB[1] + .02 - .72 - .36 + .0, BRANCO, .004);
  const toalha = placa(cena, .34, .62, XC + .02, 1.25, 3.72, mat(0x9db3a6, 1)); toalha.rotation.y = Math.PI / 2; const tb = cano(cena, .008, .008, .44, XC + .035, 0, 3.72, INOX, 12); tb.rotation.x = Math.PI / 2; tb.position.y = 1.57;

  // ---------- luz: só a da sala faz sombra; as outras são curtas, para não vazar pelas paredes ----------
  cena.add(new THREE.HemisphereLight(0xfff1dc, 0x5b4632, .72));
  const luz = (cor, f, d, x, y, z, q = 1.5) => { const l = new THREE.PointLight(cor, f, d, q); l.position.set(x, y, z); cena.add(l); return l; };
  const sol = luz(0xffe2b8, 5.2, 9, KX, TETO - .36, KZ); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -.002; sol.shadow.normalBias = .015; sol.shadow.camera.near = .25; sol.shadow.radius = 3;
  luz(0xffe8c4, 2.4, 3.6, 2.05, TETO - .2, 5.0); luz(0xf4f8ff, 1.5, 2.4, .5, 1.95, 4.5); luz(0x8d8cff, 1.2, 3.4, XE - .5, 1.7, 1.4);

  // ---------- por onde dá para andar ----------
  const FORA = 99, solidos = [
    [XE - E, XE, -FORA, J0], [XE - E, XE, 1.34, FORA], [XE, VP[0], ZP, ZP + E], [VP[1], XD, ZP, ZP + E],                       // paredes, com os vãos
    [XC - E, XC, ZP, VB[0]], [XC - E, XC, VB[1], FORA], [XE, XB, ZP + E, FORA], [XB, XC, ZB, FORA],
    [XE, FX1, FZ0, ZP], [KX - .58, KX + .58, KZ - .58, KZ + .58], [-.6, .66, ZP - .36, ZP], [XD - .3, XD, 1.08, 2.02], [-2.45, -1.95, ZF, .36], // sala
    [XD - .58, XD, ZP, Z1 + .02], [XC, XC + .34, 5.6, 6.5], [2.68, XD, 6.3, ZE],                                                  // corredor e entrada
    [XB, XB + bw, ZP, bz0 + bl], [.6, 1.06, ZP, bz0 + .64], [.02, .54, ZB - .38, ZB],                                             // banheiro
    [XV, XE, 2.56, V1], [XV, -3.3, V0, .5],                                                                                      // varanda
  ];
  const dentro = (x, z, r) => x < XE - E / 2 ? x > XV + r + .04 && z > V0 + r && z < V1 - r : x < XD - r && z > ZF + r && z < ZE - r;
  // o piso desce na entrada e na varanda; a descida é uma rampa curta para a vista não pular
  const rampa = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
  const chao = (x, z) => -DEGRAU * rampa(z, ZG - .1, ZG + .15) - .06 * rampa(-x, -XE, -XE + .2);
  // área que a mira pega para dormir (o futon inteiro)
  const cama = new THREE.Mesh(new THREE.BoxGeometry(FX1 - FX0, .45, ZP - FZ0), new THREE.MeshBasicMaterial({ visible: false }));
  cama.position.set(XM, .225, (FZ0 + ZP) / 2); cama.userData.abre = "cama"; cena.add(cama);
  return { solidos, dentro, chao, porta, cama };
}
