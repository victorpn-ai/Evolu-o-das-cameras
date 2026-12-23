// Como se chega a cada lugar, e o que existe em volta dele: a rua com o ponto de ônibus, as casas e lojas do outro lado, a
// cidade ao longe e as serras no horizonte. Serve para que nenhum passeio pareça uma ilha solta no nada.
import * as THREE from "three";
import * as B from "./base.js";
import { gerador } from "../estoque.js";
import { COMUNS } from "./prontos.js";

// Um ciclo de trânsito. O ônibus fica no ponto até 26, sai, e o seguinte chega em 60 (ou seja, 0).
export const CICLO = 60;
const suave = THREE.MathUtils.smoothstep;

// ---------- serras: faixas recortadas no horizonte, da cor do ar ----------
// camadas: [{ raio, alt, cor, ar (0 a 1: quanto some no céu), falha?(ang) → 0 a 1 }]; ang 0 = +x, em radianos, no sentido de +z.
export function serras(cena, ceu, camadas, { base = -12, centro = [0, 0] } = {}) {
  const hor = new THREE.Color(ceu.P.hor), k = new THREE.Color();
  camadas.forEach(({ raio, alt, cor, ar = .5, falha = null }, i) => {
    const N = 240, p = [], c = [], ix = [], s = i * 2.7 + 1, a1 = new THREE.Color(cor).multiplyScalar(ceu.noite ? .12 : 1).lerp(hor, ceu.fechado ? .8 : ceu.noite ? ar * .5 : ar), a0 = a1.clone().lerp(hor, ceu.noite ? .3 : .55);
    for (let j = 0; j <= N; j++) {
      const a = j / N * Math.PI * 2, n = .55 + .22 * Math.sin(a * 5 + s) + .15 * Math.sin(a * 11 + s * 2.1) + .08 * Math.sin(a * 23 + s * 3.3) + .035 * Math.sin(a * 61 + s) + .02 * Math.sin(a * 97 + s * 5), h = alt * Math.max(.05, n) * (falha ? falha(a) : 1);
      for (const [y, q] of [[base, a0], [base + (h - base) * .45, a0], [h, a1]]) { p.push(centro[0] + Math.cos(a) * raio, y, centro[1] + Math.sin(a) * raio); k.copy(q); c.push(k.r, k.g, k.b); }
      if (j < N) for (const e of [0, 1]) { const b = j * 3 + e; ix.push(b, b + 1, b + 3, b + 1, b + 4, b + 3); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix);
    const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); o.frustumCulled = false; cena.add(o);
  });
}

// ---------- chão em volta: uma moldura ao redor do terreno detalhado, até sumir na névoa ----------
export function moldura(L, [x0, x1, z0, z1], y, m, { longe = 1100, lados = "xXzZ", metros = 6 } = {}) {
  const p = (a, b, c, d) => L.por(new THREE.PlaneGeometry(b - a, d - c).rotateX(-Math.PI / 2), m, B.matriz((a + b) / 2, y, (c + d) / 2), { metros, sombra: false });
  if (lados.includes("x")) p(-longe, x0, z0, z1); if (lados.includes("X")) p(x1, longe, z0, z1);
  if (lados.includes("z")) p(-longe, longe, -longe, z0); if (lados.includes("Z")) p(-longe, longe, z1, longe);
}

