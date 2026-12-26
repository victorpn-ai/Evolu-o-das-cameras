// A volta do Sensō-ji, por enquanto só em volumes simples: atrás do salão (Okuyama) e a leste do portão Hōzōmon.
// Só aparece com sit.esboco; as peças e os caminhos vêm da planta (OpenStreetMap) e do satélite, em metros, com os eixos de sensoji.js.
//
// Atrás do salão: a passagem calçada, a faixa de árvores com monumentos de pedra, o caminho de cima, o estacionamento de terra com
// o ônibus de turismo e a praça da estátua de Danjūrō IX (de verdade uns 30 m mais ao norte; aqui cabe antes da rua).
// A leste do portão: os salgueiros, os dois Budas de bronze (Nison-butsu), o Kume-no-Heinai-dō, o bosque, o caminho para o sul e a
// colina de Benten, com o salão vermelho e o sino das horas (de verdade uns 10 m mais ao sul: a Nakamise do jogo é mais curta).
import * as THREE from "three";
import * as B from "./base.js";

const PI = Math.PI;
export const CASA_A_MAIS = ([x0, , z0]) => x0 === 28 && z0 === 53; // não existe na planta: ali há um bosque

export function montarVolta({ cena, T, M, tinta, mLaje, rnd, est, junto }) {
  const terra = tinta(0xb39a74, 1), verde = tinta(0x5d7a3e, 1), moita = tinta(0x48632f, 1), sebe = tinta(0x3d5528, 1), bronze = tinta(0x4d5a4c, .6, .4), asfalto = tinta(0x6d6c69, 1), giz = tinta(0xe8e4da, .9);
  const chao = (x0, x1, z0, z1, m, y = 0) => T.bloco((x0 + x1) / 2, y - .19, (z0 + z1) / 2, x1 - x0, .2, z1 - z0, m, { metros: 5 });
  const cama = (x0, x1, z0, z1, h = .32) => { T.bloco((x0 + x1) / 2, 0, (z0 + z1) / 2, x1 - x0, h - .06, z1 - z0, M.pedra0, { metros: 2 }); T.bloco((x0 + x1) / 2, .02, (z0 + z1) / 2, x1 - x0 - .5, h, z1 - z0 - .5, verde); };
  const viva = (x0, z0, x1, z1) => T.bloco((x0 + x1) / 2, .2, (z0 + z1) / 2, Math.abs(x1 - x0) + .8, 1, Math.abs(z1 - z0) + .8, sebe);
  const cheio = (x0, x1, z0, z1, n, e0 = .5, e1 = 1.2) => { for (let i = 0; i < n; i++) { const e = rnd(e0, e1); T.por(new THREE.IcosahedronGeometry(e, 2).scale(1, .72, 1), moita, B.matriz(rnd(x0, x1), .3 + e * .3, rnd(z0, z1), 0, rnd(0, 6), 0)); } };
  const banco = (x, z, g) => junto("banco-de-madeira", [B.matriz(x, 0, z, 0, g, 0)]), pedraEscrita = (x, z, h, g = 0) => { T.bloco(x, .2, z, 1.6, .4, 1, M.pedra0); T.por(new THREE.BoxGeometry(1.1, h, .3), tinta(0x5a5d60, .8), B.matriz(x, .6 + h / 2, z, 0, g, 0)); };
  const gente = (l) => { for (const [x, z, k = 0] of l) { T.cilindro(x, 0, z, .17, .22, 1.35, tinta([0x7b8ea6, 0xa67b6b, 0x8a8f6d][k % 3], .9), { lados: 12 }); T.por(new THREE.SphereGeometry(.13, 12, 9), tinta(0xd8b79c, .8), B.matriz(x, 1.5, z)); } };
  const altas = [], bordos = [], pinhos = [], salgueiros = [];

  // ---------- atrás do salão ----------
  chao(-33, 33, -67, -60, mLaje); chao(27.2, 33, -67, -11.5, mLaje); chao(-34, -28.6, -90, -60, mLaje); chao(-60, 33, -92, -87.6, mLaje); chao(27.2, 33, -112, -60, mLaje); chao(-47, -30, -59, -54, mLaje, .02);
  for (const [a, b] of [[-28, -7.4], [-3.4, 26.4]]) { cama(a, b, -86.8, -67.8); viva(a + .6, -68.4, b - .6, -68.4); cheio(a + 1.5, b - 1.5, -85.6, -70, 46); }
  cama(-44.6, -35.2, -86.8, -60.6); viva(-35.6, -86.2, -35.6, -61.2); cheio(-43.6, -36.8, -85.6, -62, 34); altas.push([-40, -66, 1.2], [-41, -80, 1.3]); bordos.push([-38, -73, 1.1]);
  chao(-7.2, -3.6, -88, -66, mLaje); // o atalho que corta as árvores: a surpresa, com as pedras escritas dos dois lados
  pedraEscrita(-8.4, -72, 1.9, .4); pedraEscrita(-8.6, -78, 1.4, .5); pedraEscrita(-2.2, -75, 2.3, -.5); pedraEscrita(-2.4, -82, 1.6, -.4);
  altas.push([-25, -73, 1.2], [-20, -80, 1.35], [-14, -73.5, 1.1], [-12, -83, 1.25], [3, -72.5, 1.15], [2, -83, 1.3], [9, -78, 1.4], [15, -72.5, 1.1], [17, -83.5, 1.3], [23, -77, 1.25]); bordos.push([-17, -71.5, 1.1], [-23, -84, 1], [6, -71.2, 1], [12, -84.6, 1.1], [21, -70.6, 1]);
  for (const [x, z, g] of [[-21, -66.6, 0], [-12, -66.6, 0], [8, -66.6, 0], [18, -66.6, 0], [-16, -87.2, PI], [12, -87.2, PI]]) banco(x, z, g);
  // o estacionamento de terra, com cerca de corda, carros de quem trabalha no templo e o ônibus de turismo
  chao(-32, 26.4, -111.6, -92.6, terra, .015); for (let x = -31.6; x <= 26.4; x += 2.4) if (x < -9 || x > -4) T.cilindro(x, 0, -92.8, .06, .06, .85, M.madeira, { lados: 8 }); for (const [a, b] of [[-31.6, -9.6], [-3.8, 26.2]]) for (const y of [.45, .78]) T.barra([a, y, -92.8], [b, y, -92.8], .022, M.corda);
  for (let i = 0; i < 9; i++) T.bloco(-1.6 + i * 2.8, .02, -99.5, .1, .012, 5, giz); for (const [n, x, g] of [["kei-van", -.2, PI / 2], ["taxi", 5.4, PI / 2], ["kei-caminhao", 8.2, -PI / 2], ["hatch", 16.6, PI / 2]]) junto(n, [B.matriz(x, .02, -99.6, 0, g, 0)]);
  T.bloco(-20, .45, -101, 11.4, 2.9, 2.5, tinta(0xe3b32a, .5)); T.bloco(-20, 1.7, -101, 11.5, 1, 2.54, tinta(0x27313a, .3)); for (const a of [-3.8, 3.6]) for (const s of [-1, 1]) T.por(new THREE.CylinderGeometry(.5, .5, .3, 18).rotateX(PI / 2), M.preto, B.matriz(-20 + a, .5, -101 + s * 1.12)); // ônibus
  T.bloco(24.6, 0, -95.4, 1.8, 2.5, 1.8, tinta(0xe6e0d2, .8)); T.bloco(24.6, 2.5, -95.4, 2.3, .16, 2.3, M.cume); // a guarita
  viva(-32, -112, 26, -112); cama(-32, 26.4, -111.8, -106.6); cheio(-31, 25.6, -110.8, -107.4, 34, .5, 1.1); altas.push([-27, -109, 1.2], [-16, -109.4, 1.1], [-6, -109, 1.3], [6, -109.2, 1.2], [15, -109, 1.1], [23, -109.3, 1.2]);
  // a praça de Danjūrō IX, em "Shibaraku": piso xadrez, pedestal e a figura de mangas enormes
  { const X = -46, Z = -100; chao(X - 9, X + 9, -108, -92, M.pedra, .012); for (let i = 0; i < 9; i++) for (let j = 0; j < 8; j++) if (i + j & 1) T.bloco(X - 8 + i * 2, .012, -107 + j * 2, 2, .012, 2, tinta(0xb7a894, .95));
    T.bloco(X, 0, Z - 3, 3.4, .5, 3, M.pedra0); T.bloco(X, .5, Z - 3, 2.4, 1.7, 2, M.pedra); T.por(new THREE.CylinderGeometry(.5, .95, 1.5, 14), bronze, B.matriz(X, 2.95, Z - 3)); for (const s of [-1, 1]) T.por(new THREE.BoxGeometry(1.25, 1.35, .28), bronze, B.matriz(X + s * .95, 3.55, Z - 2.9, 0, -s * .25, s * .12)); T.por(new THREE.SphereGeometry(.34, 16, 12), bronze, B.matriz(X, 4.15, Z - 3)); T.barra([X - .4, 3.1, Z - 2.5], [X + 2.1, 4.1, Z - 3.4], .06, bronze);
    viva(X - 9, -108.6, X + 9, -108.6); viva(X - 9.4, -108, X - 9.4, -93); cama(X + 6.4, X + 9, -107.6, -95); cama(X - 9, X - 6.4, -107.6, -95); cheio(X + 7, X + 8.5, -107, -96, 9, .5, .9); cheio(X - 8.5, X - 7, -107, -96, 9, .5, .9); bordos.push([X + 7.6, -104, 1.1], [X - 7.6, -99, 1.1]); banco(X - 4.6, -96, PI / 2); banco(X + 4.6, -96, -PI / 2); }
  // a leste do salão, até o corredor do Nitenmon
  cama(34, 52.4, -58, -15.6); viva(34.4, -58, 34.4, -15.6); cheio(35.6, 51.6, -57, -17, 60, .5, 1.3); altas.push([38, -52, 1.2], [44, -46, 1.3], [38, -40, 1.1], [45, -34, 1.25], [39, -28, 1.2], [46, -22, 1.15]); viva(26.2, -58, 26.2, -19); T.bloco(25, 0, -38, 1.6, .5, 38, M.pedra0, { metros: 2 }); for (const z of [-54, -42, -30, -20]) junto("lanterna-de-pedra", [B.matriz(34.2, 0, z, 0, 0, 0)]);
  cama(34.4, 50, -110, -62); cheio(35.4, 49, -109, -63, 60, .5, 1.3); viva(34.6, -110, 34.6, -62); altas.push([39, -70, 1.2], [45, -80, 1.3], [38, -90, 1.2], [44, -102, 1.2]);
  gente([[-10, -64, 0], [-9.2, -63.6, 1], [13, -63, 2], [30, -48, 1], [30.8, -47.6, 0], [-44.4, -96.4, 0], [-47.2, -95.8, 2], [30, -78, 1], [-5, -90, 2], [1.6, -95.8, 0]]);

  // ---------- a leste do portão ----------
  chao(11, 48.4, 62.6, 69.4, mLaje); chao(42, 47.4, 35.6, 88, mLaje); chao(47, 56, 80, 86, mLaje);
  salgueiros.push([14.6, 66.2], [-14.6, 66.2]); for (const [x, z] of salgueiros) { T.bloco(x, 0, z, 2.6, .4, 2.6, M.pedra0, { metros: 2 }); T.cilindro(x, .3, z, .2, .32, 3.4, tinta(0x5a4a3d, .95), { lados: 9 }); T.por(new THREE.SphereGeometry(2.7, 20, 12, 0, PI * 2, 0, PI * .62).scale(1, 1.05, 1), new THREE.MeshStandardMaterial({ color: 0x8aa35a, roughness: 1, side: THREE.DoubleSide, transparent: true, opacity: .8 }), B.matriz(x, 2.9, z)); }
  // os dois Budas de bronze (Nison-butsu), sentados lado a lado no alto de um pedestal
  { cama(13.6, 27, 71.6, 84.6, .5); for (const [x, z, w, d] of [[20.3, 71.4, 13.6, .3], [13.4, 78, .3, 13.4], [27.2, 78, .3, 13.4]]) for (const y of [.75, 1.1]) T.bloco(x, y, z, w, .1, d, M.pedra); T.bloco(20.3, .5, 77.6, 9, .7, 4.6, M.pedra0, { metros: 2 }); for (const s of [-1, 1]) { const X = 20.3 + s * 2.2; T.cilindro(X, 1.2, 77.6, 1.5, 1.7, 1.2, M.pedra, { lados: 8 }); T.cilindro(X, 2.4, 77.6, 1.35, 1.1, .4, bronze, { lados: 20 }); T.por(new THREE.SphereGeometry(1.15, 18, 10).scale(1, .4, .85), bronze, B.matriz(X, 3.1, 77.5)); T.cilindro(X, 3.1, 77.7, .5, .72, 1.25, bronze, { lados: 16 }); T.por(new THREE.SphereGeometry(.4, 18, 14).scale(.9, 1.1, .95), bronze, B.matriz(X, 4.7, 77.65)); T.por(new THREE.CylinderGeometry(1, 1, .08, 28).rotateX(PI / 2), bronze, B.matriz(X, 4.6, 78.3)); }
    cheio(14.6, 26, 80.6, 83.8, 14, .5, 1); bordos.push([15.4, 81.6, 1.2], [25.6, 82, 1.2]); pinhos.push([20.6, 83, 1.2]); for (const x of [15.4, 25.2]) junto("lanterna-de-pedra", [B.matriz(x, .5, 73.4, 0, 0, 0)]); banco(17.4, 70.4, PI); banco(23.4, 70.4, PI); }
  const salinha = (x, z, w, h, g = 0) => { const G = B.matriz(x, 0, z, 0, g, 0), em = (geo, m, u, y, o, k) => T.por(geo, m, G.clone().multiply(B.matriz(u, y, o)), k); em(new THREE.BoxGeometry(w + 1, .4, w + 1), M.pedra0, 0, .2, 0); em(new THREE.BoxGeometry(w, h, w), M.vermE, 0, .4 + h / 2, 0); for (const s of [-1, 1]) for (const t of [-1, 1]) em(new THREE.BoxGeometry(.22, h, .22), M.verm, s * w / 2, .4 + h / 2, t * w / 2); em(new THREE.BoxGeometry(w * .5, h * .7, .1), M.porta, 0, .4 + h * .35, w / 2 + .04); em(B.telhado(w + 2, w + 2, w * .42, { bico: .3, passos: 6 }), M.telha, 0, .4 + h, 0, { metros: 1.6 }); };
  salinha(33, 75.6, 2.8, 2.6, PI); cama(29.4, 40.4, 72, 74, .3); cheio(30, 31, 73, 83, 6, .5, .9); cheio(36, 40, 73, 84, 14, .5, 1.1); viva(29, 85, 41, 85); cama(35.4, 41, 73.8, 84.6); bordos.push([38, 79, 1.2]); // Kume-no-Heinai-dō
  // o bosque onde o jogo tinha uma casa que não existe
  cama(19.6, 41, 51.4, 61.6); viva(20.2, 61.2, 40.4, 61.2); cheio(20.8, 40, 52.4, 60, 44, .5, 1.2); altas.push([26, 54, 1.25], [32, 58, 1.35], [37, 53.6, 1.2]); pinhos.push([22, 58.4, 1.3]); bordos.push([29, 53, 1.1], [38.6, 59, 1.1]); pedraEscrita(24.6, 60.4, 1.7); pedraEscrita(34.4, 60.4, 2.1); for (const x of [22.4, 29.4]) banco(x, 62.6, 0);
  viva(48, 36, 48, 79); cama(48.6, 55, 37, 79); cheio(49.4, 54.4, 38, 78, 40, .5, 1.1); altas.push([51.6, 42, 1.2], [52, 56, 1.3], [51.4, 70, 1.2]); cama(36.8, 41.2, 36.6, 49.6); cheio(37.6, 40.4, 37.4, 49, 12, .5, 1); bordos.push([39, 43, 1.2]);
  // o Jizō da paz, na beira do caminho
  { const x = 49.6, z = 82.6; T.bloco(x - .2, 0, z - 4.6, 1.6, .8, 1.6, M.pedra); T.cilindro(x - .2, .8, z - 4.6, .22, .3, 1.2, M.pedra0, { lados: 12 }); T.por(new THREE.SphereGeometry(.22, 14, 10), M.pedra0, B.matriz(x - .2, 2.15, z - 4.6)); }
  // Benten-yama: colina com muro de pedra, escada, salão vermelho e a torre do sino
  { const X = 66, Z = 91, H = 2.1; T.bloco(X, 0, Z, 21, H, 18, M.pedra0, { metros: 2 }); T.bloco(X, .1, Z, 20.4, H, 17.4, verde); for (let i = 0; i < 12; i++) T.bloco(55.4 - i * .34 + 1.4, 0, 83.4 + 1.6, .36, H - i * .175, 3.4, M.pedra); T.bloco(X - 1, H - .06, Z - 5, 19, .18, 3.4, M.pedra, { metros: 2 });
    const S = new THREE.Matrix4().makeTranslation(0, H, 0), alto = { ...T, por: (g, m, mx, o) => T.por(g, m, mx ? S.clone().multiply(mx) : S, o) }, A = B.formas(alto.por); const w = 7, h = 3.6, x = X + 3, z = Z + 1.6; A.bloco(x, 0, z, w + 2, .5, w + 2, M.pedra); A.bloco(x, .5, z, w, h, w, M.vermE); for (const s of [-1, 1]) for (const t of [-1, 1]) A.bloco(x + s * w / 2, .5, z + t * w / 2, .34, h, .34, M.verm); A.bloco(x, .5, z - w / 2 - .05, 2.6, 2.6, .12, M.porta); alto.por(B.telhado(w + 3, w + 3, 3, { bico: .5, passos: 8 }), M.telha, B.matriz(x, .5 + h, z), { metros: 2 });
    const u = X - 6, v = Z + 2.4; A.bloco(u, 0, v, 4.6, .9, 4.6, M.pedra); for (const s of [-1, 1]) for (const t of [-1, 1]) A.bloco(u + s * 1.7, .9, v + t * 1.7, .3, 3.2, .3, M.madeira); alto.por(B.telhado(6, 6, 1.9, { bico: .35, passos: 8 }), M.telha, B.matriz(u, 4.1, v), { metros: 1.6 }); A.cilindro(u, 2.1, v, .62, .7, 1.5, bronze, { lados: 24 }); alto.por(new THREE.SphereGeometry(.62, 20, 10, 0, PI * 2, 0, PI / 2).scale(1, .5, 1), bronze, B.matriz(u, 3.6, v));
    for (const [a, b, c, d] of [[56, 99.8, 76, 99.8], [76.2, 82.6, 76.2, 99.6]]) T.bloco((a + c) / 2, H, (b + d) / 2, Math.abs(c - a) + .8, 1, Math.abs(d - b) + .8, sebe); for (const [a, b, e] of [[74, 85, 1.1], [58, 98, 1.1], [64.4, 98.4, 1], [75, 97.4, 1.2]]) altas.push([a, b, e, H]); }
  gente([[17.6, 68.4, 0], [18.4, 68.8, 1], [22, 69, 2], [36, 66, 1], [44, 60, 0], [45.8, 77, 2], [46.4, 77.4, 1], [52, 83, 0], [32.6, 71, 2]]);

  const poe = (l, o) => l.length && B.arvores(cena, l.map(([x, z, e, y = .2]) => [x, y, z, e * 1.2]), { densidade: .6, moldes: 3, ...o });
  poe(altas, { forma: "alta", folha: "verde", semente: 41 }); poe(bordos, { forma: "bordo", folha: ["sakura", "verde", "momiji", "verde"][est], semente: 42 }); poe(pinhos, { forma: "pinho", folha: "pinho", semente: 43 });
}
