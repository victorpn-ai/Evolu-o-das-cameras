// As três propostas (ESTILOS) e as três pessoas (Aoi, Sr. Okada, Kenta). Cada pessoa é a mesma roupa vestida nas medidas de cada estilo;
// o rosto e o cabelo são desenhados estilo a estilo.
import * as THREE from "../../jogo/vendor/three.module.min.js";
import { Kit, Cabeca, G, mistura, tabela, escurece } from "./formas.js";

// cab: cabeça (raios e altura do centro); omb: ombro; quad: quadril; L: meia largura do tronco; br: braço; r: grossura de braço e perna; mao: tamanho da mão
const ROSTO = [[21, 2, 11, -.0065], [22, 19, 9, .002], [36, -17, 14, .0085], [0, -5, 9, .004], [0, -27, 13, .003], [0, -41, 7, -.0025], [0, -56, 13, .007]]; // órbitas, sobrancelhas, testa, maçãs, nariz, boca, queixo
export const ESTILOS = {
  1: { nome: "Os de hoje, melhorados", kit: { finura: .66 }, cab: { a: .143, b: .165, c: .15, e: 2.15, bochecha: .035, queixo: .2, y: 1.455 }, omb: { x: .15, y: 1.215 }, quad: .74, L: .172, fundo: .74, br: .46, rb: .05, rp: .07, mao: .036, pe: 1, pesc: .05 },
  2: { nome: "Estilo Mori-san", kit: { finura: .5, faceta: true }, cab: { a: .192, b: .197, c: .182, e: 2, bochecha: .09, queixo: .05, y: 1.335 }, omb: { x: .162, y: 1.07 }, quad: .56, L: .215, fundo: .84, br: .42, rb: .057, rp: .088, mao: .043, pe: 1.12, pesc: .07 },
  3: { nome: "Boneco de vinil", kit: { finura: .66 }, cab: { a: .285, b: .25, c: .25, e: 2.5, bochecha: .07, queixo: 0, y: .985 }, omb: { x: .125, y: .69 }, quad: .33, L: .182, fundo: .86, br: .29, rb: .052, rp: .075, mao: .05, pe: 1.12, pesc: .07 },
  4: { nome: "Kokeshi de madeira", corpo: 3, kit: { finura: .8 }, cab: { a: .238, b: .205, c: .225, e: 2.1, bochecha: .05, queixo: 0, y: .85 }, omb: { x: .15, y: .58 }, quad: .3, L: .18, fundo: 1, br: .24, rb: .036, rp: .06, mao: .04, pe: 1, pesc: .07 },
  5: { nome: "Amigurumi de crochê", corpo: 3, kit: { finura: .7 }, cab: { a: .262, b: .24, c: .24, e: 2.05, bochecha: .05, queixo: 0, y: .93 }, omb: { x: .12, y: .63 }, quad: .3, L: .19, fundo: .92, br: .28, rb: .057, rp: .082, mao: .054, pe: 1.2, pesc: .07 },
  6: { nome: "Bonequinho de blocos", corpo: 3, kit: { finura: .75, quina: 5 }, cab: { a: .225, b: .195, c: .19, e: 5, bochecha: 0, queixo: 0, y: 1.0 }, omb: { x: .165, y: .74 }, quad: .36, L: .172, fundo: .68, br: .33, rb: .05, rp: .072, mao: .05, pe: 1.05, pesc: .07 },
  // a mistura pedida pelo Victor: a altura da 1 com o volume da 2. 7 é facetada; 8, a mesma escultura alisada
  7: { nome: "Mistura facetada", corpo: 1, novo: true, kit: { finura: .62, faceta: true, relevo: 1.6, ao: .85 }, cab: { a: .143, b: .165, c: .15, e: 2.15, bochecha: .035, queixo: .2, y: 1.455, escultura: ROSTO, detalhe: 5 }, omb: { x: .15, y: 1.215 }, quad: .74, L: .172, fundo: .8, br: .46, rb: .05, rp: .07, mao: .037, pe: 1.05, pesc: .05 },
  8: { nome: "Mistura lisa", corpo: 1, novo: true, kit: { finura: .72, relevo: 1.6, ao: .95 }, cab: { a: .143, b: .165, c: .15, e: 2.15, bochecha: .035, queixo: .2, y: 1.455, escultura: ROSTO, detalhe: 5 }, omb: { x: .15, y: 1.215 }, quad: .74, L: .172, fundo: .8, br: .46, rb: .05, rp: .07, mao: .037, pe: 1.05, pesc: .05 },
  9: { nome: "7A com tecidos", corpo: 1, novo: true, kit: { finura: .62, faceta: true, textura: true, relevo: 1.6, ao: .85 }, cab: { a: .143, b: .165, c: .15, e: 2.15, bochecha: .035, queixo: .2, y: 1.455, escultura: ROSTO, detalhe: 5 }, omb: { x: .15, y: 1.215 }, quad: .74, L: .172, fundo: .8, br: .46, rb: .05, rp: .07, mao: .037, pe: 1.05, pesc: .05 },
  10: { nome: "7A pintada à mão", corpo: 1, novo: true, kit: { finura: .62, faceta: true, varia: .16, textura: true, relevo: 1.6, ao: 1 }, cab: { a: .143, b: .165, c: .15, e: 2.15, bochecha: .035, queixo: .2, y: 1.455, escultura: ROSTO, detalhe: 5 }, omb: { x: .15, y: 1.215 }, quad: .74, L: .172, fundo: .8, br: .46, rb: .05, rp: .07, mao: .037, pe: 1.05, pesc: .05 },
};
const corpoDo = (S) => ESTILOS[S].corpo || S;
const mistura2 = (a, b, t) => Object.assign(new THREE.Color(a).lerp(new THREE.Color(b), t), { de: a });
const PELE = { 1: 0xe9b896, 2: 0xd8a07a, 3: 0xffcfb2, 4: 0xf8cda6, 5: 0xf6cdb0, 6: 0xf4c59c, 7: 0xe6b28e, 8: 0xe6b28e, 9: 0xe6b28e, 10: 0xe6b28e }, ROSA = { 1: 0xdc8c78, 2: 0xcf7560, 3: 0xf0907f, 4: 0xe08468, 5: 0xee9a8e, 6: 0xee9078, 7: 0xd9826c, 8: 0xd9826c, 9: 0xd9826c, 10: 0xd9826c }, TINTA = 0x2a1a14, BRANCO = 0xfbf7ee;

