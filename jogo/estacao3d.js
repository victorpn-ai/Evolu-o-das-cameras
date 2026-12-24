// A entrada do metrô, no térreo do prédio vizinho (ESTACAO, em escada.js): fachada de granito com a faixa acesa, a escada
// funda de verdade, com corrimãos de inox, e lá embaixo o saguão com as catracas e as máquinas de bilhete.
// Sem luz nova na rua: a luz daqui é assada na montagem (assado.js).
import * as THREE from "three";
import { ESTACAO } from "./escada.js";
import { criarAssado } from "./assado.js";
import { tela, textura, JP } from "./passeios/base.js";
import { LUGARES, CASA } from "./passeios/calendario.js";

const { degraus: DEGRAUS, espelho: ESPELHO, piso: PISO } = ESTACAO;

export function montarEstacao(escada) {
  const { x0, x1, z: zf, y, alto } = ESTACAO, L = x1 - x0, xm = (x0 + x1) / 2; escada.cena.remove(escada.fechoEstacao);
  const zs = zf - 1.15, zb = zs - DEGRAUS * PISO, yb = y - DEGRAUS * ESPELHO; // começo e fim da escada; piso do saguão
  const sx0 = x0 - 1.5, sx1 = x1 + 1.7, sz = zb - 8.2, sy = yb + 2.75;        // o saguão é mais largo que a escada
  const chao = (z) => z > zs ? y : Math.max(yb, y - (zs - z) / PISO * ESPELHO), teto = (z) => z > zs ? y + alto - .12 : sy + (z - zb) / (zs - zb) * (y + alto - .12 - sy);

  const luzes = []; for (const z of [zf - .55, zs - .9, zs - 2.4, zs - 3.9, zb + .3]) luzes.push({ x: xm, y: teto(z) - .15, z, cor: 0xfff4e0, forca: 1.15 });
  for (const z of [zb - 1.4, zb - 3.6, zb - 5.8, zb - 7.6]) for (const x of [xm - 1.6, xm + 1.6]) luzes.push({ x, y: sy - .1, z, cor: 0xf4fbff, forca: 1.25 });
  const A = criarAssado({ luzes, ambiente: 0x8a8c8c, alcance: 1.1 });

  // ---------- texturas ----------
  const pinta = (w, h, f) => textura(tela(w, h, f)), letra = (c, t, x, y0, tam, cor = "#fff", al = "center", max, peso = 800) => { c.font = `${peso} ${tam}px ${JP}`; c.fillStyle = cor; c.textAlign = al; c.textBaseline = "middle"; c.fillText(t, x, y0, max); };
  const sujo = (c, w, h, n, a) => { for (let i = 0; i < n; i++) { const v = Math.sin(i * 91.7) * 4375.5, u = Math.sin(i * 47.3) * 9321.1; c.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(40,34,24,${a})`; c.fillRect((v - Math.floor(v)) * w, (u - Math.floor(u)) * h, 1 + i % 3, 1 + i % 2); } };
  // azulejo creme de 10 × 20 cm, cada peça com um tom e um brilho; mundo: 1,2 m
  const azulejo = (h, s, l) => pinta(1024, 1024, (c, w, hh) => { c.fillStyle = "#a39f94"; c.fillRect(0, 0, w, hh);
    for (let j = 0; j < 12; j++) for (let i = 0; i < 6; i++) { const x = i * w / 6, yy = j * hh / 12, v = ((i * 7 + j * 13 + i * j) % 9) - 4, g = c.createLinearGradient(x, yy, x + 40, yy + 85); g.addColorStop(0, `hsl(${h},${s}%,${l + 4 + v * .5}%)`); g.addColorStop(1, `hsl(${h},${s}%,${l - 3 + v * .5}%)`); c.fillStyle = g; c.fillRect(x + 2.5, yy + 2.5, w / 6 - 5, hh / 12 - 5); c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(x + 5, yy + 4, w / 6 - 10, 2); c.fillStyle = "rgba(0,0,0,.12)"; c.fillRect(x + 5, yy + hh / 12 - 6, w / 6 - 10, 2); }
    sujo(c, w, hh, 2500, .06); });
  const granito = (base, manchas) => pinta(1024, 1024, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const v = Math.sin(i * 12.9898) * 43758.5453, u = Math.sin(i * 78.233) * 12543.123; c.fillStyle = manchas[i % manchas.length]; c.globalAlpha = .25 + (i % 5) * .1; c.fillRect((v - Math.floor(v)) * w, (u - Math.floor(u)) * h, 1 + i % 4, 1 + (i >> 2) % 4); } c.globalAlpha = 1; c.strokeStyle = "rgba(20,18,16,.55)"; c.lineWidth = 3; for (let i = 0; i <= 2; i++) { c.strokeRect(i * w / 2 - 1.5, -9, w / 2, h + 18); c.strokeRect(-9, i * h / 2 - 1.5, w + 18, h / 2); } });
  const M = {
    cor: A.mat(), parede: A.mat(azulejo(44, 22, 84), { metros: 1.2 }), faixa: A.mat(azulejo(214, 48, 34), { metros: 1.2 }),
    piso: A.mat(granito("#a7a49c", ["#8b8880", "#c4c1b8", "#6f6c66", "#d6d3ca"]), { metros: 1.2 }), degrau: A.mat(granito("#8f8c86", ["#75726c", "#aaa79f", "#5d5a55", "#bcb9b0"]), { metros: 1.2 }), escuro: A.mat(granito("#2b2a2c", ["#1c1b1d", "#46444a", "#5c5a60", "#131214"]), { metros: 1.2 }),
    forro: A.mat(pinta(512, 512, (c, w) => { c.fillStyle = "#dcdcd6"; c.fillRect(0, 0, w, w); for (let i = 0; i < 8; i++) { c.fillStyle = "rgba(0,0,0,.28)"; c.fillRect(0, i * 64, w, 3); c.fillStyle = "rgba(255,255,255,.4)"; c.fillRect(0, i * 64 + 3, w, 2); } }), { metros: 1.6 }),
    tatil: A.mat(pinta(256, 256, (c) => { c.fillStyle = "#c8921a"; c.fillRect(0, 0, 256, 256); for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const px = 26 + i * 51, py = 26 + j * 51, g = c.createRadialGradient(px - 5, py - 6, 2, px, py, 17); g.addColorStop(0, "#ffe07a"); g.addColorStop(.7, "#e8b32f"); g.addColorStop(1, "#a87510"); c.fillStyle = g; c.beginPath(); c.arc(px, py, 16, 0, 7); c.fill(); } }), { metros: .3 }),
  };
  const figura = (w, h, f) => A.mat(pinta(w, h, f)), INOX = { cor: 0xc4c9cc, luz: 1 }, G = { luz: 2 };

  // ---------- escada ----------
  A.folha(M.piso, "+y", xm, y + .001, (zf + zs) / 2, L, zf - zs, { sub: .22 }); A.oclui(x0, x1, y - .3, y - .01, zs, zf);
  for (let i = 0; i < DEGRAUS; i++) {
    const z = zs - i * PISO, yy = y - (i + 1) * ESPELHO; if (i % 2) A.oclui(x0, x1, yy - .3, yy - .01, z - PISO, z);
    A.folha(M.degrau, "-z", xm, yy + ESPELHO / 2, z - .0005, L, ESPELHO, { sub: .4, ganho: .72 }); // espelho: quem está na rua não vê, quem volta vê
    A.folha(M.degrau, "+y", xm, yy, z - PISO / 2, L, PISO, { sub: .3 });
    const q = i === DEGRAUS - 1 ? null : z - PISO; if (q !== null) { A.folha(M.cor, "+y", xm, yy + .003, q + .035, L - .16, .045, { cor: 0x2a2b2d, sub: .5 }); A.folha(M.cor, "+y", xm, yy + .004, q + .011, L - .16, .016, { cor: 0xe0ab22, sub: .5 }); }
  }
  A.folha(M.cor, "+y", xm, y + .003, zs + .035, L - .16, .045, { cor: 0x2a2b2d }); A.folha(M.cor, "+y", xm, y + .004, zs + .011, L - .16, .016, { cor: 0xe0ab22 });
  A.folha(M.tatil, "+y", xm, y + .005, zs + .27, L - .5, .3, { sub: .25 }); A.folha(M.tatil, "+y", xm, yb + .005, zb - .45, L - .5, .3, { sub: .25 });

  // ---------- paredes e teto da escada ----------
  // a parede acompanha a escada: embaixo o rodapé escuro, no meio a faixa azul da linha, em cima o azulejo
  for (const [x, s] of [[x0 + .02, 1], [x1 - .02, -1]]) {
    const pano = (m, de, ate, d = 0, nt = 5) => A.malha(m, (i, j) => { const z = zf - .02 + (zb - zf + .02) * i, a = de(z), b = ate(z); return [x + s * d, a + (b - a) * j, z]; }, [s, 0, 0], 26, nt);
    pano(M.parede, (z) => chao(z) - .2, teto, 0, 9); pano(M.escuro, (z) => chao(z) - .2, (z) => chao(z) + .16, .012, 2); pano(M.faixa, (z) => chao(z) + 1.16, (z) => chao(z) + 1.34, .008, 1); pano(M.cor, (z) => chao(z) + 1.145, (z) => chao(z) + 1.16, .012, 1);
    // dois corrimãos, um mais baixo, com os suportes
    for (const h of [.84, .62]) { const xc = x + s * .085, p = [[xc, y + h, zs + .32], [xc, y + h, zs + .02], [xc, yb + h, zb + .02], [xc, yb + h, zb - .3]]; for (let i = 0; i < 3; i++) A.cano(M.cor, p[i], p[i + 1], .021, INOX, 10); for (const q of p) A.geo(M.cor, new THREE.SphereGeometry(.021, 10, 8), new THREE.Matrix4().makeTranslation(...q), INOX); }
    for (let z = zs; z > zb; z -= 1.12) A.cano(M.cor, [x, chao(z) + .56, z], [x + s * .085, chao(z) + .82, z], .009, INOX, 6);
    A.oclui(...(s > 0 ? [x0 - .3, x0 + .01] : [x1 - .01, x1 + .3]), yb, y + 3, zb, zf);
  }
  { const xc = xm, p = (h) => [[xc, y + h, zs + .05], [xc, yb + h, zb - .05]]; for (const h of [.84, .62]) { const [a, b] = p(h); A.cano(M.cor, a, b, .023, INOX, 10); } // corrimão do meio
    for (const [z, b] of [[zs + .05, y], [zs - 1.4, 0], [zs - 2.8, 0], [zs - 4.2, 0], [zb - .05, yb]]) A.cano(M.cor, [xc, b || chao(z) - .1, z], [xc, (b || chao(z)) + .86, z], .02, INOX, 10); }
  const Y = [0, Math.cos(Math.atan2(teto(zs) - sy, zs - zb)), Math.sin(Math.atan2(teto(zs) - sy, zs - zb))];
  A.malha(M.forro, (i, j) => { const z = zf + (zs - zf) * j; return [x0 + L * i, teto(zf), z]; }, [0, -1, 0], 6, 3); A.malha(M.forro, (i, j) => { const z = zs + (zb - zs) * j; return [x0 + L * i, teto(z), z]; }, [0, -Y[1], Y[2]], 6, 12);
  for (const x of [x0 + L * .3, x0 + L * .7]) { // luminárias em linha
    A.caixa(M.cor, x - .06, x + .06, teto(zf) - .035, teto(zf), zs + .1, zf - .2, { cor: 0xfffbf0, ganho: 1.7, ...G });
    A.malha(M.cor, (i, j) => { const z = zs - .1 + (zb - zs + .2) * j; return [x - .06 + .12 * i, teto(z) - .03, z]; }, [0, -Y[1], Y[2]], 1, 1, { cor: 0xfffbf0, ganho: 1.7, luz: 2 });
  }

  // ---------- saguão ----------
  A.folha(M.piso, "+y", (sx0 + sx1) / 2, yb, (sz + zb) / 2, sx1 - sx0, zb - sz, { sub: .35 }); A.folha(M.forro, "-y", (sx0 + sx1) / 2, sy, (sz + zb) / 2, sx1 - sx0, zb - sz, { sub: .5 });
  A.folha(M.parede, "+z", (sx0 + sx1) / 2, (yb + sy) / 2, sz, sx1 - sx0, sy - yb, { sub: .35 }); A.folha(M.parede, "+x", sx0, (yb + sy) / 2, (sz + zb) / 2, zb - sz, sy - yb, { sub: .35 }); A.folha(M.parede, "-x", sx1, (yb + sy) / 2, (sz + zb) / 2, zb - sz, sy - yb, { sub: .35 });
  A.folha(M.faixa, "+z", (sx0 + sx1) / 2, yb + 1.25, sz + .008, sx1 - sx0, .18); A.oclui(sx0, sx1, yb - .3, yb - .005, sz, zb);
  for (const x of [xm - 1.6, xm + 1.6]) for (const z of [zb - 1.4, zb - 3.6, zb - 5.8]) A.caixa(M.cor, x - .09, x + .09, sy - .03, sy, z - .6, z + .6, { cor: 0xf6fdff, ganho: 1.7, ...G });
  for (const x of [x0 - .1, x1 + .1]) A.caixa(M.escuro, x - .2, x + .2, yb, sy, zb - 5.6, zb - 5.2, { oclui: true, sub: .4 }); // colunas, atrás das catracas
  // catracas: corpos baixos e compridos, com o leitor azul aceso e a seta
  const seta = figura(128, 128, (c) => { c.fillStyle = "#06150c"; c.fillRect(0, 0, 128, 128); c.fillStyle = "#3dff8a"; c.beginPath(); c.moveTo(64, 14); c.lineTo(112, 64); c.lineTo(82, 64); c.lineTo(82, 114); c.lineTo(46, 114); c.lineTo(46, 64); c.lineTo(16, 64); c.fill(); }), leitor = figura(128, 128, (c) => { c.fillStyle = "#0d1b3a"; c.fillRect(0, 0, 128, 128); c.strokeStyle = "#52b7ff"; c.lineWidth = 9; c.beginPath(); c.arc(64, 64, 42, 0, 7); c.stroke(); letra(c, "IC", 64, 68, 44); });
  const zc = zb - 2.7; for (let i = 0; i <= 5; i++) { const x = x0 - .55 + i * .86; A.caixa(M.cor, x - .11, x + .11, yb, yb + .92, zc - 1.5, zc, { cor: 0xd3d7d8, oclui: true, sub: .4 }); A.caixa(M.cor, x - .115, x + .115, yb + .92, yb + 1.0, zc - 1.52, zc + .02, { cor: 0x3a4046 });
    A.folha(seta, "+z", x, yb + .74, zc + .004, .16, .16, G); A.malha(leitor, (s, t) => [x - .085 + .17 * s, yb + 1.003 + .05 * t, zc - .02 - .2 * t], [0, .97, .24], 1, 1, G); A.folha(M.cor, "+z", x, yb + .12, zc + .003, .2, .12, { cor: 0xe0ab22 });
    if (i < 5) for (const s of [0, 1]) A.caixa(M.cor, x + (s ? .53 : .12), x + (s ? .74 : .33), yb + .35, yb + .85, zc - .8, zc - .77, { cor: 0xf0a52c, luz: 1 }); }
  const placaLonga = figura(2048, 200, (c, w, h) => { c.fillStyle = "#15202b"; c.fillRect(0, 0, w, h); const ls = [["JY", "山手線", "#80c241"], ["G", "銀座線", "#f39700"], ["Z", "半蔵門線", "#8f76d6"]]; ls.forEach(([n, t, cor], i) => { const x = 70 + i * 560; c.strokeStyle = cor; c.lineWidth = 16; c.fillStyle = "#fff"; c.beginPath(); c.arc(x + 50, 100, 54, 0, 7); c.fill(); c.stroke(); letra(c, n, x + 50, 104, 52, "#15202b"); letra(c, t, x + 130, 84, 76, "#fff", "left"); letra(c, ["Yamanote", "Ginza", "Hanzomon"][i], x + 132, 150, 34, "#b9c6d2", "left", 300, 600); }); letra(c, "↑", w - 150, 100, 150, "#ffd23c"); });
  A.caixa(M.cor, xm - 2.2, xm + 2.2, sy - .62, sy - .18, zc - .62, zc - .5, { cor: 0x10161c }); A.folha(placaLonga, "+z", xm, sy - .4, zc - .495, 4.3, .42, { ...G, ganho: 1.25 });
  // máquinas de bilhete na parede do fundo, com o mapa por cima
  const maq = figura(512, 1024, (c) => { c.fillStyle = "#e4e6e3"; c.fillRect(0, 0, 512, 1024); c.fillStyle = "#1d5fa8"; c.fillRect(0, 0, 512, 110); letra(c, "きっぷ・チャージ", 256, 58, 54, "#fff", "center", 480); c.fillStyle = "#0b1a28"; c.fillRect(46, 150, 420, 300); Object.values(LUGARES).forEach((l, i) => { c.fillStyle = l.cor; c.fillRect(62 + (i % 3) * 132, 170 + (i / 3 | 0) * 134, 122, 120); letra(c, l.linha, 123 + (i % 3) * 132, 230 + (i / 3 | 0) * 134, 46); }); c.fillStyle = "#22282c"; c.fillRect(60, 520, 170, 30); c.fillRect(290, 500, 150, 70); c.fillStyle = "#e6b62a"; c.fillRect(60, 580, 80, 46); c.fillStyle = "#aeb5b2"; c.fillRect(46, 700, 420, 230); c.fillStyle = "#8d9591"; c.fillRect(130, 730, 250, 60); });
  for (const x of [xm - 1.35, xm - .45, xm + .45, xm + 1.35]) { A.caixa(M.cor, x - .4, x + .4, yb, yb + 1.85, sz, sz + .42, { cor: 0xaeb4b2, oclui: true }); A.folha(maq, "+z", x, yb + .93, sz + .424, .76, 1.76, { luz: 2, ganho: .92 }); }

  // ---------- mapa de linhas: é o painel que o jogador abre ----------
  const ls = [CASA, ...Object.values(LUGARES)], mapa = figura(1536, 960, (c, w, h) => {
    c.fillStyle = "#fbfbf7"; c.fillRect(0, 0, w, h); c.fillStyle = "#15202b"; c.fillRect(0, 0, w, 130); letra(c, "路線図", 48, 68, 74, "#fff", "left"); letra(c, "Casa e passeios para fotografar", w - 48, 70, 42, "#ffd23c", "right", 900, 600);
    c.strokeStyle = "#dfe3e0"; c.lineWidth = 14; for (const [a, b] of [[0, 560], [420, 960], [900, 960]]) { c.beginPath(); c.moveTo(a, b); c.bezierCurveTo(a + 260, b - 330, a + 420, 330, a + 720, 180); c.stroke(); }
    ls.forEach((l, i) => { const x = 138 + i * 252; if (i) { c.fillStyle = l.cor; c.fillRect(x - 252, 388, 252, 26); } });
    ls.forEach((l, i) => { const x = 138 + i * 252, est = l.estacao || l.jp; c.fillStyle = "#fff"; c.strokeStyle = l.cor; c.lineWidth = 16; c.beginPath(); c.roundRect(x - 66, 322, 132, 158, 26); c.fill(); c.stroke(); letra(c, l.linha, x, 370, 50, "#17211d"); letra(c, l.num, x, 432, 60, "#17211d"); letra(c, est, x, 540, est.length > 4 ? 40 : 52, "#17211d", "center", 236); const p = l.nome.split(" "); letra(c, p.slice(0, 2).join(" "), x, 596, 28, "#46524d", "center", 236, 600); letra(c, p.slice(2).join(" "), x, 632, 28, "#46524d", "center", 236, 600); });
    c.fillStyle = "#c4241c"; c.fillRect(48, 740, w - 96, 130); letra(c, "本日の見どころは駅の案内板で", w / 2, 806, 62);
  });
  { const X = x1 - .03, cz = zf - 1.2; A.caixa(M.cor, X - .06, X, y + 1.0, y + 2.2, cz - .96, cz + .96, { cor: 0x9fa6aa, luz: 1 }); A.folha(mapa, "-x", X - .064, y + 1.6, cz, 1.82, 1.12, { ...G, ganho: 1.05 }); }

  // ---------- cartazes em molduras acesas, na parede da esquerda ----------
  const cena = { "弘前 桜": ["#ffd1df", "#f59ab8", (c) => { c.fillStyle = "#5b4636"; c.fillRect(300, 330, 180, 60); c.fillStyle = "#f4f1ea"; for (const [a, b, l] of [[310, 270, 160], [325, 215, 130], [345, 165, 90]]) { c.fillRect(a, b, l, 50); c.fillStyle = "#2f4a45"; c.beginPath(); c.moveTo(a - 18, b + 6); c.lineTo(a + 14, b - 18); c.lineTo(a + l - 14, b - 18); c.lineTo(a + l + 18, b + 6); c.fill(); c.fillStyle = "#f4f1ea"; } for (let i = 0; i < 260; i++) { const u = Math.abs(Math.sin(i * 37.7)), v = Math.abs(Math.sin(i * 11.3)); c.fillStyle = ["#ffe6ee", "#ff9dbd", "#ffc4d6"][i % 3]; c.beginPath(); c.arc(u * 512, i < 190 ? v * 190 : 400 + v * 180, 9 + i % 14, 0, 7); c.fill(); } }],
    "鎌倉 海": ["#7fd0ea", "#1f7fb5", (c) => { c.fillStyle = "#fff3cf"; c.beginPath(); c.arc(390, 150, 54, 0, 7); c.fill(); c.fillStyle = "#136a9c"; c.fillRect(0, 330, 512, 250); c.fillStyle = "rgba(255,255,255,.5)"; for (let i = 0; i < 26; i++) c.fillRect((i * 97) % 480, 345 + i * 9, 60, 3); c.fillStyle = "#1f7a4b"; c.fillRect(60, 380, 390, 118); c.fillStyle = "#f3ecd2"; c.fillRect(60, 380, 390, 62); c.fillStyle = "#17324a"; for (let i = 0; i < 6; i++) c.fillRect(78 + i * 62, 392, 46, 40); }],
    "富士 冬": ["#2d4a86", "#f0a47c", (c) => { c.fillStyle = "#3b4d7c"; c.beginPath(); c.moveTo(0, 470); c.quadraticCurveTo(170, 380, 226, 190); c.lineTo(290, 190); c.quadraticCurveTo(345, 380, 512, 470); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(192, 285); c.lineTo(226, 190); c.lineTo(290, 190); c.lineTo(324, 285); c.lineTo(292, 262); c.lineTo(272, 300); c.lineTo(250, 262); c.lineTo(226, 296); c.fill(); c.fillStyle = "#1b2440"; c.fillRect(0, 468, 512, 120); }] };
  Object.entries(cena).forEach(([t, [a, b, desenho]], i) => { const z = zf - .62 - i * 1.3, yy = chao(z - .3) + 1.98 - (i ? .1 : .33), m = figura(512, 724, (c) => { const g = c.createLinearGradient(0, 0, 0, 580); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, 512, 724); desenho(c); c.fillStyle = "#fbfaf5"; c.fillRect(0, 580, 512, 144); letra(c, t, 256, 632, 64, "#17211d"); letra(c, "写真を撮りに行こう", 256, 690, 30, "#8a2a20", "center", 440, 700); });
    A.caixa(M.cor, x0 + .02, x0 + .07, yy - .62, yy + .62, z - .46, z + .46, { cor: 0x9fa6aa, luz: 1 }); A.folha(m, "+x", x0 + .074, yy, z, .8, 1.12, { ...G, ganho: 1.02 }); });

  // ---------- fachada ----------
  const zz = zf + .06; for (const [a, b] of [[x0 - .34, x0 + .012], [x1 - .012, x1 + .34]]) A.caixa(M.escuro, a, b, y, y + alto + .02, zf - .25, zz, { sub: .4, luz: 1, ganho: 1.5 });
  A.caixa(M.cor, x0, x1, y + alto - .2, y + alto + .02, zf - .34, zz - .02, { cor: 0xaab0b3, luz: 1 }); for (let i = 1; i < 4; i++) A.folha(M.cor, "+z", xm, y + alto - .2 + i * .055, zz - .018, L, .006, { cor: 0x3c4245, luz: 1 }); // caixa da porta de enrolar
  const faixa = figura(2048, 340, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1b2a3a"); g.addColorStop(1, "#111c27"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#2f9be0"; c.fillRect(0, h - 26, w, 26);
    c.fillStyle = "#fff"; c.beginPath(); c.arc(170, 156, 108, 0, 7); c.fill(); c.strokeStyle = "#2f9be0"; c.lineWidth = 26; c.beginPath(); c.arc(170, 156, 84, 0, 7); c.stroke(); c.fillStyle = "#15202b"; c.beginPath(); c.moveTo(118, 200); c.lineTo(118, 112); c.lineTo(170, 166); c.lineTo(222, 112); c.lineTo(222, 200); c.lineWidth = 24; c.lineJoin = "round"; c.strokeStyle = "#15202b"; c.stroke();
    letra(c, "渋谷駅", 320, 122, 150, "#fff", "left"); letra(c, "Shibuya Station", 326, 240, 64, "#c9d6e2", "left", 700, 600); ["#80c241", "#f39700", "#8f76d6", "#9c5e31"].forEach((cor, i) => { c.fillStyle = cor; c.beginPath(); c.arc(960 + i * 118, 156, 48, 0, 7); c.fill(); letra(c, ["JY", "G", "Z", "F"][i], 960 + i * 118, 160, 46); });
    c.fillStyle = "#ffd21f"; c.beginPath(); c.roundRect(1520, 40, 480, 232, 22); c.fill(); letra(c, "出口", 1640, 158, 100, "#15202b"); letra(c, "8b", 1880, 160, 170, "#15202b"); });
  A.caixa(M.cor, x0 - .36, x1 + .36, y + alto + .02, y + alto + .68, zf - .02, zf + .3, { cor: 0x39434c, luz: 1 }); A.folha(faixa, "+z", xm, y + alto + .35, zf + .304, L + .7, .62, { ...G, ganho: 1.3 }); A.caixa(M.cor, x0, x1, y + alto - .005, y + alto + .02, zf + .08, zf + .26, { cor: 0xfffaf0, ganho: 1.9, ...G });
  // placa que sai da parede, para quem vem pela calçada; plaquinhas nas colunas
  const saia = figura(300, 720, (c, w, h) => { c.fillStyle = "#15202b"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f9be0"; c.lineWidth = 20; c.fillStyle = "#fff"; c.beginPath(); c.arc(150, 130, 88, 0, 7); c.fill(); c.stroke(); letra(c, "駅", 150, 136, 104, "#15202b"); [..."渋谷駅"].forEach((l, i) => letra(c, l, 150, 300 + i * 104, 96)); c.fillStyle = "#ffd21f"; c.fillRect(0, 600, w, 120); letra(c, "8b", 150, 662, 96, "#15202b"); });
  { const X = x1 + .2; A.caixa(M.cor, X - .07, X + .07, y + 2.0 + alto - .9, y + 3.3 + alto - .9, zf + .32, zf + .88, { cor: 0x232c34, luz: 1 }); for (const d of ["+x", "-x"]) A.folha(saia, d, X + (d === "+x" ? .074 : -.074), y + 2.65 + alto - .9, zf + .6, .52, 1.25, { ...G, ganho: 1.25 }); }
  const aviso = figura(256, 512, (c) => { c.fillStyle = "#fbfaf5"; c.fillRect(0, 0, 256, 512); c.fillStyle = "#1d5fa8"; c.fillRect(0, 0, 256, 90); letra(c, "ご案内", 128, 48, 52); letra(c, "始発 5:00", 128, 150, 40, "#17211d"); letra(c, "終電 0:36", 128, 210, 40, "#c4241c"); c.fillStyle = "#17211d"; for (let i = 0; i < 9; i++) c.fillRect(30, 270 + i * 22, 196 - (i * 37) % 70, 7); });
  A.folha(aviso, "+z", x0 - .16, y + 1.55, zz + .004, .24, .48, { luz: 2, ganho: .75 }); const el = figura(256, 256, (c) => { c.fillStyle = "#1d5fa8"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "#fff"; c.lineWidth = 10; c.strokeRect(26, 26, 204, 204); letra(c, "↓", 128, 132, 170); }); A.folha(el, "+z", x1 + .16, y + 1.7, zz + .004, .22, .22, { luz: 2, ganho: .8 });

  const g = A.fechar(escada.cena);
  // a luz de dentro no chão da calçada
  const brilho = new THREE.Mesh(new THREE.PlaneGeometry(L + 1.4, 2), new THREE.MeshBasicMaterial({ map: textura(tela(256, 256, (c) => { const q = c.createRadialGradient(128, 0, 10, 128, 0, 200); q.addColorStop(0, "rgba(255,246,228,.62)"); q.addColorStop(1, "rgba(255,246,228,0)"); c.fillStyle = q; c.fillRect(0, 0, 256, 256); })), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); brilho.rotation.x = -Math.PI / 2; brilho.position.set(xm, y + .008, zf + 1.0); g.add(brilho);
  return g;
}
