// Cruzamento de Shibuya: todos atravessam ao mesmo tempo, em todas as direções, e depois é a vez dos carros.
import * as THREE from "three";
import * as B from "./base.js";
import { gerador } from "../estoque.js";

// Ciclo do sinal, em segundos: de 1 a 21 as pessoas atravessam; de 25 a 45 passam os carros.
const CICLO = 48, PED = 1, CARROS = 25;
const RUA = { z0: -23, z1: -5, x: 7.5 }; // a rua larga vai de lado a lado; a outra sobe em frente, entre x = -7,5 e 7,5
const HACHIKO = { x: -10.6, z: 1.5 };
const suave = (k) => { k = THREE.MathUtils.clamp(k, 0, 1); return k * k * (3 - 2 * k); };
export const vezDosCarros = (t) => { const c = t % CICLO; return c > CARROS - 1 && c < CICLO - 1; };

export function montar({ cena, renderer, sit }) {
  const acaso = gerador(29), rnd = (a, b) => a + acaso() * (b - a), um = (l) => l[acaso() * l.length | 0];
  const chuva = sit.tempo === "chuva", neve = sit.tempo === "neve", luzes = sit.eventos.includes("luzes"), molhado = chuva || luzes;
  const ceu = B.ceuELuz(cena, renderer, { hora: sit.hora, tempo: sit.tempo, giro: sit.hora === "tarde" ? -24 : 128, alcance: 40, centro: [0, 0, -14], nevoa: .0034, mudar: sit.hora === "noite" ? { hor: 0x4a3a63, meio: 0x1a1d3c, amb: .5, ev: 6.8 } : sit.hora === "tarde" ? { alt: 11 } : {} });
  const { noite } = ceu, L = B.criarLotes(cena), brilho = noite ? 1.7 : sit.hora === "tarde" ? 1.05 : .92, anim = [];
  B.carro.limpar();

  // ---------- chão ----------
  const asf = B.chaoTex(neve ? "#8d949c" : molhado ? "#2a2c30" : "#4a4c50", neve ? ["#c9d1d9", "#6d747b", "#e2e8ee"] : ["#5b5e63", "#3c3e42", "#66696e"], rnd), mAsf = new THREE.MeshStandardMaterial({ map: asf, roughness: molhado ? .5 : .93 });
  L.por(new THREE.PlaneGeometry(260, 200).rotateX(-Math.PI / 2), mAsf, B.matriz(0, 0, -60), { metros: 4 });
  const calc = B.textura(B.tela(512, 512, (g) => { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const v = (neve ? 214 : 158) + rnd(-14, 14); g.fillStyle = `rgb(${v},${v - 3},${v - 9})`; g.fillRect(i * 64 + 1, j * 64 + 1, 62, 62); } }), true), mCalc = new THREE.MeshStandardMaterial({ map: calc, roughness: molhado ? .5 : .9 }), mGuia = B.mat(0xb9b8b2, .85);
  const calcada = (x0, x1, z0, z1) => { L.bloco((x0 + x1) / 2, -.2, (z0 + z1) / 2, x1 - x0, .34, z1 - z0, mCalc, { metros: 3.2 }); for (const z of [z0, z1]) L.bloco((x0 + x1) / 2, -.2, z, x1 - x0, .345, .16, mGuia); for (const x of [x0, x1]) L.bloco(x, -.2, (z0 + z1) / 2, .16, .345, z1 - z0, mGuia); };
  calcada(-120, 120, -5, 22); calcada(-120, -7.5, -120, -23); calcada(7.5, 120, -120, -23);
  const mFaixa = B.mat(neve ? 0xe8eef4 : 0xe9e8e2, molhado ? .45 : .85), faixa = (x, z, w, d, g = 0) => L.por(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), mFaixa, B.matriz(x, .012, z, 0, g, 0), { sombra: false });
  // zebras: listras ao longo da direção de quem anda, enfileiradas de través
  const zebra = (a, b, larg) => { const dx = b[0] - a[0], dz = b[1] - a[1], c = Math.hypot(dx, dz), g = Math.atan2(dx, dz), n = Math.floor(c / .95); for (let i = 0; i < n; i++) { const k = (i + .5) / n; faixa(a[0] + dx * k, a[1] + dz * k, larg, .47, g); } };
  zebra([-10, -5.4], [-10, -22.6], 4.2); zebra([10, -5.4], [10, -22.6], 4.2); zebra([-7.1, -25.4], [7.1, -25.4], 4); zebra([-7.2, -6.6], [7.2, -21.4], 5); zebra([7.2, -6.6], [-7.2, -21.4], 5);
  for (const s of [-1, 1]) { faixa(s * 13.6, s > 0 ? -18.7 : -9.4, .45, 8); for (let i = 0; i < 16; i++) { faixa(s * (17 + i * 6), -14, 3.4, .16); for (const z of [-9.6, -18.4]) faixa(s * (17 + i * 6), z, 2, .13); } } for (let i = 0; i < 14; i++) faixa(0, -31 - i * 6, .16, 3.4);

  // ---------- prédios ----------
  const andar = 3.5, tijolos = [["#c8c4ba", "#8fa3b4"], ["#8c8f94", "#6f8799"], ["#e3e0d8", "#7d93a6"], ["#a48f7c", "#6c7f8f"], ["#54585f", "#7c95aa"], ["#b9bfc4", "#5f7a90"]].map(([par, vid], k) => {
    const cort = k % 3 === 1, par2 = B.tela(512, 512, (g, w, h) => { g.fillStyle = par; g.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = vid; const [a, b, c, d] = cort ? [i * 128 + 4, j * 128 + 18, 120, 100] : [i * 128 + 16, j * 128 + 34, 96, 66]; g.fillRect(a, b, c, d); g.fillStyle = "rgba(255,255,255,.22)"; g.beginPath(); g.moveTo(a, b + d); g.lineTo(a + c * .55, b); g.lineTo(a + c * .8, b); g.lineTo(a + c * .25, b + d); g.fill(); g.fillStyle = "rgba(20,25,30,.6)"; g.fillRect(a + c / 2 - 2, b, 4, d); } });
    const luz = B.tela(512, 512, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (acaso() < (noite ? .72 : .3)) { const gr = g.createLinearGradient(0, j * 128 + 30, 0, j * 128 + 110); const c = um(["255,226,170", "255,240,214", "214,232,255", "255,208,140"]); gr.addColorStop(0, `rgba(${c},1)`); gr.addColorStop(1, `rgba(${c},.35)`); g.fillStyle = gr; const [a, b, w, h] = cort ? [i * 128 + 4, j * 128 + 18, 120, 100] : [i * 128 + 16, j * 128 + 34, 96, 66]; g.fillRect(a, b, w, h); } });
    return new THREE.MeshStandardMaterial({ map: B.textura(par2, true), emissive: 0xffffff, emissiveMap: B.textura(luz, true), emissiveIntensity: noite ? 1.15 : sit.hora === "tarde" ? .35 : .08, roughness: .55 }); });
  const mTopo = B.mat(0x5d6064, .9), mFerro = B.mat(0x3a3d42, .6, .4);
  const vitrine = [["#fff3d6", ["本", "BOOKS"]], ["#ffe0a0", ["ラーメン", "24時間"]], ["#e8f4ff", ["薬", "ドラッグ"]], ["#ffd9e2", ["コスメ"]], ["#f4ffe8", ["コンビニ", "いらっしゃいませ"]], ["#fff0e0", ["喫茶", "COFFEE"]]].map(([c, l]) => { const t = B.textura(B.tela(512, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 60; i++) { g.fillStyle = um(["#b5342b", "#2f5f8f", "#3d7a4a", "#d8a03c", "#6d5a86", "#444", "#fff"]); g.globalAlpha = .75; g.fillRect(rnd(0, 512), 110 + (i % 4) * 34, rnd(8, 26), rnd(14, 28)); } g.globalAlpha = 1; g.fillStyle = "#23262b"; g.fillRect(0, 0, 512, 62); for (const x of [0, 168, 338, 506]) g.fillRect(x, 0, 6, 256); g.fillStyle = "#fff"; g.font = `800 42px ${B.JP}`; g.textAlign = "center"; g.fillText(l.join("  "), 256, 46); })); return new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(1, 1, 1).multiplyScalar(noite ? 1.35 : .8) }); });
  // letreiros: fundo, tinta e texto; viram um atlas de materiais acesos
  const placas = [["#e2231a", "#fff", "カラオケ"], ["#0b5fb0", "#fff", "カメラ"], ["#ffd400", "#1a1a1a", "居酒屋"], ["#111", "#ff4fa0", "ネオン酒場"], ["#fff", "#d6001c", "すし"], ["#0d8a4a", "#fff", "漫画"], ["#5a1a8a", "#ffe9a0", "ゲーム"], ["#ff6a00", "#fff", "牛丼"], ["#101828", "#5fe0ff", "音楽"], ["#fff6e0", "#8a1c1c", "森写真機店"], ["#c3002f", "#fff", "靴"], ["#00a0a8", "#fff", "歯科"]].map(([f, c, t]) => { const mk = (o) => new THREE.MeshBasicMaterial({ map: B.letreiro([t], { fundo: f, cor: c, ...o }), color: new THREE.Color(1, 1, 1).multiplyScalar(brilho) }); return { v: mk({ w: 128, h: 512, emPe: true }), h: mk({ w: 512, h: 128 }) }; });
  // face: 's' = virada para nós (+z), 'e' = para a direita (+x), 'o' = para a esquerda (-x)
  function predio(x0, x1, z0, z1, h, k, faces, n = 1) {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; L.bloco(cx, 0, cz, x1 - x0, h, z1 - z0, tijolos[k % tijolos.length], { metros: andar * 4 }); L.bloco(cx, h, cz, x1 - x0 + .3, .5, z1 - z0 + .3, mTopo); L.bloco(cx + rnd(-2, 2), h + .5, cz, 3, rnd(1.6, 3), 3, mFerro);
    for (const f of faces) {
      const larg = f === "s" ? x1 - x0 : z1 - z0, pos = (u, y, sai) => f === "s" ? B.matriz(cx + u, y, z1 + sai) : f === "e" ? B.matriz(x1 + sai, y, cz - u, 0, Math.PI / 2, 0) : B.matriz(x0 - sai, y, cz + u, 0, -Math.PI / 2, 0);
      const nv = Math.max(1, Math.round(larg / 6)); for (let i = 0; i < nv; i++) L.por(new THREE.PlaneGeometry(larg / nv - .3, 3), um(vitrine), pos((i + .5) / nv * larg - larg / 2, 1.66, .06), { sombra: false });
      L.por(new THREE.BoxGeometry(larg, .25, 1.1), mFerro, pos(0, 3.4, .5));
      for (let i = 0; i < n * 2; i++) { const p = um(placas), a = rnd(4.5, Math.min(9, h * .5)), y = rnd(4.2 + a / 2, Math.min(h - 1, 20) - a / 4), lado = i % 2 ? 1 : -1; // vertical, saindo da fachada
        const mx = pos(lado * (larg / 2 - .5 - (i >> 1) * 1.6), Math.max(y, 4 + a / 2), .75); L.por(new THREE.BoxGeometry(.28, a + .1, 1.36), mFerro, mx); for (const s of [-1, 1]) L.por(new THREE.PlaneGeometry(1.28, a), p.v, mx.clone().multiply(B.matriz(s * .15, 0, 0, 0, s * Math.PI / 2, 0)), { sombra: false }); }
      if (larg > 8) for (let i = 0; i < n; i++) L.por(new THREE.PlaneGeometry(Math.min(larg * .72, 9), 1.9), um(placas).h, pos(rnd(-.08, .08) * larg, 4.9 + i * 7 + rnd(0, 2), .1), { sombra: false });
    }
  }
  // Como quem sai pela saída Hachikō: o prédio de vidro com o telão grande em frente, a entrada da rua Center-gai à esquerda dele, a
  // torre redonda da moda mais longe à esquerda, na subida da Dōgenzaka, e o prédio dos letreiros na esquina da direita.
  predio(-31, -12, -48, -28, 33, 1, ["e"], 1); predio(-55, -37.5, -46, -28, 24, 3, ["s", "e"], 2); predio(-100, -74, -46, -28, 22, 5, ["s"], 2);
  predio(12, 27, -45.6, -28, 29, 0, ["s", "o"], 1); predio(27.4, 44, -46, -28, 24, 3, ["s"], 2); predio(45, 66, -46, -28, 21, 4, ["s"], 2); predio(67, 92, -46, -28, 31, 2, ["s"], 2);
  { // Center-gai: rua estreita de letreiros, com o arco na entrada
    predio(-44, -37.5, -96, -46.4, 19, 4, ["e"], 3); predio(-31, -29, -96, -48.4, 21, 2, ["o"], 3); predio(-46, -26, -112, -97, 26, 5, ["s"], 2);
    for (const x of [-37, -31.5]) L.cilindro(x, 0, -27.3, .14, .16, 6.4, mFerro); L.bloco(-34.25, 5.2, -27.3, 6, 1.5, .3, mFerro);
    const m = new THREE.MeshBasicMaterial({ map: B.letreiro(["センター街", "CENTER GAI"], { w: 768, h: 192, fundo: "#f3c51c", cor: "#b3141c" }), color: new THREE.Color(1, 1, 1).multiplyScalar(brilho) }); L.por(new THREE.PlaneGeometry(5.8, 1.36), m, B.matriz(-34.25, 5.95, -27.13), { sombra: false }); L.bloco(-34.25, .14, -62, 6.2, .02, 70, mCalc, { metros: 3.2, sombra: false }); }
  { let z = -49; for (let i = 0; i < 7; i++) { const d = rnd(9, 13), h1 = rnd(17, 34), h2 = rnd(15, 30); predio(-28, -12, z - d, z, h1, i + 2, ["e"], 2); predio(12, 28, z - d + 3, z + 3, h2, i, ["o"], 2); z -= d + .4; } }
  predio(-13, 13, -146, -126, 44, 4, ["s"], 2);
  { const x = -64.2, z = -35.5, r = 7.2; L.por(new THREE.CylinderGeometry(r, r, 37, 40, 1), B.mat(0xd9dadb, .35, .35), B.matriz(x, 18.5, z)); for (let i = 0; i < 10; i++) L.por(new THREE.CylinderGeometry(r + .06, r + .06, 1.9, 40, 1, true), i % 3 === 1 ? B.aceso(noite ? 0xffe6bd : 0xbfd0dd, noite ? 1.2 : .75) : B.mat(0x4d6475, .12, .5), B.matriz(x, 5.6 + i * 3.4, z)); L.por(new THREE.CylinderGeometry(r + .1, r + .1, 3, 40, 1, true), vitrine[3], B.matriz(x, 1.6, z)); L.por(new THREE.CylinderGeometry(r + .5, r + .5, .3, 40), mFerro, B.matriz(x, 3.4, z));
    const m = new THREE.MeshBasicMaterial({ map: B.letreiro(["渋谷十番館", "SHIBUYA 10"], { w: 1024, h: 256, fundo: "#fff", cor: "#d6001c" }), color: new THREE.Color(1, 1, 1).multiplyScalar(brilho) }); L.por(new THREE.CylinderGeometry(r + .5, r + .5, 4.6, 40, 1, true, -.95 + .75, 1.9), m, B.matriz(x, 33, z), { sombra: false }); }
  // estação, atrás de quem olha
  L.bloco(0, 0, 13, 84, 15, 8, tijolos[2], { metros: 14 }); L.bloco(0, 3.6, 8.6, 60, .3, 2.6, mFerro); L.por(new THREE.PlaneGeometry(20, 2).rotateY(Math.PI), new THREE.MeshBasicMaterial({ map: B.letreiro(["JR 渋谷駅  ハチ公口  Hachikō Exit"], { w: 1024, h: 104, fundo: "#f4f6f4", cor: "#0b7a3b" }), color: new THREE.Color(1, 1, 1).multiplyScalar(brilho) }), B.matriz(0, 5.2, 8.95)); for (let i = 0; i < 8; i++) L.por(new THREE.PlaneGeometry(5.4, 3).rotateY(Math.PI), um(vitrine), B.matriz(-21 + i * 6, 1.8, 8.95), { sombra: false });

  { // a torre de vidro sobre a estação, atrás de tudo; sem sombra, para não escurecer a praça
    const mV = new THREE.MeshStandardMaterial({ map: tijolos[1].map, color: 0xb9d3e6, roughness: .16, metalness: .55, emissive: 0xffffff, emissiveMap: tijolos[1].emissiveMap, emissiveIntensity: noite ? .8 : .05 }); L.bloco(38, 0, 58, 34, 128, 30, mV, { metros: 14, sombra: false }); L.bloco(38, 128, 58, 35, 3, 31, mFerro, { sombra: false }); L.bloco(-46, 0, 60, 26, 62, 24, mV, { metros: 14, sombra: false }); }
  // estátua do Hachikō: o cão sentado, de bronze, num pedestal de granito, com o canteiro atrás
  { const { x, z } = HACHIKO, mBz = B.mat(0x5a4630, .42, .75), mGr = B.mat(neve ? 0xdfe5ea : 0x8a8680, .7), G = B.matriz(x, 1.36, z, 0, .45, 0), bola = (a, c, d, e, f = e, g = e, rx = 0) => L.por(new THREE.SphereGeometry(1, 16, 12), mBz, G.clone().multiply(B.matriz(a, c, d, rx, 0, 0, e, f, g)));
    L.bloco(x, .14, z, 1.7, .22, 1.7, mGr, { ry: .45 }); L.bloco(x, .36, z, .95, 1, 1.05, mGr, { ry: .45 }); L.por(new THREE.PlaneGeometry(.72, .24), new THREE.MeshStandardMaterial({ map: B.letreiro(["忠犬ハチ公"], { w: 384, h: 128, fundo: "#4a3a28", cor: "#e2c98f", fonte: B.MINCHO }), roughness: .5, metalness: .3 }), G.clone().multiply(B.matriz(0, -.5, .535)));
    bola(0, .24, -.2, .21, .24, .24); bola(0, .42, -.04, .185, .32, .2, .35); bola(0, .58, .1, .15, .22, .14); for (const k of [-1, 1]) { bola(k * .1, .22, .16, .055, .24, .06); bola(k * .1, .035, .22, .06, .04, .1); bola(k * .17, .1, -.1, .08, .11, .2); }
    bola(0, .84, .15, .15, .135, .15); bola(0, .8, .29, .075, .065, .1); bola(0, .825, .385, .028, .022, .02); L.por(new THREE.ConeGeometry(.055, .15, 5), mBz, G.clone().multiply(B.matriz(-.085, .99, .13, -.1, 0, .12))); L.por(new THREE.ConeGeometry(.055, .12, 5), mBz, G.clone().multiply(B.matriz(.1, .95, .15, .5, 0, -.7))); /* a orelha esquerda dele é caída */ L.por(new THREE.TorusGeometry(.12, .055, 8, 16, 4.6), mBz, G.clone().multiply(B.matriz(.1, .2, -.4, 0, 1.3, 0)));
    L.bloco(x - .3, .14, z + 1.7, 3.4, .42, .8, mGr); B.mata(cena, Array.from({ length: 9 }, (_, i) => [x - 1.8 + i * .38, .72, z + 1.7, .3 + (i % 3) * .05]), neve ? ["#eef3f8"] : ["#476b33", "#5a7d3c"], 45); }

  // ---------- telões: um filme de anúncios que só depende do tempo ----------
  const anuncio = (i) => B.tela(512, 384, (g, w, h) => {
    const [a, b] = [["#ff2d6f", "#ffb000"], ["#0a4bff", "#00e0ff"], ["#10131c", "#8a2be2"], ["#ffde00", "#ff5a00"], ["#00b37a", "#d8ff5a"], ["#fff", "#cfe4ff"]][i], gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.save(); g.translate(w * .68, h * .52); if (i % 3 === 0) { g.fillStyle = "#1a1c20"; g.beginPath(); g.roundRect(-130, -78, 260, 160, 18); g.fill(); g.fillRect(-60, -108, 110, 40); g.fillStyle = "#cfd3d8"; g.fillRect(-130, -50, 260, 26); for (const [r, c] of [[72, "#2c2f35"], [56, "#0c0d10"], [38, "#27406b"], [16, "#8fc4ff"]]) { g.fillStyle = c; g.beginPath(); g.arc(0, 14, r, 0, 7); g.fill(); } } else if (i % 3 === 1) { for (let k = 0; k < 9; k++) { g.rotate(.7); g.fillStyle = `hsla(${k * 40 + i * 50},95%,62%,.85)`; g.beginPath(); g.ellipse(74, 0, 74, 27, 0, 0, 7); g.fill(); } g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 34, 0, 7); g.fill(); } else { g.fillStyle = "#f2c9a8"; g.beginPath(); g.ellipse(0, -10, 74, 94, 0, 0, 7); g.fill(); g.fillStyle = "#1d1410"; g.beginPath(); g.ellipse(0, -62, 90, 68, 0, 3.14, 6.28); g.fill(); g.fillRect(-90, -64, 26, 150); g.fillRect(64, -64, 26, 150); g.fillStyle = "#20140f"; for (const s of [-30, 30]) { g.beginPath(); g.ellipse(s, -8, 9, 12, 0, 0, 7); g.fill(); } g.strokeStyle = "#c2314a"; g.lineWidth = 6; g.beginPath(); g.arc(0, 26, 22, .3, 2.84); g.stroke(); } g.restore();
    g.fillStyle = i === 5 || i === 3 ? "#111" : "#fff"; g.font = `900 62px ${B.JP}`; g.fillText(["新発売", "夏の音", "夜の街", "大特価", "緑の茶", "春の服"][i], 26, 96); g.font = `800 28px ${B.JP}`; g.fillText(["一眼レフ F-2", "LIVE 渋谷", "ドラマ 毎週金曜", "カメラ祭り", "おいしい。", "NEW LOOK"][i], 28, 146);
    g.fillStyle = "rgba(0,0,0,.13)"; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1.4);
  });
  const filme = B.textura(B.tela(512, 384 * 6, (g) => { for (let i = 0; i < 6; i++) g.drawImage(anuncio(i), 0, i * 384); }), true);
  const telao = (geo, mx, fase, forca) => { const t = filme.clone(); t.repeat.set(1, 1 / 6); const m = new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(1, 1, 1).multiplyScalar(forca) }), o = new THREE.Mesh(geo, m); o.applyMatrix4(mx); cena.add(o); anim.push(T => { const p = (T + fase) / 5, i = Math.floor(p), k = suave((p - i) * 9 - 8); t.offset.y = 1 - ((i + k) % 6 + 1) / 6; }); };
  const fT = noite ? 1.75 : 1.15; telao(new THREE.PlaneGeometry(15, 11.2), B.matriz(-21.5, 17, -27.9), 2, fT); L.bloco(-21.5, 11.1, -28.02, 15.6, 11.8, .2, mFerro); telao(new THREE.PlaneGeometry(11, 8), B.matriz(-11.86, 16, -37, 0, Math.PI / 2, 0), 9, fT); telao(new THREE.PlaneGeometry(9, 14), B.matriz(19.5, 17.5, -27.9), 15, fT); telao(new THREE.PlaneGeometry(13, 8), B.matriz(0, 20, -125.8), 21, fT);
  for (let i = 0; i < 4; i++) L.por(new THREE.PlaneGeometry(4.4, 3), vitrine[i], B.matriz(-28.5 + i * 4.7, 1.66, -27.94), { sombra: false }); L.por(new THREE.PlaneGeometry(17, 2.6), placas[9].h, B.matriz(-21.5, 6.2, -27.93), { sombra: false });
  if (!ceu.fechado || noite) B.predios(cena, Array.from({ length: 26 }, (_, i) => [rnd(-130, 130), rnd(-230, -160), rnd(12, 22), 14, rnd(40, 95)]), { noite, semente: 12, tarde: sit.hora === "tarde" });

  // ---------- postes, semáforos, árvores ----------
  const verde = [], verm = [];
  for (const [x, z, s, g] of [[-13.6, -4.4, 1, 0], [13.6, -4.4, -1, 0], [-13.6, -23.8, 1, Math.PI], [13.6, -23.8, -1, Math.PI]]) { L.cilindro(x, 0, z, .07, .1, 6.2, mFerro); L.barra([x, 5.9, z], [x + s * 3.2, 6.1, z], .05, mFerro); L.bloco(x + s * 2.4, 5.6, z, 1.15, .36, .2, mFerro); L.bloco(x, 2.5, z, .3, .6, .22, mFerro); verm.push([x, 2.94, z]); verde.push([x, 2.66, z]);
    L.cilindro(x + s * -5, 0, z, .06, .09, 7.4, mFerro); L.bloco(x + s * -5, 7.4, z - .5, .25, .1, 1.4, B.aceso(0xfff0d8, noite ? 6 : .9)); }
  const lente = (l, cor) => { const o = new THREE.InstancedMesh(new THREE.BoxGeometry(.24, .24, .26), new THREE.MeshBasicMaterial({ color: cor }), l.length); l.forEach((p, i) => o.setMatrixAt(i, B.matriz(...p))); cena.add(o); return o.material; }, mv = lente(verde, 0x18e0b0), mr = lente(verm, 0xff2a18), cv = mv.color.clone(), cr = mr.color.clone(); anim.push(t => { const c = t % CICLO, pisca = c > 17 && c < 21 ? Math.floor(c * 3) % 2 : c > PED - 1 && c < 21; mv.color.copy(cv).multiplyScalar(pisca ? 4 : .12); mr.color.copy(cr).multiplyScalar(c > 21 ? 4 : .12); });
  for (let i = 0; i < 34; i++) { const s = i % 2 ? 1 : -1, x = s * (13.9 + (i >> 1) * 1.6); L.cilindro(x, .1, -5.25, .03, .03, .85, mGuia); if ((i >> 1) < 16) L.barra([x, .85, -5.25], [x + s * 1.6, .85, -5.25], .022, mGuia); }
  const lugares = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) lugares.push([s * 9.6, 0, -31 - i * 9, rnd(.8, 1)]); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) lugares.push([s * (17 + i * 9), 0, -3.6, rnd(.75, .95)]);
  B.arvores(cena, lugares, { forma: "alta", folha: luzes ? "azul" : neve ? "neve" : ["broto", "verde", "seca", null][sit.estacao], brilho: luzes ? 1.5 : 0, semente: 41, densidade: luzes ? 1 : .8, luzPropria: noite ? .05 : .07, moldes: 2 });
  if (noite) { for (const [x, y, z, c, f, d] of [[-16, 9, -21, 0xff9ac8, 160, 40], [15, 8, -22, 0xffd9a8, 130, 34], [0, 6, 2, 0xffe2b8, 40, 22]]) { const l = new THREE.PointLight(luzes ? 0x9cc8ff : c, f, d, 1.5); l.position.set(x, y, z); cena.add(l); } }

  // ---------- carros: esperam a vez, passam, e outros chegam ----------
  const frota = [["taxi", 0x1c2230], ["taxi", 0xf2b705], ["kei", 0xe9e6dc], ["sedan", 0x9aa3ab], ["van", 0xf4f4f0], ["taxi", 0x1c2230], ["kei", 0x7fb2a8], ["sedan", 0x20242b], ["cupe", 0x2f5d9a], ["taxi", 0x1f7a4a]];
  const mover = []; for (const [s, z] of [[1, -7.6], [1, -11.4], [-1, -16.4], [-1, -20.4]].slice(sit.acontecimento === "classico" ? 1 : 0)) for (let i = 0; i < 4; i++) { const g = new THREE.Group(), LL = B.criarLotes(g), [tp, cor] = um(frota); B.carro(LL, 0, 0, 0, s * Math.PI / 2, tp, cor, { noite }); LL.fechar(); cena.add(g); g.position.z = z; const fila = 16.5 + i * 6.6, at = i * .75 + rnd(0, .4); mover.push(t => { const c = t % CICLO, sai = c - CARROS - at; g.position.x = s * (c < CARROS + at ? -fila - 118 * (1 - suave((c + 2 - i * .5) / 15)) : -fila + (sai < 4 ? sai * sai * 1.35 : 21.6 + (sai - 4) * 10.8)); g.visible = Math.abs(g.position.x) < 118; }); }
  for (const f of [0, 1, 2, 3]) B.carro(L, 5.6, 0, -33 - f * 6.4, Math.PI, f % 2 ? "taxi" : "kei", [0x1c2230, 0xf2b705, 0xd9d5c8, 0x1c2230][f], { noite });

  // ---------- gente ----------
  const chao = (x, z) => z > -5 || (z < -23 && Math.abs(x) > 7.5) ? .14 : .01;
  // Quem atravessa tem começo e fim: sai de uma porta, espera na calçada virado para a faixa, atravessa quando abre e entra numa
  // porta do outro lado. Ninguém fica parado na chegada. Cada ciclo do sinal é uma viagem nova, para um lado ou para o outro.
  // esquinas: SO e SE são as da estação (z > -5); NO e NE, as dos prédios. portas: pontos já dentro das fachadas.
  const ESQ = {
    SO: { x: [-14.6, -5.2], z: [-4.35, -1.4], portas: [[-21, 9.8], [-15, 9.8], [-9, 9.8]] }, SE: { x: [5.2, 14.6], z: [-4.35, -1.4], portas: [[9, 9.8], [15, 9.8], [21, 9.8]] },
    NO: { x: [-15.6, -8.2], z: [-27.2, -23.7], portas: [[-15.5, -29.4], [-19, -29.4], [-24, -29.4]] }, NE: { x: [8.2, 15.6], z: [-27.2, -23.7], portas: [[17.2, -30], [21, -30], [30, -29.4]] },
  };
  // Lugares de espera de cada esquina, a 66 cm uns dos outros: cada pessoa tem o seu e ninguém se atravessa.
  for (const e of Object.values(ESQ)) { e.vagas = []; for (let x = e.x[0]; x <= e.x[1]; x += .66) for (let z = e.z[0]; z <= e.z[1]; z += .66) e.vagas.push([x + rnd(-.11, .11), z + rnd(-.11, .11)]); }
  const vaga = (e, x, z) => { let k = 0, m = 1e9; ESQ[e].vagas.forEach(([a, b], i) => { const d = Math.hypot(a - x, (b - z) * 1.6) + rnd(0, 1.6); if (d < m) { m = d; k = i; } }); return ESQ[e].vagas.splice(k, 1)[0]; };
  // Do lado da estação à esquerda, o caminho até a porta contorna a estátua do Hachikō e o canteiro, por um lado ou pelo outro.
  const contorno = (e) => { if (e !== "SO") return []; const x = acaso() < .5 ? rnd(-15.2, -13.7) : rnd(-8.2, -7); return [[x, 4.4], [x, .2]]; };
  // a, b: esquinas; pa, pb: onde a faixa começa e acaba, no meio dela; larg: meia largura
  const travessia = (a, b, pa, pb, larg, n) => {
    const gente = Array.from({ length: n }, () => {
      const lado = rnd(-larg, larg), dx = pb[0] - pa[0], dz = pb[1] - pa[1], c = Math.hypot(dx, dz), em = (p) => [p[0] - dz / c * lado, p[1] + dx / c * lado], A = em(pa), Z = em(pb);
      return { va: vaga(a, ...A), vb: vaga(b, ...Z), A, Z, da: um(ESQ[a].portas), db: um(ESQ[b].portas), ma: contorno(a), mb: contorno(b), espera: rnd(1.5, 9), atraso: rnd(0, 2.6), vel: rnd(1.25, 1.55), sorte: acaso(), giro: rnd(-.35, .35) };
    });
    // roteiro de uma viagem: porta, vaga, começo da faixa, fim da faixa, porta
    const rota = (p, ida) => {
      const l = ida ? [p.da, ...p.ma, p.va, p.A, p.Z, ...p.mb.toReversed(), p.db] : [p.db, ...p.mb, p.vb, p.Z, p.A, ...p.ma.toReversed(), p.da], e = 1 + (ida ? p.ma : p.mb).length, d = [0]; // e: a vaga de espera
      for (let i = 1; i < l.length; i++) d.push(d[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]));
      const sai = PED + p.atraso, rua = d[e + 2] - d[e], v = Math.max(p.vel * 1.1, rua / (CARROS - 3.2 - sai)); // todos na calçada antes de abrir para os carros
      return { l, d, e, sai, v, chega: sai - p.espera - d[e] / p.vel, fim: sai + rua / v };
    };
    for (const p of gente) p.rotas = [rota(p, true), rota(p, false)];
    const pose = (t, i) => {
      const p = gente[i]; let n = Math.floor(t / CICLO), c = t - n * CICLO; const qual = (n) => p.rotas[Math.sin((n + 1) * 12.9898 + p.sorte * 78.233) > 0 ? 0 : 1];
      let r = qual(n), prox = qual(n + 1); if (c - CICLO > prox.chega) { r = prox; c -= CICLO; } // já é a chegada para o próximo sinal
      const { l, d, e } = r, u0 = d.length - 1, s = c < r.sai ? Math.min(d[e], Math.max(0, c - r.chega) * p.vel) : c < r.fim ? d[e] + (c - r.sai) * r.v : Math.min(d[u0], d[e + 2] + (c - r.fim) * p.vel);
      const parado = c < r.sai && s >= d[e]; let k = 0; while (k < u0 - 1 && s > d[k + 1]) k++;
      const u = (s - d[k]) / (d[k + 1] - d[k] || 1), [x0, z0] = l[k], [x1, z1] = l[k + 1];
      return { x: x0 + (x1 - x0) * u, z: z0 + (z1 - z0) * u, giro: parado ? Math.atan2(l[e + 2][0] - l[e][0], l[e + 2][1] - l[e][1]) + p.giro : Math.atan2(x1 - x0, z1 - z0), d: s, anda: parado || s <= 0 || s >= d[u0] ? 0 : 1 };
    };
    return { n, pose };
  };
  const dens = noite || sit.hora === "tarde" ? 1.25 : 1; const nn = (n) => Math.round(n * dens * (chuva ? .85 : 1));
  const povo = B.gente(cena, [
    travessia("SO", "NO", [-10, -4.9], [-10, -23.1], 1.9, nn(18)), travessia("SE", "NE", [10, -4.9], [10, -23.1], 1.9, nn(18)), travessia("NO", "NE", [-7.7, -25.4], [7.7, -25.4], 1.7, nn(12)),
    travessia("SO", "NE", [-7.4, -4.9], [7.9, -23.1], 1.8, nn(18)), travessia("SE", "NO", [7.4, -4.9], [-7.9, -23.1], 1.8, nn(18)),
    { pts: [[-42, -26.6], [-11, -26.6], [-10.4, -95]], n: nn(20), larg: .5 }, { pts: [[42, -26.6], [11, -26.6], [10.4, -95]], n: nn(20), larg: .5 }, { pts: [[-34, 5.3], [34, 5.3]], n: nn(18), larg: 1.2 },
  ], { chao, semente: 21, chuva, neve, quimonos: .1 });
  if (chuva) B.caindo(cena, "chuva", { n: 3000, centro: [0, 0, -10] }).claridade(noite ? .4 : .8); if (neve) B.caindo(cena, "neve", { n: 3000, centro: [0, 0, -10] }).claridade(noite ? .5 : 1);
  const retrato = B.pessoa(cena, 2.7, .14, -2.9, .1, { camisa: 0xe0b23c, calca: 0x2b2e3a, cabelo: 0x17110d }, { braco: chuva ? "guarda" : "solto", guardaChuva: chuva ? 0xe8e4f0 : null, cachecol: sit.estacao === 3 ? 0x7a2f3a : null });

  const obst = [[2.7, -2.9, .4]], assuntos = [{ nome: "Cruzamento de Shibuya", p: [0, 1, -14], r: 6 }, { nome: "Telão", p: [-21.5, 17, -27.9], r: 7 }, { nome: "Torre redonda", p: [-64.2, 20, -35.5], r: 9 }, { nome: "Estátua do Hachikō", p: [HACHIKO.x, 1.85, HACHIKO.z], r: .65 }, { nome: "Pessoa na esquina", p: [2.7, 1.5, -2.9], r: .7, retrato: true }, { nome: "Rua dos letreiros", p: [0, 9, -70], r: 10 }];
  obst.push([HACHIKO.x, HACHIKO.z, 1], [HACHIKO.x - 1.3, HACHIKO.z + 1.7, .8], [HACHIKO.x + .6, HACHIKO.z + 1.7, .8]);
  if (luzes) assuntos.unshift({ nome: "Árvores iluminadas", p: [-9.6, 6, -31], r: 3 }, { nome: "Árvores iluminadas", p: [9.6, 6, -31], r: 3 });
  if (sit.acontecimento === "musico") { const x = -4.6, z = -1.2, p = B.pessoa(cena, x, .14, z, .55, { camisa: 0x3b2c4a, calca: 0x22242c, cabelo: 0x0f0c0a }, {}); const g = new THREE.Group(), LL = B.criarLotes(g), md = B.mat(0xc8813c, .35), me = B.mat(0x2a1a12, .6); LL.por(new THREE.CylinderGeometry(.2, .2, .1, 24).rotateX(Math.PI / 2), md, B.matriz(-.1, 0, 0)); LL.por(new THREE.CylinderGeometry(.15, .15, .1, 24).rotateX(Math.PI / 2), md, B.matriz(.12, .03, 0)); LL.por(new THREE.CylinderGeometry(.05, .05, .11, 18).rotateX(Math.PI / 2), me, B.matriz(.06, .02, .002)); LL.barra([.2, .04, .03], [.72, .2, .03], .025, me, { quadrada: true }); LL.fechar(); g.position.set(0, 1.02, .24); p.add(g); anim.push(t => { p.rotation.z = Math.sin(t * 2.2) * .03; p.rotation.y = .55 + Math.sin(t * 1.1) * .06; });
    L.bloco(x + .75, .14, z + .55, 1.1, .1, .42, B.mat(0x1b1b1e, .8)); L.bloco(x + .75, .22, z + .55, 1, .03, .34, B.mat(0x8a2030, .9)); L.bloco(x - .8, .14, z - .1, .4, .55, .34, B.mat(0x18181a, .8)); if (noite) { const l = new THREE.SpotLight(0xffe0b0, 60, 9, .6, .6, 1.4); l.position.set(x + 1.6, 4.4, z + 2); l.target.position.set(x, 1, z); cena.add(l, l.target); }
    for (const [a, b, g2] of [[-3, .5, -2.4], [-5.6, .9, 2.6], [-3.9, 1.5, 3.05]]) { B.pessoa(cena, a, .14, b, g2, B.roupa(a * 7 & 7), {}); obst.push([a, b, .35]); }
    assuntos.unshift({ nome: "Músico de rua", p: [x, 1.25, z], r: .75, unico: true, retrato: true }); obst.push([x, z, .6], [x + .75, z + .55, .6]); }
  if (sit.acontecimento === "classico") { B.carro(L, -.6, 0, -7.6, -1.85, "cupe", 0xb5121b, { noite }); assuntos.unshift({ nome: "Carro clássico vermelho", p: [-.6, .8, -7.6], r: 1.7, unico: true }); obst.push([-.6, -7.6, 1.9]); }
  L.fechar();
  const espelhos = []; if (molhado) espelhos.push(B.espelho(cena, new THREE.PlaneGeometry(120, 100).rotateX(-Math.PI / 2).translate(0, 0, -50), .016, { molhado: true, forca: 1.1, res: 1024 }));
  if (molhado) L.fechar();

  return {
    ceu, ev: ceu.ev, inicio: { x: 0, z: 1.5, giro: 0 }, saida: [0, 0, 6.6], assuntos, espelhos, chao,
    posicionar(t) { povo.posicionar(t); for (const f of anim) f(t); for (const f of mover) f(t); },
    // quem ficou no meio da rua quando o sinal fecha volta para a calçada
    recolher(x, z, t) { return z < -5.3 && z > -22.7 && vezDosCarros(t) ? { x: THREE.MathUtils.clamp(x, -9, 9), z: -4.2 } : null; },
    livre(x, z, r = .25) {
      if (z > 6.4 || z < -25.6 || Math.abs(x) > 13.2) return false;
      return !obst.some(([a, b, k]) => Math.hypot(x - a, z - b) < k + r * .6);
    },
  };
}