// ---------- casas pequenas, muitas, vistas de longe ----------
// onde(r) → [x, y, z] ou null (sorteia outro lugar)
export function casinhas(cena, n, onde, { noite = false, neve = false, semente = 71, alto = [2.6, 5.6] } = {}) {
  const r = gerador(semente), rnd = (a, b) => a + r() * (b - a), cubo = new THREE.BoxGeometry(1, 1, 1), agua = new THREE.ConeGeometry(.7072, 1, 4).rotateY(Math.PI / 4), c = new THREE.Color(), luz = [];
  const casas = new THREE.InstancedMesh(cubo, B.mat(0xffffff, .9), n), tel = new THREE.InstancedMesh(agua, B.mat(0xffffff, .85, 0, { flatShading: true }), n); let i = 0;
  for (let t = 0; t < n * 5 && i < n; t++) {
    const p = onde(r); if (!p) continue; const [x, y, z] = p, w = rnd(6, 10), d = rnd(6, 9), h = rnd(...alto), g = (r() < .5 ? 0 : Math.PI / 2) + rnd(-.06, .06);
    casas.setMatrixAt(i, B.matriz(x, y + h / 2 - .4, z, 0, g, 0, w, h + .8, d)); casas.setColorAt(i, c.set([0xe9e2d3, 0xd2d3cf, 0xd8c6a9, 0xb5a48e, 0xf0ede4, 0xaab5b8][r() * 6 | 0]));
    tel.setMatrixAt(i, B.matriz(x, y + h + .75, z, 0, g, 0, w * 1.14, 1.5, d * 1.14)); tel.setColorAt(i, c.set(neve ? 0xf1f5f9 : [0x47525c, 0x6b4438, 0x4d4f4c, 0x3c5468, 0x7a7d7c][r() * 5 | 0]));
    if (noite && r() < .6) luz.push([x, y + h * .45, z, w * 1.012, .9, d * .35, g], [x, y + h * .45, z, w * .35, .9, d * 1.012, g]); i++;
  }
  casas.count = tel.count = i; for (const o of [casas, tel]) { o.frustumCulled = false; o.receiveShadow = true; cena.add(o); }
  if (luz.length) { const o = new THREE.InstancedMesh(cubo, B.aceso(0xffd59a, 1.3), luz.length); luz.forEach(([x, y, z, w, h, d, g], k) => o.setMatrixAt(k, B.matriz(x, y, z, 0, g, 0, w, h, d))); o.frustumCulled = false; cena.add(o); }
}