function montar(estilo, fn, clara = null, pele = estilo === 2 && clara || PELE[estilo]) {
  const E = ESTILOS[estilo]; const F = corpoDo(estilo), k = new Kit(E.kit), g = new THREE.Group(), c = { k, E, tex: !!E.kit.textura, s: E.novo ? 7 : estilo, pele, H: E.omb.y + .05 - E.quad };
  // tronco: [largura (1 = L), altura (0 quadril, 1 base do pescoço)]
  c.perfil = (l) => l.map(([r, h]) => [r * E.L, E.quad + h * c.H]);
  c.vestir = (l) => { c.p = c.perfil(l); c.raio = (y) => tabela(y, c.p.map(([r, y]) => [y, r])); c.onda = E.novo ? (a, y) => { const p = a - Math.PI, h = (y - E.quad) / c.H; return 1 + .05 * Math.exp(-((p / .95) ** 2) - ((h - .66) / .2) ** 2) - .04 * Math.exp(-(((Math.PI - Math.abs(p)) / .7) ** 2) - ((h - .3) / .2) ** 2) + (h > 0 ? .034 * Math.sin(p * 4 + h * 17) * Math.exp(-(((h - .3) / .28) ** 2)) : .022 * Math.cos(p * 7) * Math.min(1, -h * .8)); } : null; const fr = (x, y, l) => c.onda ? c.onda(l < 0 ? Math.asin(Math.max(-1, Math.min(1, x / c.raio(y)))) : Math.PI + Math.asin(Math.max(-1, Math.min(1, x / c.raio(y)))), y) : 1; c.z = (x, y, l = 1) => fr(x, y, l) * E.fundo * (E.kit.quina ? Math.max(.0004, c.raio(y) ** 5 - Math.abs(x) ** 5) ** .2 : Math.sqrt(Math.max(.0004, c.raio(y) ** 2 - x * x))); };
  c.S = (g, h, fora = 0) => { const a = Math.PI + g * G, y = c.y(h), r = c.raio(y) * (c.onda ? c.onda(a, y) : 1) + fora; return [Math.sin(g * G) * r, y, Math.cos(g * G) * r * E.fundo]; };
  c.y = (h) => E.quad + h * c.H;
  c.x = (f) => f * E.L;
  // braço: cotovelo e punho em medidas de braço, a partir do ombro
  c.braco = (l, cot, pun, cor, { grosso = 1, boca = 1, curta = 0, mat } = {}) => {
    const { x, y } = E.omb, o = [l * x, y, 0], P = ([a, b, d]) => [l * (x + a * E.br), y + b * E.br, d * E.br], e = P(cot), m = P(pun), r = E.rb * grosso, dentro = [l * x * .55, y - .012, 0];
    if (curta) k.tubo(pele, [o, e, m], [r * .8, r * .78, r * .62], { n: 12 });
    k.tubo(cor, curta ? [dentro, o, [mistura(o[0], e[0], curta), mistura(o[1], e[1], curta), mistura(o[2], e[2], curta)]] : [dentro, o, e, m], curta ? [r * 1.1, r * 1.16, r * 1.2] : [r * 1.12, r * 1.16, r * 1.02, r * .95 * boca], { n: 14, passos: E.novo ? 7 : 5, dobra: E.novo && !curta ? (t, w) => 1 + .12 * Math.sin(t * 40 + Math.sin(w) * 1.6) * Math.exp(-(((t - .66) / .17) ** 2)) : null, mat, oco: E.novo });
    const d = new THREE.Vector3(...m).sub(new THREE.Vector3(...e)).normalize(); return { e, m, d, l };
  };
  // mão: palma, dedos juntos e polegar; paz: dois dedos abertos
  c.mao = ({ m, d, l }, { paz = false, giro = 0, fecha = false } = {}) => {
    const r = E.mao, q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), giro));
    k.dentro(new THREE.Matrix4().compose(new THREE.Vector3(...m), q, new THREE.Vector3(1, 1, 1)), () => {
      if (F === 1) k.tubo(pele, [[0, .02, 0], [0, -.03, 0]], [r * .7, r * .74], { n: 10, reta: true });
      k.bola(pele, 0, -r * (F === 3 ? .55 : 1.05), 0, r * (F === 3 ? .98 : .92), r * (F === 3 ? .95 : 1.1), r * (F === 3 ? .85 : .62), { n: 14 });
      k.tubo(pele, [[-l * r * .55, -r * .7, r * .25], [-l * r * 1.2, -r * 1.25, r * .4]], [r * .36, r * .28], { n: 8, reta: true });
      if (paz && (estilo < 4 || E.novo)) for (const a of [-1, 1]) k.tubo(pele, [[a * r * .35, -r * 1.5, 0], [a * r * .95, -r * (F === 3 ? 2.4 : 3.1), 0]], [r * .34, r * .3], { n: 8, reta: true });
      else if (F === 1) for (const [i, x] of [-.62, -.21, .21, .62].entries()) k.tubo(pele, fecha ? [[x * r, -r * 1.6, r * .1], [x * r, -r * 2.1, r * .5], [x * r, -r * 1.7, r * .95]] : [[x * r, -r * 1.5, 0], [x * r * 1.1, -r * (2.7 - Math.abs(i - 1.4) * .22), r * .18]], [r * .25, r * .2], { n: 8, reta: !fecha });
    });
  };
  // A mão nova. F: para onde vão os dedos; N: para onde olha a palma; o polegar sai do lado certo de cada mão.
  // pose: "aberta", "solta", "alca", "paz" ou "segura". Devolve o ponto e a direção de um cabo dentro da mão fechada, com o raio dado
  c.maoNova = ({ m, l }, F, N, pose, cabo = .01) => {
    const r = E.mao * 1.2, O = new THREE.Vector3(...m); F = new THREE.Vector3(...F).normalize(); N = new THREE.Vector3(...N); N.addScaledVector(F, -N.dot(F)).normalize(); const T = l < 0 ? F.clone().cross(N) : N.clone().cross(F);
    const P = (t, f, n) => O.clone().addScaledVector(T, t * r).addScaledVector(F, f * r).addScaledVector(N, n * r).toArray(), lado = T.toArray(), tubo = (pts, raios, op) => k.tubo(pele, pts, raios.map((v) => v * r), { n: 11, ...op });
    tubo([P(0, -.62, 0), P(0, .1, 0), P(.02, .9, 0), P(0, 1.72, .02)], [.56, .66, .92, .9], { chato: .5, lado, passos: 2, n: 16 });
    const seg = pose === "segura" ? [.62, .78, .62] : [.62, .56, .5], tam = [.92, 1.02, .95, .78];
    for (let i = 0; i < 4; i++) {
      const t0 = [.66, .22, -.22, -.63][i], esticado = pose === "aberta" || (pose === "paz" && i < 2), dobra = esticado ? [.06, .1, .1] : pose === "solta" ? [.22 + i * .04, .32, .28] : pose === "alca" ? [.3 + i * .04, .85, .7] : pose === "paz" ? [1.45, 1.6, .9] : [.95, 1.35, .75], abre = pose === "paz" && i < 2 ? [.17, -.2][i] : esticado ? [.2, .06, -.08, -.24][i] : [.04, .01, -.02, -.06][i];
      let a = 0, f = 1.55, n = .02, t = t0; const pts = [P(t, f - .25, n), P(t, f, n)]; for (let j = 0; j < 3; j++) { a += dobra[j]; const s = seg[j] * tam[i] * (esticado ? 1.12 : 1); f += Math.cos(a) * s; n += Math.sin(a) * s; t += abre * s; pts.push(P(t, f, n)); } tubo(pts, [.27, .275, .265, .25, .215], { passos: 2 });
    }
    tubo(pose === "aberta" ? [P(.3, .1, .05), P(.88, .62, .12), P(1.32, 1.15, .22), P(1.5, 1.72, .26)] : pose === "solta" || pose === "alca" ? [P(.3, .1, .08), P(.85, .65, .2), P(1.08, 1.25, .34), P(1.05, 1.8, .42)] : pose === "paz" ? [P(.3, .1, .1), P(.85, .7, .4), P(.55, 1.3, .9), P(-.05, 1.6, 1.12)] : [P(.3, .1, .1), P(.92, .62, .42), P(1.02, 1.25, .95), P(.82, 1.72, 1.3)], [.4, .37, .3, .24], { passos: 2 });
    return { p: new THREE.Vector3(...P(0, 1.78, .5 + cabo / r)), T };
  };
  c.perna = (l, cor, { barra = 1, abre = 1.08 } = {}) => { const x = E.L * .47, r = E.rp; k.tubo(cor, [[l * x * .9, E.quad + .05, 0], [l * x, E.quad * .55, .004], [l * x * abre, .085, 0]], [r * 1.12, r * .95, r * .84 * barra], { n: 14, passos: E.novo ? 7 : 5, dobra: E.novo ? (t, w) => 1 + .085 * Math.sin(t * 36 + Math.sin(w) * 1.8) * Math.exp(-(((t - .5) / .13) ** 2)) + .1 * Math.sin(t * 52 + Math.cos(w)) * Math.exp(-(((t - .93) / .09) ** 2)) : null }); return l * x * abre; };
  // calça inteira: quadril e pernas numa peça só, com dobras no gancho, no joelho e na barra. vinco: a prega passada na frente
  c.calca = (cor, topo, larg, { vinco = 0, mat } = {}) => { for (const l of [-1, 1]) k.calca(cor, l, [[topo, 0, E.L * larg, E.L * larg * E.fundo], [E.quad + .03, .008, E.L * (larg - .06), E.L * larg * .8], [E.quad - .02, .045, E.L * (larg - .1) - .034, E.L * larg * .76], [E.quad - .07, .072, .104, .114], [E.quad - .14, .081, .09, .1], [E.quad * .52, .084, .073, .08], [.2, .087, .069, .074], [.062, .088, .073, .083]],
    (a, t) => vinco * Math.exp(-(((a - Math.PI / 2) / .2) ** 2)) * Math.min(1, t * 5) + .025 * Math.sin(t * 74 + Math.cos(a) * 2.2) * Math.exp(-(((t - .86) / .05) ** 2)) + .035 * Math.sin(t * 52 + Math.sin(a) * 2) * Math.exp(-(((t - .56) / .07) ** 2)) + .012 * Math.sin(a * 3 + t * 60) * Math.exp(-(((t - .24) / .07) ** 2)), { mat }); };
  c.pe = (l, x, cor, sola) => { const p = E.pe; k.em(x, 0, .03, 0, l * .16, 0, () => { k.bola(cor, 0, .05 * p, .008, .052 * p, .05 * p, .098 * p, { n: 14, e: 2.4 }); if (sola !== undefined) k.bola(sola, 0, .017, .008, .057 * p, .018, .106 * p, { n: 14, e: 3 }); }); };
  c.pescoco = () => k.tubo(escurece(pele, .86), [[0, E.omb.y - .02, 0], [0, E.cab.y - E.cab.b * .75, 0]], [E.pesc * 1.06, E.pesc], { n: 12, reta: true });
  // cabeça num referencial próprio, inclinada
  c.cabeca = (rx, ry, rz, fn) => k.em(0, E.cab.y, .008, rx, ry, rz, () => { const C = new Cabeca(k, E.cab); C.raso = estilo === 4; fn(C); });
  c.tecidos = (t) => { if (c.tex) k.tecidos = { [pele]: "pele", ...t }; };
  fn(c); return { k, E };
}

// ---------- rostos ----------
// olho: "aberto", "sorri" (arco) ou "pisca". O tamanho e a posição são de cada estilo
// cílio, sobrancelha e lábio já são traço: não ganham contorno por cima
const semTraco = (fn) => (c, ...a) => { c.k.mudo = true; fn(c, ...a); c.k.mudo = false; };
const olhos = semTraco(desenhaOlhos), boca = semTraco(desenhaBoca);
function desenhaOlhos(c, C, [esq, dir], { cilios = false, iris = 0x4a2c1c } = {}) {
  const S = c.s;
  for (const l of [-1, 1]) {
    const modo = l < 0 ? esq : dir;
    if (S === 1) { const az = l * 21, el = 1;
      if (modo === "aberto") { C.oval(0xfffdf8, az, el, .0215, .0235, { fora: .0015 }); C.oval(iris, az - l * 1, el - .5, .0165, .021, { fora: .0028 }); C.oval(0x120b08, az - l * 1, el - .2, .0098, .0135, { fora: .004 }); C.oval(0xffffff, az - l * 1, el, .0052, .0062, { fora: .0056, dx: .006, dy: .009 }); C.oval(0xffffff, az - l * 1, el, .0026, .003, { fora: .0056, dx: -.006, dy: -.008 }); C.traco(TINTA, az, el, [[-.024, .012], [-.012, .0235], [.006, .0255], [.023, .014]].map(([x, y]) => [x, y]), cilios ? .0085 : .0065, { fora: .0045 }); if (cilios) C.traco(TINTA, az, el, [[l * .018, .017], [l * .031, .024]], .006, { fora: .0045 }); }
      else C.traco(TINTA, az, el, [[-.024, -.006], [-.012, .009], [.012, .009], [.024, -.006]], .0085); }
    if (S === 2) { const az = l * 21, el = 3.5; // relevo, como no Mori-san
      if (modo === "aberto") { C.bola(TINTA, az, el, -.002, .022, .031, .012, { n: 16 }); C.bola(0xffffff, az + 2, el + 3.5, .0068, .0072, .0078, .005, { n: 10 }); if (cilios) C.traco(TINTA, az, el, [[l * .014, .025], [l * .028, .034], [l * .04, .036]], .0095, { fora: .005 }); }
      else { const pts = [-1, -.6, 0, .6, 1].map((t) => { const p = C.plano(az, el)(t * .03, .022 * (1 - t * t) - .008, .003); return p.toArray(); }); c.k.tubo(TINTA, pts, [.006, .0072, .006], { n: 9, passos: 6 }); } }
    if (S === 7) { const az = l * 21, el = 1; // olho em relevo dentro da órbita, com pálpebra
      if (modo === "aberto") { C.oval(0xfffaf2, az, el, .0225, .0265, { n: 34, fora: .001, bojo: .004 }); C.oval(iris, az - l * 1, el - .3, .0185, .024, { n: 34, fora: .003, bojo: .0045 }); C.oval(0x120b08, az - l * 1, el, .0122, .0165, { n: 30, fora: .0072, bojo: .001 }); C.oval(0xffffff, az - l * 1, el, .0062, .0074, { fora: .0092, dx: .0062, dy: .0095 }); C.oval(0xffffff, az - l * 1, el, .003, .0034, { fora: .0088, dx: -.0065, dy: -.0105 });
        const p = C.plano(az, el), L = [-1, -.55, 0, .55, 1].map((t) => p(t * .0255, .0285 * (1 - t * t * .62) - .002, .0052).toArray()); c.k.tubo(TINTA, L, [.0022, .004, .0036], { n: 7, passos: 4 }); if (cilios) c.k.tubo(TINTA, [p(l * .0235, .012, .005).toArray(), p(l * .037, .021, .006).toArray()], [.0036, .0012], { n: 6, reta: true }); }
      else c.k.tubo(TINTA, [-1, -.55, 0, .55, 1].map((t) => C.plano(az, el)(t * .025, .017 * (1 - t * t) - .007, .0035).toArray()), [.0032, .0048, .0032], { n: 8, passos: 5 }); }
    if (S === 4) { const az = l * 26, el = -5; // pintado a pincel
      if (modo === "aberto") { C.oval(TINTA, az, el, .017, .021, { fora: .002 }); C.traco(TINTA, az, el, [[-.034, .01], [-.012, .0235], [.012, .0235], [.034, .01]], .0085, { ponta: .3 }); C.oval(0xffffff, az, el, .005, .006, { fora: .004, dx: .005, dy: .008 }); if (cilios) C.traco(TINTA, az, el, [[l * .03, .013], [l * .044, .02]], .007); }
      else C.traco(TINTA, az, el, [[-.034, -.006], [-.016, .012], [.016, .012], [.034, -.006]], .0095, { ponta: .3 }); }
    if (S === 5) { const az = l * 29, el = -6; // miçanga preta costurada
      if (modo === "aberto") { C.bola(0x0d0a0a, az, el, .004, .03, .032, .02, { n: 20, mat: "conta" }); if (cilios) for (const [a, b] of [[.028, .03], [.036, .014]]) C.traco(TINTA, az, el, [[l * a * .8, b * .8], [l * a * 1.45, b * 1.4]], .009, { fora: .004, ponta: .8 }); }
      else C.traco(TINTA, az, el, [[-.036, -.008], [-.018, .014], [.018, .014], [.036, -.008]], .013, { fora: .005, ponta: .8 }); }
    if (S === 6) { const az = l * 25, el = -3;
      if (modo === "aberto") { C.oval(TINTA, az, el, .0215, .034, { fora: .002, n: 24 }); C.oval(0xffffff, az, el, .0075, .0095, { fora: .0045, dx: .005, dy: .014 }); if (cilios) for (const [x, y, X, Y] of [[.014, .025, .031, .036], [.019, .013, .037, .018]]) C.traco(TINTA, az, el, [[l * x, y], [l * X, Y]], .009, { ponta: .8 }); }
      else C.traco(TINTA, az, el, [[-.03, -.008], [-.015, .013], [.015, .013], [.03, -.008]], .0125, { ponta: .8 }); }
    if (S === 3) { const az = l * 27, el = -7; // baixos e afastados
      if (modo === "aberto") { C.oval(TINTA, az, el, .0285, .0405, { fora: .002, n: 28 }); C.oval(iris, az, el, .0215, .018, { fora: .0035, dy: -.0165 }); C.oval(0xffffff, az, el, .0098, .0125, { fora: .0052, dx: .008, dy: .0185 }); C.oval(0xffffff, az, el, .0048, .0055, { fora: .0052, dx: -.0095, dy: -.018 }); if (cilios) for (const [x, y, X, Y] of [[.02, .029, .037, .041], [.026, .016, .044, .022]]) C.traco(TINTA, az, el, [[l * x, y], [l * (x + X) / 2, (y + Y) / 2 + .001], [l * X, Y]], .0085, { ponta: .5 }); }
      else C.traco(TINTA, az, el, [[-.038, -.008], [-.02, .015], [.02, .015], [.038, -.008]], .013, { ponta: .55 }); }
  }
}
const sobrancelhas = semTraco((c, C, cor, { sobe = 0, inclina = 0, grossa = 1 } = {}) => { const S = c.s; for (const l of [-1, 1]) {
  if (S === 1) C.traco(cor, l * 21, 15.5 + sobe, [[-l * .023, -.002 - inclina], [0, .005], [l * .026, -.003 + inclina]], .0085 * grossa, { fora: .004 });
  if (S === 2) C.bola(cor, l * 21, 21 + sobe, .003, .033, .0095 * grossa, .011, { n: 14, rz: -l * (.2 + inclina * 20) });
  if (S === 3) C.traco(cor, l * 26, 15 + sobe, [[-l * .02, -.002 - inclina], [0, .005], [l * .022, -.004 + inclina]], .0115 * grossa, { fora: .004, ponta: .6 });
  if (S === 7) { const p = C.plano(l * 22, 19.5 + sobe); c.k.tubo(cor, [[-l * .02, -.001 - inclina], [l * .003, .0055], [l * .025, -.002 + inclina]].map(([x, y]) => p(x, y, .002).toArray()), [.0038 * grossa, .005 * grossa, .0026 * grossa], { n: 8, passos: 4, chato: .8 }); }
  if (S === 4) C.traco(cor, l * 26, 13 + sobe, [[-l * .026, -.004 - inclina], [0, .006], [l * .03, -.006 + inclina]], .009 * grossa, { fora: .004, ponta: .3 });
  if (S === 5) C.traco(cor, l * 29, 15 + sobe, [[-l * .02, -.002 - inclina], [0, .005], [l * .022, -.003 + inclina]], .013 * grossa, { fora: .006, ponta: .8 });
  if (S === 6) C.traco(cor, l * 25, 17 + sobe * .5, [[-l * .022, 0], [0, .002], [l * .024, -.002]], .012 * grossa, { fora: .004, ponta: .9 }); } });
