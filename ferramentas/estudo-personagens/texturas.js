// Texturas do estudo, desenhadas em código. Cada uma é um quadrado de 10 cm que se repete, em tons de cinza: a cor vem do vértice.
// pano(g, N): pinta no contexto g, de lado N, sem emenda nas bordas.
import * as THREE from "../../jogo/vendor/three.module.min.js";
const N = 256;
const sorteio = (s) => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
// ponto a ponto: f(x, y) de 0 a 1, com x e y de 0 a 1
const pontos = (f) => (g) => { const im = g.createImageData(N, N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = Math.max(0, Math.min(1, f(x / N, y / N))) * 255, i = (y * N + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); };
// ruído macio que fecha nas bordas, com k manchas por lado
const ruido = (kx, ky, s) => { const r = sorteio(s), t = Array.from({ length: kx * ky }, r), S = (a) => a * a * (3 - 2 * a); return (x, y) => { const X = x * kx, Y = y * ky, i = Math.floor(X), j = Math.floor(Y), u = S(X - i), v = S(Y - j), q = (a, b) => t[(b % ky) * kx + a % kx]; return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v; }; };
const onda = (x) => .5 + .5 * Math.cos(x * Math.PI * 2);
const n1 = ruido(64, 64, 3), n2 = ruido(9, 9, 5), n3 = ruido(3, 3, 7), fio = ruido(90, 3, 9), mecha = ruido(22, 2, 11), pelo = ruido(120, 60, 13);

export const TECIDOS = {
  pele: [pontos((x, y) => .9 + .06 * n2(x, y) + .05 * n1(x, y)), .25],
  cabelo: [pontos((x, y) => .42 + .34 * mecha(x, y) + .34 * fio(x, y)), 1.4],
  jeans: [pontos((x, y) => { const s = onda((x + y) * 22), t = n1(x, y); return .56 + .22 * s + .24 * t * (.6 + .4 * s) + .12 * n2(x, y); }), 1.1],
  moletom: [pontos((x, y) => { const c = x * 18, l = Math.abs(c - Math.floor(c) - .5) * 2, v = onda(y * 18 + l * .5); return .66 + .2 * v * (1 - l * .5) + .1 * n1(x, y) + .1 * n2(x, y); }), 1.3],
  ribana: [pontos((x, y) => .5 + .42 * onda(x * 12) + .08 * n1(x, y)), 3],
  la: [pontos((x, y) => { const c = x * 8, k = Math.floor(c) % 2 ? 1 : -1, s = onda((x * k + y) * 24); return .55 + .3 * s + .2 * n1(x, y); }), 1.2], // espinha de peixe
  algodao: [pontos((x, y) => .82 + .1 * onda(x * 32) * onda(y * 32) + .09 * n1(x, y)), .7],
  seda: [pontos((x, y) => .8 + .1 * onda(y * 40) + .12 * n2(x, y)), .5],
  feltro: [pontos((x, y) => .64 + .22 * pelo(x, y) + .1 * n1(y, x) + .1 * n3(x, y)), 1.2],
  couro: [pontos((x, y) => .62 + .26 * n1(x, y) + .16 * n2(x, y)), .8],
  madeira: [pontos((x, y) => .55 + .28 * fio(x, y) + .2 * mecha(x, y)), .6],
  lona: [pontos((x, y) => .62 + .16 * onda(x * 26) + .16 * onda(y * 26) + .1 * n1(x, y)), 1],
  // seigaiha: as ondas do obi
  brocado: [(g) => { g.fillStyle = "#e9dfc8"; g.fillRect(0, 0, N, N); const R = N / 6; for (let l = -1; l < 14; l++) for (let c = -1; c < 5; c++) { const X = (c + (l & 1 ? .5 : 0)) * R * 2, Y = l * R / 2 + R; for (const [k, cor] of [[1, "#b99a5a"], [.86, "#f1e9d6"], [.64, "#b99a5a"], [.5, "#f1e9d6"], [.28, "#b99a5a"]]) { g.fillStyle = cor; g.beginPath(); g.arc(X, Y, R * k, Math.PI, 0); g.fill(); } } }, .5],
};
export const tela = (pinta, lado = N) => { const c = document.createElement("canvas"); c.width = c.height = lado; pinta(c.getContext("2d")); return c; };
export function mapa(c, cor = true) { const t = new THREE.CanvasTexture(c); t.colorSpace = cor ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
// estampa colorida com a trama por cima
export const tramada = (base, tecido, vezes = 1) => tela((g) => { g.imageSmoothingEnabled = true; g.drawImage(base, 0, 0, N * 2, N * 2); g.globalCompositeOperation = "multiply"; const t = tela(TECIDOS[tecido][0]), L = N * 2 / (vezes * 2); for (let i = 0; i < vezes * 2; i++) for (let j = 0; j < vezes * 2; j++) g.drawImage(t, i * L, j * L, L, L); }, N * 2);

// pinceladas largas de guache, em volta do branco
export const pincel = tela((g) => { const r = sorteio(21); g.fillStyle = "#e4dfd8"; g.fillRect(0, 0, N, N); g.lineCap = "round";
  for (let i = 0; i < 230; i++) { const x = r() * N, y = r() * N, L = 26 + r() * 52, a = -.9 + r() * .7, w = 5 + r() * 13, claro = r() < .55; for (const [ox, oy] of [[0, 0], [N, 0], [-N, 0], [0, N], [0, -N], [N, N], [-N, -N], [N, -N], [-N, N]]) for (let k = 0; k < 4; k++) { g.strokeStyle = claro ? "rgba(255,253,246,.17)" : "rgba(150,120,125,.12)"; g.lineWidth = w * (.3 + k * .12); const d = (k - 1.5) * w * .24; g.beginPath(); g.moveTo(x + ox - Math.sin(a) * d, y + oy + Math.cos(a) * d); g.lineTo(x + ox + Math.cos(a) * L - Math.sin(a) * d, y + oy + Math.sin(a) * L + Math.cos(a) * d); g.stroke(); } } });