// ---------- fachadas: viram para -z, com a frente em z ----------
const NOMES = [["喫茶 みなと", "#5a3422", "#f6e7c8"], ["弁当 はる", "#c8342b", "#fff"], ["酒 たばこ", "#1f4f86", "#fff"], ["和菓子 松月", "#f4efe2", "#7a2a1c"], ["理容サトウ", "#ffffff", "#2a4f8a"], ["食堂 山田屋", "#e9a92c", "#3a1a10"], ["くすり", "#2f7d4f", "#fff"], ["青果 まるい", "#3f8f4a", "#fff"], ["自転車 タナカ", "#e6e3da", "#1f3a5a"], ["クリーニング", "#3a8fb8", "#fff"]];
export function materiais({ noite, neve, rnd }) {
  const reb = (c) => new THREE.MeshStandardMaterial({ map: B.chaoTex(c, [c, "#ffffff", "#8a8378"], rnd, { n: 260, graos: 9000 }), roughness: .9 });
  return {
    parede: ["#e6dfd0", "#cdd2d1", "#d6c4a6", "#b7a48c", "#edeae0", "#a9b4b8", "#9a7f6c"].map(reb), caixilho: B.mat(0xe9e6dd, .7), escuro: B.mat(0x33383c, .6, .2),
    vidro: B.mat(0x4c5f6c, .15, .4), luz: noite ? B.aceso(0xffd9a0, 1.25) : B.mat(0xc9cfcd, .5), vitrine: noite ? B.aceso(0xffe6bd, 1.5) : B.mat(0x5d6d74, .12, .35), porta: B.mat(0xb9bcb8, .5, .35), ar: B.mat(0xe4e4de, .6),
    telha: ["#3d4a55", "#6b3a30", "#454744"].map(c => new THREE.MeshStandardMaterial({ color: neve ? 0xf1f5f9 : c, roughness: .75, side: THREE.DoubleSide })), laje: B.mat(neve ? 0xf1f5f9 : 0x8f8d86, .95), toldo: ["#b8352c", "#2f6a4e", "#2f5d8c", "#d9a440"].map(c => B.mat(c, .85, 0, { side: THREE.DoubleSide })),
    nomes: NOMES.map(([t, f, c]) => new THREE.MeshStandardMaterial({ map: B.letreiro([t], { w: 512, h: 104, fundo: f, cor: c }), roughness: .7, emissive: 0xffffff, emissiveMap: B.letreiro([t], { w: 512, h: 104, fundo: f, cor: c }), emissiveIntensity: noite ? .75 : 0 })),
  };
}
// Casa ou loja de dois ou três andares.
export function sobrado(L, M, r, x, y, z, w, d, an, loja) {
  const h = loja ? 3.1 + (an - 1) * 2.7 : an * 2.75, p = M.parede[r() * M.parede.length | 0], zc = z + d / 2; L.bloco(x, y - .3, zc, w, h + .3, d, p, { metros: 4 });
  const janela = (cx, cy, jw, jh) => { L.bloco(cx, cy, z - .02, jw + .16, jh + .16, .08, M.caixilho); L.bloco(cx, cy + .08, z - .05, jw, jh, .06, r() < .45 ? M.luz : M.vidro); L.bloco(cx, cy + .08, z - .085, .05, jh, .02, M.caixilho); };
  for (let a = loja ? 1 : 0; a < an; a++) { const y0 = y + (loja ? 3.1 + (a - 1) * 2.7 : a * 2.75), n = w > 7 ? 3 : 2; for (let i = 0; i < n; i++) { const cx = x + ((i + .5) / n - .5) * w * .92; if (!loja && !a && i === 0) { L.bloco(cx, y, z - .03, 1, 2.1, .08, M.escuro); L.bloco(cx, y + 2.35, z - .45, 1.5, .1, .9, M.caixilho); continue; } janela(cx, y0 + .85, w / n * .58, 1.15); } if (r() < .6) L.bloco(x + w * .4, y0 + .15, z - .2, .75, .58, .3, M.ar); }
  if (loja) { const nome = M.nomes[r() * M.nomes.length | 0], t = M.toldo[r() * M.toldo.length | 0], fecha = r() < .22; L.bloco(x, y + .1, z - .04, w * .88, 2.15, .08, fecha ? M.porta : M.vitrine); for (let i = 0; i <= 4; i++) L.bloco(x + (i / 4 - .5) * w * .88, y, z - .08, .07, 2.3, .08, M.escuro); L.bloco(x, y, z - .07, w * .9, .35, .08, M.escuro); L.por(new THREE.BoxGeometry(w * .9, .62, .1), nome, B.matriz(x, y + 2.82, z - .1, 0, 0, 0)); L.por(new THREE.PlaneGeometry(w * .9, .62), nome, B.matriz(x, y + 2.82, z - .16, 0, Math.PI, 0)); if (!fecha && r() < .7) L.por(new THREE.BoxGeometry(w * .9, .04, 1.15), t, B.matriz(x, y + 2.32, z - .62, -.3, 0, 0)); }
  if (loja && r() < .5) { L.bloco(x, y + h, zc, w + .1, .5, d + .1, p, { metros: 4 }); L.bloco(x, y + h + .5, zc, w + .2, .08, d + .2, M.laje); }
  else L.por(B.telhado(w + 1, d + 1, 1.5, { topo: .45, bico: .02, passos: 4 }), M.telha[r() * 3 | 0], B.matriz(x, y + h, zc)), L.bloco(x, y + h - .04, zc, w + .9, .08, d + .9, M.caixilho);
}
// Prédio de apartamentos com varandas, ou de escritórios com faixas de janela.
export function edificio(L, M, r, x, y, z, w, d, an, loja) {
  const h = an * 3 + 1, p = M.parede[r() * M.parede.length | 0], zc = z + d / 2, varanda = r() < .62; L.bloco(x, y - .4, zc, w, h + .4, d, p, { metros: 5 }); L.bloco(x, y + h, zc, w + .1, .7, d + .1, p, { metros: 5 }); L.bloco(x - w * .22, y + h, zc, 3, 2.6, 3.2, p, { metros: 5 }); L.bloco(x + w * .2, y + h + .7, zc, 1.8, 1.5, 1.8, M.ar);
  for (let a = 1; a < an; a++) { const y0 = y + .6 + a * 3, n = Math.max(2, Math.round(w / 4.2));
    if (varanda) { L.bloco(x, y0 - .12, z - .55, w * .96, .14, 1.15, M.caixilho); L.bloco(x, y0 + .1, z - 1.08, w * .96, .95, .07, p, { metros: 5 }); for (let i = 0; i <= n; i++) L.bloco(x + (i / n - .5) * w * .955, y0, z - .55, .1, 2.8, 1.1, p, { metros: 5 }); for (let i = 0; i < n; i++) { const cx = x + ((i + .5) / n - .5) * w * .955; L.bloco(cx, y0 + .1, z - .04, w / n * .66, 2.05, .08, r() < .42 ? M.luz : M.vidro); L.bloco(cx, y0 + .1, z - .09, .06, 2.05, .03, M.caixilho); if (r() < .5) L.bloco(cx + w / n * .3, y0 + .05, z - .5, .3, .6, .7, M.ar); } }
    else for (let i = 0; i < n; i++) { const cx = x + ((i + .5) / n - .5) * w * .92; L.bloco(cx, y0 + .75, z - .03, w / n * .8, 1.55, .08, r() < .42 ? M.luz : M.vidro); L.bloco(cx, y0 + .66, z - .1, w / n * .84, .09, .2, M.caixilho); }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) L.bloco(x + s * (w / 2 + .01), y0 + .9, z + d * (.2 + i * .3), .06, 1.2, 1.3, r() < .35 ? M.luz : M.vidro); }
  if (loja) { const nome = M.nomes[r() * M.nomes.length | 0]; L.bloco(x, y + .1, z - .04, w * .9, 2.5, .08, M.vitrine); for (let i = 0; i <= 6; i++) L.bloco(x + (i / 6 - .5) * w * .9, y, z - .09, .08, 2.6, .08, M.escuro); L.por(new THREE.BoxGeometry(w * .7, .75, .12), M.escuro, B.matriz(x, y + 3.05, z - .1)); L.por(new THREE.PlaneGeometry(Math.min(5.4, w * .68), .68), nome, B.matriz(x, y + 3.05, z - .17, 0, Math.PI, 0)); }
  else { L.bloco(x + w * .2, y, z - .05, 2.6, 2.5, .1, M.vitrine); L.bloco(x + w * .2, y + 2.6, z - .8, 3.4, .16, 1.7, M.caixilho); }
}