const bochechas = (c, C) => { for (const l of [-1, 1]) { if (c.s === 7) C.oval(ROSA[7], l * 36, -15, .0235, .0165, { fora: .0006, bojo: .0042, mat: "corado" }); if (c.s === 1) C.oval(ROSA[1], l * 35, -15, .021, .013, { fora: .0012, mat: "corado" }); if (c.s === 2) C.bola(ROSA[2], l * 38, -18, -.003, .031, .021, .014, { n: 14 }); if (c.s === 3) C.oval(ROSA[3], l * 45, -23, .034, .021, { fora: .0015, mat: "corado" }); if (c.s === 4) C.oval(ROSA[4], l * 43, -21, .03, .03, { fora: .0015, mat: "corado" }); if (c.s === 5) C.oval(ROSA[5], l * 46, -21, .034, .026, { fora: .004, bojo: .006 }); if (c.s === 6) C.oval(ROSA[6], l * 41, -20, .026, .017, { fora: .0015, mat: "corado" }); } };
const nariz = (c, C, g = 1) => { if (c.s === 7) { C.bola(mistura2(c.pele, ROSA[7], .38), 0, -9, .004, .0175 * g, .015 * g, .017 * g, { n: 18 }); } if (c.s === 1) C.bola(escurece(c.pele, .98), 0, -8, .001, .0145 * g, .0165 * g, .015 * g, { n: 12 }); if (c.s === 2) C.bola(mistura2(c.pele, ROSA[2], .55), 0, -8, .004, .0235 * g, .021 * g, .022 * g, { n: 14 }); if (c.s === 3) C.bola(escurece(c.pele, .96), 0, -15, -.001, .012 * g, .0085 * g, .009 * g, { n: 10 }); if (c.s === 4) C.traco(0xa8683c, 0, -11, [[-.007, 0], [0, -.004], [.007, 0]], .005 * g); if (c.s === 5) C.bola(mistura2(c.pele, ROSA[5], .45), 0, -13, .002, .016 * g, .012 * g, .012 * g, { n: 10 }); };
const orelhas = (c, C) => { if (c.s === 4) return; const E = c.E.cab; for (const l of [-1, 1]) { const k = c.s >= 3 && c.s < 7 ? 1.25 : c.s === 2 ? 1.25 : 1; C.bola(c.pele, l * 91, c.s >= 3 && c.s < 7 ? -10 : -3, -.004, .012 * k * 1.3, .032 * k, .023 * k, { n: 12, ry: 0 }); C.bola(escurece(c.pele, .8), l * 88, c.s >= 3 && c.s < 7 ? -10 : -3, .009 * k, .006, .018 * k, .012 * k, { n: 10, ry: 0 }); } };
// boca: "sorriso" (traço), "aberta" (meia-lua com língua ou dentes)
function desenhaBoca(c, C, modo, { dx = 0, cor = 0x8c3a34 } = {}) {
  if (c.s === 4) { if (modo === "aberta") C.oval(0xcf3f35, 0, -28, .0135, .009, { fora: .0025 }); return C.traco(0xb8352c, 0, -27, [[-.026, .009], [-.012, -.001], [.012, -.001], [.026, .009]], .007, { fora: .004 }); }
  if (c.s === 7) { const p = C.plano(0, -28), k = c.k, W = .0265, arco = (y, f) => [-1, -.5, 0, .5, 1].map((t) => p(t * W, y * (1 - t * t) + .007, f).toArray());
    if (modo === "sorriso") return k.tubo(cor, arco(-.011, .003), [.002, .0036, .002], { n: 7, passos: 4 });
    // sorriso aberto: a linha de cima desce de leve no meio, a de baixo é redonda; língua e dentes recortados por elas
    const [A, D, sobe, torto, linha] = modo === "dentes" ? [.0325, .025, .0068, .0022, 0x4a211c] : [.0215, .0195, .0042, 0, 0x7c2b2c], topo = (s) => sobe * s * s + torto * s, base = (s) => sobe + torto * s - D * (1 - Math.abs(s) ** 2.3) ** .62, el = -26.5;
    C.folha(0x651f22, 0, el, A, topo, base, .004); C.folha(0xe07a72, 0, el, A * .94, (s) => base(s * .94) + D * .46 * (1 - s * s) ** .5, (s) => base(s * .94) + .0006, .0048);
    if (modo === "dentes") C.folha(BRANCO, 0, el, A * .9, (s) => topo(s * .9), (s) => Math.max(topo(s * .9) - D * .36 * (1 - Math.abs(s) ** 4), base(s * .9) + .0008), .0054);
    const q = C.plano(0, el), fio = (y, larg, r, n = 13) => k.tubo(linha, Array.from({ length: n }, (_, i) => { const s = Math.sin((i / (n - 1) - .5) * Math.PI) * larg; return q(s * A, y(s), .0052).toArray(); }), [r * .7, r, r * .7], { n: 8, passos: 2 });
    fio(base, 1, .0011); fio((s) => topo(s) + (Math.abs(s) > 1 ? (Math.abs(s) - 1) * .012 : 0), 1.1, .0017); // o canto passa um pouco: é o que faz sorrir
    return; }
  if (c.s === 5) return C.traco(0xb04a44, 0, -25, [[-.034, .012], [-.018, -.005], [.018, -.005], [.034, .012]], .011, { fora: .006, ponta: .8 });
  const el = { 1: -27, 2: -28, 3: -26, 6: -24 }[c.s], w = { 1: .024, 2: .031, 3: .036, 6: .034 }[c.s], g = { 1: .0055, 2: .008, 3: .0095, 6: .009 }[c.s];
  if (modo === "sorriso") C.traco(cor, 0, el, [[-w, .006], [-w * .5, -.003], [w * .5, -.003], [w + dx, .007 + dx * .4]], g, { ponta: .6 });
  else { const h = w * 1.05; C.oval(0x7c2626, 0, el + 2, w, h, { corte: -1, n: 24, fora: .002 }); C.oval(c.pele, 0, el + 2, w * 1.25, h * .8, { fora: .0032, dy: h * .82, mat: "liso" }); if (modo === "dentes") C.oval(BRANCO, 0, el + 2, w * .8, h * .26, { fora: .0045, dy: -h * .13 }); C.oval(0xe58076, 0, el + 2, w * .55, h * .36, { fora: .0035, dy: -h * .66 }); }
}

// ---------- roupa ----------
const bolinhas = (q, u) => [Math.round(1) * u * 7, q.y * 7.5], xadrez = (q, u) => [u * 9, q.y * 9];

