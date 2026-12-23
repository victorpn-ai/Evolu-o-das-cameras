// A gente do jogo: bonecos low poly, como o Mori-san, e o jeito de cada um. Serve à rua da loja, à loja e aos passeios.
//
// corpo:   cada tipo de pessoa é uma malha só, repetida. As juntas (perna, joelho, braço, cotovelo, pescoço, cintura) dobram
//          no shader, com os ângulos de cada pessoa em ia, ib e ic. Assim uma multidão custa um desenho por tipo.
// caminho: onde cada um está é função do tempo (posicionar), porque a foto redesenha a cena em vários instantes (disparo.js).
// jeito:   reagir(), uma vez por quadro, muda só o que é da pessoa: o ritmo do relógio dela, o desvio para o lado, o olhar e o gesto.
import * as THREE from "three";
import { mergeGeometries } from "./vendor/addons/utils/BufferGeometryUtils.js";
import { gerador } from "./estoque.js";

const PI = Math.PI, { clamp, smoothstep } = THREE.MathUtils;
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
const matriz = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, "YXZ")), _s.set(sx, sy, sz));

// ---------- roupas e tipos ----------
const ROUPAS = [
  { camisa: 0x2f3b52, calca: 0x23262e, cabelo: 0x17130f }, { camisa: 0xd9d2c4, calca: 0x3b4a63, cabelo: 0x2a1d14 }, { camisa: 0xa8473a, calca: 0x2a2a2e, cabelo: 0x120f0d }, { camisa: 0x5d7a5a, calca: 0x8a7a5f, cabelo: 0x3a2616 },
  { camisa: 0xe8e6e0, calca: 0x1d2028, cabelo: 0x0f0d0c, saia: true }, { camisa: 0xd8a03c, calca: 0x4a5a78, cabelo: 0x241710 }, { camisa: 0x6d5a86, calca: 0x2c2c34, cabelo: 0x5a3a22, saia: true }, { camisa: 0x8fb0c8, calca: 0xc9bda4, cabelo: 0x1a1512 },
];
export const QUIMONOS = [{ camisa: 0xc23b5a, faixa: 0xf0d38a, cabelo: 0x120f0d }, { camisa: 0x2f5d8c, faixa: 0xf2f0e6, cabelo: 0x120f0d }, { camisa: 0x6b4c9a, faixa: 0xe9b44c, cabelo: 0x1a1210 }, { camisa: 0xe8dcc8, faixa: 0xb83a3a, cabelo: 0x120f0d }, { camisa: 0x2d5a47, faixa: 0xe8a0b0, cabelo: 0x0f0d0c }];
const PELE = [0xe3b190, 0xd8a27e, 0xf0c5a6];
export const roupa = (i) => ROUPAS[i % ROUPAS.length];
// Quem anda por aí. cores: as da roupa de cima, sorteadas por pessoa; peso: quantos há de cada; passo: velocidade em relação à do caminho
const VIVAS = [0x2f3b52, 0xd9d2c4, 0xa8473a, 0x5d7a5a, 0xe8e6e0, 0xd8a03c, 0x6d5a86, 0x8fb0c8, 0x17181b, 0x94502f, 0xc98a9a], SOBRIAS = [0x20242c, 0x2c3a52, 0x47506a, 0x5b4a3a, 0x8a7a62];
export const TIPOS = {
  jovem: { r: { calca: 0x3b4a63, cabelo: 0x2a1d14 }, op: { mochila: 0x2b3038 }, cores: VIVAS, peso: 3 },
  moca: { r: { calca: 0x1d2028, cabelo: 0x0f0d0c, saia: true }, op: { bolsa: 0x8a5a3a }, cores: VIVAS, peso: 3 },
  comum: { r: { calca: 0x23262e, cabelo: 0x17130f }, op: {}, cores: VIVAS, peso: 3 },
  terno: { r: { calca: 0x20242c, cabelo: 0x120f0d }, op: { gravata: 0x7a2f3a, pasta: 0x3a2a20, oculos: true }, cores: SOBRIAS, peso: 2, passo: 1.15 },
  mascara: { r: { calca: 0x8a7a5f, cabelo: 0x3a2616 }, op: { mascara: true, bolsa: 0xe0d8c8 }, cores: VIVAS, peso: 2 },
  bone: { r: { calca: 0x4a5a78, cabelo: 0x241710 }, op: { bone: 0xa8382b, mochila: 0x5d6a4a }, cores: VIVAS, peso: 2 },
  estudante: { r: { calca: 0x2b3550, cabelo: 0x17110d, saia: true }, op: { gravata: 0xb83a3a, mochila: 0x3a2a20 }, cores: [0xf2f0ea, 0xe8e6e0], peso: 1 },
  fotografo: { r: { calca: 0x4a4438, cabelo: 0x5a3a22 }, op: { camera: true, chapeu: 0xb9a57c }, cores: [0x5d7a5a, 0x8a7a62, 0x47506a], peso: 1, passo: .8 },
  senhora: { r: { calca: 0x4a3f4a, cabelo: 0xc9c6c0, saia: true }, op: { idoso: true, oculos: true, bolsa: 0x6d2430 }, cores: [0x8a6a8a, 0xa8876a, 0x6a7f8a], peso: 1, passo: .7 },
  senhor: { r: { calca: 0x5b5346, cabelo: 0xd8d5ce }, op: { idoso: true, chapeu: 0x5b4a3a }, cores: SOBRIAS, peso: 1, passo: .7 },
  crianca: { r: { calca: 0x3b4a63, cabelo: 0x17110d }, op: { bone: 0xf0c83a, mochila: 0xb8342a }, cores: VIVAS, peso: 0, alt: .68 }, // só acompanhada
};

