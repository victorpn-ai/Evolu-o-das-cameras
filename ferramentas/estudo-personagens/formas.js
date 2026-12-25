// Peças de montar os bonecos do estudo: tudo é uma grade de pontos (malha) com cor no vértice, juntada numa malha só por material.
import * as THREE from "../../jogo/vendor/three.module.min.js";
import { mergeGeometries } from "../../jogo/vendor/addons/utils/BufferGeometryUtils.js";

export const G = Math.PI / 180;
const V = (x, y, z) => new THREE.Vector3(x, y, z), suave = (t) => t * t * (3 - 2 * t);
export const mistura = (a, b, t) => a + (b - a) * t;
// valor entre pontos de uma tabela [[x, y], ...], sem quina
export const tabela = (x, l) => { if (x <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (x <= l[i][0]) return mistura(l[i - 1][1], l[i][1], suave((x - l[i - 1][0]) / (l[i][0] - l[i - 1][0]))); return l.at(-1)[1]; };
export const escurece = (cor, k) => { const c = new THREE.Color(cor); return Object.assign(new THREE.Color(Math.min(1, c.r * k), Math.min(1, c.g * k), Math.min(1, c.b * k)), { de: cor.isColor ? cor.de : cor }); }; // de: a cor de origem, que diz o tecido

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
  constructor({ finura = 1, faceta = false, quina = 0, relevo = 1, ao = 0, varia = 0 } = {}) { this.varia = varia; this.tecidos = null; this.sorte = 7; this.quina = quina; this.relevo = relevo; this.ao = ao; this.f = finura; this.faceta = faceta; this.partes = {}; this.m = new THREE.Matrix4(); this.tris = 0; }
  quadra(a) { const q = this.quina; return q ? (Math.abs(Math.cos(a)) ** q + Math.abs(Math.sin(a)) ** q) ** (-1 / q) : 1; }
  n(k, min = 4) { return Math.max(min, Math.round(k * this.f)); }
  dentro(m, fn) { const antes = this.m.clone(); this.m.multiply(m); fn(); this.m.copy(antes); }
  em(x, y, z, rx, ry, rz, fn) { this.dentro(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")), V(1, 1, 1)), fn); }
  poe(g, cor, mat = "liso", sombra = .22) {
    if (this.tecidos && mat === "liso") mat = this.tecidos[cor.isColor ? cor.de : cor] || mat;
    g = g.applyMatrix4(this.m); if (this.faceta) { if (g.index) g = g.toNonIndexed(); g.computeVertexNormals(); }
    const c = cor.isColor ? cor : new THREE.Color(cor), n = g.attributes.position.count, N = g.attributes.normal, a = new Float32Array(n * 3);
    let tomDaFace = 1; for (let i = 0; i < n; i++) { if (this.varia && mat !== "tinta" && mat !== "corado" && i % 3 === 0) tomDaFace = 1 + this.varia * (((this.sorte = this.sorte * 16807 % 2147483647) / 2147483647) - .5); const s = (1 - sombra * Math.max(0, -N.getY(i))) * tomDaFace; a.set([c.r * s, c.g * s, c.b * s], i * 3); }
    g.setAttribute("color", new THREE.BufferAttribute(a, 3)); this.tris += (g.index ? g.index.count : n) / 3; g.userData.mudo = !!this.mudo; (this.partes[mat] ||= []).push(g);
  }
  // elipsoide; e > 2 deixa quadradinho
  bola(cor, x, y, z, a, b = a, c = a, { rx = 0, ry = 0, rz = 0, n = 16, e = 2, mat } = {}) {
    e = Math.max(e, this.quina);
    this.em(x, y, z, rx, ry, rz, () => this.poe(malha(this.n(n, 5), this.n(n * .6, 4), (u, v) => { const t = u * 2 * Math.PI, p = v * Math.PI, d = V(Math.sin(t) * Math.sin(p), Math.cos(p), Math.cos(t) * Math.sin(p)), k = (Math.abs(d.x) ** e + Math.abs(d.y) ** e + Math.abs(d.z) ** e) ** (-1 / e); return V(d.x * k * a, d.y * k * b, d.z * k * c); }), cor, mat));
  }
  // tubo que segue os pontos, com o raio de cada um e as pontas redondas. chato: espessura em relação à largura; lado: para onde vai a largura
  tubo(cor, pts, raios, { n = 12, passos = 5, chato = 1, lado = null, mat, reta = false, uv = null, dobra = null, oco = false } = {}) { // oco: a ponta final é uma boca de manga, funda, e não uma ponta redonda
    const P = pts.map((p) => V(...p)), c = reta || P.length < 3 ? null : new THREE.CatmullRomCurve3(P, false, "centripetal"), K = this.n((P.length - 1) * passos, P.length - 1), R = (t) => { const s = t * (raios.length - 1), i = Math.min(raios.length - 2, Math.floor(s)); return mistura(raios[i], raios[i + 1], suave(s - i)); };
    const em = (t) => c ? c.getPoint(t) : P[0].clone().lerp(P.at(-1), t), tg = (t) => c ? c.getTangent(t) : P.at(-1).clone().sub(P[0]).normalize();
    const an = []; for (let i = 0; i <= K; i++) an.push([i / K, 1, 0]); const r0 = R(0), r1 = R(1); an.unshift([0, .02, -r0 * .85], [0, .7, -r0 * .6]); an.push(...(oco ? [[1, .82, -.001], [1, .74, -.032], [1, .02, -.05]] : [[1, .7, r1 * .6], [1, .02, r1 * .85]]));
    let ref = lado ? V(...lado) : Math.abs(tg(0).y) > .9 ? V(1, 0, 0) : V(0, 1, 0); const eixos = an.map(([t]) => { const T = tg(t), a = ref.clone().addScaledVector(T, -ref.dot(T)).normalize(); if (!lado) ref = a; return [a, T.clone().cross(a), T]; });
    this.poe(malha(this.n(n, 5), an.length - 1, (u, v) => { const j = Math.round(v * (an.length - 1)), [t, k, d] = an[j], [a, b, T] = eixos[j], w = u * 2 * Math.PI, r = R(t) * k * this.quadra(w) * (dobra ? dobra(t, w) : 1); return em(t).addScaledVector(T, d).addScaledVector(a, Math.cos(w) * r).addScaledVector(b, Math.sin(w) * r * chato); }, { uv }), cor, mat);
  }
  // corpo torneado: perfil [[raio, y], ...] de baixo para cima, alisado; fundo: espessura em relação à largura
  torno(cor, perfil, fundo, { n = 24, passos = 3, mat, uv, quina = false, onda = null } = {}) {
    const c = new THREE.CatmullRomCurve3(perfil.map(([r, y]) => V(r, y, 0)), false, "centripetal"), K = quina ? perfil.length - 1 : this.n((perfil.length - 1) * passos, perfil.length - 1);
    this.poe(malha(this.n(n, 8), K, (u, v) => { const p = quina ? V(...perfil[Math.round(v * K)], 0) : c.getPoint(v), a = u * 2 * Math.PI, r = Math.max(.0005, p.x) * (onda ? onda(a, p.y) : 1) * this.quadra(a); return V(-Math.sin(a) * r, p.y, -Math.cos(a) * r * fundo); }, { uv }), cor, mat);
  }
  // faixa colada na frente do corpo. frente(x, y): a profundidade ali
  tira(cor, pts, larg, frente, alto = .012, { mat, costas = 1 } = {}) {
    const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0)), false, "centripetal"), K = this.n(12, 3), Q = this.relevo > 1 && larg > .1 ? 10 : 4;
    this.poe(malha(Q, K, (u, v) => { const p = c.getPoint(v), t = c.getTangent(v), w = (u - .5) * larg, x = p.x - t.y * w, y = p.y + t.x * w; return V(x, y, costas * (frente(x, y, costas) + (u === 0 || u === 1 || (Q > 4 && (v === 0 || v === 1)) ? -.006 : alto * this.relevo))); }, { fecha: false, centro: V(0, pts[0][1], 0) }), cor, mat);
  }
  // superfície qualquer, na divisão pedida
  grade(cor, nu, nv, f, { fecha = false, centro = [0, 0, 0], mat, uv } = {}) { this.poe(malha(nu, nv, (u, v) => V(...f(u, v)), { fecha, centro: centro && V(...centro), uv }), cor, mat); }
  // uma perna de calça, da cintura à barra: em cima é metade do quadril, e vira cano abaixo do gancho. niveis: [[y, centro x, raio x, raio z], ...] de cima para baixo
  calca(cor, l, niveis, dobra, { mat } = {}) {
    const c = [1, 2, 3].map((i) => niveis.map((q) => [-q[0], q[i]])), Y0 = niveis[0][0], Y1 = niveis.at(-1)[0], n = this.n(26), K = this.n(34);
    this.poe(malha(n, K, (u, v) => { const t = Math.min(1, v * (K / (K - 1))), y = mistura(Y0, Y1, t), [x0, rx, rz] = c.map((q) => tabela(-y, q)), m = Math.min(.8 * Math.PI, Math.acos(-Math.min(1, x0 / rx))), s = u <= .5 ? u : 1 - u, b = s < .36 ? s / .36 * m : mistura(m, Math.PI, (s - .36) / .14), a = u <= .5 ? b : 2 * Math.PI - b, d = v === 1 ? .82 : 1 + dobra(a, t); return V(l * Math.max(-.003, x0 + Math.cos(a) * rx * d), v === 1 ? y + .03 : y, Math.sin(a) * rz * d); }), cor, mat);
  }
  // correia: fita grossa que passa por pontos no espaço. pts: [[x, y, z], [para onde olha a face de fora]], com a largura atravessada
  correia(cor, pts, larg, esp, { passos = 4, mat } = {}) {
    const c = new THREE.CatmullRomCurve3(pts.map(([p]) => V(...p)), false, "centripetal"), n = pts.length - 1, K = n * passos, S = [[-1, .3], [-.86, 1], [.86, 1], [1, .3], [1, -.6], [-1, -.6]];
    this.poe(malha(S.length, K + 2, (u, v) => { const j = Math.round(v * (K + 2)), t = Math.min(1, Math.max(0, (j - 1) / K)), e = j === 0 || j === K + 2 ? .02 : 1, i = Math.min(n - 1, Math.floor(t * n)), N = V(...pts[i][1]).normalize().lerp(V(...pts[i + 1][1]).normalize(), t * n - i), T = c.getTangent(t); N.addScaledVector(T, -N.dot(T)).normalize(); const [a, b] = S[Math.round(u * S.length) % S.length]; return c.getPoint(t).addScaledVector(T.cross(N), a * larg / 2 * e).addScaledVector(N, b * esp / 2 * e); }), cor, mat);
  }
  // remendo: peça de pano fofa costurada na frente do corpo. meia(v): meia largura na altura v (0 em cima, 1 embaixo)
  remendo(cor, y0, y1, meia, frente, alto, { mat, nu = 14, nv = 10 } = {}) {
    this.poe(malha(nu, nv, (u, v) => { const i = Math.round(u * nu), j = Math.round(v * nv), borda = i === 0 || i === nu || j === 0 || j === nv, d = Math.min(i, nu - i, j, nv - j), s = -1 + 2 * Math.min(1, Math.max(0, (i - 1) / (nu - 2))), w = Math.min(1, Math.max(0, (j - 1) / (nv - 2))), x = s * meia(w), y = mistura(y0, y1, w); return V(x, y, frente(x, y) + (borda ? -.012 : alto * (d === 1 ? .55 : d === 2 ? .9 : 1))); }, { fecha: false, centro: V(0, (y0 + y1) / 2, 0) }), cor, mat);
  }
  // chapa grossa de contorno livre (pano, laço): f(u, v) dá o meio, com a espessura no eixo z local
  chapa(cor, f, esp, { nu = 8, nv = 8, mat, uv } = {}) {
    this.poe(malha(this.n(nu * 2 + 2, 8), this.n(nv, 3), (w, v) => { const a = w * 2 * Math.PI, u = .5 - .5 * Math.cos(a), p = f(u, v); p.z += Math.sin(a) * esp * Math.min(1, 5 * v + .15, 5 * (1 - v) + .15); return p; }, { uv }), cor, mat);
  }
  // sombra gravada no vértice: de cada ponto saem raios curtos, e o que esbarra no próprio boneco escurece. Não custa nada na hora de desenhar
  sombrear() {
    const T = .014, cheio = new Set(), ch = (x, y, z) => Math.floor(x / T + 512) * 1048576 + Math.floor(y / T + 512) * 1024 + Math.floor(z / T + 512), a = V(), b = V(), c = V(), n = V(), d = V();
    for (const [nome, l] of Object.entries(this.partes)) if (nome !== "tinta" && nome !== "corado") for (const g of l) { const P = g.attributes.position, I = g.index, N = I ? I.count : P.count; for (let i = 0; i < N; i += 3) { [a, b, c].forEach((v, j) => v.fromBufferAttribute(P, I ? I.getX(i + j) : i + j)); const k = Math.max(1, Math.ceil(Math.max(a.distanceTo(b), a.distanceTo(c), b.distanceTo(c)) / (T * .7))); for (let u = 0; u <= k; u++) for (let v = 0; v <= k - u; v++) { const w = k - u - v; cheio.add(ch((a.x * u + b.x * v + c.x * w) / k, (a.y * u + b.y * v + c.y * w) / k, (a.z * u + b.z * v + c.z * w) / k)); } } }
    const RAIOS = 44, raios = Array.from({ length: RAIOS }, (_, i) => { const y = 1 - (i + .5) / RAIOS * 2, w = i * 2.39996, s = Math.sqrt(1 - y * y); return V(Math.cos(w) * s, y, Math.sin(w) * s); });
    for (const [nome, l] of Object.entries(this.partes)) if (nome !== "tinta" && nome !== "corado") for (const g of l) { const P = g.attributes.position, N = g.attributes.normal, C = g.attributes.color; for (let i = 0; i < P.count; i++) { a.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i); let soma = 0, peso = 0; for (const q of raios) { const co = d.copy(q).add(n).normalize().dot(n); peso += co; for (let s = .026; s < .24; s += .013) if (cheio.has(ch(a.x + d.x * s, a.y + d.y * s, a.z + d.z * s))) { soma += co * (1 - s / .26); break; } } const o = this.ao * soma / peso; C.setXYZ(i, C.getX(i) * (1 - o * .82), C.getY(i) * (1 - o * .95), C.getZ(i) * (1 - o)); } }
  }
  // para o contorno: em cada ponto, a direção média das faces que se encontram ali (sem ela o traço se abre nas quinas). Peça miúda, como cílio e botão, fica sem traço
  tracar() {
    for (const l of Object.values(this.partes)) for (const g of l) {
      const P = g.attributes.position, N = g.attributes.normal, soma = new Map(), ch = (i) => [P.getX(i), P.getY(i), P.getZ(i)].map((v) => Math.round(v * 2e4)).join(), v = V(), t = new Float32Array(P.count * 3); g.computeBoundingBox(); const grande = !g.userData.mudo && g.boundingBox.getSize(V()).length() > .062;
      if (grande) { for (let i = 0; i < P.count; i++) { const k = ch(i); if (!soma.has(k)) soma.set(k, V()); soma.get(k).add(v.fromBufferAttribute(N, i)); } for (let i = 0; i < P.count; i++) v.copy(soma.get(ch(i))).normalize().toArray(t, i * 3); }
      g.setAttribute("traco", new THREE.BufferAttribute(t, 3));
    }
  }
  fim(materiais) { this.tracar(); if (this.ao) this.sombrear(); const g = new THREE.Group(); for (const [k, l] of Object.entries(this.partes)) { const o = new THREE.Mesh(mergeGeometries(l), materiais[k]); o.castShadow = o.receiveShadow = true; o.name = k; g.add(o); } g.userData.tris = this.tris; return g; }
}