export function aoi(S) { // no 2, a pele de cada um varia em volta da do Mori-san
  const AZUL = 0x2f5d8c, CREME = 0xf2ecdc, VERM = 0xd2453f, OURO = 0xe2b04a, CAB = S === 3 ? 0x3d2722 : 0x231714;
  const Q = S; S = corpoDo(S); return montar(Q, (c) => {
    c.tecidos({ [AZUL]: "seda", [CREME]: "brocado", [VERM]: "seda", [CAB]: "cabelo", [0x274f79]: "seda", [0x24486f]: "seda", [0x7a4a2c]: "madeira", [0xc99a5a]: "madeira", [BRANCO]: "algodao" }); const { k, E } = c, f = E.fundo;
    if (Q === 4) VESTES.aoi(c); else {
    c.vestir([[1.02, -E.quad / c.H + .06], [1.0, -.7 * E.quad / c.H], [.98, 0], [.93, .4], [1.02, .72], [.86, .93], [.5, 1.04]]);
    const chao = E.quad * .1;
    if (E.novo) {
      const h0 = (chao - E.quad) / c.H, dots = (dx) => (q) => [((Math.atan2(q.x, q.z / f) + Math.PI) / (2 * Math.PI)) * 7 + dx, q.y * 7.5], S = c.S, abre = (h) => tabela(h, [[h0, -20], [-.5, -27], [.3, -36]]), sobe = (g) => .05 * Math.exp(-(((g - abre(h0)) / 26) ** 2)); // a ponta da aba levanta um pouco e mostra a roupa de baixo
      c.vestir([[.9, h0], [.955, h0 * .72], [1.0, 0], [.94, .4], [1.02, .72], [.86, .93], [.5, 1.04]]);
      k.torno(0xf6dfe0, [[.001, chao - .006], [E.L * .87, chao - .006], [E.L * .885, chao + .05]], f, { n: 36, passos: 1 }); // a roupa de baixo, que aparece na barra
      k.torno(0xffffff, [[E.L * .8, chao + .016], [E.L * .9, chao + .01], ...c.p.slice(1), [.001, c.y(1.05)]], f, { n: 36, passos: 5, onda: c.onda, mat: "bolinhas", uv: (q, u) => [u * 7, q.y * 7.5] });
      // a aba da esquerda passa por cima da direita, com o forro na beirada
      k.grade(0xffffff, 18, 16, (u, v) => { const h1 = mistura(h0, .3, v), g = mistura(84, abre(h1), u), h = Math.max(h1, h0 + sobe(g)), p = Math.min(1, u * 6), q = S(g, h, u === 1 ? -.004 : .013 * p); return v === 0 ? [q[0] * .95, q[1] + .004, q[2] * .95] : q; }, { mat: "bolinhas", uv: dots(0) });
      const beira = []; for (let i = 0; i <= 7; i++) { const h = mistura(.28, h0 + .055, i / 7); beira.push(S(abre(h), h, .009)); } for (const g of [-14, 0, 12, 24, 36, 48, 62]) beira.push(S(g, h0 + sobe(g) + .004, .009)); k.tubo(VERM, beira, [.0055, .0062, .005], { n: 8, passos: 2 });
      k.torno(0xffffff, [[E.L * .94, c.y(.1)], [E.L * 1.055, c.y(.115)], [E.L * 1.06, c.y(.17)], [E.L * 1.0, c.y(.26)]], f, { n: 36, mat: "bolinhas", uv: (q, u) => [u * 7 + .6, q.y * 7.5] }); // o pano dobrado embaixo do obi
    } else {
    k.torno(0xffffff, [[.001, chao], [E.L * (S === 3 ? 1.22 : .98), chao], [E.L * (S === 3 ? 1.24 : 1.02), chao + .02], [E.L * (S === 3 ? 1.16 : 1.03), E.quad * .6], [E.L * 1.0, E.quad], [E.L * .93, c.y(.4)], [E.L * 1.0, c.y(.72)], [E.L * .84, c.y(.93)], [E.pesc * 1.25, c.y(1.03)], [.001, c.y(1.05)]], f, { n: 32, passos: E.novo ? 5 : 3, onda: c.onda, mat: "bolinhas", uv: bolinhas });
    k.torno(0x274f79, [[E.L * (S === 3 ? 1.24 : 1.0), chao - .004], [E.L * (S === 3 ? 1.27 : 1.04), chao + .012], [E.L * (S === 3 ? 1.25 : 1.04), chao + .03]], f, { n: 32 }); // barra
    if (E.novo) k.tira(0x24486f, [[-.02, c.y(.2)], [-.052, E.quad * .62], [-.075, chao + .015]], .02, (x, y) => c.z(x, y), .009);
    }
    // obi, com o cordão e o broche
    const [o0, o1] = S === 3 ? [.2, .62] : [.24, .6]; k.torno(CREME, [[E.L * .9, c.y(o0)], [E.L * 1.05, c.y(o0) + .008], [E.L * 1.04, c.y((o0 + o1) / 2)], [E.L * 1.08, c.y(o1) - .008], [E.L * .92, c.y(o1)]], f * 1.03, { n: 32 });
    const om = c.y((o0 + o1) / 2); k.torno(VERM, [[E.L * 1.02, om - .013], [E.L * 1.085, om], [E.L * 1.02, om + .013]], f * 1.04, { n: 32 }); k.bola(OURO, 0, om, E.L * 1.09 * f * 1.04, .021, .019, .012, { n: 12 });
    // gola em V, a de dentro branca
    if (E.novo) { k.mudo = true; k.grade(PELE[Q], 14, 18, (u, v) => { const h = mistura(.79, 1.045, v), a = tabela(h, [[.79, 3], [.87, 12], [.97, 28], [1.06, 46]]); return c.S(mistura(-a, a, u), h, .008 + .013 * Math.exp(-(((h - 1) / .035) ** 2))); }); k.mudo = false; } // o colo, no decote
    if (E.novo) for (const [cor, larg, fora, dg, dh] of [[BRANCO, .036, .011, 0, 0], [0x274f79, .034, .023, 9, -.012]]) for (const l of [-1, 1]) { // colarinho: dá a volta na nuca, cruza no peito e entra no obi
      const L = ([x, y, z]) => [l * x, y, z], R = E.pesc * 1.18 + fora, T = l > 0 ? .006 : 0; k.correia(cor, [[[0, c.y(1.09 + dh), -R - .012], [0, .5, -1]], [[R * .82, c.y(1.085 + dh), -R * .6], [.8, .6, -.6]], [[R * 1.12, c.y(1.05 + dh), .004], [1, .8, .3]], [c.S(dg * .6 + 30, .97, fora + T), [.4, .4, 1]], [c.S(dg + 14, .87, fora + T), [.25, .15, 1]], [c.S(dg + 2, .77, fora + T), [.05, .1, 1]], [c.S(dg - (dg ? 9 : 2), dg ? .53 : .67, fora + T), [-.1, 0, 1]]].map(([p, n]) => [L(p), L(n)]), larg, .008, { passos: 4 }); }
    const z = (x, y) => c.z(x, y) + .004, yo = c.y(o1), yt = c.y(1.0), px = E.pesc * 1.02; if (!E.novo) for (const [l, d] of [[-1, 0], [1, .007]]) { k.tira(BRANCO, [[l * px * .8, yt + .005], [l * px * .45, (yt * .55 + yo * .45)], [-l * .012, yo + .01]], .04, z, .008 + d); k.tira(0x24486f, [[l * (px + .018), yt], [l * (px * .7 + .014), (yt * .55 + yo * .45)], [-l * .006, yo]], .032, z, .016 + d); }
    // laço enorme nas costas: aparece dos dois lados de quem olha de frente
    const yl = c.y(.66), zl = -E.L * f - .055, w = S === 3 ? .285 : S === 2 ? .3 : .25, h = S === 3 ? .125 : .13;
    for (const l of [-1, 1]) {
      k.em(l * .012, yl, zl, 0, l * .25, l * .22, () => k.chapa(VERM, (u, v) => { const a = mistura(.32, 1.12, Math.sin(v * Math.PI * .62)) * Math.sqrt(1 - .72 * Math.max(0, (v - .55) / .45) ** 2.4); return new THREE.Vector3(l * v * w, (u - .5) * 2 * h * a, -.02 * Math.sin(v * Math.PI)); }, .036, { nu: 9, nv: 9 }));
      k.em(l * .05, yl - .02, zl - .01, 0, 0, l * .28, () => k.chapa(escurece(VERM, .84), (u, v) => new THREE.Vector3((u - .5) * mistura(.07, .13, v), -v * w * 1.15, 0), .014, { nu: 6, nv: 6 }));
      k.em(l * .012, yl, zl + .032, 0, l * .25, l * .22, () => k.chapa(escurece(VERM, .72), (u, v) => new THREE.Vector3(l * mistura(.05, w * .72, v), (u - .5) * mistura(.03, .012, v), .006), .006, { nu: 4, nv: 4 }));
    }
    k.bola(escurece(VERM, .9), 0, yl, zl + .01, .05, .056, .05, { n: 14, e: 2.6 });
    // mangas compridas: uma mão acena, a outra segura o leque
    const A = c.braco(-1, E.novo ? [.4, -.44, .12] : [.36, -.52, .16], E.novo ? [.58, .08, .34] : [.5, .14, .36], c.tex ? 0xffffff : AZUL, { grosso: 1.12, boca: E.novo ? .82 : 1.1, mat: c.tex ? "bolinhas" : undefined }), B = c.braco(1, [.3, -.6, .04], [.16, -.56, .6], c.tex ? 0xffffff : AZUL, { grosso: 1.12, boca: E.novo ? .82 : 1.1, mat: c.tex ? "bolinhas" : undefined });
    if (E.novo) for (const [q, cai] of [[A, .25], [B, .24]]) { // manga larga: envolve o antebraço e cai reta, com a boca aberta e o forro vermelho
      const e = new THREE.Vector3(...q.e), m = new THREE.Vector3(...q.m), eixo = m.clone().sub(e), T = eixo.clone().setY(0).normalize(), N = new THREE.Vector3(0, 1, 0).cross(T), r = E.rb * 1.26, X = eixo.clone().normalize(), U = N.clone().cross(eixo).normalize(), C = (t) => e.clone().addScaledVector(eixo, mistura(-.12, 1.04, t));
      const anel = (t, w, k1, k2) => { const o = C(t), s = Math.sin(w), d = s > 0 ? r * s * k1 : -cai * Math.abs(s) ** .55 * k1 * (1 - .1 * (2 * t - 1) ** 4), n = Math.cos(w) * r * (s < 0 ? mistura(1, .66, Math.abs(s)) : 1) * (1 + .05 * Math.sin(t * 9 + s * 3) * (s < 0)) * k2; return s > 0 ? o.addScaledVector(N, n).addScaledVector(U, d * Math.sign(U.y)) : o.addScaledVector(N, n).add(new THREE.Vector3(0, d, 0)); }, K = 9, meio = C(.5).add(new THREE.Vector3(0, -cai * .4, 0)).toArray();
      k.grade(0xffffff, 18, K + 1, (u, v) => { const j = Math.round(v * (K + 1)), t = Math.max(0, (j - 1) / K); return anel(t, u * 2 * Math.PI, j === 0 ? .1 : 1, j === 0 ? .05 : 1).toArray(); }, { fecha: true, centro: meio, mat: "bolinhas", uv: (p) => [(p.x * (T.x + N.x * .7) + p.z * (T.z + N.z * .7)) * 7, p.y * 7.5] });
      k.mudo = true; k.grade(VERM, 18, 2, (u, v) => { const w = u * 2 * Math.PI, p = anel(1, w, v === 1 ? .04 : v === .5 ? .9 : 1, v === 1 ? .04 : v === .5 ? .8 : 1); return p.addScaledVector(X, v === 0 ? 0 : -.045).toArray(); }, { fecha: true, centro: C(1).addScaledVector(X, -.3).toArray() }); k.mudo = false;
    }
    else for (const [q, cai] of [[A, S === 3 ? .19 : .3], [B, S === 3 ? .17 : .3]]) { const e = new THREE.Vector3(...q.e), m = new THREE.Vector3(...q.m), eixo = m.clone().sub(e), lado = eixo.clone().cross(new THREE.Vector3(0, 1, 0)).normalize();
      const o = e.clone().addScaledVector(eixo, -.05), M = new THREE.Matrix4().makeBasis(eixo.clone().setY(0).normalize(), new THREE.Vector3(0, 1, 0), lado).setPosition(o), H = Math.hypot(eixo.x, eixo.z) * 1.1, sobe = eixo.y * (E.novo ? .8 : 1.05), W = Math.max(H, .14);
      k.dentro(M, () => { k.chapa(0xffffff, (u, v) => new THREE.Vector3(u * W, mistura(u * sobe * (H < .12 ? .8 : 1) + E.rb * .6, -cai + Math.abs(u - .5) ** 3 * .1, v), 0), E.rb * .62, { nu: 9, nv: 8, mat: "bolinhas", uv: (p) => [(p.x + p.z) * 6, p.y * 7.5] }); }); }
    let cabo = null; if (E.novo) { c.maoNova(A, [A.d.x * .4 - .05, 1, .08], [.25, 0, 1], "aberta"); cabo = c.maoNova(B, [-.35, .12, 1], [-1, .1, -.1], "segura", .0075).p; } else { c.mao(A, { giro: -1.2 }); c.mao(B, { fecha: true, giro: .5 }); }
    // leque redondo
    const [mx, my, mz] = B.m, R = S === 3 ? .088 : .092; k.em(...(cabo ? [cabo.x, cabo.y + .02, cabo.z] : [mx - .01, my + .015, mz + .035]), .05, -.2, -.1, () => { k.tubo(0xc99a5a, [[0, -.05, 0], [0, .16, 0]], [.0075, .0075], { n: 7, reta: true }); k.bola(BRANCO, 0, .165, 0, R, R * .94, .007, { n: 26 }); k.bola(VERM, 0, .165, .005, R * .5, R * .5, .0055, { n: 20 }); k.tubo(0xc99a5a, [[0, .09, .003], [0, .1, .003]], [.011, .011], { n: 7, reta: true }); });
    // tabi e sandália
    for (const l of [-1, 1]) { const x = l * E.L * .42; k.bola(BRANCO, x, Q === 6 ? .036 : .052, .055 * E.pe, .045 * E.pe, Q === 6 ? .024 : .04, .085 * E.pe, { n: 14 }); k.bola(0x7a4a2c, x, .016, .06 * E.pe, .052 * E.pe, .017, .1 * E.pe, { n: 14, e: 3.4 }); k.tubo(VERM, [[x - .035, .07, .06], [x, .088, .105 * E.pe], [x + .035, .07, .06]], [.008, .008], { n: 6 }); }
    if (S < 3) c.pescoco(); }
    c.cabeca(-.02, .06, -.09, (C) => {
      C.pele(c.pele); orelhas(c, C); olhos(c, C, ["aberto", "aberto"], { cilios: true }); sobrancelhas(c, C, 0x3a2620, { sobe: 1 }); bochechas(c, C); nariz(c, C, .85); boca(c, C, "aberta");
      const g = E.cab.a / .15, e = S === 3 ? -4 : 0; // casco repartido de lado, franja e duas mechas na frente das orelhas
      C.casca(CAB, (az) => tabela(Math.abs(az), [[0, 46], [35, 38], [58, 20], [76, 2 + e], [92, -4 + e], [104, -14], [130, -40], [180, -46]]), (az, t) => (.016 + .011 * Math.sin(t * Math.PI)) * g + (S === 1 ? .0014 * Math.cos(az * .42) : 0));
      const fr = S === 3 ? 13 : 17; for (const [a0, a1, ef, r] of [[14, -14, fr + 3, 1], [14, -34, fr, 1.1], [16, -56, Q === 4 ? 30 : fr - 6, 1.05], [16, 34, fr + 3, 1.1], [18, 58, fr - 5, 1]]) C.mecha(CAB, [[a0, 66, .012], [mistura(a0, a1, .55), 46, .021 * g], [a1, ef, .008]], [.03 * g, .036 * g * r, .011 * g], { chato: .42 });
      for (const l of [-1, 1]) C.mecha(CAB, [[l * (Q === 4 ? 52 : 64), Q === 4 ? 46 : 26, .012], [l * 72, 2, .014 * g], [l * 68, S === 3 ? -26 : -30, .012]], [.024 * g, .021 * g, .007 * g], { chato: .5 });
      const y = E.cab.b + .035 * g, R = .068 * g * (S === 3 ? .92 : 1); k.bola(CAB, 0, y, -.045 * g, R, R * .88, R, { n: 20 }); k.bola(escurece(CAB, 1.5), 0, y + R * .45, -.045 * g, R * .72, R * .6, R * .72, { n: 18 }); k.torno(VERM, [[R * .66, y - R * .72], [R * .92, y - R * .6], [R * .7, y - R * .45]], 1, { n: 20 });
      // flor grande e o enfeite que pende
      const F = C.em(C.dir(62, 38), .035 * g), r = .03 * g; k.em(F.x, F.y, F.z, -.5, 1.05, 0, () => { for (let i = 0; i < 5; i++) { const a = i * 72 * G; k.bola(0xf6a9b8, Math.sin(a) * r, Math.cos(a) * r, 0, r * .82, r * .82, r * .38, { n: 14 }); } k.bola(OURO, 0, 0, r * .34, r * .42, r * .42, r * .3, { n: 12 }); });
      for (let i = 0; i < 3; i++) k.bola([0xf6a9b8, BRANCO, 0xf6a9b8][i], F.x + .014 * g, F.y - (.055 + i * .026) * g, F.z + .008, .0115 * g, .0115 * g, .0115 * g, { n: 10 });
    });
  }, 0xe8b793);
}