// ---------- corpo ----------
// parte: que junta dobra este vértice (veja JUNTAS); de -1 a pessoa vê a direita dela (x negativo).
const CORPO = 0, COXA = 1, CANELA = 3, BRACO = 5, MAO = 7, CABECA = 9, TELA = 10, par = (base, s) => base + (s > 0 ? 1 : 0);
function pinta(g, cor, parte = CORPO, tinge = 0) {
  g = g.index ? g.toNonIndexed() : g; g.deleteAttribute("uv"); const c = new THREE.Color(cor), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); g.setAttribute("parte", new THREE.BufferAttribute(new Float32Array(n).fill(parte), 1)); g.setAttribute("tinge", new THREE.BufferAttribute(new Float32Array(n).fill(tinge), 1)); g.computeVertexNormals(); return g;
}
const geoTorno = (pts, lados = 9) => new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), lados);
const geoBola = (x, y, z, a, b = a, c = a, d = 1) => new THREE.IcosahedronGeometry(1, d).applyMatrix4(matriz(x, y, z, 0, 0, 0, a, b, c));
const geoCaixa = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.BoxGeometry(w, h, d).applyMatrix4(matriz(x, y, z, rx, ry, rz));
const tuboEntre = (a, b, r0, r1) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va); return new THREE.CylinderGeometry(r1, r0, d.length(), 6).applyMatrix4(new THREE.Matrix4().compose(va.clone().add(vb).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1))); };
const SOLTO = [[.205, 1.31, 0], [.245, 1.06, -.01], [.23, .84, .06]]; // ombro, cotovelo e mão
// Uma pessoa de pé, com os pés em y = 0 e olhando para +z. braco: "solto", "guarda" (segura guarda-chuva), "foto", "prece" (mãos juntas).
// Os acessórios são os de TIPOS.
export function corpoDe(r, { quimono = false, braco = "solto", pele = PELE[0], guardaChuva = null, cachecol = null, mochila, bolsa, pasta, gravata, oculos, mascara, bone, chapeu, camera, idoso } = {}) {
  const l = [], cam = r.camisa ?? 0xffffff, poe = (g, cor, parte, tinge) => l.push(pinta(g, cor, parte, tinge));
  if (quimono) {
    poe(geoTorno([[.001, .04], [.2, .05], [.185, .4], [.17, .8], [.18, .95], [.205, 1.15], [.19, 1.3], [.08, 1.4], [.001, 1.41]], 10), cam, 0, 1); poe(geoTorno([[.186, .92], [.2, .93], [.2, 1.12], [.19, 1.13]], 10), r.faixa); poe(geoCaixa(.2, .2, .1, 0, 1.04, -.21), r.faixa);
    for (const s of [-1, 1]) { poe(tuboEntre([s * .2, 1.3, 0], [s * .16, .98, .17], .075, .1), cam, 0, 1); poe(geoCaixa(.05, .32, .2, s * .2, .86, .12), cam, 0, 1); poe(geoBola(s * .1, .96, .22, .042, .042, .042, 0), pele); poe(geoCaixa(.075, .04, .2, s * .06, .02, .03), 0xefe9dc); }
  } else {
    poe(geoTorno([[.001, .78], [.15, .79], [.165, .95], [.185, 1.15], [.19, 1.28], [.13, 1.38], [.06, 1.42], [.001, 1.43]], 9), cam, 0, 1);
    if (r.saia) poe(geoTorno([[.16, .86], [.25, .5], [.23, .5], [.14, .86]], 10), r.calca);
    for (const s of [-1, 1]) {
      const cor = r.saia ? 0xe0b08e : r.calca, x = s * .082, [a, b, c, d] = r.saia ? [.056, .046, .046, .04] : [.084, .068, .068, .058];
      poe(tuboEntre([x, .84, 0], [x, .45, 0], a, b), cor, par(COXA, s)); poe(geoBola(x, .45, 0, b, b, b, 0), cor, par(CANELA, s)); poe(tuboEntre([x, .46, 0], [x, .06, 0], c, d), cor, par(CANELA, s)); poe(geoBola(s * .085, .045, .035, .052, .045, .115, 1), 0x2a221d, par(CANELA, s));
    }
    const mao = { guarda: [[.2, 1.3, 0], [.24, 1.08, .12], [.13, 1.24, .24]], foto: [[.2, 1.3, 0], [.25, 1.2, .18], [.09, 1.5, .24]], prece: [[.2, 1.3, 0], [.21, 1.08, .13], [.035, 1.25, .25]] }[braco];
    for (const s of [-1, 1]) {
      const livre = !mao || (braco === "guarda" && s < 0), [o, c, m] = livre ? SOLTO : mao, b = livre ? par(BRACO, s) : 0, a = livre ? par(MAO, s) : 0;
      poe(tuboEntre([s * o[0], o[1], o[2]], [s * c[0], c[1], c[2]], .056, .046), cam, b, 1); if (livre) { poe(geoBola(s * .19, 1.285, 0, .06, .06, .064, 1), cam, b, 1); poe(geoBola(s * c[0], c[1], c[2], .045, .045, .045, 0), cam, a, 1); }
      poe(tuboEntre([s * c[0], c[1], c[2]], [s * m[0], m[1], m[2]], .046, .038), cam, a, 1); poe(geoBola(s * m[0], m[1] - .02, m[2], .044, .05, .044, 0), pele, a);
    }
    if (braco === "foto") poe(geoCaixa(.15, .1, .05, 0, 1.53, .24), 0x17181a);
    // o celular só aparece na mão nos gestos que pedem (ic.y)
    if (braco === "solto" || braco === "guarda") poe(geoCaixa(.075, .02, .15, -.23, .8, .1), 0x15171c, TELA);
    if (pasta && braco === "solto") { poe(geoCaixa(.07, .24, .34, .25, .66, .06), pasta, par(MAO, 1)); poe(geoCaixa(.02, .06, .12, .245, .8, .06), pasta, par(MAO, 1)); }
  }
  if (mochila) { poe(geoCaixa(.27, .36, .15, 0, 1.13, -.235), mochila); poe(geoCaixa(.19, .15, .06, 0, 1.04, -.33), mochila); for (const s of [-1, 1]) poe(geoCaixa(.035, .3, .02, s * .1, 1.23, .165, -.12), mochila); }
  if (bolsa) { poe(geoCaixa(.09, .2, .26, .24, .84, -.09), bolsa); poe(geoCaixa(.03, .46, .025, .1, 1.17, .168, -.1, 0, .5), bolsa); }
  if (gravata) { poe(geoCaixa(.045, .24, .02, 0, 1.2, .186, .02), gravata); for (const s of [-1, 1]) poe(geoCaixa(.05, .1, .02, s * .034, 1.345, .13, -.5, 0, s * .5), 0xf4f2ec); }
  if (camera) { poe(geoCaixa(.15, .1, .06, 0, 1.06, .215), 0x17181a); poe(new THREE.CylinderGeometry(.036, .04, .07, 9).rotateX(PI / 2).translate(0, 1.055, .27), 0x2a2b2f); poe(geoCaixa(.06, .03, .05, 0, 1.12, .215), 0xb8babd); for (const s of [-1, 1]) poe(geoCaixa(.018, .3, .012, s * .07, 1.24, .19, -.14, 0, s * .12), 0x3a2a20); }

  // cabeça
  const cab = (g, cor, tinge) => poe(g, cor, CABECA, tinge), cinza = idoso ? 0x8d8a84 : r.cabelo;
  poe(new THREE.CylinderGeometry(.05, .055, .1, 7).translate(0, 1.43, 0), pele); cab(geoBola(0, 1.58, .005, .115, .135, .12, 2), pele); cab(geoBola(0, 1.565, .122, .016, .02, .02, 0), pele);
  for (const s of [-1, 1]) { cab(geoBola(s * .042, 1.592, .113, .011, .015, .008, 0), 0x1d1612); cab(geoBola(s * .118, 1.575, 0, .02, .034, .026, 0), pele); cab(geoCaixa(.03, .006, .012, s * .043, 1.627, .111, 0, 0, s * .06), cinza); }
  if (mascara) { cab(new THREE.CylinderGeometry(.106, .098, .056, 8, 1, true, -1.25, 2.5).scale(1, 1, 1.3).translate(0, 1.547, .012), 0xf4f5f6); cab(new THREE.CylinderGeometry(.098, .074, .05, 8, 1, true, -1.25, 2.5).scale(1, 1, 1.3).translate(0, 1.494, .012), 0xe6e8ea); for (const s of [-1, 1]) cab(geoCaixa(.006, .008, .06, s * .106, 1.558, .03), 0xf4f5f6); } else { cab(geoCaixa(.026, .007, .01, 0, 1.519, .111), 0x9c4a42); for (const s of [-1, 1]) cab(geoCaixa(.016, .007, .01, s * .018, 1.523, .108, 0, 0, s * .6), 0x9c4a42); } // sorriso leve
  cab(geoBola(0, 1.635, -.022, .126, .11, .125, 2), r.cabelo); cab(geoBola(0, 1.56, -.06, .112, .12, .085, 1), r.cabelo);
  if (quimono) { cab(geoBola(0, 1.75, -.06, .06, .055, .06, 1), r.cabelo); cab(geoBola(.075, 1.72, -.02, .03, .03, .03, 0), r.faixa); } else if (r.saia && !idoso) cab(geoBola(0, 1.47, -.085, .1, .14, .05, 1), r.cabelo);
  if (oculos) { for (const s of [-1, 1]) cab(new THREE.TorusGeometry(.026, .004, 4, 9).translate(s * .043, 1.592, .124), 0x2a221d); cab(geoCaixa(.034, .005, .005, 0, 1.597, .126), 0x2a221d); }
  if (bone) { cab(new THREE.SphereGeometry(.15, 10, 4, 0, PI * 2, 0, PI / 2).scale(1, .84, 1).translate(0, 1.642, -.02), bone); cab(new THREE.CylinderGeometry(.088, .094, .012, 9).scale(1, 1, .8).translate(0, 1.652, .125), bone); }
  if (chapeu) { cab(new THREE.CylinderGeometry(.1, .124, .11, 10).translate(0, 1.72, -.014), chapeu); cab(new THREE.CylinderGeometry(.205, .21, .014, 12).translate(0, 1.668, -.01), chapeu); }
  if (cachecol) poe(new THREE.TorusGeometry(.085, .035, 6, 10).rotateX(PI / 2).translate(0, 1.42, .005), cachecol);
  if (guardaChuva) { poe(tuboEntre([.13, 1.15, .22], [.1, 2.02, .1], .009, .009), 0x9a9a9a); poe(new THREE.ConeGeometry(.56, .24, 8, 1, true).translate(.1, 1.95, .1), guardaChuva); poe(new THREE.ConeGeometry(.555, .235, 8, 1, true).scale(-1, 1, 1).translate(.1, 1.948, .1), new THREE.Color(guardaChuva).multiplyScalar(.6)); }
  return mergeGeometries(l);
}