// A cabeça: uma forma por onde se anda em ângulos (az: para o lado, el: para cima, em graus), para o rosto e o cabelo assentarem nela.
export class Cabeca {
  constructor(kit, { a, b, c, e = 2.2, bochecha = 0, queixo = 0, escultura = null, detalhe = 2 }) { Object.assign(this, { k: kit, a, b, c, e, bochecha, queixo, escultura, detalhe }); }
  // escultura: [[az, el, raio em graus, altura], ...]: órbitas, maçãs do rosto, queixo. Vale para os dois lados
  dir(az, el) { return V(Math.sin(az * G) * Math.cos(el * G), Math.sin(el * G), Math.cos(az * G) * Math.cos(el * G)); }
  em(d, fora = 0) {
    const { a, b, c, e } = this, r = (Math.abs(d.x / a) ** e + Math.abs(d.y / b) ** e + Math.abs(d.z / c) ** e) ** (-1 / e), y = d.y; let alto = 0; if (this.escultura && d.z > 0) { const az = Math.abs(Math.atan2(d.x, d.z)) / G, el = Math.asin(Math.max(-1, Math.min(1, d.y))) / G; for (const [A, B, s, h] of this.escultura) alto += h * Math.exp(-(((az - A) * Math.cos(el * G)) ** 2 + (el - B) ** 2) / (s * s)); } const p = d.clone().multiplyScalar(r + fora + alto);
    if (y < .1) { const s = Math.min(1, .1 - y); p.x *= 1 + this.bochecha * Math.sin(Math.min(1, s * 1.25) * Math.PI) - this.queixo * s * s; p.z *= 1 - this.queixo * .35 * s * s; } return p;
  }
  pele(cor, n = 32) {
    if (this.k.faceta) { const g = new THREE.IcosahedronGeometry(1, this.detalhe), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = this.em(V(p.getX(i), p.getY(i), p.getZ(i)).normalize()); p.setXYZ(i, q.x, q.y, q.z); g.attributes.uv.setXY(i, g.attributes.uv.getX(i) * 9, g.attributes.uv.getY(i) * 4); } return this.k.poe(g, cor, "liso", 0); } // as mesmas facetas da cabeça do Mori-san
    this.k.poe(malha(this.k.n(n), this.k.n(n * .6), (u, v) => { const el = 90 - v * 180; return this.em(this.dir(u * 360 - 180, el)); }), cor); }
  // adesivo: um disco (ou forma) colado na pele
  plano(az, el) { const d = this.dir(az, el), C = this.em(d), dr = V(Math.cos(az * G), 0, -Math.sin(az * G)), up = d.clone().cross(dr); return (x, y, fora) => this.em(C.clone().addScaledVector(dr, x).addScaledVector(up, y).normalize(), fora); }
  oval(cor, az, el, rx, ry = rx, { rot = 0, fora = .002, dx = 0, dy = 0, corte = -9, topo = 9, mat = "tinta", n = 20, bojo = 0 } = {}) {
    const p = this.plano(az, el), c = Math.cos(rot), s = Math.sin(rot); this.k.poe(malha(this.k.n(n, 7), bojo ? 4 : 3, (u, v) => { const t = u * 2 * Math.PI, x = Math.cos(t) * v * rx, y = Math.min(topo * ry, Math.max(corte * ry, Math.sin(t) * v * ry)); return p(dx + x * c - y * s, dy + x * s + y * c, fora + bojo * Math.sqrt(1 - v * v)); }, { centro: V(0, 0, 0) }), cor, mat);
  }
  // folha: a área entre duas curvas (topo e base, em metros, com s de -1 a 1 na largura W), sempre em divisão fina
  folha(cor, az, el, W, topo, base, fora) { const p = this.plano(az, el); this.k.poe(malha(26, 6, (u, v) => { const s = Math.sin((u - .5) * Math.PI); return p(s * W, mistura(topo(s), Math.min(topo(s), base(s)), v), fora); }, { fecha: false, centro: V(0, 0, 0) }), cor, "tinta"); }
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