export function okada(S) {
  const MARR = 0x6b4a33, CALCA = 0x4a4640, GRIS = 0xe3dfd6, VINHO = 0xa33b35;
  const Q = S; S = corpoDo(S); return montar(Q, (c) => {
    c.tecidos({ [CALCA]: "la", [MARR]: "feltro", [GRIS]: "cabelo", [VINHO]: "seda", [BRANCO]: "algodao", [0x5a3622]: "couro", [0x7a4a2a]: "madeira" }); const { k, E } = c, f = E.fundo;
    if (Q === 4) VESTES.okada(c); else {
    const w = S === 1 ? 1.02 : 1.0; c.vestir([[.9 * w, 0], [1.06 * w, .2], [1.06 * w, .5], [1.0, .75], [.84, .93], [.5, 1.04]]);
    k.torno(0xffffff, [[.001, c.y(-.03)], ...c.p, [.001, c.y(1.06)]], f, { n: 32, passos: E.novo ? 5 : 3, onda: c.onda, mat: "xadrez", uv: xadrez });
    // calça de cintura alta e suspensórios
    if (E.novo) {
      const top = .25, S = c.S, claro = escurece(CALCA, 1.22), osso = 0xe8dcc0; c.calca(CALCA, c.y(top - .02), 1.12, { vinco: .07 });
      k.torno(CALCA, [[E.L * 1.02, c.y(top - .1)], [E.L * 1.108, c.y(top - .085)], [E.L * 1.138, c.y(top - .03)], [E.L * 1.13, c.y(top)], [E.L * 1.02, c.y(top) - .002]], f, { n: 40, passos: 1, onda: c.onda }); // cós
      const Z = (x, y) => { const h = (y - E.quad) / c.H; return E.L * mistura(1.03, 1.135, Math.min(1, Math.max(0, h / .16))) * f * Math.sqrt(Math.max(.01, 1 - (x / (E.L * 1.1)) ** 2)) + .004; };
      k.tubo(escurece(CALCA, .6), [[0, c.y(top - .09), Z(0, c.y(top - .09))], [.004, E.quad + .01, Z(0, E.quad + .01) - .002], [0, E.quad - .035, Z(0, E.quad) - .018]], [.0032, .0032], { n: 6 }); k.bola(osso, 0, c.y(top - .043), E.L * 1.145 * f * 1.045, .011, .011, .006, { n: 12 });
      for (const l of [-1, 1]) k.tubo(claro, [[l * .118, c.y(top - .1), Z(.118, c.y(top - .1)) + .002], [l * .142, E.quad + .012, Z(.142, E.quad + .012) + .002]], [.0045, .0045], { n: 7 }); // bolso
      for (const l of [-1, 1]) { const L = ([x, y, z]) => [l * x, y, z], y = E.omb.y; // sobe pela frente, passa no ombro e cruza nas costas
        k.correia(VINHO, [[S(33, top + .1, .01), [.5, 0, 1]], [S(33, .45, .01), [.5, 0, 1]], [S(33, .65, .01), [.45, .1, 1]], [S(32, .84, .01), [.35, .3, 1]], [[.106, y + .045, .066], [0, .8, 1]], [[.11, y + .078, 0], [0, 1, 0]], [[.1, y + .05, -.075], [0, .8, -1]], [S(152, .82, .008), [.4, .2, -1]], [S(170, .62, .009), [.1, 0, -1]], [S(184, .52, l > 0 ? .008 : .013), [0, 0, -1]], [S(203, top + .1, .01), [-.4, 0, -1]]].map(([p, n]) => [L(p), L(n)]), .029, .008, { passos: 3 });
        for (const [g, n] of [[33, [.5, 0, 1]], [204, [-.4, 0, -1]]]) { k.correia(0x5a3622, [[L(S(g, top + .1, .012)), L(n)], [L(S(g, top + .03, .013)), L(n)], [L(S(g, top - .05, .021)), L(n)]], .024, .007, { passos: 2 }); k.bola(0xd9b25a, ...L(S(g, top + .1, .015)), .018, .008, .007, { n: 10, e: 5, ry: l * g * G }); k.bola(0xd9b25a, ...L(S(g, top - .04, .026)), .0075, .0075, .005, { n: 10, ry: l * g * G }); }
        k.tubo(CALCA, [[l * .088, .1, 0], [l * .088, .055, 0]], [.083, .085], { n: 18, reta: true, oco: true, chato: 1.1, lado: [1, 0, 0] }); // barra dobrada
        c.pe(l, l * .088, 0x5a3622, 0x2b1b14); }
    } else {
    k.torno(CALCA, [[.001, E.quad - (S === 3 ? .1 : .085)], [E.L * .78, E.quad - .06], [E.L * 1.03, E.quad + .02], [E.L * 1.13, c.y(.13)], [E.L * 1.16, c.y(.24)], [E.L * 1.1, c.y(.262)]], f * 1.01, { n: 32 });
    for (const l of [-1, 1]) for (const costas of [1, -1]) { k.tira(VINHO, [[l * c.x(.42), c.y(1.0)], [l * c.x(.55), c.y(.7)], [l * c.x(.5), c.y(.28)]], .03, (x, y) => c.z(x, y), .011, { costas }); if (costas > 0) k.bola(0xd9b25a, l * c.x(.5), c.y(.225), c.z(c.x(.5), c.y(.225)) + .02, .014, .014, .007, { n: 9 }); }
    }
    // colarinho e gravata-borboleta
    const zg = (x, y) => c.z(x, y); for (const l of [-1, 1]) k.em(l * E.pesc * .72, c.y(1.0), E.pesc * .95, -.55, l * .4, l * .5, () => k.chapa(BRANCO, (u, v) => new THREE.Vector3((u - .5) * mistura(.062, .03, v), .015 - v * .062, 0), .006, { nu: 5, nv: 4 }));
    const yb = c.y(.955), zb = Math.max(zg(0, yb), E.pesc) + (S === 3 ? .03 : .022), gb = S === 1 ? 1 : 1.25; for (const l of [-1, 1]) k.em(0, yb, zb, 0, l * .25, 0, () => k.chapa(VINHO, (u, v) => new THREE.Vector3(l * v * .058 * gb, (u - .5) * mistura(.02, .062, Math.sin(v * 1.9)) * gb, 0), .013, { nu: 6, nv: 5 })); k.bola(escurece(VINHO, .8), 0, yb, zb + .006, .014 * gb, .016 * gb, .013, { n: 10 });
    if (!E.novo) for (const l of [-1, 1]) { const x = c.perna(l, CALCA, { barra: 1.12 }); c.pe(l, x, 0x5a3622, 0x2b1b14); }
    // uma mão na bengala, a outra na barriga
    const A = c.braco(-1, [.36, -.52, .02], [.42, -.72, .5], 0xffffff, { grosso: 1.08, mat: c.tex ? "xadrez" : undefined }), B = c.braco(1, [.4, -.52, .02], E.novo ? [.1, -.7, .44] : [-.02, -.72, .62], 0xffffff, { grosso: 1.08, mat: c.tex ? "xadrez" : undefined });
    for (const q of [A, B]) { const m = new THREE.Vector3(...q.m), a = m.clone().addScaledVector(q.d, -.012), b = m.clone().addScaledVector(q.d, .014); k.tubo(BRANCO, [a.toArray(), b.toArray()], [E.rb * 1.12, E.rb * 1.1], { n: 14, reta: true, oco: E.novo }); }
    let cabo = null; if (E.novo) { cabo = c.maoNova(A, [.1, -.1, 1], [1, 0, .05], "segura", .0135).p; c.maoNova(B, [-1, -.12, -.02], [-.1, 0, -1], "solta"); } else { c.mao(A, { fecha: true, giro: .4 }); c.mao(B, { giro: .6 }); }
    const [bx, by, bz] = A.m, X = cabo ? cabo.x : bx, Z = cabo ? cabo.z : bz + E.mao * .9, top = cabo ? cabo.y + .035 : by - E.mao * .2; k.tubo(0x7a4a2a, [[X, .01, Z + .03], [X, top, Z], [X, top + .045, Z + .012], [X, top + .062, Z + .05], [X, top + .035, Z + .082]], [.0125, .0125, .0145, .0145, .0135], { n: 9, passos: 6 }); k.tubo(0x2b1b14, [[X, .003, Z + .03], [X, .04, Z + .029]], [.017, .015], { n: 8, reta: true });
    if (S < 3) c.pescoco(); }
    c.cabeca(.02, -.06, .05, (C) => {
      const g = E.cab.a / .15, t = S === 3 ? .8 : 1; C.pele(c.pele); orelhas(c, C); olhos(c, C, ["sorri", "sorri"]); bochechas(c, C); nariz(c, C, 1.45); sobrancelhas(c, C, GRIS, { grossa: 1.7, sobe: S === 3 ? 0 : -1.5 });
      if (c.tex) { const R = escurece(c.pele, .74); for (const l of [-1, 1]) { for (const d of [0, 1, 2]) C.traco(R, l * 33, 3 - d * 3.4, [[l * -.002, 0], [l * .01, .003 - d * .003]], .0028, { fora: .0022 }); C.traco(R, l * 20, -6, [[-.014, .002], [0, -.003], [.014, .001]], .0026, { fora: .0022 }); } }
      // cabelo grisalho dos lados, bigodão caído e cavanhaque
      C.casca(GRIS, (az) => tabela(Math.abs(az), [[0, 60], [55, 48], [72, 14], [88, 6], [102, -16], [135, -34], [180, -38]]), (az, u) => (.01 + .016 * Math.sin(u * Math.PI)) * g);
      for (const l of [-1, 1]) for (const [az, el, r] of [[80, 12, .8], [98, 14, 1], [112, 0, 1.1], [128, -14, 1.1]]) C.bola(GRIS, l * az, el, .012 * g, .03 * g * r, .034 * g * r, .03 * g * r, { n: 12 });
      const el = S === 3 ? -24 : -20; for (const l of [-1, 1]) C.mecha(GRIS, [[l * 1, el, .011 * g], [l * 13 * t, el - 2.5, .015 * g], [l * 25 * t, el - 12, .009 * g]], [.012 * g * t, .0165 * g * t, .005 * g], { chato: .72, n: 11 });
      if (S !== 3) C.traco(0x8c3a34, 0, -31.5, [[-.013 * g, .003], [0, 0], [.013 * g, .003]], .006 * g); C.mecha(GRIS, [[0, S === 3 ? -41 : -44, .004], [0, -54, .015 * g], [0, S === 3 ? -61 : -66, .021 * g]], [.017 * g * t, .024 * g * t, .008 * g], { chato: .8, n: 11 });
      // chapéu de feltro
      const a = E.cab.a, y0 = E.cab.b * (S === 3 ? .56 : .5), q = E.cab.c / a * 1.03, base = a * (Q === 6 ? 1.13 : S === 3 ? 1.0 : 1.02); k.em(0, 0, 0, -.1, 0, .03, () => {
        k.torno(MARR, [[base * .9, y0 - .008], [base * 1.3, y0 - .004], [base * 1.52, y0 + .012], [base * 1.54, y0 + .022], [base * 1.3, y0 + .008], [base * .95, y0 + .01]], q, { n: 36, onda: (w, y) => 1 });
        k.torno(MARR, [[base * .985, y0], [base * .97, y0 + a * .3], [base * .86, y0 + a * .66], [base * .6, y0 + a * .78], [.001, y0 + a * .7]], q, { n: 32 }); k.torno(0x2e211b, [[base * .97, y0 + .008], [base * 1.012, y0 + .014], [base * 1.0, y0 + a * .24], [base * .95, y0 + a * .26]], q, { n: 32 });
        const zf = base * q; k.em(base * (Q === 6 ? .84 : .72), y0 + a * .3, zf * (Q === 6 ? .92 : .72), 0, .78, -.35, () => k.chapa(0xc8553a, (u, v) => new THREE.Vector3((u - .5) * a * .2 * Math.sin((.12 + v * .88) * Math.PI), v * a * .62, 0), .006, { nu: 5, nv: 7 })); // peninha
      });
    });
  });
}

