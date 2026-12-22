// Casa: o quarto com a estante do que você comprou e a mesa de trabalho (bancada3d.js).
//
// É uma cena à parte, montada a cada vez que você vai para casa (tecla H). Você anda por ela como na loja: o jogo.js
// move "camera" e pergunta a livre() onde dá para pisar. Cada peça diferente que você comprou ganha um lugar, das mais
// raras (em cima) para as comuns. Câmera com modelo 3D aparece com ele; as outras, com uma miniatura da forma delas.
import * as THREE from "three";
import { montarMesa, LUGAR, MESA } from "./bancada3d.js";
import { mat, caixa, cano, torno, bola, cabo, placa, grupo, pintar, madeira, juntar } from "./formas3d.js";

const LARG = 2.6, PRATELEIRAS = [1.86, 1.5, 1.14, .78, .42], VAO = .21, POR_FILEIRA = Math.floor((LARG - .1) / VAO);
export const CABEM = POR_FILEIRA * PRATELEIRAS.length;
// enche primeiro a prateleira na altura dos olhos, depois a de cima, a de baixo, a do topo e a do chão
const ORDEM = [1, 2, 0, 3, 4];
// o quarto: paredes em x = XE e XD, fundo em ZF (onde ficam a estante e a mesa) e porta em ZP
const XE = -2.75, XD = 2.95, ZF = -.3, ZP = 3.25, TETO = 2.5;
const ALCANCE = 2.2; // até que distância a mira pega uma peça ou a mesa

function etiquetaTex(nome, linha2, cor) {
  return pintar(384, 144, (g, w, h) => {
    g.scale(1.5, 1.5); w /= 1.5; h /= 1.5;
    g.fillStyle = "#e4dcc8"; g.fillRect(0, 0, w, h);
    g.fillStyle = cor; g.fillRect(0, 0, 8, h);
    g.fillStyle = "#000"; g.font = "700 23px system-ui, sans-serif";
    const palavras = nome.split(" "); let l1 = "", l2 = "";
    for (const p of palavras) { if (g.measureText(l1 + " " + p).width < w - 26 && !l2) l1 = (l1 + " " + p).trim(); else l2 = (l2 + " " + p).trim(); }
    g.fillText(l1, 16, 32); if (l2) g.fillText(l2.length > 22 ? l2.slice(0, 21) + "…" : l2, 16, 58);
    g.fillStyle = "#3d352a"; g.font = "600 19px system-ui, sans-serif"; g.fillText(linha2, 16, 86);
  });
}

