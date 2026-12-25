// Peças de montar os bonecos do estudo: tudo é uma grade de pontos (malha) com cor no vértice, juntada numa malha só por material.
import * as THREE from "../../jogo/vendor/three.module.min.js";
import { mergeGeometries } from "../../jogo/vendor/addons/utils/BufferGeometryUtils.js";

export const G = Math.PI / 180;
const V = (x, y, z) => new THREE.Vector3(x, y, z), suave = (t) => t * t * (3 - 2 * t);
export const mistura = (a, b, t) => a + (b - a) * t;
// valor entre pontos de uma tabela [[x, y], ...], sem quina
export const tabela = (x, l) => { if (x <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (x <= l[i][0]) return mistura(l[i - 1][1], l[i][1], suave((x - l[i - 1][0]) / (l[i][0] - l[i - 1][0]))); return l.at(-1)[1]; };
export const escurece = (cor, k) => { const c = new THREE.Color(cor); return new THREE.Color(Math.min(1, c.r * k), Math.min(1, c.g * k), Math.min(1, c.b * k)); };

// f(u, v) devolve o ponto; u dá a volta (fecha) e v vai de ponta a ponta. centro: de onde se mede o lado de fora
function malha(nu, nv, f, { fecha = true, centro = null, uv = null } = {}) {
  const p = [], t = [], ix = [], L = nu + 1, volta = (v) => { let s = 0, a = f(0, v); for (let i = 1; i <= 8; i++) { const b = f(i / 8, v); s += b.distanceTo(a); a = b; } return s; }, comp = () => { let s = 0, a = f(0, 0); for (let i = 1; i <= 8; i++) { const b = f(0, i / 8); s += b.distanceTo(a); a = b; } return s; };
  uv ||= ((a, b) => (_, u, v) => [u * a, v * b])(Math.max(1, Math.round(Math.max(volta(.5), volta(.25)) * 10)), comp() * 10);
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = f(i / nu, j / nv); p.push(q.x, q.y, q.z); t.push(...(uv ? uv(q, i / nu, j / nv) : [0, 0])); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * L + i; ix.push(a, a + 1, a + L, a + 1, a + L + 1, a + L); }
  const c = centro || V(0, 0, 0); if (!centro) { for (let i = 0; i < p.length; i += 3) c.add(V(p[i], p[i + 1], p[i + 2])); c.divideScalar(p.length / 3); }
  const at = (i) => V(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]).sub(c); let vol = 0; for (let i = 0; i < ix.length; i += 3) vol += at(ix[i]).dot(at(ix[i + 1]).cross(at(ix[i + 2])));
  if (vol < 0) for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]];
  const limpo = []; for (let i = 0; i < ix.length; i += 3) { const [a, b, d] = [at(ix[i]), at(ix[i + 1]), at(ix[i + 2])]; if (b.sub(a).cross(d.sub(a)).length() > 1e-9) limpo.push(ix[i], ix[i + 1], ix[i + 2]); } // sem faces vazias nos polos
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(t, 2)); g.setIndex(limpo); g.computeVertexNormals();
  const N = g.attributes.normal, junta = (l) => { const s = V(0, 0, 0); for (const i of l) s.add(V(N.getX(i), N.getY(i), N.getZ(i))); s.normalize(); for (const i of l) N.setXYZ(i, s.x, s.y, s.z); };
  if (fecha) for (let j = 0; j <= nv; j++) junta([j * L, j * L + nu]);
  for (const j of [0, nv]) if (at(j * L).distanceTo(at(j * L + (nu >> 1))) < 1e-5) junta(Array.from({ length: L }, (_, i) => j * L + i));
  return g;
}