export function kenta(S) {
  const AMAR = 0xe8a92e, JEANS = 0x33466b, CAB = S === 3 ? 0x5e3c2c : 0x3b2418, VERDE = 0x3f7f78;
  const Q = S; S = corpoDo(S); return montar(Q, (c) => {
    c.tecidos({ [AMAR]: "moletom", [JEANS]: "jeans", [0x6f86ad]: "jeans", [CAB]: "cabelo", [VERDE]: "lona", [0xd2453f]: "lona" }); const { k, E } = c, f = E.fundo, esc = escurece(AMAR, .74);
    if (Q === 4) VESTES.kenta(c); else {
    c.vestir([[1.04, -.03], [1.09, .06], [1.14, .16], [1.1, .45], [1.04, .75], [.88, .93], [.5, 1.04]]);
    k.torno(AMAR, [[.001, c.y(-.03)], ...c.p, [.001, c.y(1.06)]], f, { n: 32, passos: E.novo ? 5 : 3, onda: c.onda }); k.torno(esc, [[E.L * .9, c.y(-.09)], [E.L * (c.tex ? 1.07 : 1.02), c.y(-.08)], [E.L * (c.tex ? 1.125 : 1.06), c.y(-.02)], [E.L * (c.tex ? 1.15 : 1.085), c.y(.045)], [E.L * 1.0, c.y(c.tex ? .075 : .06)]], f * 1.01, { mat: c.tex ? "ribana" : undefined, n: 32, onda: E.novo ? (a, y) => c.onda(a, y) * (1 + .014 * Math.cos(a * 16)) : S === 1 ? (a) => 1 + .012 * Math.cos(a * 32) : null });
    // bolso canguru, capuz e cordões
    const zf = (x, y) => c.z(x, y); if (E.novo) { // bolso canguru: estreito em cima, com as duas bocas na diagonal, preso na barra
      const Y0 = c.y(.44), Y1 = c.y(.05), meia = (v) => E.L * tabela(v, [[0, .4], [.5, .74], [1, .77]]); k.remendo(AMAR, Y0, Y1, meia, zf, .017);
      for (const l of [-1, 1]) { const b = [.02, .16, .32, .48].map((v) => { const x = l * meia(v), y = mistura(Y0, Y1, v); return [x, y, zf(x, y) + .012]; }); k.tubo(esc, b, [.0075, .0085, .0075], { n: 9, passos: 3 }); }
    } else k.tira(escurece(AMAR, .87), [[0, c.y(.4)], [0, c.y(.24)], [0, c.y(.1)]], E.L * 1.1, zf, .012);
    if (E.novo) { // capuz caído: uma peça só, que cruza na frente do pescoço, sobe em volta da nuca e cai em bolsa nas costas
      const P = E.pesc, ombro = c.y(1), GOLA = (a, v) => { const b = (1 - Math.cos(a)) / 2, q = Math.exp(-(((Math.PI - Math.abs(a)) / .95) ** 2)), fr = Math.exp(-((a / .5) ** 2)), ruga = .004 * Math.sin(a * 5 + v * 7) * b;
        const r = tabela(v, [[0, 1.02], [.2, 1.2], [.36, 1.42 + .22 * b], [.52, 1.85 + .5 * q], [.68, 2.3 + .75 * q], [.84, 2.62 + .72 * q], [1, 2.5 + .3 * q]]) * P + ruga + .03 * Math.exp(-((a / 1) ** 2)) * Math.min(1, v * 2), y = ombro + tabela(v, [[0, -.02], [.2, .02 + .012 * b], [.36, .036 + .03 * b], [.52, .03 + .026 * b], [.68, .012 - .014 * q], [.84, -.03 - .085 * q], [1, -.066 - .13 * q]]) - (.012 * Math.min(1, v * 3) + .024 * v) * fr;
        return [Math.sin(a) * r * 1.06, y, Math.cos(a) * r * (a > -1.57 && a < 1.57 ? 1.0 : 1.02) - .006]; };
      k.grade(AMAR, 36, 16, (u, v) => GOLA((u - .5) * 2 * Math.PI, v), { fecha: false, centro: [0, ombro - .06, 0] });
      k.grade(escurece(AMAR, .5), 24, 4, (u, v) => { const [x, y, z] = GOLA((u - .5) * 2 * Math.PI, .3), s = mistura(.98, .3, v); return [x * s, y - .012 - .02 * v, z * s]; }, { fecha: false, centro: [0, ombro - .5, 0] });
      const costura = []; for (let i = 0; i <= 8; i++) { const p = GOLA(Math.PI * .9999, mistura(.38, .97, i / 8)); costura.push([0, p[1] + .002, p[2] - .001]); } k.tubo(esc, costura, [.0035, .0035], { n: 5, passos: 2 }); // costura do meio
      for (const l of [-1, 1]) { // ilhós, cordão que pende solto sobre o peito, nó e ponteira
        const a = l * .3, o = GOLA(a, .78), B = (g, h, d) => c.S(l * g, h, d); k.bola(0xb9b4a8, o[0], o[1], o[2] + .003, .0105, .0105, .006, { n: 12 }); k.bola(0x4a4034, o[0], o[1], o[2] + .006, .0055, .0055, .004, { n: 8 });
        const F = l > 0 ? .57 : .62, pts = [[o[0], o[1], o[2] + .004], [o[0] + l * .002, o[1] - .014, o[2] + .013], B(15, .84, .016), B(16.5, .74, .011), B(14.5, F + .03, .01)]; k.tubo(BRANCO, pts, [.0058, .0058], { n: 8, passos: 4 }); const e = pts.at(-1); k.bola(BRANCO, e[0], e[1] - .002, e[2] + .002, .0105, .0095, .0095, { n: 10 }); k.tubo(BRANCO, [[e[0], e[1] - .008, e[2] + .001], [e[0] + l * .001, e[1] - .03, e[2] + .002]], [.0055, .0055], { n: 8, reta: true }); k.tubo(0xb9b4a8, [[e[0] + l * .001, e[1] - .028, e[2] + .002], [e[0] + l * .001, e[1] - .044, e[2] + .003]], [.0066, .0066], { n: 8, reta: true }); }
    } else {
    k.em(0, c.y(1.0), -.012, .2, 0, 0, () => { const R = E.pesc * 1.45, r = E.pesc * .62; k.tubo(AMAR, [0, 40, 80, 120, 160, 200, 240, 280, 320, 359].map((a) => [Math.sin(a * G) * R * 1.12, .006 - .012 * Math.cos(a * G), Math.cos(a * G) * R]), [r * .8, r, r * 1.2, r, r * .8], { n: 12, passos: 3 }); });
    k.bola(AMAR, 0, c.y(.9), -E.L * f * .82, E.L * .62, E.L * .5, E.L * .34, { n: 18 });
    }
    // mochila e alças
    if (E.novo) {
      const V2 = escurece(VERDE, .72), CRU = 0xd9c39a, zc = -E.L * f - .078, yc = c.y(.44), S = (g, h, fora) => { const a = Math.PI + g * G, y = c.y(h), r = c.raio(y) * c.onda(a, y) + fora; return [Math.sin(g * G) * r, y, Math.cos(g * G) * r * f]; };
      k.bola(VERDE, 0, yc, zc, .142, .19, .076, { n: 26, e: 4 }); k.bola(VERDE, 0, yc - .068, zc - .07, .108, .088, .036, { n: 22, e: 4 }); // corpo e bolso da frente
      k.tubo(CRU, [[-.125, yc - .02, zc - .062], [-.122, yc + .1, zc - .064], [-.07, yc + .152, zc - .06], [0, yc + .16, zc - .058], [.07, yc + .152, zc - .06], [.122, yc + .1, zc - .064], [.125, yc - .02, zc - .062]], [.0055, .0055], { n: 7, passos: 3 }); // zíper
      k.tubo(CRU, [[-.085, yc - .022, zc - .1], [0, yc - .018, zc - .104], [.085, yc - .022, zc - .1]], [.005, .005], { n: 7 }); k.bola(0xe2b04a, .07, yc - .038, zc - .106, .007, .016, .006, { n: 9 });
      k.bola(0x8a5a3a, 0, yc + .062, zc - .073, .032, .024, .008, { n: 14, e: 4 }); // etiqueta de couro
      k.tubo(V2, [[-.035, yc + .17, zc + .01], [-.028, yc + .215, zc], [.028, yc + .215, zc], [.035, yc + .17, zc + .01]], [.009, .009], { n: 8, passos: 3 }); // alça de mão
      for (const l of [-1, 1]) k.bola(V2, l * .143, yc - .1, zc + .005, .034, .07, .05, { n: 16, e: 3 }); k.tubo(0x9fc4d6, [[.15, yc - .035, zc + .005], [.15, yc + .04, zc + .005]], [.026, .026], { n: 14, reta: true }); k.tubo(BRANCO, [[.15, yc + .055, zc + .005], [.15, yc + .076, zc + .005]], [.019, .019], { n: 12, reta: true }); // garrafinha no bolso do lado
      for (const l of [-1, 1]) { const L = ([x, y, z]) => [l * x, y, z], y = E.omb.y; // a alça sai do alto da mochila, passa pelo ombro, desce pela frente e volta por baixo do braço
        const pe = [S(40, .5, .012), S(58, .33, .01), S(92, .25, .01), S(128, .22, .012), [.11, yc - .13, zc + .045]];
        k.correia(VERDE, [[[.075, yc + .12, zc + .035], [0, .3, -1]], [[.084, yc + .205, zc + .05], [0, .5, -1]], [[.106, y + .052, -.085], [0, 1, -.8]], [[.116, y + .082, 0], [0, 1, 0]], [[.116, y + .04, .072], [0, .7, 1]], [S(36, .8, .013), [.4, .1, 1]], [S(37, .64, .013), [.45, 0, 1]], [S(40, .48, .013), [.5, 0, 1]]].map(([p, n]) => [L(p), L(n)]), .044, .017, { passos: 3 });
        k.correia(V2, [[pe[0], [.5, 0, 1]], [pe[1], [.9, 0, .7]], [pe[2], [1, 0, 0]], [pe[3], [.8, 0, -.7]], [pe[4], [1, 0, -.4]]].map(([p, n]) => [L(p), L(n)]), .022, .007, { passos: 3 });
        const b = L(S(40, .475, .018)); k.bola(0x2a2b2f, ...b, .027, .012, .008, { n: 12, e: 5, ry: l * 40 * G }); }
    } else {
    k.bola(VERDE, 0, c.y(.52), -E.L * f - .055, E.L * .9, c.H * .5, .1, { n: 20, e: 3 }); k.bola(escurece(VERDE, .8), 0, c.y(.34), -E.L * f - .135, E.L * .6, c.H * .22, .045, { n: 16, e: 3 });
    for (const l of [-1, 1]) k.tira(VERDE, [[l * c.x(.52), c.y(.97)], [l * c.x(.66), c.y(.7)], [l * c.x(.8), c.y(.34)]], .042, zf, .015);
    }
    if (!E.novo) for (const l of [-1, 1]) { const x = l * E.pesc * .62, y = c.y(.84), z0 = Math.max(c.z(x, y), 0) + .016; k.tubo(BRANCO, [[x, c.y(.95), z0 + .012], [x * 1.1, y, z0 + .004], [x * 1.05, c.y(.68), c.z(x, c.y(.68)) + .01]], [.0065, .006], { n: 7 }); k.bola(0xd9d2c4, x * 1.05, c.y(.67), c.z(x, c.y(.67)) + .011, .0085, .014, .0085, { n: 8 }); }
    // fones no pescoço
    if (E.novo) { // arco por trás da nuca, apoiado no capuz; hastes de metal; conchas deitadas no peito, com a almofada virada para dentro
      const V = 0xd2453f, y = c.y(1) + .062, X = .098, Z = .072, arco = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((a) => { const s = a * G; return [Math.sin(s) * X, y + .012 * Math.cos(s) - .012, -Math.cos(s) * .098 - .004]; });
      k.tubo(V, arco, [.0085, .012, .012, .0085], { n: 10, passos: 2, mat: "couro" });
      for (const l of [-1, 1]) { const p = l < 0 ? arco[0] : arco.at(-1), m = [l * .07, c.y(.94), Z + .062]; k.tubo(0xb9b4a8, [p, [l * .068, y - .022, Z + .042], [m[0], m[1] + .034, m[2]]], [.0055, .0055], { n: 8, passos: 3 });
        k.em(...m, -.32, l * .42, l * .1, () => { k.bola(0x26272b, 0, 0, -.006, .037, .041, .019, { n: 20, e: 2.6 }); k.bola(V, 0, 0, .012, .034, .038, .014, { n: 20, e: 3, mat: "couro" }); k.bola(0xd9d5cb, 0, 0, .021, .022, .025, .0065, { n: 18, e: 3 }); k.bola(V, 0, 0, .025, .0165, .019, .0055, { n: 16, e: 3, mat: "couro" }); }); }
    } else if (S < 3) { const y = c.y(1.02) + .012, R = E.pesc * 1.95; for (const l of [-1, 1]) k.em(l * R * .72, y - .022, R * .82, .25, l * .55, l * .25, () => { k.bola(0xd2453f, 0, 0, 0, .037, .041, .02, { n: 16, mat: c.tex ? "couro" : undefined }); k.bola(0x2a2b2f, 0, 0, .014, .026, .03, .012, { n: 14 }); }); k.tubo(0xd2453f, [[-R * .85, y, R * .6], [-R * 1.05, y + .012, -R * .2], [0, y + .02, -R * 1.15], [R * 1.05, y + .012, -R * .2], [R * .85, y, R * .6]], [.011, .012, .011], { n: 8 }); }
    if (E.novo) { c.calca(JEANS, c.y(.03), .98); for (const l of [-1, 1]) { k.tubo(0x6f86ad, [[l * .088, .128, 0], [l * .088, .066, 0]], [.088, .088], { n: 18, reta: true, oco: true, chato: 1.1, lado: [1, 0, 0] }); k.tubo(0xc98a3a, [[l * .154, E.quad - .07, 0], [l * .1545, E.quad * .5, 0], [l * .154, .14, 0]], [.0025, .0025], { n: 5 }); } } else k.torno(JEANS, [[.001, E.quad - .09], [E.L * .78, E.quad - .06], [E.L * .92, E.quad - .01], [.001, E.quad + .01]], f, { n: 24 });
    for (const l of [-1, 1]) { const x = E.novo ? l * .088 : c.perna(l, JEANS, { barra: 1.02 }); if (!E.novo) k.tubo(0x6f86ad, [[x, .092, 0], [x, .118, 0]], [E.rp * .98, E.rp * .97], { n: 14, reta: true }); c.pe(l, x, 0xd2453f, BRANCO); k.bola(BRANCO, x + l * .016, .036 * E.pe, .1 * E.pe, .047 * E.pe, .03 * E.pe, .038 * E.pe, { n: 18, e: 2.4 }); for (const i of [0, 1]) k.tubo(BRANCO, [[x - .022, .083 * E.pe - i * .009, (.045 + i * .024) * E.pe], [x + .026, .083 * E.pe - i * .009, (.045 + i * .024) * E.pe]], [.006, .006], { n: 6, reta: true }); }
    const A = c.braco(-1, [.42, -.48, .2], [.5, .14, .42], AMAR, { grosso: 1.2, boca: .95 }), B = c.braco(1, [.46, -.46, -.04], E.novo ? [.1, -.42, .39] : [.02, -.5, .5], AMAR, { grosso: 1.2, boca: .95 });
    for (const q of [A, B]) { const m = new THREE.Vector3(...q.m), a = m.clone().addScaledVector(q.d, -.02), b = m.clone().addScaledVector(q.d, .012); k.tubo(esc, [a.toArray(), b.toArray()], (E.novo ? [E.rb * 1.4, E.rb * 1.16] : [E.rb * 1.16, E.rb * 1.02]), { n: 14, reta: true, oco: E.novo, mat: c.tex ? "ribana" : undefined }); }
    if (E.novo) { c.maoNova(A, [A.d.x * .3, 1, .06], [.12, 0, 1], "paz"); c.maoNova(B, [-.9, .38, -.06], [-.1, 0, -1], "alca"); } else { c.mao(A, { paz: true, giro: 0 }); c.mao(B, { fecha: true, giro: .4 }); }
    if (S < 3) c.pescoco(); }
    c.cabeca(-.03, .04, .1, (C) => {
      const g = E.cab.a / .15; C.pele(c.pele); orelhas(c, C); olhos(c, C, ["aberto", "sorri"]); sobrancelhas(c, C, CAB, { grossa: 1.35, sobe: E.novo ? 1 : 2 }); bochechas(c, C); nariz(c, C, 1); boca(c, C, "dentes");
      if (c.tex) for (const l of [-1, 1]) for (const [a, e] of [[27, -9], [32, -7.5], [37, -9], [29.5, -12], [35, -12.5]]) C.oval(escurece(c.pele, .68), l * a, e, .0031, .0028, { fora: .0068, n: 10 });
      // cabelo bagunçado: casco, franja em pontas e tufos no alto
      C.casca(CAB, (az) => tabela(Math.abs(az), [[0, 44], [40, 36], [62, 20], [80, 4], [96, -6], [120, -30], [180, -36]]), (az, t) => (.018 + .016 * Math.sin(t * Math.PI)) * g);
      const fr = S === 3 ? 13 : 20; for (const [a0, a1, ef, r] of [[-26, -52, fr - 5, 1], [-16, -31, fr - 1, 1.15], [-6, -11, fr + 2, 1.1], [6, 9, fr - 1, 1.15], [16, 30, fr + 3, 1.05], [28, 52, fr - 3, 1]]) C.mecha(CAB, [[a0, 68, .014], [mistura(a0, a1, .6), 46, .034 * g], [a1, ef, .008]], [.026 * g, .03 * g * r, .006 * g], { chato: .55 });
      for (const l of [-1, 1]) C.mecha(CAB, [[l * 68, 34, .014], [l * 78, 14, .02 * g], [l * 74, -8, .008]], [.026 * g, .022 * g, .006 * g], { chato: .5 });
      for (const [az, el, az2, el2, h] of [[-40, 62, -62, 52, .062], [30, 66, 58, 58, .06], [170, 78, 20, 88, .075], [-120, 60, -112, 44, .055], [120, 60, 112, 42, .058], [180, 45, 180, 26, .055], [150, 30, 146, 8, .045], [-150, 30, -146, 8, .045], [-10, 74, -34, 72, .06]]) C.mecha(CAB, [[az, el, .012 * g], [mistura(az, az2, .5), mistura(el, el2, .5), .036 * g], [az2, el2, h * g]], [.044 * g, .036 * g, .005 * g], { chato: .7 });
      if (S === 3) { const R = E.cab.a + .03; k.tubo(0xd2453f, [-88, -60, -30, 0, 30, 60, 88].map((a) => { const s = a * G; return [Math.sin(s) * (R + .012), -.03 + Math.cos(s) * (E.cab.b + .085), -.02]; }), [.015, .017, .015], { n: 10 }); for (const l of [-1, 1]) { k.bola(0xd2453f, l * (R + .008), -.035, -.015, .034, .066, .062, { n: 18 }); k.bola(BRANCO, l * (R + .034), -.035, -.015, .016, .036, .034, { n: 14 }); } }
    });
  }, 0xe0ac84);
}