// As juntas. ia: passada (seno e cosseno, já com a força), pescoço (lado, cima); ib: ombro direito e esquerdo, cotovelo direito e esquerdo;
// ic: cintura, celular na mão, braço direito aberto; icor: a cor da roupa de cima.
const JUNTAS_DEF = `attribute float parte; attribute float tinge; attribute vec4 ia; attribute vec4 ib; attribute vec3 ic; attribute vec3 icor;
vec3 girX(vec3 p, vec3 o, float a) { float s = sin(a), c = cos(a); p -= o; return o + vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
vec3 girY(vec3 p, vec3 o, float a) { float s = sin(a), c = cos(a); p -= o; return o + vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
vec3 girZ(vec3 p, vec3 o, float a) { float s = sin(a), c = cos(a); p -= o; return o + vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }`;
const JUNTAS = `{ float q = floor(parte + .5); bool tela = q > 9.5; if (tela) q = 7.; vec3 g = transformed;
  if (tela && ic.y < .5) g = vec3(-.23, .84, .06);
  if (q > .5 && q < 4.5) { float k = mod(q, 2.) > .5 ? 1. : -1.; vec3 quadril = vec3(0., .82, 0.);
    if (q > 2.5) g = girX(g, vec3(0., .455, 0.), .85 * max(0., -k * ia.y)); g = girX(g, quadril, .42 * k * ia.x); }
  else if (q > 4.5 && q < 8.5) { float k = mod(q, 2.) > .5 ? 1. : -1.; vec3 ombro = vec3(-k * .205, 1.31, 0.); float sobe = k > 0. ? ib.x : ib.y, dobra = k > 0. ? ib.z : ib.w;
    if (q > 6.5) g = girX(g, vec3(-k * .245, 1.06, -.01), -dobra - .3 * max(0., k * ia.x)); g = girX(g, ombro, -sobe - .34 * k * ia.x * max(0., 1. - sobe)); if (k > 0.) g = girZ(g, ombro, -ic.z); }
  else if (q > 8.5) { vec3 nuca = vec3(0., 1.45, -.01); g = girX(g, nuca, ia.w); g = girY(g, nuca, ia.z); }
  if (q < .5 || q > 4.5) g = girX(g, vec3(0., .88, 0.), ic.x * smoothstep(.55, .95, transformed.y));
  transformed = g; }`;