// ---------- miniatura de uma câmera ou lente sem modelo 3D (a forma lembra o tipo) ----------
const PRETO = mat(0x1d1d1f, .5, .25), COURO = mat(0x131314, .95), CROMO = mat(0xc9cacb, .28, .9), VIDRO = mat(0x26344f, .05, .7), ANEL = mat(0x2b2b2e, .7, .1);
// lente apontada para +z a partir de z, com anéis, serrilhado e vidro curvo
function objetiva(pai, r, c, x, y, z, m = PRETO) {
  const g = grupo(pai, x, y, z); g.rotation.x = Math.PI / 2;
  torno(g, [[0, 0], [r * .92, 0], [r * .92, c * .18], [r, c * .2], [r, c * .62], [r * .93, c * .65], [r * .93, c * .9], [r * .97, c], [r * .8, c], [r * .72, c * .88], [0, c * .86]], 0, 0, 0, m);
  torno(g, [[r * 1.001, 0], [r * 1.04, c * .02], [r * 1.04, c * .3], [r * 1.001, c * .32]], 0, c * .26, 0, ANEL);
  const v = bola(g, r * .7, 0, c * .87, 0, VIDRO); v.scale.y = .22; v.castShadow = false;
}
const dial = (pai, r, h, x, y, z, m = CROMO) => { cano(pai, r, r, h, x, y, z, m, 28); cano(pai, r * .75, r * .85, .0012, x, y + h, z, PRETO, 28); };
export const miniatura = (forma, antiga) => juntar(montarMiniatura(forma, antiga));
function montarMiniatura(forma, antiga = false) {
  const g = new THREE.Group(), M = antiga ? CROMO : PRETO;
  if (forma === "lente") {
    torno(g, [[0, 0], [.026, 0], [.026, .006], [.031, .009], [.031, .022], [.0335, .024], [.0335, .046], [.031, .048], [.031, .06], [.033, .063], [.033, .072], [.027, .072], [.025, .066], [0, .065]], 0, 0, 0, PRETO);
    torno(g, [[.0336, 0], [.0345, .002], [.0345, .018], [.0336, .02]], 0, .025, 0, ANEL); const v = bola(g, .0245, 0, .064, 0, VIDRO); v.scale.y = .24; return g;
  }
  if (forma === "compacta") {
    caixa(g, .112, .062, .032, 0, 0, 0, M, .011); caixa(g, .03, .05, .006, -.038, .006, .015, COURO, .003); objetiva(g, .02, .016, .016, .031, .015);
    caixa(g, .024, .011, .003, -.03, .046, .0155, mat(0xeceadf, .3), .001); caixa(g, .013, .009, .003, .004, .049, .0155, VIDRO, .001); cano(g, .0055, .0055, .003, -.034, .061, 0, CROMO, 20); return g;
  }
  if (forma === "tlr") {
    caixa(g, .074, .112, .068, 0, 0, 0, COURO, .006); caixa(g, .076, .01, .07, 0, .108, 0, CROMO, .003); caixa(g, .062, .022, .058, 0, .117, 0, PRETO, .004); caixa(g, .056, .098, .012, 0, .006, .034, CROMO, .008);
    objetiva(g, .021, .022, 0, .034, .038, CROMO); objetiva(g, .019, .018, 0, .083, .038, CROMO); const m = cano(g, .014, .014, .012, .041, .034, .004, CROMO, 28); m.rotation.z = Math.PI / 2; caixa(g, .004, .034, .006, .049, .04, .004, CROMO, .001); return g;
  }
  if (forma === "medio") {
    caixa(g, .086, .084, .082, 0, 0, 0, COURO, .006); caixa(g, .088, .006, .084, 0, 0, 0, CROMO, .002); caixa(g, .088, .008, .084, 0, .082, 0, CROMO, .003); caixa(g, .086, .084, .03, 0, .002, -.058, PRETO, .006); caixa(g, .064, .02, .064, 0, .09, 0, PRETO, .005);
    objetiva(g, .036, .066, 0, .044, .04); const m = cano(g, .012, .012, .016, .049, .034, 0, CROMO, 28); m.rotation.z = Math.PI / 2; return g;
  }
  if (forma === "dslr" || forma === "mirrorless") {
    const d = forma === "dslr", W = d ? .142 : .126, H = d ? .076 : .066, F = d ? .06 : .036;
    caixa(g, W, H, F, 0, 0, 0, PRETO, .013); caixa(g, .036, H * .97, F + .03, -W / 2 + .019, 0, .01, COURO, .013); caixa(g, d ? .056 : .044, d ? .03 : .019, F * .95, .006, H - .006, 0, PRETO, d ? .011 : .006);
    dial(g, .0095, .007, -.044, H, -.004, PRETO); dial(g, .008, .006, .05, H - .001, -.004, PRETO); cano(g, .0055, .0065, .005, -W / 2 + .02, H - .003, F / 2 + .008, CROMO, 20); caixa(g, .02, .004, .017, .006, H + (d ? .024 : .013), -.004, CROMO, .001);
    objetiva(g, d ? .034 : .03, d ? .07 : .058, .008, H * .5, F / 2); return g;
  }
  // SLR e telemétrica: corpo com couro entre a base e o topo de metal
  caixa(g, .138, .05, .034, 0, .008, 0, COURO, .008); caixa(g, .14, .011, .036, 0, 0, 0, M, .004); caixa(g, .14, .019, .036, 0, .056, 0, M, .006);
  if (forma === "slr") { const p = new THREE.Mesh(new THREE.CylinderGeometry(.015, .033, .023, 4), M); p.rotation.y = Math.PI / 4; p.scale.z = .75; p.position.set(0, .0855, 0); p.castShadow = p.receiveShadow = true; g.add(p); caixa(g, .02, .004, .016, 0, .096, 0, CROMO, .001); }
  else { caixa(g, .02, .009, .003, -.044, .061, .0175, VIDRO, .001); caixa(g, .009, .008, .003, .0, .062, .0175, VIDRO, .001); caixa(g, .02, .004, .016, 0, .075, 0, CROMO, .001); }
  dial(g, .0095, .008, -.052, .074, 0); dial(g, .0085, .007, .034, .074, 0); cano(g, .004, .004, .005, .046, .074, .005, CROMO, 16);
  const av = caixa(g, .03, .003, .007, .06, .078, -.004, CROMO, .001); av.rotation.y = .5; cano(g, .0065, .0065, .006, .055, .074, -.002, CROMO, 20);
  objetiva(g, forma === "slr" ? .03 : .023, forma === "slr" ? .048 : .03, 0, .036, .017, antiga && forma !== "slr" ? CROMO : PRETO);
  return g;
}