export class Kit {
  // finura: multiplica a divisão das curvas; faceta: sem alisar; quina: acima de 2, as seções redondas viram quadradas de canto macio
  constructor({ finura = 1, faceta = false, quina = 0 } = {}) { this.quina = quina; this.f = finura; this.faceta = faceta; this.partes = {}; this.m = new THREE.Matrix4(); this.tris = 0; }
  quadra(a) { const q = this.quina; return q ? (Math.abs(Math.cos(a)) ** q + Math.abs(Math.sin(a)) ** q) ** (-1 / q) : 1; }
  n(k, min = 4) { return Math.max(min, Math.round(k * this.f)); }
  dentro(m, fn) { const antes = this.m.clone(); this.m.multiply(m); fn(); this.m.copy(antes); }
  em(x, y, z, rx, ry, rz, fn) { this.dentro(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")), V(1, 1, 1)), fn); }
  poe(g, cor, mat = "liso", sombra = .22) {
    g = g.applyMatrix4(this.m); if (this.faceta) { if (g.index) g = g.toNonIndexed(); g.computeVertexNormals(); }
    const c = cor.isColor ? cor : new THREE.Color(cor), n = g.attributes.position.count, N = g.attributes.normal, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const s = 1 - sombra * Math.max(0, -N.getY(i)); a.set([c.r * s, c.g * s, c.b * s], i * 3); }
    g.setAttribute("color", new THREE.BufferAttribute(a, 3)); this.tris += (g.index ? g.index.count : n) / 3; (this.partes[mat] ||= []).push(g);
  }
  // elipsoide; e > 2 deixa quadradinho
  bola(cor, x, y, z, a, b = a, c = a, { rx = 0, ry = 0, rz = 0, n = 16, e = 2, mat } = {}) {
    e = Math.max(e, this.quina);
    this.em(x, y, z, rx, ry, rz, () => this.poe(malha(this.n(n, 5), this.n(n * .6, 4), (u, v) => { const t = u * 2 * Math.PI, p = v * Math.PI, d = V(Math.sin(t) * Math.sin(p), Math.cos(p), Math.cos(t) * Math.sin(p)), k = (Math.abs(d.x) ** e + Math.abs(d.y) ** e + Math.abs(d.z) ** e) ** (-1 / e); return V(d.x * k * a, d.y * k * b, d.z * k * c); }), cor, mat));
  }
  // tubo que segue os pontos, com o raio de cada um e as pontas redondas. chato: espessura em relação à largura; lado: para onde vai a largura
  tubo(cor, pts, raios, { n = 12, passos = 5, chato = 1, lado = null, mat, reta = false, uv = null } = {}) {
    const P = pts.map((p) => V(...p)), c = reta || P.length < 3 ? null : new THREE.CatmullRomCurve3(P, false, "centripetal"), K = this.n((P.length - 1) * passos, P.length - 1), R = (t) => { const s = t * (raios.length - 1), i = Math.min(raios.length - 2, Math.floor(s)); return mistura(raios[i], raios[i + 1], suave(s - i)); };
    const em = (t) => c ? c.getPoint(t) : P[0].clone().lerp(P.at(-1), t), tg = (t) => c ? c.getTangent(t) : P.at(-1).clone().sub(P[0]).normalize();
    const an = []; for (let i = 0; i <= K; i++) an.push([i / K, 1, 0]); const r0 = R(0), r1 = R(1); an.unshift([0, .02, -r0 * .85], [0, .7, -r0 * .6]); an.push([1, .7, r1 * .6], [1, .02, r1 * .85]);
    let ref = lado ? V(...lado) : Math.abs(tg(0).y) > .9 ? V(1, 0, 0) : V(0, 1, 0); const eixos = an.map(([t]) => { const T = tg(t), a = ref.clone().addScaledVector(T, -ref.dot(T)).normalize(); if (!lado) ref = a; return [a, T.clone().cross(a), T]; });
    this.poe(malha(this.n(n, 5), an.length - 1, (u, v) => { const j = Math.round(v * (an.length - 1)), [t, k, d] = an[j], [a, b, T] = eixos[j], w = u * 2 * Math.PI, r = R(t) * k * this.quadra(w); return em(t).addScaledVector(T, d).addScaledVector(a, Math.cos(w) * r).addScaledVector(b, Math.sin(w) * r * chato); }, { uv }), cor, mat);
  }
  // corpo torneado: perfil [[raio, y], ...] de baixo para cima, alisado; fundo: espessura em relação à largura
  torno(cor, perfil, fundo, { n = 24, passos = 3, mat, uv, quina = false, onda = null } = {}) {
    const c = new THREE.CatmullRomCurve3(perfil.map(([r, y]) => V(r, y, 0)), false, "centripetal"), K = quina ? perfil.length - 1 : this.n((perfil.length - 1) * passos, perfil.length - 1);
    this.poe(malha(this.n(n, 8), K, (u, v) => { const p = quina ? V(...perfil[Math.round(v * K)], 0) : c.getPoint(v), a = u * 2 * Math.PI, r = Math.max(.0005, p.x) * (onda ? onda(a, p.y) : 1) * this.quadra(a); return V(-Math.sin(a) * r, p.y, -Math.cos(a) * r * fundo); }, { uv }), cor, mat);
  }
  // faixa colada na frente do corpo. frente(x, y): a profundidade ali
  tira(cor, pts, larg, frente, alto = .012, { mat, costas = 1 } = {}) {
    const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0)), false, "centripetal"), K = this.n(12, 3), Q = 4;
    this.poe(malha(Q, K, (u, v) => { const p = c.getPoint(v), t = c.getTangent(v), w = (u - .5) * larg, x = p.x - t.y * w, y = p.y + t.x * w; return V(x, y, costas * (frente(x, y) + (u === 0 || u === 1 ? -.006 : alto))); }, { fecha: false, centro: V(0, pts[0][1], 0) }), cor, mat);
  }
  // chapa grossa de contorno livre (pano, laço): f(u, v) dá o meio, com a espessura no eixo z local
  chapa(cor, f, esp, { nu = 8, nv = 8, mat, uv } = {}) {
    this.poe(malha(this.n(nu * 2 + 2, 8), this.n(nv, 3), (w, v) => { const a = w * 2 * Math.PI, u = .5 - .5 * Math.cos(a), p = f(u, v); p.z += Math.sin(a) * esp * Math.min(1, 5 * v + .15, 5 * (1 - v) + .15); return p; }, { uv }), cor, mat);
  }
  fim(materiais) { const g = new THREE.Group(); for (const [k, l] of Object.entries(this.partes)) { const o = new THREE.Mesh(mergeGeometries(l), materiais[k]); o.castShadow = o.receiveShadow = true; o.name = k; g.add(o); } g.userData.tris = this.tris; return g; }
}