function articular(m, cor) {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${JUNTAS_DEF}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${JUNTAS}`);
    if (cor) s.vertexShader = s.vertexShader.replace("#include <color_vertex>", "#include <color_vertex>\nvColor.rgb = mix(vColor.rgb, icor, tinge);");
  };
  m.customProgramCacheKey = () => `gente${cor ? 1 : 0}`; return m;
}
const novoMaterial = () => articular(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, flatShading: true }), true);
const daSombra = articular(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), false);
const lote = (geo, mt, n) => {
  const o = new THREE.InstancedMesh(geo, mt, n); for (const [k, t] of [["ia", 4], ["ib", 4], ["ic", 3], ["icor", 3]]) { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * t), t); if (k !== "icor") a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute(k, a); }
  o.customDepthMaterial = daSombra; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; return o;
};

// ---------- gestos ----------
// [ombro direito, ombro esquerdo, cotovelo direito, cotovelo esquerdo, cintura, celular, braço direito aberto, cabeça para baixo]; t: segundos desde que começou
const GESTOS = {
  nada: () => [0, 0, 0, 0, 0, 0, 0, 0],
  celular: (t) => [.62, 0, 1.35, 0, 0, 1, -.1, .38 + .04 * Math.sin(t * .8)],
  foto: () => [1.2, 1.2, .55, .7, 0, 1, -.22, -.05],
  aceno: (t) => [.2, 0, .3, 0, 0, 0, 2.35 + .22 * Math.sin(t * 9), 0],
  paz: () => [.75, 0, 1.95, 0, 0, 0, .35, 0],
  tapa: () => [1.75, 0, 1.15, 0, .1, 0, -.35, .3],
  reverencia: (t) => [0, 0, .1, .1, .5 * Math.sin(Math.min(1, t / 1.3) * PI), 0, 0, .25],
  fala: (t) => [.35 + .12 * Math.sin(t * 2.1), .3, 1.1 + .3 * Math.sin(t * 2.9), .9 + .25 * Math.sin(t * 2.3 + 1), .02, 0, .1, .04 * Math.sin(t * 3.3)],
  pensa: (t) => [.7, .45, 2.05, 1.5, .04, 0, -.25, .22 + .05 * Math.sin(t * .7)],
  olhaBaixo: (t) => [.5, .5, .9, .9, .16, 0, -.1, .5 + .06 * Math.sin(t * .6)],
};
const DURA = { reverencia: 1.4, aceno: 2.6 };

// ---------- a multidão ----------
// caminhos: [{ pts: [[x, z], ...], n, vel?, larg? }]: vai e volta pela linha, pela esquerda. chao(x, z) dá a altura.
// ou { n, pose(t, i), parado?, tipo?: (i) => nome }: quem tem roteiro próprio; pose devolve { x, z, giro, d: metros andados, anda: 0 a 1, y?, esc? }.
// Com parado, a pessoa não vai a lugar nenhum e aceita conversa.
export function gente(cena, caminhos, { chao = () => 0, semente = 1, chuva = false, neve = false, quimonos = 0, sombra = true } = {}) {
  const r = gerador(semente * 313), rnd = (a, b) => a + r() * (b - a), um = (l) => l[r() * l.length | 0], grupos = new Map(), todos = [];
  const GC = [0x23262e, 0x8fb7d9, 0xc94a4a, 0xf2f2ee, 0x2f5a52, 0xe0b040], urna = Object.entries(TIPOS).flatMap(([k, t]) => Array(t.peso).fill(k));
  function novo(dados, tipo = r() < quimonos ? `q${r() * QUIMONOS.length | 0}` : um(urna)) {
    const T = TIPOS[tipo], p = { ...dados, tipo, alt: (T?.alt || 1) * rnd(.93, 1.05), cor: T ? um(T.cores) : QUIMONOS[+tipo[1]].camisa, sorte: r(), curioso: r(), timido: r() < .22, // quem é a pessoa
      tp: 0, t0: null, ritmo: 1, off: 0, vira: 0, yaw: 0, pitch: 0, g: GESTOS.nada(), gesto: "nada", tg: 0, para: rnd(8, 45), ate: 0, olha: 0, paciencia: 0, cede: -99, x: 0, z: 0, giro: 0, anda: 0 };
    if (!grupos.has(tipo)) grupos.set(tipo, []); grupos.get(tipo).push(p); todos.push(p); return p;
  }
  for (const c of caminhos) {
    if (c.pose) { for (let i = 0; i < c.n; i++) novo({ pose: c.pose, i, parado: !!c.parado }, c.tipo?.(i)); continue; }
    const pts = c.pts.map(([x, z]) => new THREE.Vector2(x, z)), segs = []; let total = 0; for (let i = 1; i < pts.length; i++) { const d = pts[i].distanceTo(pts[i - 1]); segs.push([total, d, pts[i - 1], pts[i]]); total += d; }
    const larg = c.larg ?? .8; let lider = null;
    for (let i = 0; i < c.n; i++) {
      if (lider && r() < .4) { // anda junto com o anterior: casal, amigos, avó e neto
        const p = novo({ segs, total, fase: lider.fase + rnd(-.06, .06), vel: lider.vel, lado: lider.lado > larg * .5 ? lider.lado - .52 : lider.lado + .52, lider }, r() < .25 ? "crianca" : undefined); if (p.tipo === "crianca") p.timido = false; lider.par = p; lider = null; continue;
      }
      const p = novo({ segs, total, fase: r() * total * 2, vel: (c.vel || 1.15) * rnd(.82, 1.2), lado: rnd(.2, 1) * larg }); p.vel *= TIPOS[p.tipo]?.passo || (p.tipo[0] === "q" ? .85 : 1); lider = larg >= .7 ? p : null;
    }
  }
  const mt = novoMaterial(), lotes = []; let k = 0;
  for (const [tipo, g] of grupos) {
    const T = TIPOS[tipo], q = !T, ro = q ? QUIMONOS[+tipo[1]] : T.r; k++;
    const op = { ...T?.op, quimono: q, pele: PELE[k % 3], braco: chuva ? "guarda" : "solto", guardaChuva: chuva ? GC[k % GC.length] : null, cachecol: neve ? GC[(k + 2) % GC.length] : null };
    const o = lote(corpoDe(ro, op), mt, g.length), a = o.geometry.attributes, c = new THREE.Color(); o.castShadow = sombra; cena.add(o);
    g.forEach((p, i) => { c.set(p.cor); a.icor.setXYZ(i, c.r, c.g, c.b); }); lotes.push({ g, o, a });
  }
  // onde a pessoa está no instante t, sem o desvio
  const hora = (p, t) => p.t0 === null ? t : p.tp + (t - p.t0) * p.ritmo;
  function base(p, t) {
    if (p.pose) return p.pose(t, p.i);
    const T = p.total, d = Math.max(0, hora(p, t) * p.vel + p.fase), volta = d % (T * 2), indo = volta < T, s = indo ? volta : T * 2 - volta;
    const seg = p.segs.find(([a, b]) => s <= a + b) || p.segs[p.segs.length - 1], u = (s - seg[0]) / seg[1], dx = seg[3].x - seg[2].x, dz = seg[3].y - seg[2].y, c = Math.hypot(dx, dz);
    // pela esquerda; nas pontas, dá a meia-volta passando para o outro lado
    const ponta = Math.min(s, T - s), lado = p.lado * (indo ? -1 : 1) * smoothstep(ponta, 0, Math.min(1.2, T / 3)), dt = Math.min(.5, T / 4);
    const vira = volta < dt ? smoothstep(volta, -dt, dt) - 1 : volta > T * 2 - dt ? smoothstep(volta - T * 2, -dt, dt) + 1 : smoothstep(volta - T, -dt, dt);
    return { x: seg[2].x + dx * u - dz / c * lado, z: seg[2].y + dz * u + dx / c * lado, giro: Math.atan2(dx, dz) + vira * PI, d, anda: p.t0 === null ? 1 : Math.min(1, p.ritmo * 1.2) };
  }
  const M = new THREE.Matrix4();
  function posicionar(t) {
    for (const { g, o, a } of lotes) {
      g.forEach((p, i) => {
        const q = base(p, t), f = q.d * 4.4 / p.alt, nx = Math.cos(q.giro), nz = -Math.sin(q.giro), x = q.x + nx * p.off, z = q.z + nz * p.off, giro = q.giro + p.vira, G = p.g;
        p.bx = q.x; p.bz = q.z; p.x = x; p.z = z; p.giro = q.giro; p.anda = q.anda; p.y = q.y ?? chao(x, z);
        const vivo = Math.sin(t * 1.5 + p.sorte * 40), e = p.alt * (q.esc ?? 1);
        o.setMatrixAt(i, M.copy(matriz(x, p.y + Math.abs(Math.sin(f)) * .02 * q.anda, z, 0, giro, (1 - q.anda) * vivo * .008, e)));
        a.ia.setXYZW(i, Math.sin(f) * q.anda, Math.cos(f) * q.anda, p.yaw, p.pitch + G[7] + (TIPOS[p.tipo]?.op.idoso ? .06 : 0)); a.ib.setXYZW(i, G[0], G[1], G[2] + .08, G[3] + .08); a.ic.setXYZ(i, G[4] + (TIPOS[p.tipo]?.op.idoso ? .14 : 0) + vivo * .006, G[5], G[6]);
      });
      o.instanceMatrix.needsUpdate = a.ia.needsUpdate = a.ib.needsUpdate = a.ic.needsUpdate = true;
    }
  }

  // ---------- o jeito ----------
  // t: o mesmo relógio de posicionar. j: quem joga { x, z, dx, dz: para onde olha, erguida: câmera no olho, abre: meio ângulo do quadro, mira?: [x, z] de algo bonito }
  // livre(x, z): opcional, diz se dá para pisar ali. Sem ela o desvio é curto.
  function gesto(p, nome, t = p.t0 ?? 0) { if (p.gesto !== nome) { p.gesto = nome; p.tg = t; } }
  function reagir(t, j, livre = null) {
    const perto = [];
    for (const p of todos) {
      const dt = p.t0 === null ? 0 : clamp(t - p.t0, 0, 40); p.tp = p.t0 === null ? t : p.tp + dt * p.ritmo; p.t0 = t; p.dt = Math.min(dt, .1);
      p.d = Math.hypot(p.x - j.x, p.z - j.z); if (p.d < 26) perto.push(p); else { p.ritmo = 1; p.vira = p.off = 0; if (p.gesto !== "nada" && !p.fixo) { gesto(p, "nada", t); p.g = GESTOS.nada(); } }
    }
    for (const p of perto) {
      const sx = Math.sin(p.giro), cx = Math.cos(p.giro), rx = j.x - p.x, rz = j.z - p.z, frente = rx * sx + rz * cx, ladoJ = (j.x - p.bx) * cx - (j.z - p.bz) * sx; // ladoJ: onde está o jogador, na régua do desvio
      const rumo = Math.atan2(rx, rz) - p.giro, ang = Math.atan2(Math.sin(rumo), Math.cos(rumo)), livreDe = !p.pose, anda = p.anda > .1, quer = { ritmo: 1, off: 0, vira: 0 }; let alvoGesto = null, encara = false;
      if (p.gesto in DURA && t - p.tg > DURA[p.gesto]) gesto(p, "nada", t);

      if (p.conversa || t < p.posa) { quer.ritmo = 0; quer.vira = ang; quer.off = p.off; encara = true; if (!p.conversa) alvoGesto = p.timido ? "nada" : "paz"; }
      else if (!p.fixo) { // fixo: quem manda no caminho e no gesto é outro (fregueses.js)
        // desvia de quem joga: escolhe o lado mais perto por onde dá para passar; sem saída, espera um pouco
        if (anda && frente > -.3 && frente < 2.6 && Math.abs(ladoJ - p.off) < .6 && t > p.cede) {
          const lim = livre ? 1.25 : .5, ops = [ladoJ - .66, ladoJ + .66].filter(c => Math.abs(c) < lim && (!livre || (livre(p.bx + cx * c, p.bz - sx * c) && livre(p.bx + cx * c + sx * .7, p.bz - sx * c + cx * .7)))).sort((a, b) => Math.abs(a - p.off) - Math.abs(b - p.off));
          if (ops.length) quer.off = ops[0]; else if (livreDe && frente > 0 && frente < 1.2) { quer.ritmo = 0; encara = true; p.paciencia += p.dt; if (p.paciencia > 3.5) { p.cede = t + 4; p.paciencia = 0; } }
          if (frente > 0 && frente < 1.1 && ops.length && Math.abs(ops[0] - p.off) > .35 && livreDe) quer.ritmo = .35;
        }
        // e dos outros: não encosta em quem vai à frente nem atravessa quem vem
        for (const o of perto) {
          if (o === p || o === p.lider || o === p.par) continue; const ox = o.x - p.x, oz = o.z - p.z; if (ox * ox + oz * oz > 1.3) continue;
          const f = ox * sx + oz * cx, l = ox * cx - oz * sx; if (!anda || f <= 0 || Math.abs(l) > .5) continue;
          if (livreDe && Math.cos(o.giro - p.giro) > .3 && o.anda > .1 && !o.lider) quer.ritmo = Math.min(quer.ritmo, .55); else { const c = quer.off + (l > 0 ? -.32 : .32); if (!livre ? Math.abs(c) < .5 : livre(p.bx + cx * c, p.bz - sx * c)) quer.off = c; }
        }
        const visto = Math.atan2(p.x - j.x, p.z - j.z) - Math.atan2(j.dx, j.dz), mira = Math.atan2(Math.sin(visto), Math.cos(visto)); // onde a pessoa está no quadro
        if (j.erguida && p.d < 7) {
          const passo = Math.atan2(p.x + sx * 1.1 - j.x, p.z + cx * 1.1 - j.z) - Math.atan2(j.dx, j.dz), depois = Math.atan2(Math.sin(passo), Math.cos(passo));
          // vai entrar na frente da foto: a maioria espera você clicar, e agradece com a cabeça quando desiste
          if (livreDe && anda && !(t < p.esperou) && p.sorte < .75 && p.d < 5.5 && Math.abs(mira) > j.abre && Math.abs(depois) < j.abre + .12) { p.espera = t + 5; p.esperou = t + 22; }
          // está bem no meio do quadro: uns posam, os tímidos cobrem o rosto
          if (Math.abs(mira) < j.abre * .45 && Math.abs(ang) < 1.9 && p.d < 4.8 && (livreDe || !anda)) { p.mirado = (p.mirado || 0) + p.dt; if (p.mirado > .9 && !(t < p.cansou)) { if (p.timido) alvoGesto = "tapa"; else if (p.curioso > .5) { alvoGesto = "paz"; if (livreDe) quer.ritmo = 0; quer.vira = ang; } encara = true; if (p.mirado > 9) { p.cansou = t + 25; p.mirado = 0; } } } else p.mirado = 0;
        }
        if (t < p.espera) { if (j.erguida) { quer.ritmo = 0; encara = true; } else { p.espera = 0; gesto(p, "reverencia", t); } } else if (p.espera) { p.espera = 0; gesto(p, "reverencia", t); }
        // de vez em quando para: vê o celular, tira uma foto do lugar ou só olha
        if (livreDe && !p.lider) { p.para -= p.dt; if (p.para < 0 && !p.ate && p.segs.length && Math.abs(p.off) < .1 && p.lado > .3) { p.ate = t + 4 + p.sorte * 6; p.faz = p.curioso > .6 ? "foto" : p.curioso > .25 ? "celular" : "vista"; } }
        const chefe = p.lider || p;
        if (chefe.ate) {
          if (t > chefe.ate) { if (chefe === p) { p.ate = 0; p.para = 18 + p.sorte * 45; } } else if (chefe === p) {
            quer.ritmo = 0; if (p.faz === "celular") alvoGesto = "celular"; else { if (j.mira) { const m = Math.atan2(j.mira[0] - p.x, j.mira[1] - p.z) - p.giro; quer.vira = Math.atan2(Math.sin(m), Math.cos(m)); } if (p.faz === "foto") alvoGesto = "foto"; }
          }
        }
        // parados há tempo (esperando o sinal, na praça): alternam celular e olhar em volta
        if (p.pose && !anda && !p.fixo) { const c = (t * .06 + p.sorte * 9) % 1; if (c < .3 + p.sorte * .3 && !encara) alvoGesto = "celular"; }
        if (p.lider || p.par) { const o = p.lider || p.par, c = Math.floor(t * .25 + p.sorte * 3); if (!alvoGesto && !encara && c % 3 === 0) { const m = Math.atan2(o.x - p.x, o.z - p.z) - p.giro; p.yawAlvo = clamp(Math.atan2(Math.sin(m), Math.cos(m)), -1, 1); if (p.lider && !(p.gesto in DURA) && p.sorte > .4) alvoGesto = "fala"; } else p.yawAlvo = null; }
      }
      if (p.lider && !p.conversa) { quer.ritmo = Math.min(1, p.lider.ritmo); if (Math.abs(p.tp - p.lider.tp) > .05) p.tp += (p.lider.tp - p.tp) * Math.min(1, p.dt * 1.5); }
      else if (p.par?.conversa) quer.ritmo = 0;

      // o olhar: nota quem passa perto, olha um instante e segue a vida
      const nota = p.d < 1.8 + 2.4 * p.curioso && Math.abs(ang) < 1.5; if (nota && t > p.olha + 6 + 8 * p.sorte) p.olha = t;
      const olhando = encara || (nota && t - p.olha < 1.4 + 1.6 * p.curioso), yaw = olhando ? clamp(ang - p.vira, -1.15, 1.15) : p.yawAlvo ?? (anda ? .12 : .5) * Math.sin(t * .45 + p.sorte * 30), v = (k) => 1 - Math.exp(-p.dt * k);
      if (!(p.gesto in DURA) && !p.fixo) gesto(p, p.conversa ? p.falando ? "fala" : "nada" : alvoGesto || "nada", t);
      p.yaw += ((p.gesto === "celular" ? 0 : yaw) - p.yaw) * v(5); p.pitch += ((olhando ? clamp((p.y + 1.55 * p.alt - (j.y ?? p.y + 1.6)) / Math.max(.7, p.d), -.5, .5) : 0) - p.pitch) * v(5);
      const G = GESTOS[p.gesto](t - p.tg); for (let i = 0; i < 8; i++) p.g[i] = i === 5 ? G[5] && p.g[2] > .3 ? 1 : 0 : p.g[i] + (G[i] - p.g[i]) * v(7);
      p.ritmo += (quer.ritmo - p.ritmo) * v(6); if (p.ritmo < .02 && !quer.ritmo) p.ritmo = 0; p.off += clamp((quer.off - p.off) * v(3.2), -1.1 * p.dt, 1.1 * p.dt); p.vira += (quer.vira - p.vira) * v(4);
    }
  }
  // Quem está na frente de quem joga, perto o bastante para conversar. Quem está atravessando a rua não para.
  function alcance(j, ate = 2.3) {
    let m = null, melhor = .9; for (const p of todos) { if (p.pose && (!p.parado || p.anda > .1)) continue; const x = p.x - j.x, z = p.z - j.z, d = Math.hypot(x, z); if (d > ate || d < .1) continue; const c = (x * j.dx + z * j.dz) / d / Math.hypot(j.dx, j.dz); if (c > melhor) { melhor = c; m = p; } } return m;
  }
  // Quem está parado não deixa você passar por dentro dele. (x, z): para onde você vai; (de, dez): onde está.
  const barra = (x, z, de, dez) => todos.some(p => (p.ritmo < .3 || p.anda < .1) && !(p.t0 < p.cede) && Math.abs(p.x - x) < .36 && Math.hypot(p.x - x, p.z - z) < .36 && Math.hypot(p.x - x, p.z - z) < Math.hypot(p.x - de, p.z - dez));
  posicionar(0); const povo = { posicionar, reagir, gesto, alcance, barra, todos }; (cena.userData.povo ||= []).push(povo); return povo;
}

// Pessoa parada numa pose: devolve a malha, já na cena. Respira, e vira o rosto para quem chega perto. fala: false para quem não conversa.
export function pessoa(cena, x, y, z, giro, r, { fala = null, ...opcoes } = {}) {
  const o = lote(corpoDe(r, opcoes), novoMaterial(), 1), a = o.geometry.attributes, I = new THREE.Matrix4(), c = new THREE.Color(r.camisa), ocupado = opcoes.braco && opcoes.braco !== "solto" && opcoes.braco !== "guarda";
  o.setMatrixAt(0, I); a.icor.setXYZ(0, c.r, c.g, c.b); a.ib.setXYZW(0, 0, 0, .08, .08); o.position.set(x, y, z); o.rotation.y = giro; cena.add(o);
  const p = { tipo: opcoes.quimono ? "q0" : "comum", o, x, z, y, alt: 1, giro, sorte: Math.abs(Math.sin(x * 12.9 + z * 78.2)), yaw: 0, pitch: 0, vira: 0, g: GESTOS.nada(), gesto: "nada", tg: 0, t: 0, timido: false };
  p.curioso = 1 - p.sorte;
  function posicionar() {}
  function reagir(t, j) {
    const dt = clamp(t - p.t, 0, .1), v = (k) => 1 - Math.exp(-dt * k); p.t = p.t0 = t; const rumo = Math.atan2(j.x - x, j.z - z) - giro, ang = Math.atan2(Math.sin(rumo), Math.cos(rumo)), d = Math.hypot(j.x - x, j.z - z); if (d > 26) return;
    const olha = !ocupado && (p.conversa || (d < 3.4 && Math.abs(ang) < 1.5 && (t * .1 + p.sorte) % 1 < .55)), G = GESTOS[p.conversa && p.falando && !ocupado ? "fala" : j.erguida && d < 4.5 && olha && !p.timido && p.curioso > .4 ? "paz" : "nada"](t);
    p.vira += ((p.conversa ? ang : 0) - p.vira) * v(4); p.yaw += ((olha ? clamp(ang - p.vira, -1.1, 1.1) : ocupado ? 0 : .3 * Math.sin(t * .4 + p.sorte * 20)) - p.yaw) * v(4); for (let i = 0; i < 8; i++) p.g[i] += (G[i] - p.g[i]) * v(7);
    I.makeRotationY(p.vira); o.setMatrixAt(0, I); o.instanceMatrix.needsUpdate = true;
    a.ia.setXYZW(0, 0, 0, p.yaw, p.g[7]); a.ib.setXYZW(0, p.g[0], p.g[1], p.g[2] + .08, p.g[3] + .08); a.ic.setXYZ(0, p.g[4] + .008 * Math.sin(t * 1.5), 0, p.g[6]); a.ia.needsUpdate = a.ib.needsUpdate = a.ic.needsUpdate = true;
  }
  const alcance = (j, ate = 2.3) => { if (fala === false || ocupado) return null; const dx = x - j.x, dz = z - j.z, d = Math.hypot(dx, dz); return d < ate && d > .1 && (dx * j.dx + dz * j.dz) / d / Math.hypot(j.dx, j.dz) > .9 ? p : null; };
  (cena.userData.povo ||= []).push({ posicionar, reagir, gesto() {}, alcance, barra: () => false, todos: [p] }); return o;
}