// ---------- o quarto ----------
function montarQuarto(cena, sombra) {
  const larg = XD - XE, fundo = ZP - ZF, cx = (XE + XD) / 2, cz = (ZF + ZP) / 2;
  const reboco = pintar(512, 512, (g, w, h) => { g.fillStyle = "#e9e2d3"; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = Math.random() < .5 ? "rgba(120,100,70,.05)" : "rgba(255,255,255,.09)"; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 2); } }, [4, 2]);
  const PAREDE = mat(0xffffff, .95, 0, { map: reboco }), BRANCO = mat(0xf1ede3, .6), MADEIRA = mat(0xffffff, .5, 0, { map: madeira([27, 40, 40]) }), TECIDO = mat(0xcfc7b4, 1), ESCURO = mat(0x222326, .6, .2), ACO = mat(0xbfc2c5, .3, .9);
  const muro = (w, h, x, y, z, ry, m = PAREDE) => { const p = placa(cena, w, h, x, y, z, m); p.rotation.y = ry; return p; };
  muro(larg, TETO, cx, TETO / 2, ZF, 0); muro(larg, TETO, cx, TETO / 2, ZP, Math.PI); muro(fundo, TETO, XD, TETO / 2, cz, -Math.PI / 2);
  // parede da janela em pedaços, com o vão da janela aberto
  const J = { z0: 1.0, z1: 2.5, y0: .86, y1: 2.08 }, naEsq = (z0, z1, y0, y1) => muro(z1 - z0, y1 - y0, XE, (y0 + y1) / 2, (z0 + z1) / 2, Math.PI / 2);
  naEsq(ZF, J.z0, 0, TETO); naEsq(J.z1, ZP, 0, TETO); naEsq(J.z0, J.z1, 0, J.y0); naEsq(J.z0, J.z1, J.y1, TETO);
  const chao = placa(cena, larg, fundo, cx, 0, cz, mat(0xffffff, .42, 0, { map: madeira([26, 38, 37], [2, 2], 6) })); chao.rotation.x = -Math.PI / 2;
  const teto = placa(cena, larg, fundo, cx, TETO, cz, mat(0xf0ebdf, 1)); teto.rotation.x = Math.PI / 2;
  // rodapé e moldura do teto
  for (const [h, y] of [[.075, 0], [.045, TETO - .045]]) { caixa(cena, larg, h, .014, cx, y, ZF + .007, BRANCO, 0); caixa(cena, larg, h, .014, cx, y, ZP - .007, BRANCO, 0); for (const x of [XE + .007, XD - .007]) caixa(cena, .014, h, fundo, x, y, cz, BRANCO, 0); }

  // janela: cidade à noite, caixilho de alumínio e cortinas
  const cidade = pintar(1024, 832, (g, w, h) => {
    const ceu = g.createLinearGradient(0, 0, 0, h); ceu.addColorStop(0, "#1a2352"); ceu.addColorStop(.45, "#4a3f74"); ceu.addColorStop(1, "#c07a6c"); g.fillStyle = ceu; g.fillRect(0, 0, w, h);
    for (let c = 0; c < 3; c++) for (let x = -20; x < w;) { const l = 60 + Math.random() * 90, y = h * ([.3, .48, .68][c] + Math.random() * .18), a = h - y; g.fillStyle = ["#1d2145", "#141833", "#0c0f20"][c]; g.fillRect(x, y, l, a); for (let jy = y + 12; jy < h; jy += 17) for (let jx = x + 9; jx < x + l - 10; jx += 15) if (Math.random() < .24) { g.fillStyle = ["#ffd98a", "#ffe9bf", "#a9d3ff"][Math.random() * 3 | 0]; g.globalAlpha = .4 + Math.random() * .6; g.fillRect(jx, jy, 7, 9); g.globalAlpha = 1; } x += l + Math.random() * 12; }
    for (const [x, y, txt, cor] of [[690, 430, "カメラ", "#ff5a7a"], [180, 520, "喫茶", "#57e0d0"], [470, 560, "酒場", "#ffb03a"]]) { g.save(); g.shadowColor = g.fillStyle = cor; g.shadowBlur = 26; g.font = "700 44px sans-serif"; [...txt].forEach((l, i) => g.fillText(l, x, y + i * 50)); g.restore(); }
  });
  const vista = muro(3.4, 2.7, XE - .7, 1.5, (J.z0 + J.z1) / 2, Math.PI / 2, new THREE.MeshBasicMaterial({ map: cidade })); vista.receiveShadow = false;
  const mz = (J.z0 + J.z1) / 2, lj = J.z1 - J.z0, aj = J.y1 - J.y0;
  for (const y of [J.y0 - .02, J.y1 - .02]) caixa(cena, .12, .04, lj + .08, XE - .03, y, mz, ACO, .004); for (const z of [J.z0, mz, J.z1]) caixa(cena, .05, aj, .035, XE - .04, J.y0, z, ACO, .004);
  caixa(cena, .2, .03, lj + .16, XE + .06, J.y0 - .035, mz, MADEIRA, .006);
  const vidro = muro(lj, aj, XE - .045, (J.y0 + J.y1) / 2, mz, Math.PI / 2, mat(0x9fb6c8, .04, .2, { transparent: true, opacity: .13 })); vidro.castShadow = vidro.receiveShadow = false;
  const varao = cano(cena, .011, .011, lj + .7, XE + .1, J.y1 + .1 - (lj + .7) / 2, mz, ACO); varao.rotation.x = Math.PI / 2; varao.position.y = J.y1 + .1; for (const s of [-1, 1]) bola(cena, .02, XE + .1, J.y1 + .1, mz + s * (lj / 2 + .36), ACO);
  for (const s of [-1, 1]) { // cortina franzida
    const L = .42, geo = new THREE.PlaneGeometry(L, 1.5, 60, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / L + .5) * Math.PI * 14) * .022 * (p.getY(i) < 0 ? 1.25 : .8)); geo.computeVertexNormals();
    const c = new THREE.Mesh(geo, mat(0x7d8f86, 1, 0, { side: THREE.DoubleSide })); c.rotation.y = Math.PI / 2; c.position.set(XE + .1, J.y1 + .09 - .75, mz + s * (lj / 2 + .1)); c.castShadow = c.receiveShadow = true; cena.add(c);
  }
  // cama baixa debaixo da janela
  const cama = grupo(cena, XE + .56, 0, 2.18); caixa(cama, 1.04, .2, 2.04, 0, 0, 0, MADEIRA, .008); caixa(cama, .98, .17, 1.96, 0, .2, 0, mat(0xefebe2, 1), .05);
  caixa(cama, 1.03, .09, 1.36, 0, .33, .3, mat(0x4f6478, 1), .042); caixa(cama, 1.04, .1, .24, 0, .34, -.42, mat(0xe7e2d6, 1), .045); const tr = caixa(cama, .58, .12, .34, 0, .365, -.75, mat(0xf6f3ec, 1), .058); tr.rotation.x = .12;
  // tapete e mesinha com fotos e um livro
  const tap = pintar(1024, 700, (g, w, h) => { g.fillStyle = "#b9ab92"; g.fillRect(0, 0, w, h); g.strokeStyle = "#7c3f33"; g.lineWidth = 16; g.strokeRect(34, 34, w - 68, h - 68); g.lineWidth = 4; g.strokeRect(62, 62, w - 124, h - 124); for (let i = 0; i < 26000; i++) { g.fillStyle = Math.random() < .5 ? "rgba(60,45,30,.09)" : "rgba(255,248,230,.1)"; g.fillRect(Math.random() * w, Math.random() * h, 3, 1); } });
  caixa(cena, 2.0, .01, 1.36, .45, 0, 1.75, TECIDO, .004); const tt = placa(cena, 1.98, 1.34, .45, .0105, 1.75, mat(0xffffff, 1, 0, { map: tap })); tt.rotation.x = -Math.PI / 2;
  // luminária redonda de papel no teto
  cano(cena, .05, .05, .02, .5, TETO - .02, 1.5, BRANCO); cano(cena, .003, .003, .16, .5, TETO - .18, 1.5, ESCURO, 8);
  const papel = bola(cena, .19, .5, TETO - .33, 1.5, new THREE.MeshBasicMaterial({ color: 0xffeccb })); papel.scale.y = .8; papel.castShadow = false; for (let i = -4; i <= 4; i++) { const y = i * .033, r = .19 * Math.sqrt(Math.max(0, 1 - (y / .152) ** 2)); const a = new THREE.Mesh(new THREE.TorusGeometry(r + .001, .0014, 6, 48), mat(0xc9a778, .9)); a.rotation.x = Math.PI / 2; a.position.set(.5, TETO - .33 + y, 1.5); cena.add(a); }
  // porta e o que tem em volta
  const porta = grupo(cena, 2.1, 0, ZP - .02, Math.PI); caixa(porta, .92, 2.08, .05, 0, 0, 0, BRANCO, .004); caixa(porta, .8, 2.0, .05, 0, .01, .012, MADEIRA, .006); for (const [y, h] of [[.18, .7], [1.02, .8]]) caixa(porta, .56, h, .012, 0, y, .034, MADEIRA, .005);
  cano(porta, .024, .024, .01, .32, .985, .042, ACO).rotation.x = Math.PI / 2; const mac = cano(porta, .009, .009, .1, .28, .94, .072, ACO, 20); mac.rotation.z = Math.PI / 2;
  caixa(cena, .08, .12, .012, 1.5, 1.14, ZP - .006, BRANCO, .003);
  const gan = grupo(cena, .55, 1.66, ZP - .02, Math.PI); caixa(gan, .7, .09, .022, 0, 0, 0, MADEIRA, .005); for (let i = 0; i < 4; i++) cabo(gan, [[-.26 + i * .173, .05, .01], [-.26 + i * .173, .04, .05], [-.26 + i * .173, .01, .06], [-.26 + i * .173, .015, .085]], .005, ACO, 14);
  // bolsa de câmera pendurada
  const bol = grupo(gan, -.087, -.52, .1); caixa(bol, .26, .18, .11, 0, 0, 0, mat(0x5c5236, .95), .022); caixa(bol, .27, .1, .118, 0, .09, .002, mat(0x6b5f3f, .95), .02); caixa(bol, .03, .05, .01, 0, .075, .062, mat(0x4a2d1a, .7), .003); cabo(bol, [[-.12, .17, 0], [-.07, .4, -.03], [0, .53, -.04], [.07, .4, -.03], [.12, .17, 0]], .008, mat(0x3a3324, .95));
  // estante baixa de livros na parede direita, com planta
  const bx = grupo(cena, XD - .16, 0, 1.55, -Math.PI / 2); for (const x of [-.45, .45]) caixa(bx, .022, .78, .28, x, 0, 0, MADEIRA, .003); for (const y of [.04, .4, .77]) caixa(bx, .92, .022, .28, 0, y, 0, MADEIRA, .003); placa(bx, .9, .74, 0, .4, -.136, mat(0x4d3826, .9));
  const lombadas = [0x8c2f2a, 0x2d4a63, 0xd8cfb8, 0x39583f, 0xc0862c, 0x26272b, 0xb9b2a2, 0x6b3d55]; for (const y of [.062, .422]) for (let x = -.42, i = 0; x < (y < .1 ? .4 : .16); i++) { const l = .016 + (i * 7 % 5) * .005, h = .2 + (i * 5 % 7) * .014; const liv = caixa(bx, l, h, .19, x + l / 2, y, .01, mat(lombadas[(i * 3 + (y > .1)) % 8], .8), .002); caixa(liv, l * .6, .012, .002, 0, h * .24, .096, mat(0xe9dfc4, .7), 0); x += l + .002; }
  for (let i = 0; i < 3; i++) caixa(bx, .13, .055, .13, .31 - (i % 2) * .008, .422 + i * .056, .02, [mat(0xe2b33a, .7), mat(0x3e7a4d, .7), mat(0xe2b33a, .7)][i], .004); // caixas de filme
  const vaso = grupo(bx, -.27, .792, 0); torno(vaso, [[0, 0], [.05, 0], [.068, .1], [.072, .11], [.064, .11], [.06, .09], [0, .088]], 0, 0, 0, mat(0xb8674a, .85));
  const FOLHA = mat(0x3f7146, .65, 0, { side: THREE.DoubleSide }), fg = new THREE.PlaneGeometry(.055, .16, 4, 8), fp = fg.attributes.position; for (let i = 0; i < fp.count; i++) { const v = (fp.getY(i) + .08) / .16; fp.setX(i, fp.getX(i) * Math.sin(Math.PI * Math.min(1, v * .93 + .07)) ** .8); fp.setZ(i, -v * v * .07 + Math.abs(fp.getX(i)) * .35); fp.setY(i, v * .16); } fg.computeVertexNormals();
  for (let i = 0; i < 17; i++) { const a = i * 2.4, f = new THREE.Mesh(fg, FOLHA); f.position.set(Math.cos(a) * .018, .09 + i * .004, Math.sin(a) * .018); f.rotation.set(0, Math.PI / 2 - a, 0); f.rotateX(1.05 - i * .055); f.scale.setScalar(.9 + (i % 4) * .15); f.castShadow = true; vaso.add(f); }
  // quadros: fotos em preto e branco tiradas "pelas suas câmeras"
  const foto = (tipo) => pintar(420, 300, (g, w, h) => {
    const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, tipo === 1 ? "#d9d9d6" : "#8f8f8d"); c.addColorStop(1, "#f0efec"); g.fillStyle = c; g.fillRect(0, 0, w, h);
    if (tipo === 0) { g.fillStyle = "#f7f7f4"; g.beginPath(); g.arc(300, 85, 34, 0, 7); g.fill(); for (const [x, a, k] of [[210, 170, "#6d6d6b"], [90, 120, "#4d4d4c"], [360, 110, "#3d3d3c"]]) { g.fillStyle = k; g.beginPath(); g.moveTo(x - a * 1.7, h); g.lineTo(x, h - a); g.lineTo(x + a * 1.7, h); g.fill(); } }
    else if (tipo === 1) { g.fillStyle = "#3b3b3a"; g.beginPath(); g.moveTo(0, h); g.lineTo(185, 130); g.lineTo(235, 130); g.lineTo(w, h); g.fill(); g.fillStyle = "#1d1d1d"; g.fillRect(0, 20, 95, 260); g.fillRect(325, 0, 95, 280); g.fillRect(200, 122, 9, 40); g.beginPath(); g.arc(204, 116, 7, 0, 7); g.fill(); g.strokeStyle = "#222"; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(90, 40 + i * 9); g.quadraticCurveTo(210, 74 + i * 9, 330, 30 + i * 9); g.stroke(); } }
    else { g.fillStyle = "#2a2a2a"; g.fillRect(0, 205, w, 95); g.fillStyle = "#575756"; g.fillRect(60, 95, 300, 115); g.fillStyle = "#e9e9e4"; for (let i = 0; i < 5; i++) g.fillRect(80 + i * 55, 118, 40, 38); g.fillStyle = "#111"; for (const x of [115, 305]) { g.beginPath(); g.arc(x, 212, 17, 0, 7); g.fill(); } }
  });
  const quadro = (pai, x, y, z, tipo, l = .42) => { const q = grupo(pai, x, y, z); caixa(q, l, l * .76, .02, 0, 0, .01, ESCURO, .003); placa(q, l - .03, l * .76 - .03, 0, l * .38, .0206, BRANCO); placa(q, l * .7, l * .5, 0, l * .38, .0212, mat(0xffffff, .5, 0, { map: foto(tipo) })); return q; };
  quadro(bx, -.24, 1.2, -.155, 0); quadro(bx, .24, 1.2, -.155, 1); quadro(cena, 0, 0, 0, 2, .5).position.set(-2.05, 1.42, ZF);
  // canto da esquerda: tripé com câmera
  const tri = grupo(cena, -2.12, 0, .22, .7); for (let i = 0; i < 3; i++) { const a = i * 2.094; cabo(tri, [[Math.cos(a) * .3, .01, Math.sin(a) * .3], [Math.cos(a) * .03, .98, Math.sin(a) * .03]], .011, ESCURO, 1); cabo(tri, [[Math.cos(a) * .175, .46, Math.sin(a) * .175], [Math.cos(a) * .03, .98, Math.sin(a) * .03]], .0145, ACO, 1); bola(tri, .016, Math.cos(a) * .3, .016, Math.sin(a) * .3, ESCURO); }
  cano(tri, .04, .034, .05, 0, .95, 0, ESCURO); cano(tri, .012, .012, .2, 0, .98, 0, ACO); caixa(tri, .07, .05, .06, 0, 1.16, 0, ESCURO, .01); cabo(tri, [[0, 1.18, -.03], [.03, 1.14, -.2]], .006, ESCURO, 1); caixa(tri, .07, .01, .06, 0, 1.21, 0, ACO, .002); const naTripe = miniatura("medio", true); naTripe.position.y = 1.22; naTripe.scale.setScalar(1.25); tri.add(naTripe);
  // ar-condicionado
  const ar = grupo(cena, XE + .11, 2.26, .3, Math.PI / 2); caixa(ar, .78, .2, .2, 0, 0, 0, BRANCO, .03); caixa(ar, .7, .02, .05, 0, .006, .085, ESCURO, .004);
  // banquinho encaixado debaixo da mesa
  const ban = grupo(cena, LUGAR.x - .2, 0, LUGAR.z + .3); torno(ban, [[0, .43], [.15, .43], [.165, .445], [.165, .46], [.15, .475], [0, .478]], 0, 0, 0, MADEIRA); for (let i = 0; i < 4; i++) { const a = i * 1.571 + .785; cabo(ban, [[Math.cos(a) * .16, 0, Math.sin(a) * .16], [Math.cos(a) * .11, .44, Math.sin(a) * .11]], .014, MADEIRA, 1); }

  // luz: a luminária do teto (com sombra), a claridade geral e o azul da janela
  cena.add(new THREE.HemisphereLight(0xfff1dc, 0x5b4632, .75));
  const sol = new THREE.PointLight(0xffe2b8, 5.2, 9, 1.5); sol.position.set(.5, TETO - .36, 1.5); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -.002; sol.shadow.normalBias = .015; sol.shadow.camera.near = .25; sol.shadow.radius = 3; cena.add(sol);
  const noite = new THREE.PointLight(0x7f9dff, 1.1, 3.2, 1.8); noite.position.set(XE + .3, 1.5, mz); cena.add(noite);
  sombra();
  // onde não dá para pisar: [x0, x1, z0, z1]
  return [[XE, XE + 1.08, 1.16, ZP], [XD - .3, XD, 1.08, 2.02], [-2.45, -1.8, -.1, .5]];
}