// A cabeça: uma forma por onde se anda em ângulos (az: para o lado, el: para cima, em graus), para o rosto e o cabelo assentarem nela.
export class Cabeca {
  constructor(kit, { a, b, c, e = 2.2, bochecha = 0, queixo = 0 }) { Object.assign(this, { k: kit, a, b, c, e, bochecha, queixo }); }
  dir(az, el) { return V(Math.sin(az * G) * Math.cos(el * G), Math.sin(el * G), Math.cos(az * G) * Math.cos(el * G)); }
  em(d, fora = 0) {
    const { a, b, c, e } = this, r = (Math.abs(d.x / a) ** e + Math.abs(d.y / b) ** e + Math.abs(d.z / c) ** e) ** (-1 / e), p = d.clone().multiplyScalar(r + fora), y = d.y;
    if (y < .1) { const s = Math.min(1, .1 - y); p.x *= 1 + this.bochecha * Math.sin(Math.min(1, s * 1.25) * Math.PI) - this.queixo * s * s; p.z *= 1 - this.queixo * .35 * s * s; } return p;
  }
  pele(cor, n = 32) {
    if (this.k.faceta) { const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = this.em(V(p.getX(i), p.getY(i), p.getZ(i)).normalize()); p.setXYZ(i, q.x, q.y, q.z); } return this.k.poe(g, cor, "liso", 0); } // as mesmas facetas da cabeça do Mori-san
    this.k.poe(malha(this.k.n(n), this.k.n(n * .6), (u, v) => { const el = 90 - v * 180; return this.em(this.dir(u * 360 - 180, el)); }), cor); }
  // adesivo: um disco (ou forma) colado na pele
  plano(az, el) { const d = this.dir(az, el), C = this.em(d), dr = V(Math.cos(az * G), 0, -Math.sin(az * G)), up = d.clone().cross(dr); return (x, y, fora) => this.em(C.clone().addScaledVector(dr, x).addScaledVector(up, y).normalize(), fora); }
  oval(cor, az, el, rx, ry = rx, { rot = 0, fora = .002, dx = 0, dy = 0, corte = -9, mat = "tinta", n = 20, bojo = 0 } = {}) {
    const p = this.plano(az, el), c = Math.cos(rot), s = Math.sin(rot); this.k.poe(malha(this.k.n(n, 7), bojo ? 4 : 3, (u, v) => { const t = u * 2 * Math.PI, x = Math.cos(t) * v * rx, y = Math.max(corte * ry, Math.sin(t) * v * ry); return p(dx + x * c - y * s, dy + x * s + y * c, fora + bojo * Math.sqrt(1 - v * v)); }, { centro: V(0, 0, 0) }), cor, mat);
  }
  // traço de pincel: pts em metros a partir de (az, el), mais fino nas pontas
  traco(cor, az, el, pts, larg, { fora = .0035, ponta = .35, mat = "tinta" } = {}) {
    const p = this.plano(az, el), c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0))), K = this.k.n(14, 5);
    this.k.poe(malha(3, K, (u, v) => { const q = c.getPoint(v), t = c.getTangent(v), w = (u - .5) * larg * mistura(ponta, 1, Math.sin(v * Math.PI) ** .6); return p(q.x - t.y * w, q.y + t.x * w, fora + (u > .1 && u < .9 ? .002 : 0)); }, { fecha: false, centro: V(0, 0, 0) }), cor, mat);
  }
  bola(cor, az, el, fora, a, b, c, op = {}) { const p = this.em(this.dir(az, el), fora); this.k.bola(cor, p.x, p.y, p.z, a, b, c, { ry: az * G, rx: -el * G * (op.deita ?? 0), ...op }); }
  // cabelo como casca: borda(az) diz até que altura desce em cada direção; esp(az, t) a grossura (t: 0 no alto, 1 na borda)
  casca(cor, borda, esp, { nu = 48, nv = 12, giro = 0 } = {}) {
    const R = new THREE.Matrix4().makeRotationX(giro);
    this.k.poe(malha(this.k.n(nu, 12), this.k.n(nv, 5), (u, v) => { const az = u * 360 - 180, t = Math.min(1, v * 1.12), el = mistura(90, borda(az), t), d = this.dir(az, el).applyMatrix4(R); return this.em(d, v > .95 ? -.012 : esp(az, t)); }, { centro: V(0, 0, 0) }), cor);
  }
  // raso: entalhado na madeira, quase sem volume
  // mecha: caminho [az, el, fora] sobre a cabeça
  mecha(cor, pts, raios, { chato = .5, n = 9, passos = 4 } = {}) { if (this.raso) { chato *= .45; pts = pts.map(([a, b, f = 0]) => [a, b, f * .5]); } if (this.k.quina) raios = raios.map((v, i) => i === raios.length - 1 ? Math.max(v, raios[1] * .62) : v); const l = pts.map(([az, el, f = 0]) => this.em(this.dir(az, el), f)), m = l[l.length >> 1], T = l.at(-1).clone().sub(l[0]).normalize(), s = T.cross(m.clone().normalize()).normalize(); this.k.tubo(cor, l.map((p) => p.toArray()), raios, { chato, n, passos, lado: s.toArray() }); }
}