// ---------- ônibus: olha para +x, rodas em y = 0, portas do lado da calçada (-z) ----------
export function onibus({ noite, destino, cor }) {
  const g = new THREE.Group(), L = B.criarLotes(g), br = B.mat(0xf1efe8, .4, .05), fx = B.mat(cor, .45, .05), pr = B.mat(0x17191b, .7), vid = noite ? B.aceso(0xffe9c4, 1.35) : B.mat(0x1f2a31, .1, .5), C = 10.4, W = 2.4;
  const secao = new THREE.Shape(); secao.moveTo(-W / 2, .34); secao.lineTo(-W / 2, 2.75); secao.quadraticCurveTo(-W / 2, 3.02, -W / 2 + .28, 3.04); secao.lineTo(W / 2 - .28, 3.04); secao.quadraticCurveTo(W / 2, 3.02, W / 2, 2.75); secao.lineTo(W / 2, .34);
  L.por(new THREE.ExtrudeGeometry(secao, { depth: C, bevelEnabled: false }).translate(0, 0, -C / 2).rotateY(Math.PI / 2), br);
  for (const s of [-1, 1]) { L.bloco(0, .62, s * (W / 2 + .005), C - .02, .42, .02, fx); L.bloco(0, 1.12, s * (W / 2 + .005), C - .02, .06, .02, fx); L.bloco(0, 1.42, s * (W / 2 + .008), C - .7, 1.02, .02, vid); for (let i = 0; i <= 7; i++) L.bloco((i / 7 - .5) * (C - .7), 1.4, s * (W / 2 + .02), .07, 1.06, .02, pr); }
  for (const x of [C / 2 - 1, .1]) { L.bloco(x, .42, -W / 2 - .02, 1.05, 2.15, .03, pr); for (const k of [-.25, .25]) L.bloco(x + k, .55, -W / 2 - .035, .42, 1.9, .02, vid); }
  L.bloco(C / 2 + .01, 1.2, 0, .03, 1.25, W - .22, vid); L.bloco(-C / 2 - .01, 1.5, 0, .03, .85, W - .6, vid); L.bloco(C / 2 + .02, .42, 0, .05, .3, W - .04, fx);
  const md = new THREE.MeshBasicMaterial({ map: B.letreiro([destino], { w: 512, h: 100, fundo: "#14161a", cor: "#ffb84a" }) }); L.por(new THREE.PlaneGeometry(1.85, .36), md, B.matriz(C / 2 + .035, 2.74, 0, 0, Math.PI / 2, 0)); L.por(new THREE.PlaneGeometry(1.7, .3), md, B.matriz(1.7, 2.68, -W / 2 - .025, 0, Math.PI, 0));
  for (const z of [-.88, .88]) { L.bloco(C / 2 + .02, .78, z, .05, .2, .36, B.aceso(0xfff0cf, noite ? 7 : 1.1)); L.bloco(-C / 2 - .02, .85, z, .05, .34, .16, B.aceso(0xff2a18, noite ? 3 : .8)); }
  for (const x of [C / 2 - 2.3, -C / 2 + 2.6]) for (const s of [-1, 1]) { L.por(new THREE.CylinderGeometry(.56, .56, .04, 24).rotateX(Math.PI / 2), pr, B.matriz(x, .5, s * (W / 2 + .003))); L.por(new THREE.CylinderGeometry(.47, .47, .28, 24).rotateX(Math.PI / 2), pr, B.matriz(x, .47, s * (W / 2 - .1))); L.por(new THREE.CylinderGeometry(.24, .24, .3, 16).rotateX(Math.PI / 2), B.mat(0xb9bcc0, .35, .8), B.matriz(x, .47, s * (W / 2 - .095))); }
  for (const s of [-1, 1]) L.barra([C / 2 - .05, 2.5, s * (W / 2 - .1)], [C / 2 + .34, 2.1, s * (W / 2 + .12)], .025, pr); L.bloco(-1.5, 3.02, 0, 3, .2, 1.5, br); L.fechar(); return g;
}