function montarEstante(cena) {
  const mad = mat(0xffffff, .42, 0, { map: madeira([24, 42, 30]) }), P = .3;
  const tabua = (w, h, d, x, y, z) => caixa(cena, w, h, d, x, y, z, mad, .004);
  tabua(LARG + .06, .09, P - .03, 0, 0, -.01); tabua(LARG + .1, .034, P + .03, 0, 2.1, .008); tabua(LARG, .024, P, 0, .09, 0);
  for (const y of PRATELEIRAS) tabua(LARG, .024, P - .015, 0, y - .024, -.004);
  for (const s of [-1, 1]) tabua(.032, 2.1, P, s * (LARG / 2 + .016), 0, 0);
  // o fundo é iluminado por uma fita de LED embaixo de cada tábua: clarão em cima que some para baixo
  const topos = [2.1, ...PRATELEIRAS.map(y => y - .024)], bases = [...PRATELEIRAS, .114];
  const brilho = pintar(8, 256, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#ffd9a0"); d.addColorStop(.3, "#a8763f"); d.addColorStop(.75, "#4b3018"); d.addColorStop(1, "#2a1a0c"); g.fillStyle = d; g.fillRect(0, 0, w, h); });
  const FUNDO = mat(0x5a3f28, .8, 0, { emissive: 0xffffff, emissiveMap: brilho, emissiveIntensity: .42 }), LED = new THREE.MeshBasicMaterial({ color: 0xffe6bd });
  topos.forEach((t, i) => { placa(cena, LARG, t - bases[i], 0, (t + bases[i]) / 2, -.14, FUNDO); const f = caixa(cena, LARG - .04, .005, .008, 0, t - .006, .118, LED, 0); f.castShadow = f.receiveShadow = false; });
  for (const x of [-.75, .75]) { const l = new THREE.SpotLight(0xffe4bd, 5, 4, .75, .8, 1.4); l.position.set(x, 2.3, 1.35); l.target.position.set(x, 1.05, -.1); cena.add(l, l.target); }
}

// pecas: [{ id, tipo, nome, rr, n, linha2, cor, forma, antiga, modelo }] (já agrupadas e ordenadas).
// abrirModelo(modelo) → Promise<Object3D já no tamanho>. ferramentas: ids das que estão na mesa (oficina.js).
// sombra(): pede para o jogo refazer as sombras (elas ficam paradas entre uma mudança e outra).
export function montarCasa({ pecas, env, abrirModelo, ferramentas = [], sombra = () => {} }) {
  const cena = new THREE.Scene();
  cena.background = new THREE.Color(0x0b0d18);
  cena.environment = env; cena.environmentIntensity = .32;
  const camera = new THREE.PerspectiveCamera(66, innerWidth / innerHeight, .03, 20);
  camera.position.set(1.15, 1.6, 2.55); camera.lookAt(.72, 1.25, 0);
  const solidos = [[-LARG / 2 - .05, LARG / 2 + .05, ZF, .17], [LUGAR.x - MESA.larg / 2, LUGAR.x + MESA.larg / 2, ZF, LUGAR.z + MESA.fundo / 2], ...montarQuarto(cena, sombra)];
  montarEstante(cena); juntar(cena);
  // plaquinha de latão no topo da estante
  placa(cena, .62, .075, 0, 2.18, .02, mat(0xffffff, .4, .3, { map: pintar(992, 120, (g, w, h) => { g.fillStyle = "#c7a55a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#7b6028"; g.lineWidth = 5; g.strokeRect(9, 9, w - 18, h - 18); g.fillStyle = "#2c2210"; g.font = "600 56px system-ui, sans-serif"; g.textAlign = "center"; g.fillText("Minha coleção · 私のカメラ", w / 2, 80); }) }));

  // mesa de trabalho, à direita da estante
  let mesa = null;
  function arrumarMesa(ids) {
    if (mesa) { cena.remove(mesa); mesa.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); o.shadow?.dispose?.(); }); }
    mesa = montarMesa(ids); cena.add(mesa); sombra();
  }
  arrumarMesa(ferramentas);

  const alvos = [];
  pecas.slice(0, CABEM).forEach((p, i) => {
    // em cada prateleira as peças ficam centralizadas
    const fil = Math.floor(i / POR_FILEIRA), nafila = Math.min(POR_FILEIRA, pecas.length - fil * POR_FILEIRA), col = i % POR_FILEIRA;
    const x = (col - (nafila - 1) / 2) * VAO, y = PRATELEIRAS[ORDEM[fil]];
    const vaga = new THREE.Group(); vaga.position.set(x, y, -.02); vaga.rotation.y = -.18; cena.add(vaga);
    const mini = miniatura(p.forma, p.antiga); vaga.add(mini);
    if (p.modelo) abrirModelo(p.modelo).then(obj => {
      if (!obj) return;
      const cx = new THREE.Box3().setFromObject(obj); obj.position.y -= cx.min.y;
      obj.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
      vaga.remove(mini); vaga.add(obj); sombra();
    });
    const et = new THREE.Mesh(new THREE.PlaneGeometry(.16, .06), mat(0xffffff, .9, 0, { map: etiquetaTex(p.nome, p.linha2, p.cor) }));
    et.position.set(x, y - .031, .149); et.rotation.x = -.12; cena.add(et); // pendurada na frente da tábua, sem tapar a peça
    const area = new THREE.Mesh(new THREE.BoxGeometry(VAO * .9, .2, .26), new THREE.MeshBasicMaterial({ visible: false }));
    area.position.set(x, y + .09, .01); area.userData.peca = p; cena.add(area); alvos.push(area);
  });
  // o que está no centro da tela, perto: { peca } ou { abre: "bancada" | "online" }, ou null
  const ray = new THREE.Raycaster(); ray.far = ALCANCE; const CENTRO = new THREE.Vector2();
  function mirar() {
    camera.updateMatrixWorld(); ray.setFromCamera(CENTRO, camera);
    const u = ray.intersectObjects([...alvos, ...mesa.userData.alvos])[0]?.object.userData;
    return u?.peca ? { peca: u.peca } : u?.abre ? { abre: u.abre } : null;
  }
  const RAIO = .2;
  function livre(x, z) {
    if (x < XE + RAIO || x > XD - RAIO || z < ZF + RAIO || z > ZP - RAIO) return false;
    return !solidos.some(([a, b, c, d]) => x > a - RAIO && x < b + RAIO && z > c - RAIO && z < d + RAIO);
  }
  // roda do mouse: aproxima o olhar, sem andar
  function roda(dy) { camera.fov = Math.max(26, Math.min(66, camera.fov + dy * .03)); camera.updateProjectionMatrix(); }
  function redimensionar() { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
  return { cena, camera, mirar, livre, arrumarMesa, roda, redimensionar, total: pecas.length };
}
