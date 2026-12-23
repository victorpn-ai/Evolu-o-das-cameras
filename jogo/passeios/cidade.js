// Prédios de cidade grande para os passeios: plantas em qualquer ângulo, fachadas com janelas que cabem certas em cada parede,
// letreiros, vitrines, telões e filas de lojas ao longo de uma rua. As marcas são inventadas.
import * as THREE from "three";
import * as B from "./base.js";

export const BAIA = 3.2, ANDAR = 3.5; // cada desenho de fachada tem 4 baias × 4 andares
const { sin, cos, hypot, atan2, max, min, round, PI } = Math;
export const arco = (cx, cz, r, g0, g1, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const a = (g0 + (g1 - g0) * i / n) * PI / 180; return [cx + sin(a) * r, cz + cos(a) * r]; }); // 0° = +z (sul), 90° = +x (leste)

// desenho da fachada: [parede, vidro, recorte de cada janela no quadro de 128 × 128, enfeite]
const FACHADAS = {
  claro: ["#d9d5cb", "#6f8799", [16, 34, 96, 66]], cinza: ["#8d9095", "#5f7587", [4, 22, 120, 84]], branco: ["#e9e7e1", "#7d93a6", [0, 30, 128, 70]], areia: ["#b7a48d", "#6c7f8f", [20, 28, 88, 74]], escuro: ["#4d5157", "#7c95aa", [6, 10, 116, 108]], azulejo: ["#c3c8cb", "#54697b", [26, 26, 76, 76]],
  vermelho: ["#9b9c9e", "#56636e", [22, 26, 84, 72], (g, a, b, w, h) => { g.strokeStyle = "#c8202c"; g.lineWidth = 9; g.strokeRect(a + 2, b + 2, w - 4, h - 4); }],
  verde: ["#eef0ec", "#8fa9b4", [0, 34, 128, 62], (g, a, b, w, h) => { g.fillStyle = "#2f7f62"; g.fillRect(a, b - 12, w, 11); g.fillRect(a, b + h + 1, w, 6); }],
  persiana: ["#6d7277", "#3c444b", [0, 40, 128, 74], (g, a, b, w, h) => { g.fillStyle = "#a9aeb3"; for (let y = b - 36; y < b; y += 7) g.fillRect(a, y, w, 3.4); }],
  trelica: ["#efece4", "#4a5560", [0, 0, 128, 128], (g, a, b, w, h) => { g.fillStyle = "#efece4"; g.fillRect(a, b, w, 16); for (const x of [0, 32, 64, 96]) { g.fillRect(a + x, b, 11, h); g.beginPath(); g.moveTo(a + x + 11, b + 16); g.lineTo(a + x + 21, b + 34); g.lineTo(a + x + 32, b + 16); g.fill(); } }],
  cortina: ["#c9ced2", "#27333d", [2, 3, 124, 122], (g, a, b, w, h) => { g.fillStyle = "#c9ced2"; for (const x of [40, 82]) g.fillRect(a + x, b, 2.4, h); g.fillRect(a, b + h / 2, w, 2); }],
  azul: ["#9db4c4", "#5f8fb4", [1, 2, 126, 124], (g, a, b, w, h) => { g.fillStyle = "rgba(225,240,250,.5)"; g.fillRect(a, b + 60, w, 3); g.fillRect(a + 62, b, 2.4, h); }],
};
const JP = B.JP, um = (r, l) => l[r() * l.length | 0];