// ---------- a rua: corre ao longo de x; z0 é a beira da calçada do lado do passeio, e +z se afasta dele ----------
// ponto: { x, nome, romaji }; destino: o que o ônibus mostra; estilo: "sobrados" ou "predios"; cruz: x onde outra rua atravessa.
export const LARGURA = 11.6; // calçada 2,6 + pista 6,6 + calçada 2,4: as casas começam aqui
export function rua({ cena, L, M, anim, noite, neve, chuva, y = 0, z0, ponto, destino, cor = 0x2f7d6a, estilo = "sobrados", cruz = null, semente = 19, alcance = 72, comprida = 420, obst = null, calcada = null, prontos, maquinas = [ponto.x + 3.2, ponto.x + 4.25] }) {
  const r = gerador(semente), rnd = (a, b) => a + r() * (b - a);
  const mAsf = new THREE.MeshStandardMaterial({ map: B.chaoTex(neve ? "#b9c1c9" : chuva ? "#3a3d41" : "#5d5f63", neve ? ["#e2e8ee", "#969ea6"] : ["#6e7074", "#4b4d51", "#78797d"], rnd), roughness: chuva ? .45 : .94 }), mFx = B.mat(0xe4e3dc, .8), mGuia = new THREE.MeshStandardMaterial({ map: B.chaoTex(neve ? "#d5dce3" : "#a19d94", ["#b8b4ab", "#878379"], rnd), roughness: .93 }), mTatil = B.mat(0xe0b52c, .8), mFer = B.mat(0x5e6468, .5, .5), mPoste = B.mat(0xa8a59d, .9), mFio = B.mat(0x1c1c1e, .8);
  const mCalc = calcada || new THREE.MeshStandardMaterial({ map: B.textura(B.tela(256, 256, (g) => { for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const v = (neve ? 222 : 158) + rnd(-12, 12); g.fillStyle = `rgb(${v},${v - 5},${v - 13})`; g.fillRect(((i + (j % 2) / 2) * 64) % 256 + 1, j * 32 + 1, 62, 30); if (j % 2 && i === 3) g.fillRect(0, j * 32 + 1, 31, 30); } }), true), roughness: .92 });
  const plano = (a, b, c, d, h, m, metros = 3) => L.por(new THREE.PlaneGeometry(b - a, d - c).rotateX(-Math.PI / 2), m, B.matriz((a + b) / 2, y + h, z0 + (c + d) / 2), { metros });
  const K = comprida, corta = (f, a, b) => { if (cruz === null) return f(a, b); f(a, cruz - 5); f(cruz + 5, b); };
  plano(-K, K, 2.6, 9.2, -.12, mAsf); corta((a, b) => { L.bloco((a + b) / 2, y - .5, z0 + 1.25, b - a, .5, 2.5, mCalc, { metros: 1.6 }); L.bloco((a + b) / 2, y - .5, z0 + 2.56, b - a, .51, .14, mGuia, { metros: 2 }); L.bloco((a + b) / 2, y - .5, z0 + 10.46, b - a, .5, 2.28, mCalc, { metros: 1.6 }); L.bloco((a + b) / 2, y - .5, z0 + 9.26, b - a, .51, .14, mGuia, { metros: 2 }); }, -K, K);
  if (cruz !== null) { for (const [a, b] of [[0, 2.7], [9.1, 90]]) plano(cruz - 5, cruz + 5, a, b, -.118, mAsf); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) plano(cruz + s * 7 - 1.5, cruz + s * 7 + 1.5, 3 + i, 3.45 + i, -.112, mFx); for (const s of [-1, 1]) for (const q of [1.6, 10.2]) { const x = cruz + s * 5.6, z = z0 + q; L.cilindro(x, y, z, .07, .1, 5, mFer); L.barra([x, y + 4.8, z], [x - s * 2.6, y + 4.9, z], .045, mFer); L.bloco(x - s * 2.2, y + 4.62, z, 1.1, .36, .2, mFer); } }
  for (let i = -28; i <= 28; i++) if (cruz === null || Math.abs(i * 5 - cruz) > 9) plano(i * 5 - 1.3, i * 5 + 1.3, 5.84, 5.96, -.112, mFx); for (const c of [2.95, 8.8]) corta((a, b) => plano(a, b, c, c + .1, -.113, mFx), -140, 140);

  // ponto de ônibus: placa redonda, horários, faixa tátil e um banco
  const px = ponto.x, zp = z0 + 2.15; { const mNome = new THREE.MeshStandardMaterial({ map: B.textura(B.tela(512, 512, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#" + new THREE.Color(cor).getHexString(); g.fillRect(0, 0, 512, 112); g.fillRect(0, 400, 512, 112); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.font = `800 66px ${B.JP}`; g.fillText("バスのりば", 256, 60); g.fillText("BUS STOP", 256, 458); g.fillStyle = "#1c2226"; let s = 104; g.font = `800 ${s}px ${B.JP}`; const w = g.measureText(ponto.nome).width; if (w > 470) { s *= 470 / w; g.font = `800 ${s}px ${B.JP}`; } g.fillText(ponto.nome, 256, 222); g.font = `600 44px ${B.JP}`; const w2 = g.measureText(ponto.romaji).width; if (w2 > 480) g.font = `600 ${44 * 480 / w2}px ${B.JP}`; g.fillText(ponto.romaji, 256, 336); })), roughness: .6, emissive: 0xffffff, emissiveIntensity: noite ? .16 : 0 });
    const mHora = new THREE.MeshStandardMaterial({ map: B.textura(B.tela(256, 384, (g) => { g.fillStyle = "#fbfaf5"; g.fillRect(0, 0, 256, 384); g.fillStyle = "#1c2226"; g.font = `700 24px ${B.JP}`; g.fillText("時刻表", 90, 34); g.font = "600 17px sans-serif"; for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? "#eef2ee" : "#fbfaf5"; g.fillRect(8, 48 + i * 23, 240, 23); g.fillStyle = "#1c2226"; g.fillText(String(i + 7), 16, 66 + i * 23); let m = 4 + r() * 9 | 0; for (let k = 0; k < 4 && m < 60; k++) { g.fillText(String(m).padStart(2, "0"), 62 + k * 44, 66 + i * 23); m += 11 + r() * 12 | 0; } } })), roughness: .7 });
    L.cilindro(px, y, zp, .16, .2, .1, mGuia); L.cilindro(px, y, zp, .03, .03, 2.5, mFer); for (const s of [0, Math.PI]) { L.por(new THREE.PlaneGeometry(.66, .66), mNome, B.matriz(px, y + 2.15, zp, 0, s, 0).multiply(B.matriz(0, 0, .035))); L.por(new THREE.PlaneGeometry(.4, .6), mHora, B.matriz(px, y + 1.4, zp, 0, s, 0).multiply(B.matriz(0, 0, .035))); } L.bloco(px, y + 1.8, zp, .7, .7, .06, mFer); L.bloco(px, y + 1.08, zp, .44, .64, .06, mFer);
    plano(px - .35, px + 1.6, 2.05, 2.35, .004, mTatil); const mMad = B.mat(0x8f6a45, .8), bx = px - 2.6; for (let i = 0; i < 3; i++) L.bloco(bx, y + .42, zp - .16 + i * .14, 1.8, .04, .12, mMad); for (const s of [-1, 1]) L.bloco(bx + s * .7, y, zp, .06, .42, .36, mFer); obst?.push([px, zp, .3], [bx - .6, zp, .5], [bx, zp, .5], [bx + .6, zp, .5]); }
  // o ônibus: parado quando o jogador chega; depois sai, e outro chega
  { const o = onibus({ noite, destino, cor }), x0 = px - 1.9; cena.add(o); anim.push(t => { const c = t % CICLO, s = c < 26 ? 0 : c < 40 ? .62 * (c - 26) ** 2 : c < 47 ? null : -.62 * (CICLO - c) ** 2; o.visible = s !== null; o.position.set(x0 + (s ?? 0), y - .12 + (c < 26 ? Math.sin(t * 31) * .0025 : 0), z0 + 4.05); }); }
  // carros: só cruzam a outra rua com o sinal deles aberto (de 44 a 58 do ciclo)
  [[-1, 45], [-1, 49], [-1, 55], [1, 41.5], [1, 43.4]].forEach(([s, quando], i) => { const g = prontos.carro(COMUNS[(i * 2 + semente) % COMUNS.length], i === 4 ? { cor: 0xd8e6ea } : {}); g.rotation.y = s * Math.PI / 2; const onde = cruz ?? px; anim.push(t => { let c = (t - quando) % CICLO; if (c < 0) c += CICLO; if (c > CICLO / 2) c -= CICLO; const x = onde + s * c * 9.5; g.position.set(x, y - .12, z0 + (s > 0 ? 4.2 : 7.6)); g.visible = Math.abs(x) < 185; }); });
  // coisas da calçada: máquinas de bebida perto do ponto; do outro lado, mais duas, bicicletas, uma moto de entrega e o armário da luz
  prontos.maquinas([...maquinas.map((x, i) => [x, y, z0 + .5, 0, i]), [px - 6.2, y, zp + 9.05, Math.PI, 1], [px - 5.15, y, zp + 9.05, Math.PI, 0]]); for (const x of maquinas) obst?.push([x - .25, z0 + .5, .42], [x + .25, z0 + .5, .42]);
  prontos.por("bicicleta", [[px + 1.5, y, zp + 9.05, 1.5], [px + 2.1, y, zp + 9.05, 1.62, 0xffb9a0], [px - 13, y, zp + 9.05, 1.7, 0xbfe0ff], [px + 15.4, y, zp + 9.05, -1.5]]); prontos.por("moto", [[px + 8.2, y, zp + 9.05, 1.62]]); prontos.por("armario-eletrico", [[px - 9.4, y, zp + 9.05, Math.PI]]);

  // postes e fios do outro lado
  const ph = z0 + 9.75, postes = []; for (let i = -4; i <= 4; i++) { const x = i * 24 + 6; if (cruz !== null && Math.abs(x - cruz) < 7) continue; postes.push(x); L.cilindro(x, y, ph, .12, .17, 8.4, mPoste); for (const h of [7.2, 7.8]) L.bloco(x, y + h, ph, .08, .08, 1.5, mFer); L.cilindro(x, y + 6, ph + .32, .2, .2, .75, mPoste); L.barra([x, y + 5.4, ph], [x, y + 5.7, ph - 1.5], .03, mFer); L.bloco(x, y + 5.62, ph - 1.6, .18, .09, .5, B.aceso(0xfff0d8, noite ? 7 : .9)); }
  for (let i = 1; i < postes.length; i++) for (const o of [-.6, 0, .6]) for (const h of [7.3, 7.9]) L.fio([postes[i - 1], y + h, ph + o], [postes[i], y + h, ph + o], .5, mFio);
  if (noite) for (const x of [px - 3, px + 9]) { const l = new THREE.PointLight(0xffe0b0, 20, 17, 1.6); l.position.set(x, y + 4.6, z0 + 4); cena.add(l); }
  // casas, lojas e prédios
  const zf = z0 + LARGURA; let x = -alcance; while (x < alcance) { const pr = estilo === "predios" && r() < .8, w = pr ? rnd(10, 17) : rnd(6, 9), cx = x + w / 2; if (cruz !== null && cx + w / 2 > cruz - 6 && cx - w / 2 < cruz + 6) { x = cruz + 6.2; continue; } if (pr) edificio(L, M, r, cx, y, zf + rnd(.1, .8), w, rnd(10, 13), 4 + r() * 7 | 0, r() < .55); else sobrado(L, M, r, cx, y, zf + rnd(.1, .7), w, rnd(7, 9), r() < .6 ? 2 : 3, r() < .62); x += w + rnd(.5, 1.5); }
  return { zf, px, saida: [px - .9, 0, z0 + 1.3] };
}

// Uma faixa de chão (caminho) que acompanha uma linha e a altura do terreno. pts: [[x, z], ...]
export function faixa(L, m, pts, larg, chao, { metros = 2.4, sobe = .02 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal"), n = Math.ceil(c.getLength() / .5), p = [], ix = [], q = 4;
  for (let i = 0; i <= n; i++) { const a = c.getPointAt(i / n), t = c.getTangentAt(i / n), nx = -t.z, nz = t.x; for (let k = 0; k <= q; k++) { const o = (k / q - .5) * larg, x = a.x + nx * o, z = a.z + nz * o; p.push(x, chao(x, z) + sobe, z); } if (i < n) for (let k = 0; k < q; k++) { const b = i * (q + 1) + k; ix.push(b, b + 1, b + q + 1, b + 1, b + q + 2, b + q + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { ix.reverse(); g.setIndex(ix); g.computeVertexNormals(); } L.por(g, m, null, { metros });
}
// Distância de (x, z) até uma linha quebrada.
export const distLinha = (x, z, pts) => { let m = 1e9; for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i], k = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); m = Math.min(m, Math.hypot(x - a - (c - a) * k, z - b - (d - b) * k)); } return m; };
export { suave };