// ---------- kokeshi: corpo de uma peça só, torneada e pintada; os braços são dois pinos ----------
const VESTES = { aoi: aoiKokeshi, okada: okadaKokeshi, kenta: kentaKokeshi };
const PERFIL = [[.001, 0], [.15, 0], [.168, .018], [.17, .06], [.158, .22], [.166, .4], [.172, .5], [.15, .59], [.1, .645], [.001, .66]];
function kokeshi(c, faixas) { // faixas: [cor, de, até, material?]: cada cor cobre um trecho do torno
  c.p = PERFIL.slice(1, -1); c.raio = (y) => tabela(y, c.p.map(([r, y]) => [y, r])); c.onda = E.novo ? (a, y) => { const p = a - Math.PI, h = (y - E.quad) / c.H; return 1 + .05 * Math.exp(-((p / .95) ** 2) - ((h - .66) / .2) ** 2) - .04 * Math.exp(-(((Math.PI - Math.abs(p)) / .7) ** 2) - ((h - .3) / .2) ** 2) + (h > 0 ? .034 * Math.sin(p * 4 + h * 17) * Math.exp(-(((h - .3) / .28) ** 2)) : .022 * Math.cos(p * 7) * Math.min(1, -h * .8)); } : null; const fr = (x, y, l) => c.onda ? c.onda(l < 0 ? Math.asin(Math.max(-1, Math.min(1, x / c.raio(y)))) : Math.PI + Math.asin(Math.max(-1, Math.min(1, x / c.raio(y)))), y) : 1; c.z = (x, y, l = 1) => fr(x, y, l) * Math.sqrt(Math.max(.0004, c.raio(y) ** 2 - x * x));
  for (const [cor, a, b, mat = "liso"] of faixas) { const l = []; for (let i = 0; i <= 14; i++) { const y = mistura(a, b, i / 14); l.push([y < .018 ? .15 + y : c.raio(y), y]); } if (a === 0) l.unshift([.001, 0]); if (b > .64) l.push([.001, .655]); c.k.torno(cor, l, 1, { n: 40, passos: 1, mat, uv: mat === "liso" ? undefined : mat === "bolinhas" ? (q, u) => [u * 8, q.y * 7.5] : (q, u) => [u * 9, q.y * 9] }); }
  for (const y of faixas.slice(1).map((f) => f[1])) c.k.torno(0x5a3a26, [[c.raio(y) - .002, y - .004], [c.raio(y) + .0015, y], [c.raio(y) - .002, y + .004]], 1, { n: 40, passos: 1 }); // o friso do torno
}
const pino = (c, l, ate, cor) => { const o = [l * .15, .545, .02], m = [l * ate[0], ate[1], ate[2]]; c.k.tubo(cor, [o, m], [.036, .033], { n: 14, reta: true }); c.k.bola(c.pele, ...m.map((v, i) => v + (v - o[i]) * .16), .041, .041, .041, { n: 16 }); return m; };
function aoiKokeshi(c) { const { k } = c, z = (x, y) => c.z(x, y); kokeshi(c, [[0x24486f, 0, .045], [0xffffff, .045, .3, "bolinhas"], [0xd2453f, .3, .45], [0x2f5d8c, .45, .66]]);
  k.torno(0xe2b04a, [[c.raio(.375), .364], [c.raio(.375) + .005, .375], [c.raio(.375), .386]], 1, { n: 40, passos: 1 }); for (const l of [-1, 1]) k.tira(0xfbf7ee, [[l * .075, .63], [l * .04, .54], [-l * .005, .455]], .034, z, .004 + (l > 0 ? .003 : 0));
  for (const [x, y, r] of [[-.07, .16, .026], [.055, .235, .02], [.08, .105, .022]]) for (let i = 0; i < 6; i++) { const a = i * 72 * G, X = x + (i < 5 ? Math.sin(a) * r * .8 : 0), Y = y + (i < 5 ? Math.cos(a) * r * .8 : 0), q = r * (i < 5 ? .52 : .36); k.bola(i < 5 ? 0xf6a9b8 : 0xe2b04a, X, Y, z(X, Y), q, q, i < 5 ? .004 : .007, { n: 12, ry: Math.asin(X / c.raio(Y)) }); }
  pino(c, -1, [.262, .67, .08], 0x2f5d8c); pino(c, 1, [.232, .42, .1], 0x2f5d8c); }