export function criarCidade(cena, L, { rnd, acaso, noite, tarde, neve }) {
  const forca = noite ? 1.6 : tarde ? 1.05 : .92, luz = (t, f = forca) => new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(1, 1, 1).multiplyScalar(f) });
  const mTopo = B.mat(neve ? 0xe9eef3 : 0x74777a, .92), mFerro = B.mat(0x3a3d42, .6, .4), mBranco = B.mat(0xdfe1e2, .55, .15), mCinza = B.mat(0x9a9da1, .6, .2), mLampada = B.aceso(0xfff3d8, noite ? 6 : .9);
  const fachs = new Map();
  function fach(nome) {
    if (fachs.has(nome)) return fachs.get(nome); const [par, vid, [jx, jy, jw, jh], enfeite] = FACHADAS[nome], vidro = nome === "cortina" || nome === "azul";
    const cor = B.tela(512, 512, (g) => { g.fillStyle = par; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 1400; i++) { g.fillStyle = acaso() < .5 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.05)"; g.fillRect(rnd(0, 512), rnd(0, 512), rnd(2, 9), rnd(2, 20)); }
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const a = i * 128 + jx, b = j * 128 + jy, gr = g.createLinearGradient(0, b, 0, b + jh); gr.addColorStop(0, vid); gr.addColorStop(1, new THREE.Color(vid).multiplyScalar(.62).getStyle()); g.fillStyle = gr; g.fillRect(a, b, jw, jh);
        if (!vidro && acaso() < .45) { g.fillStyle = "rgba(236,232,220,.55)"; g.fillRect(a, b, jw, jh * rnd(.2, .8)); } g.fillStyle = "rgba(255,255,255,.13)"; g.beginPath(); g.moveTo(a, b + jh); g.lineTo(a + jw * .5, b); g.lineTo(a + jw * .72, b); g.lineTo(a + jw * .22, b + jh); g.fill();
        if (!vidro) { g.fillStyle = "rgba(20,25,30,.65)"; g.fillRect(a + jw / 2 - 1.5, b, 3, jh); g.fillRect(a, b, jw, 2.5); } enfeite?.(g, a, b, jw, jh); } });
    const ac = B.tela(512, 512, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (acaso() < (noite ? .62 : .22)) { const b = j * 128 + jy, c = um(acaso, ["255,226,170", "255,240,214", "220,236,255", "255,210,150"]), gr = g.createLinearGradient(0, b, 0, b + jh); gr.addColorStop(0, `rgba(${c},1)`); gr.addColorStop(1, `rgba(${c},.3)`); g.fillStyle = gr; g.fillRect(i * 128 + jx, b, jw, jh); g.fillStyle = "#000"; g.fillRect(i * 128 + jx + jw / 2 - 1.5, b, 3, jh); } });
    const m = new THREE.MeshStandardMaterial({ map: B.textura(cor, true), emissive: 0xffffff, emissiveMap: B.textura(ac, true), emissiveIntensity: noite ? (vidro ? .55 : .95) : tarde ? .3 : .05, roughness: vidro ? .22 : .62, metalness: vidro ? .45 : 0 }); fachs.set(nome, m); return m;
  }
  // uma faixa de parede ao longo de pts, da esquerda para a direita de quem olha de fora; sai: quanto fica à frente da linha
  function tira(pts, y0, y1, m, { sai = 0, us = 1, vs = 1, sombra = true, dupla = false } = {}) {
    const q = sai ? afasta(pts, sai) : pts, d = [0]; for (let i = 1; i < q.length; i++) d.push(d[i - 1] + hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const T = d.at(-1), p = [], uv = [], ix = [];
    for (let i = 1; i < q.length; i++) { const b = p.length / 3, [ax, az] = q[i - 1], [bx, bz] = q[i]; p.push(ax, y0, az, bx, y0, bz, bx, y1, bz, ax, y1, az); const u0 = d[i - 1] / T * us, u1 = d[i] / T * us; uv.push(u0, 0, u1, 0, u1, vs, u0, vs); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); if (dupla) ix.push(b + 2, b + 1, b, b + 3, b + 2, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); if (m) L.por(g, m, null, { sombra }); return g;
  }
  const normal = ([a, b], [c, d]) => { const h = hypot(c - a, d - b) || 1; return [-(d - b) / h, (c - a) / h]; };
  const afasta = (pts, s) => pts.map((p, i) => { const n0 = normal(pts[max(0, i - 1)], pts[max(1, i)]), n1 = normal(pts[min(pts.length - 2, i)], pts[min(pts.length - 1, i + 1)]), nx = n0[0] + n1[0], nz = n0[1] + n1[1], k = 2 / (nx * nx + nz * nz) * s; return [p[0] + nx * k, p[1] + nz * k]; });
  const compr = (pts) => pts.slice(1).reduce((s, p, i) => s + hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  // referência de uma parede reta: f(u, y, sai) → matriz; u a partir do meio, positivo para a direita de quem olha de fora
  const face = (a, b) => { const n = normal(a, b), ry = atan2(n[0], n[1]), M = B.matriz((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, 0, ry, 0), f = (u, y, sai = 0, rx = 0, r2 = 0) => M.clone().multiply(B.matriz(u, y, sai, rx, r2, 0)); f.larg = hypot(b[0] - a[0], b[1] - a[1]); return f; };
  const placaEm = (f, u, y, w, h, m, sai = .1, fundo = .16) => { L.por(new THREE.BoxGeometry(w + .12, h + .12, fundo), mFerro, f(u, y, sai)); L.por(new THREE.PlaneGeometry(w, h), m, f(u, y, sai + fundo / 2 + .012), { sombra: false }); };

  // lados: lista de linhas (cada uma um lado reto ou curvo), dando a volta no sentido de quem olha de fora, da esquerda para a direita
  function predio(lados, h, nome, { y = 0, base = null, topo = true, fundos = null } = {}) {
    const m = fach(nome), pts = []; for (const l of lados) for (const p of l) if (!pts.length || hypot(p[0] - pts.at(-1)[0], p[1] - pts.at(-1)[1]) > .01) pts.push(p); if (hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]) < .01) pts.pop();
    lados.forEach((l, i) => { const c = compr(l); tira(l, y, y + h, fundos?.includes(i) ? fach("azulejo") : m, { us: max(1, round(c / BAIA)) / 4, vs: round(h / ANDAR) / 4 }); });
    const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))), t = new THREE.ShapeGeometry(s).rotateX(-PI / 2); L.por(t, mTopo, B.matriz(0, y + h, 0), { metros: 4 });
    if (topo) { const v = [...pts, pts[0]]; tira(v, y + h - .5, y + h + .9, mCinza, { sai: .12, dupla: true }); }
    return pts;
  }

  // ---------- vitrines e letreiros ----------
  const VIT = [["#fff3d6", "本  BOOKS"], ["#ffe0a0", "ラーメン  24時間"], ["#e8f4ff", "薬  ドラッグ"], ["#ffd9e2", "コスメ  BEAUTY"], ["#f4ffe8", "コンビニ  もり"], ["#fff0e0", "喫茶  COFFEE"], ["#f3ecff", "スマホ  修理"], ["#ffe9c8", "牛丼  定食"]].map(([c, nome], k) => luz(B.textura(B.tela(512, 256, (g) => { const gr = g.createLinearGradient(0, 62, 0, 256); gr.addColorStop(0, c); gr.addColorStop(1, new THREE.Color(c).multiplyScalar(.72).getStyle()); g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
    for (let j = 0; j < 3; j++) { g.fillStyle = "rgba(70,55,40,.55)"; g.fillRect(0, 128 + j * 44, 512, 4); for (let x = 6; x < 506;) { const w = rnd(8, 24), h = rnd(14, 32); g.fillStyle = um(acaso, ["#b5342b", "#2f5f8f", "#3d7a4a", "#d8a03c", "#6d5a86", "#444", "#fff", "#e07a9a"]); g.fillRect(x, 128 + j * 44 - h, w, h); x += w + rnd(2, 9); } }
    for (let i = 0; i < 3; i++) { g.fillStyle = "rgba(30,28,34,.5)"; const x = rnd(40, 470); g.beginPath(); g.arc(x, 128, 11, 0, 7); g.fill(); g.fillRect(x - 14, 138, 28, 92); } g.fillStyle = ["#23262b", "#a8231c", "#1f5f3a", "#8a2050", "#17456f", "#4a2f1c", "#31245a", "#d2691e"][k]; g.fillRect(0, 0, 512, 62); g.fillStyle = "#1a1c1f"; for (const x of [0, 168, 338, 506]) g.fillRect(x, 62, 6, 194); g.fillStyle = "#fff"; g.font = `800 42px ${JP}`; g.textAlign = "center"; g.fillText(nome, 256, 46); }), true), noite ? 1.35 : .82));
  const LET = [["#e2231a", "#fff", "カラオケ"], ["#0b5fb0", "#fff", "カメラ"], ["#ffd400", "#1a1a1a", "居酒屋"], ["#111", "#ff4fa0", "ネオン酒場"], ["#fff", "#d6001c", "すし"], ["#0d8a4a", "#fff", "漫画"], ["#5a1a8a", "#ffe9a0", "ゲーム"], ["#ff6a00", "#fff", "牛丼"], ["#101828", "#5fe0ff", "音楽"], ["#fff6e0", "#8a1c1c", "森写真機店"], ["#c3002f", "#fff", "靴"], ["#00a0a8", "#fff", "歯科"], ["#ffffff", "#0b5fb0", "英会話"], ["#7a1420", "#ffe2a0", "焼肉"], ["#f7f7f2", "#111", "もんじゃ"], ["#1f8f4a", "#fff", "コンタクト"]];
  const mk = new Map(), letra = (t, f, c, o = {}) => { const k = t + f + c + JSON.stringify(o); if (!mk.has(k)) mk.set(k, luz(B.letreiro(Array.isArray(t) ? t : [t], { fundo: f, cor: c, ...o }), o.forca ? forca * o.forca : forca)); return mk.get(k); };
  const emPe = (i) => { const [f, c, t] = LET[i % LET.length]; return letra(t, f, c, { w: 128, h: 512, emPe: true }); }, deitado = (i) => { const [f, c, t] = LET[i % LET.length]; return letra(t, f, c, { w: 512, h: 128 }); };
  // letreiro vertical que sai da fachada, com as duas faces
  function bandeira(f, u, y, a, m, w = 1.2) { L.por(new THREE.BoxGeometry(.24, a + .1, w + .1), mFerro, f(u, y, .2 + w / 2)); for (const s of [-1, 1]) L.por(new THREE.PlaneGeometry(w, a), m, f(u, y, .2 + w / 2).multiply(B.matriz(s * .13, 0, 0, 0, s * PI / 2, 0)), { sombra: false }); }
  // andar térreo: lojas com vitrine, marquise e pilares
  function terreo(a, b, { h = 3.2, marquise = true, so = null } = {}) {
    const f = face(a, b), n = max(1, round(f.larg / 5.4)), w = f.larg / n; for (let i = 0; i < n; i++) { const u = (i + .5) * w - f.larg / 2; L.por(new THREE.PlaneGeometry(w - .35, h - .1), VIT[so ?? (acaso() * VIT.length | 0)], f(u, h / 2, .05), { sombra: false }); L.por(new THREE.BoxGeometry(.35, h, .22), mCinza, f(u - w / 2, h / 2, .06)); } L.por(new THREE.BoxGeometry(.35, h, .22), mCinza, f(f.larg / 2 - .17, h / 2, .06)); if (marquise) L.por(new THREE.BoxGeometry(f.larg, .24, 1.15), mFerro, f(0, h + .14, .55)); return f;
  }
  // painel no alto do prédio, em cima de uma armação, com lâmpadas
  function painelNoTopo(f, u, y, w, h, m, { pe = 1.4, sai = -.6, lampadas = true } = {}) {
    placaEm(f, u, y + pe + h / 2, w, h, m, sai, .3); for (let i = 0; i <= 4; i++) { const x = u + (i / 4 - .5) * w * .94; L.por(new THREE.BoxGeometry(.12, pe + h, .12), mFerro, f(x, y + (pe + h) / 2, sai - .5)); L.por(new THREE.BoxGeometry(.08, .08, 1.9), mFerro, f(x, y + pe + h * .5, sai - 1.2)); if (lampadas) { L.por(new THREE.BoxGeometry(.05, .05, 1), mFerro, f(x, y + pe + h + .35, sai + .5)); L.por(new THREE.BoxGeometry(.34, .1, .2), mLampada, f(x, y + pe + h + .3, sai + 1), { sombra: false }); } }
  }
  // fila de prédios de a até b (da esquerda para a direita de quem olha da rua), com prof de fundura
  let vez = 3; const NOMES = ["claro", "persiana", "branco", "escuro", "areia", "verde", "cinza", "azulejo"];
  function fila(a, b, prof, { alto = [17, 34], larg = [8, 14], placas = 2, topos = .35, vago = .15 } = {}) {
    const C = hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / C, (b[1] - a[1]) / C], n = normal(a, b), P = (s, o) => [a[0] + d[0] * s - n[0] * o, a[1] + d[1] * s - n[1] * o];
    for (let s = 0; s < C - 4;) { let w = rnd(...larg); if (C - s - w < larg[0] * .8) w = C - s; const h = round(rnd(...alto) / ANDAR) * ANDAR + .6, k = vez++, o = rnd(0, .35), p = [P(s, o), P(s + w - vago, o), P(s + w - vago, prof), P(s, prof)], nome = NOMES[k * 5 % NOMES.length]; predio([[p[0], p[1]], [p[1], p[2]], [p[2], p[3]], [p[3], p[0]]], h, nome, { fundos: [1, 2, 3] }); const f = terreo(p[0], p[1]);
      for (let i = 0; i < placas; i++) { const al = rnd(5, min(10, h * .5)), lado = i % 2 ? 1 : -1; bandeira(f, lado * (f.larg / 2 - .4 - (i >> 1) * 1.5), max(4.4 + al / 2, rnd(5 + al / 2, min(h - 1, 21) - al / 4)), al, emPe(k * 3 + i * 5)); }
      if (placas) placaEm(f, rnd(-.06, .06) * w, 5 + rnd(0, .5), min(w * .7, 7.4), 1.7, deitado(k * 7 + 2)); if (placas > 1 && h > 16) placaEm(f, 0, rnd(9, 13), min(w * .55, 6), 1.5, deitado(k * 11 + 5));
      L.por(new THREE.BoxGeometry(2.6, rnd(1.6, 3), 2.6), mCinza, f(rnd(-w * .25, w * .25), h + 1.2, -prof * .5)); if (acaso() < topos) painelNoTopo(f, 0, h, min(w * .8, 9), rnd(3, 4.6), deitado(k * 3 + 1)); s += w; }
  }
  return { fach, tira, afasta, face, predio, placaEm, bandeira, terreo, painelNoTopo, fila, letra, emPe, deitado, luz, compr, VIT, mFerro, mBranco, mCinza, mTopo, mLampada, forca };
}