function okadaKokeshi(c) { const { k } = c, z = (x, y) => c.z(x, y); kokeshi(c, [[0x5a3622, 0, .05], [0x4a4640, .05, .28], [0xffffff, .28, .66, "xadrez"]]); k.tira(0x2b2521, [[0, .27], [0, .16], [0, .055]], .007, z, .003);
  for (const l of [-1, 1]) { k.tira(0xa33b35, [[l * .085, .62], [l * .1, .5], [l * .088, .285]], .024, z, .005); k.bola(0xa33b35, l * .034, .612, z(.034, .612) + .012, .034, .026, .014, { n: 14, rz: l * .15 }); } k.bola(0x7c2a26, 0, .612, z(0, .612) + .018, .013, .015, .012, { n: 12 });
  const m = pino(c, -1, [.236, .4, .12], 0xf4f1ea); pino(c, 1, [.232, .42, .1], 0xf4f1ea); const x = m[0] - .014, Z = m[2] + .05; k.tubo(0x7a4a2a, [[x, .008, Z], [x, .4, Z]], [.013, .013], { n: 10, reta: true }); k.bola(0x7a4a2a, x, .425, Z, .026, .026, .026, { n: 14 }); }
function kentaKokeshi(c) { const { k } = c, z = (x, y) => c.z(x, y); kokeshi(c, [[0xd2453f, 0, .055], [0x33466b, .055, .22], [0xb9841f, .22, .25], [0xe8a92e, .25, .66]]); k.tira(0x1f2c46, [[0, .21], [0, .13], [0, .06]], .007, z, .003); k.tira(0xcf9226, [[0, .39], [0, .33], [0, .275]], .15, z, .003);
  for (const l of [-1, 1]) { k.tira(0x3f7f78, [[l * .1, .61], [l * .122, .5], [l * .128, .37]], .028, z, .005); k.tira(0xfbf7ee, [[l * .032, .62], [l * .034, .55], [l * .033, .48]], .009, z, .007); } k.bola(0x3f7f78, 0, .42, -.185, .12, .14, .07, { n: 20, e: 2.6 });
  pino(c, -1, [.262, .67, .08], 0xe8a92e); pino(c, 1, [.232, .42, .1], 0xe8a92e); }
export const PESSOAS = { aoi, okada, kenta };
