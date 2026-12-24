// O corpo de cada pessoa do jogo: tipos, roupas, cabelos e o shader que dobra as juntas. Quem manda no movimento é gente.js.
//
// Cada tipo é uma malha só, repetida (InstancedMesh), em duas versões: de perto, com rosto e costuras, e de longe, com um terço das faces.
// As cores mudam de pessoa para pessoa sem malha nova: cada vértice diz de que é feito (TOM) e a pessoa traz a cor da roupa, da calça,
// do cabelo e da pele, mais uma estampa (ESTAMPAS), desenhada no shader.
import * as THREE from "three";
import { mergeGeometries, toCreasedNormals } from "./vendor/addons/utils/BufferGeometryUtils.js";

const PI = Math.PI;
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
export const matriz = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, "YXZ")), _s.set(sx, sy, sz));

// ---------- tipos ----------
export const PELE = [0xe3b190, 0xd8a27e, 0xf0c5a6, 0xeab996, 0xc98f68, 0x9a6544], CABELOS = [0x17110d, 0x120f0d, 0x241710, 0x2a1d14, 0x3a2616, 0x5a3a22, 0x8a5a34];
export const ESTAMPAS = { lisa: 0, listras: 1, xadrez: 2, riscas: 3, recorte: 4, desenho: 5, bolinhas: 6, faixa: 7 };
const VIVAS = [0x2f3b52, 0xd9d2c4, 0xa8473a, 0x5d7a5a, 0xe8e6e0, 0xd8a03c, 0x6d5a86, 0x8fb0c8, 0x25262b, 0x94502f, 0xc98a9a, 0x3f7f86, 0x7d8f3e], SOBRIAS = [0x20242c, 0x2c3a52, 0x47506a, 0x5b4a3a, 0x8a7a62, 0x6b6f76], CLARAS = [0xf2f0ea, 0xe8e6e0, 0xf0dfd2, 0xcfdcea, 0xe9d9e2];
const JEANS = [0x3b4a63, 0x2b3448, 0x5f7896, 0x23262e], CALCAS = [0x3b4a63, 0x23262e, 0x8a7a5f, 0x4a5a78, 0x4a4438, 0xc9bda4, 0x5d6a4a], GRISALHOS = [0xd8d5ce, 0xb9b4aa, 0x8f8b84];
const E = ESTAMPAS;
// op: o que o corpo tem (veja corpoDe). cores, calcas, cabelos, estampas: sorteados por pessoa. peso: quantos há de cada; passo: velocidade em relação à do caminho.
// como: de quem empresta as falas (papo.js)
export const TIPOS = {
  jovem: { op: { veste: "moletom", penteado: "ondulado", mochila: 0x2b3038 }, cores: VIVAS, calcas: JEANS, estampas: [0, 0, E.desenho, E.recorte], peso: 3 },
  moca: { op: { veste: "camisa", saia: true, penteado: "longo", bolsa: 0x8a5a3a }, cores: VIVAS, calcas: [0x1d2028, 0x5b4a3a, 0xa8876a, 0x2f3b52], estampas: [0, E.listras, E.bolinhas], peso: 3 },
  comum: { op: { veste: "jaqueta", penteado: "curto" }, cores: VIVAS, calcas: CALCAS, estampas: [0], peso: 3 },
  terno: { op: { veste: "terno", penteado: "risca", pasta: 0x3a2a20, oculos: true, sapato: 0x1a1512 }, cores: SOBRIAS, calcas: null, estampas: [0, 0, E.riscas], peso: 2, passo: 1.15 },
  mascara: { op: { veste: "camiseta", manga: "longa", penteado: "chanel", mascara: true, bolsa: 0xe0d8c8 }, cores: VIVAS, calcas: CALCAS, estampas: [E.listras, 0, E.recorte], peso: 2 },
  bone: { op: { veste: "camiseta", penteado: "raspado", bone: 0xa8382b, mochila: 0x5d6a4a }, cores: VIVAS, calcas: JEANS, estampas: [E.desenho, E.faixa, 0], peso: 2 },
  estudante: { op: { veste: "colegial", saia: true, penteado: "rabo", gravata: 0xb83a3a, mochila: 0x3a2a20, meia: 0x1b2030, sapato: 0x3a2018 }, cores: [0x2b3550, 0x2b3550, 0x4a3a34], calcas: [0x2b3550, 0x55627a], cabelos: CABELOS.slice(0, 4), estampas: [0], peso: 1 },
  aluno: { op: { veste: "farda", penteado: "curto", pasta: 0x2a2320, sapato: 0x1a1512 }, cores: [0x1c1e26], calcas: null, cabelos: CABELOS.slice(0, 4), estampas: [0], peso: 1, como: "estudante" },
  fotografo: { op: { veste: "colete", penteado: "raspado", camera: true, chapeu: 0xb9a57c, barba: true }, cores: [0x5d7a5a, 0x8a7a62, 0x47506a], calcas: [0x4a4438, 0x8a7a5f], estampas: [0], peso: 1, passo: .8 },
  senhora: { op: { veste: "cardigan", saia: true, penteado: "coque", idoso: true, oculos: true, bolsa: 0x6d2430 }, cores: [0x8a6a8a, 0xa8876a, 0x6a7f8a, 0x9a5a5a], calcas: [0x4a3f4a, 0x3a3f4a, 0x6a5a4a], cabelos: GRISALHOS, estampas: [0], peso: 1, passo: .7 },
  senhor: { op: { veste: "camisa", penteado: "calvo", idoso: true, chapeu: 0x5b4a3a, bigode: true }, cores: [...SOBRIAS, 0xcfdcea], calcas: [0x5b5346, 0x3a3a34], cabelos: GRISALHOS, estampas: [0, E.xadrez, E.riscas], peso: 1, passo: .7 },
  crianca: { op: { veste: "camiseta", penteado: "raspado", bone: 0xf0c83a, mochila: 0xb8342a, shorts: true }, cores: VIVAS, calcas: JEANS, estampas: [E.listras, E.desenho], peso: 0, alt: .68 }, // só acompanhada
  menina: { op: { veste: "vestido", saia: true, penteado: "chiquinhas" }, cores: [0xd8a03c, 0xc98a9a, 0x8fb0c8, 0xa8473a], calcas: null, estampas: [0, E.bolinhas], peso: 0, alt: .66, como: "crianca" },
  acolchoado: { op: { veste: "acolchoado", penteado: "raspado", gorro: true }, cores: VIVAS, calcas: CALCAS, estampas: [0], peso: 2, como: "jovem" },
  vestido: { op: { veste: "vestido", saia: true, penteado: "coque", bolsa: 0xd9c7a0 }, cores: [0xa8473a, 0x2f3b52, 0xe8e6e0, 0x5d7a5a, 0xc98a9a, 0xd8a03c], calcas: null, estampas: [E.bolinhas, 0, E.listras], peso: 2, como: "moca" },
  casaco: { op: { veste: "casaco", penteado: "chanel", bolsa: 0x3a2a20, sapato: 0x1a1512, meia: 0x23262e }, cores: [0xb08a5c, 0x6b6f76, 0x20242c, 0x7a2f3a, 0xd9d2c4], calcas: [0x23262e, 0x3a3f4a], estampas: [0], peso: 2, como: "moca" },
  fones: { op: { veste: "moletom", penteado: "chanel", curtoAtras: true, fones: 0xe8e6e0 }, cores: VIVAS, calcas: CALCAS, estampas: [E.recorte, 0, E.faixa], peso: 2, como: "jovem" },
  corrida: { op: { veste: "camiseta", penteado: "rabo", shorts: true, faixa: true }, cores: [0xd8403a, 0x2f9a8a, 0xe8e6e0, 0xf0c83a], calcas: [0x1d2028, 0x2f3b52], estampas: [E.faixa, E.recorte], peso: 1, passo: 1.75 },
  turista: { op: { veste: "camiseta", penteado: "ondulado", balde: 0xd9c7a0, camera: true, escuros: true, shorts: true }, cores: [0x2f7f8a, 0xc9573f, 0x3f6fa8, 0xe0a83a], calcas: [0xc9bda4, 0x8a7a5f], estampas: [E.bolinhas, E.listras, E.xadrez], peles: PELE, cabelos: CABELOS, peso: 1, passo: .8 },
  executiva: { op: { veste: "terno", penteado: "rabo", pasta: 0x5a2f2a, sapato: 0x1a1512, blusa: true }, cores: [0x20242c, 0x6b6f76, 0xb9a98c, 0x7a2f3a], calcas: null, estampas: [0], peso: 1, passo: 1.1, como: "terno" },
  barba: { op: { veste: "camisa", penteado: "topete", barba: true, bigode: true }, cores: VIVAS, calcas: JEANS, estampas: [E.xadrez, E.xadrez, E.riscas, 0], peso: 2, como: "comum" },
  // O Victor, de quem é a ideia do jogo. Não entra no sorteio: aparece num lugar por dia (visitaDe, em papo.js)
  victor: { op: { veste: "jaqueta", fora: 0xb5793a, gola: 0x1b1a1c, penteado: "topete", barba: "rala", bigode: true, camera: "a1", sapato: 0x4a3020 }, cores: [0xb3261f], acento: 0x17151a, calcas: [0x1f2633], cabelos: [0x3b2718], peles: [0xebbf9f], estampas: [E.xadrez], peso: 0, como: "fotografo", largo: 1.07, com: "tuanny" },
  // A Tuanny, que viaja com ele: espera na porta das lojas de câmera e sai nas fotos de todo lugar. com: quem vem junto
  tuanny: { op: { veste: "camiseta", manga: "longa", trico: true, penteado: "cachos", oculos: 0x6b3218, sorriso: true, brincos: true, bolsa: 0x6a1a2a, bolsaLado: -1, sapato: 0x1f1a1a }, cores: [0x1d1b20], calcas: [0x2b3448], cabelos: [0x3a2016], peles: [0xf0c5a6], estampas: [0], peso: 0, como: "moca", largo: 1.04 },
  q0: { op: { quimono: true, penteado: "coque" }, quimono: true, peso: 0, passo: .85, como: "quimono", estampas: [0, E.bolinhas, E.bolinhas] },
  q1: { op: { quimono: true, penteado: "curto" }, quimono: true, peso: 0, passo: .85, como: "quimono", estampas: [0, E.riscas] },
};
export const QUIMONOS = [{ camisa: 0xc23b5a, faixa: 0xf0d38a, cabelo: 0x120f0d }, { camisa: 0x2f5d8c, faixa: 0xf2f0e6, cabelo: 0x120f0d }, { camisa: 0x6b4c9a, faixa: 0xe9b44c, cabelo: 0x1a1210 }, { camisa: 0xe8dcc8, faixa: 0xb83a3a, cabelo: 0x120f0d }, { camisa: 0x2d5a47, faixa: 0xe8a0b0, cabelo: 0x0f0d0c }];
// As cores de uma pessoa: r() é o sorteio
export function vestir(tipo, r) {
  const T = TIPOS[tipo], um = (l) => l[r() * l.length | 0], q = T.quimono && um(QUIMONOS), cor = q ? q.camisa : um(T.cores), est = um(T.estampas), claro = new THREE.Color(cor).getHSL({}).l > .45;
  return { cor, calca: T.calcas ? um(T.calcas) : cor, cabelo: um(T.cabelos || (r() < .75 ? CABELOS.slice(0, 4) : CABELOS)), pele: um(T.peles || (r() < .92 ? PELE.slice(0, 4) : PELE)), estampa: est, acento: T.acento ?? (q ? q.faixa : claro ? um([0x2f3b52, 0xa8473a, 0x5d7a5a, 0x25262b]) : um(CLARAS)), largo: (T.largo || 1) * (.94 + r() * .15) };
}

// ---------- corpo ----------
// PARTE: que junta dobra este vértice (veja JUNTAS); a direita da pessoa é x negativo. TOM: de quem é a cor.
const CORPO = 0, COXA = 1, CANELA = 3, BRACO = 5, MAO = 7, CABECA = 9, TELA = 10, DEDOS = 11, PEITO = 12, par = (base, s) => base + (s > 0 ? 1 : 0);
const ROUPA = 1, CALCA = 2, CABELO = 3, PELE_ = 4, ACENTO = 5, tom = (t, luz = 1, g = luz, b = luz) => ({ t, c: [luz, g, b] }); // cor que vem da pessoa, vezes luz
const _c = new THREE.Color();
function pinta(g, cor, parte = CORPO, vinco = .75) {
  g.deleteAttribute("uv"); g = vinco ? toCreasedNormals(g, vinco) : g.index ? g.toNonIndexed() : g; if (!vinco) g.computeVertexNormals();
  const [r, v, b] = cor.c || _c.set(cor).toArray(), n = g.attributes.position.count, c = new Float32Array(n * 3), m = new Float32Array(n * 2), N = g.attributes.normal;
  for (let i = 0; i < n; i++) { const s = 1 - .3 * Math.max(0, -N.getY(i)); c.set([r * s, v * s, b * s], i * 3); m.set([parte, cor.t || 0], i * 2); } // o que olha para baixo pega menos luz
  g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.setAttribute("marca", new THREE.BufferAttribute(m, 2)); return g;
}
const caixa = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.BoxGeometry(w, h, d).applyMatrix4(matriz(x, y, z, rx, ry, rz));
const tuboEntre = (a, b, r0, r1, n = 8, tampa = n > 5) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va); return new THREE.CylinderGeometry(r1, r0, d.length(), n, 1, !tampa).applyMatrix4(new THREE.Matrix4().compose(va.clone().add(vb).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1))); };
const SOLTO = [[.205, 1.31, 0], [.245, 1.06, -.01], [.23, .85, .06]]; // ombro, cotovelo e punho
const FUNDO = .74, QUIMONO = [[.001, .05], [.19, .06], [.178, .4], [.17, .8], [.18, .95], [.198, 1.15], [.186, 1.3], [.09, 1.385], [.056, 1.41]]; // o tronco é mais largo que fundo
const HOMEM = [[.001, .79], [.168, .8], [.17, .95], [.186, 1.12], [.2, 1.24], [.186, 1.32], [.12, 1.385], [.062, 1.42]], MULHER = [[.001, .79], [.172, .8], [.15, .98], [.166, 1.12], [.182, 1.23], [.17, 1.315], [.11, 1.38], [.056, 1.42]];

// veste: camiseta, camisa, moletom, jaqueta, terno, colegial, farda, colete, cardigan, acolchoado, casaco, vestido
// penteado: curto, risca, topete, cachos, ondulado, raspado, calvo, chanel, longo, rabo, coque, chiquinhas
// braco: "solto", "guarda" (segura guarda-chuva), "foto", "prece" (mãos juntas). longe: a versão de poucas faces.
export function corpoDe({ veste = "camisa", manga, saia, shorts, meia, sapato = 0xe9e6df, fora, gola, quimono, braco = "solto", guardaChuva, cachecol, mochila, bolsa, pasta, gravata, blusa, oculos, escuros, mascara, bone, gorro, balde, chapeu, faixa, fones, camera, barba, bigode, idoso, penteado = "curto", curtoAtras, trico, sorriso, brincos, bolsaLado = 1 } = {}, longe = false) {
  const l = [], poe = (g, cor, parte, vinco) => l.push(pinta(g, cor, parte, vinco)), n = (k) => longe ? Math.max(4, Math.round(k * .42)) : k, fino = !longe; // fino: detalhes que só se veem de perto
  const bola = (x, y, z, a, b = a, c = a, seg = 10, rx = 0, ry = 0, rz = 0) => new THREE.SphereGeometry(1, n(seg), n(Math.max(5, seg * .65 | 0))).applyMatrix4(matriz(x, y, z, rx, ry, rz, a, b, c));
  const perfil = quimono ? QUIMONO : saia || penteado === "cachos" || penteado === "longo" || penteado === "chanel" && !fones || blusa ? MULHER : HOMEM;
  const fundo = quimono ? .82 : FUNDO, raio = (y) => { for (let i = 2; i < perfil.length; i++) if (y <= perfil[i][1]) { const [a, b] = [perfil[i - 1], perfil[i]]; return a[0] + (b[0] - a[0]) * Math.max(0, (y - a[1]) / (b[1] - a[1])); } return perfil.at(-1)[0]; };
  const torno = (pts, lados, abre = 0) => new THREE.LatheGeometry((longe && pts.length > 6 ? pts.filter((_, i) => i !== 2 && i !== 5) : pts).map(([a, b]) => new THREE.Vector2(a, b)), n(lados), abre, PI * 2 - abre * 2).scale(1, 1, FUNDO);
  const engorda = (d, y0 = 0, y1 = 9) => perfil.filter(([, y]) => y >= y0 && y <= y1).map(([a, y]) => [a + d, y]);
  const z = (x, y, d = .006) => fundo * Math.sqrt(Math.max(0, (raio(y) + d) ** 2 - x * x)); // a frente do tronco naquele ponto
  const tira = (pts, larg, cor, d = .012, costas = false) => { for (let i = 1; i < pts.length; i++) { const p = [pts[i - 1], pts[i]].map(([x, y]) => new THREE.Vector3(x, y, z(x, y, d) * (costas ? -1 : 1))), v = p[1].clone().sub(p[0]), c = p[0].clone().add(p[1]).multiplyScalar(.5), m = new THREE.Matrix4().lookAt(new THREE.Vector3(), new THREE.Vector3(-c.x * fundo * fundo, 0, -c.z), v.clone().normalize()); poe(new THREE.BoxGeometry(larg, v.length() + .012, .012).applyMatrix4(m.setPosition(c)), cor, CORPO, 0); } };
  const curva = (a, b, k = 9) => Array.from({ length: (longe ? 2 : k) + 1 }, (_, i) => { const u = i / (longe ? 2 : k); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; });
  const deCima = fora ?? tom(ROUPA), escuro = fora ? _c.set(fora).multiplyScalar(.78).getHex() : tom(ROUPA, .78), curta = !manga && veste === "camiseta" || veste === "vestido", mangaCor = veste === "colete" ? 0xe4ddcd : deCima;

  if (quimono) {
    poe(new THREE.LatheGeometry(QUIMONO.map(([a, b]) => new THREE.Vector2(a, b)), n(16)).scale(1, 1, .82), tom(ROUPA)); poe(new THREE.LatheGeometry([[.18, .92], [.196, .93], [.202, 1.12], [.19, 1.13]].map(([a, b]) => new THREE.Vector2(a, b)), n(16)).scale(1, 1, .84), tom(ACENTO));
    if (penteado === "coque") { poe(caixa(.19, .2, .08, 0, 1.05, -.19), tom(ACENTO), CORPO, 0); poe(caixa(.21, .06, .1, 0, 1.13, -.195), tom(ACENTO, .85), CORPO, 0); }
    if (fino) { poe(caixa(.4, .014, .012, 0, 1.025, .166), 0xf2efe4, CORPO, 0); tira(curva([-.062, 1.375], [.05, 1.13], 4), .034, tom(ROUPA, .8), .004); tira(curva([.062, 1.375], [-.075, 1.13], 5), .034, 0xf5f2ea, .008); }
    for (const s of [-1, 1]) { poe(tuboEntre([s * .185, 1.3, 0], [s * .16, .98, .15], .068, .095, n(8)), tom(ROUPA)); poe(caixa(.05, .32, .19, s * .195, .86, .11), tom(ROUPA, .94), CORPO, 0); poe(bola(s * .07, .97, .2, .05, .032, .034, 7), tom(PELE_)); poe(caixa(.075, .035, .2, s * .06, .022, .05), 0x3a2418, CORPO, 0); poe(bola(s * .06, .055, .06, .036, .028, .085, 7), 0xf5f2ea); }
  } else {
    // ---- tronco e roupa ----
    const LISO = 16, tronco = (cor) => poe(torno(perfil, LISO), cor), barraDe = (y, cor, d = .008, h = .035) => poe(torno([[raio(y) + d, y - h / 2], [raio(y) + d + .004, y], [raio(y) + d, y + h / 2]], LISO), cor);
    const aberta = (pts, abre, cor) => { const g = torno(pts, LISO + 2, abre), v = g.clone().scale(-1, 1, 1); v.scale(.985, 1, .985); poe(g, cor); if (fino) poe(v, tom(cor.t || 0, .5)); };
    const colarinho = (cor, a = .058, h = .06) => { if (longe) return; for (const s of [-1, 1]) { poe(caixa(.062, h, .012, s * .036, 1.392, .082, -.62, s * .35, s * .62), cor, CORPO, 0); } poe(torno([[a + .018, 1.375], [a + .006, 1.375 + h * .9]], 12, .5), cor); };
    const botoes = (y0, y1, cor, k = 5) => { if (fino) for (let i = 0; i < k; i++) { const y = y0 + (y1 - y0) * i / (k - 1); poe(bola(0, y, z(0, y, .009), .008, .008, .005, 5), cor); } };
    if (veste === "jaqueta" || veste === "cardigan" || veste === "terno" || veste === "colegial" || veste === "colete" || veste === "casaco") {
      const formal = veste === "terno" || veste === "colegial", abre = { jaqueta: .52, cardigan: .42, terno: .34, colegial: .36, colete: .5, casaco: .3 }[veste], dentro = fora ? tom(ROUPA) : formal ? blusa ? tom(ACENTO) : 0xf4f2ec : veste === "colete" ? 0xe4ddcd : tom(ACENTO);
      tronco(dentro); aberta([...(veste === "casaco" ? [[.235, .47], [.215, .62]] : []), ...engorda(.018, .8, 1.33), [.135, 1.385], [.085, 1.415]], abre, deCima); if (veste === "jaqueta" || veste === "cardigan") aberta([[raio(.82) + .022, .785], [raio(.82) + .027, .81], [raio(.84) + .022, .835]], abre, escuro);
      for (const s of [-1, 1]) {
        const borda = (y, d = 0) => [s * Math.sin(abre) * (raio(y) + .02 + d), y]; tira([borda(.8), borda(1), borda(1.15), borda(1.27)], .018, escuro, .019);
        if (formal || veste === "casaco") { tira([borda(1.06), borda(1.18, .02), [s * .075, 1.33]], .046, escuro, .022); } // lapela
        if (fino) poe(caixa(.075, .012, .012, s * .115, .95, z(.115, .95, .024), 0, s * .75, s * .12), escuro, CORPO, 0); // bolso
      }
      if (fora) for (const s of [-1, 1]) poe(caixa(.08, .085, .016, s * .068, 1.372, .098, -.7, s * .42, s * .5), gola, CORPO, 0); if (fora) poe(torno([[.108, 1.372], [.082, 1.44]], 14, .8), gola);
      if (fora || formal) colarinho(fora ? tom(ROUPA, .9) : dentro); if (fino && fora) { botoes(.86, 1.3, 0x15120f, 6); poe(caixa(.07, .008, .01, .115, 1.2, z(.115, 1.2, .024), 0, .75, 0), 0x6b4a22, CORPO, 0); }
      if (formal && !blusa) { const g = gravata || 0x7a2f3a; tira(curva([0, 1.37], [0, 1.1], 3), .04, g, .012); if (fino) poe(bola(0, 1.372, .083, .02, .018, .014, 6), g); }
      if (veste === "colete" && fino) for (const s of [-1, 1]) for (const y of [.92, 1.16]) poe(caixa(.09, .085, .02, s * .115, y, z(.115, y, .022), 0, s * .75, 0), escuro, CORPO, 0);
    } else if (veste === "acolchoado") {
      const g = []; for (let i = 0; i < 6; i++) { const y = .79 + i * .098; for (const [d, h] of [[.006, 0], [.036, .03], [.036, .068]]) g.push([Math.min(raio(y + h) + d, .225), y + h]); } g.push([.13, 1.385], [.085, 1.45]); poe(new THREE.LatheGeometry(g.filter((_, i) => !longe || i % 3).map(([a, b]) => new THREE.Vector2(a, b)), n(16)).scale(1, 1, FUNDO + .06), tom(ROUPA)); if (fino) poe(caixa(.014, .56, .012, 0, 1.08, .178), tom(ACENTO), CORPO, 0);
    } else {
      tronco(tom(ROUPA));
      if (veste === "camiseta") poe(new THREE.TorusGeometry(.062, .009, 5, n(14)).rotateX(PI / 2 - .25).scale(1, 1, .9).translate(0, 1.408, .006), tom(ROUPA, .8));
      if (trico) { // suéter de tricô: gola e barra caneladas, a trança na frente
        poe(new THREE.TorusGeometry(.057, .015, n(6), n(14)).rotateX(PI / 2 - .12).translate(0, 1.406, 0), tom(ROUPA, 1.35)); barraDe(.812, tom(ROUPA, 1.35), .006, .05);
        if (fino) { for (const s of [-1, 1]) for (const x of [.046, .125]) tira(curva([s * x, 1.31], [s * x, .85], 6), .008, tom(ROUPA, 1.9), .003); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const y = 1.3 - i * .05; tira([[s * .026, y], [-s * .026, y - .05]], .011, tom(ROUPA, 1.75), .003 + (s > 0 ? .003 : 0)); } }
      }
      if (veste === "camisa") { colarinho(tom(ROUPA, .92)); if (fino) poe(caixa(.026, .5, .006, 0, 1.08, z(0, 1.05, .008)), tom(ROUPA, .88), CORPO, 0); botoes(.86, 1.32, 0xf2efe6); }
      if (veste === "farda") { poe(torno([[.075, 1.375], [.066, 1.445]], 14), tom(ROUPA, .85)); botoes(.88, 1.33, 0xd8b04a); barraDe(.81, tom(ROUPA, .8)); }
      if (veste === "moletom") {
        barraDe(.815, tom(ROUPA, .8), .008, .05); poe(new THREE.TorusGeometry(.078, .03, n(8), n(14)).scale(1.15, 1, 1).rotateX(PI / 2 + .28).translate(0, 1.405, -.02), tom(ROUPA, .9)); poe(bola(0, 1.35, -.12, .1, .085, .05, 9), tom(ROUPA, .86)); // capuz caído
        if (fino) { poe(caixa(.2, .11, .016, 0, .95, z(0, .95, .004)), tom(ROUPA, .86), CORPO, 0); for (const s of [-1, 1]) poe(caixa(.007, .13, .007, s * .03, 1.29, z(.03, 1.29, .012), -.2), 0xf2efe6, CORPO, 0); }
      }
      if (veste === "vestido") { poe(new THREE.TorusGeometry(.062, .008, 5, n(14)).rotateX(PI / 2 - .25).translate(0, 1.405, .006), tom(ACENTO)); barraDe(.98, tom(ACENTO), .004, .03); }
    }
    // ---- pernas ----
    const cor = tom(CALCA), nu = saia || shorts;
    if (saia) { const g = new THREE.LatheGeometry([[.15, .9], [.19, .78], [.245, .5], [.235, .495], [.14, .8]].map(([a, b]) => new THREE.Vector2(a, b)), longe ? 10 : 22), p = g.attributes.position; if (fino) for (let i = 0; i < p.count; i++) { const k = 1 + (Math.round(Math.atan2(p.getX(i), p.getZ(i)) / (PI * 2) * 22) % 2 ? -.05 : .03) * (p.getY(i) < .7 ? 1 : .2); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } poe(g.scale(1, 1, .84), veste === "vestido" ? tom(ROUPA) : cor, CORPO, 0); }
    else poe(bola(0, .84, 0, .158, .1, .118, 12), cor);
    for (const s of [-1, 1]) {
      const x = s * .082, baixo = meia ?? (nu ? tom(PELE_, .97) : cor), [a, b, c, d] = nu ? [.066, .05, .05, .036] : [.088, .066, .064, .054], coxa = saia ? tom(PELE_, .97) : cor;
      if (shorts) { poe(tuboEntre([x, .84, 0], [x, .56, .002], .092, .088, n(9)), cor, par(COXA, s)); poe(tuboEntre([x, .58, 0], [x, .45, 0], .062, .05, n(9)), tom(PELE_, .97), par(COXA, s)); } else poe(tuboEntre([x, .84, 0], [x, .45, 0], a, b, n(9)), coxa, par(COXA, s));
      if (fino) poe(bola(x, .45, 0, b, b, b, 8), nu ? tom(PELE_, .97) : cor, par(CANELA, s)); poe(tuboEntre([x, .46, 0], [x, .08, 0], c, d, n(9)), baixo, par(CANELA, s));
      if (!nu && fino) poe(tuboEntre([x, .115, 0], [x, .075, 0], d + .006, d + .008, 9), tom(CALCA, .82), par(CANELA, s)); if (nu && !meia && fino) poe(tuboEntre([x, .15, 0], [x, .06, 0], .04, .036, 9), 0xf2f0ea, par(CANELA, s));
      poe(bola(s * .084, .052, .034, .048, .044, .108, 9), sapato, par(CANELA, s)); if (fino) poe(new THREE.CylinderGeometry(1, 1, .026, n(12)).applyMatrix4(matriz(s * .084, .015, .034, 0, 0, 0, .053, 1, .115)), sapato === 0xe9e6df ? 0xb9b4aa : 0x14110f, par(CANELA, s)); if (fino && sapato === 0xe9e6df) poe(bola(s * .084, .078, .05, .03, .022, .05, 7), tom(ACENTO), par(CANELA, s));
    }
    // ---- braços ----
    const mao = { guarda: [[.2, 1.3, 0], [.24, 1.08, .12], [.13, 1.24, .24]], foto: [[.2, 1.3, 0], [.25, 1.2, .18], [.09, 1.5, .24]], prece: [[.2, 1.3, 0], [.21, 1.08, .13], [.035, 1.25, .25]] }[braco], grosso = veste === "acolchoado" ? .016 : veste === "moletom" || fora || veste === "casaco" ? .006 : 0;
    for (const s of [-1, 1]) {
      const livre = !mao || (braco === "guarda" && s < 0), [o, c, m] = livre ? SOLTO : mao, b = livre ? par(BRACO, s) : 0, a = livre ? par(MAO, s) : 0, P = (q) => [s * q[0], q[1], q[2]], meio = o.map((v, i) => v + (c[i] - v) * .62);
      poe(bola(s * (o[0] - .01), o[1] - .012, o[2], .061 + grosso, .058 + grosso, .063 + grosso, 11), mangaCor, b); const topo = [s * (o[0] + .006), o[1] - .035, o[2] + (c[2] - o[2]) * .14];
      if (curta) { poe(tuboEntre(topo, P(meio), .054, .064, n(10)), mangaCor, b); poe(tuboEntre(P(o), P(c), .046, .041, n(9)), tom(PELE_), b); if (fino) poe(bola(...P(c), .041, .041, .041, 8), tom(PELE_), a); poe(tuboEntre(P(c), P(m), .041, .03, n(9)), tom(PELE_), a); }
      else { poe(tuboEntre(topo, P(c), .053 + grosso, .05 + grosso, n(9)), mangaCor, b); if (fino) poe(bola(...P(c), .05 + grosso, .05 + grosso, .05 + grosso, 8), mangaCor, a); poe(tuboEntre(P(c), P(m), .049 + grosso, .041 + grosso, n(9)), mangaCor, a); if (fino) { const q = c.map((v, i) => v + (m[i] - v) * .84); poe(tuboEntre(P(q), P(m), .045 + grosso, .044 + grosso, 9), veste === "terno" || veste === "colegial" ? 0xf4f2ec : fora ? escuro : tom(ROUPA, .8), a); } }
      const [mx, my, mz] = P(m); // mão: palma, dedos e polegar
      if (livre) { poe(bola(mx, my - .034, mz + .008, .027, .04, .034, 8), tom(PELE_), a); if (fino) poe(bola(mx - s * .004, my - .078, mz + .014, .02, .034, .03, 7), tom(PELE_, .96), a); if (fino) poe(bola(mx - s * .014, my - .042, mz + .042, .012, .028, .013, 6, -.4), tom(PELE_), a); } else poe(bola(mx, my, mz, .036, .044, .034, 8), tom(PELE_), a);
    }
    if (braco === "foto") { poe(caixa(.15, .1, .05, 0, 1.53, .24), 0x17181a); poe(new THREE.CylinderGeometry(.036, .04, .06, n(12)).rotateX(PI / 2).translate(0, 1.53, .29), 0x2a2b2f); }
    // só aparecem no gesto que pede (ic.y): o celular (ou a câmera, que então sai do peito) e os dois dedos do "paz"
    if (braco === "solto" || braco === "guarda") {
      if (camera) { poe(caixa(.15, .05, .085, -.19, .76, .1), 0x17181a, TELA, 0); poe(caixa(.058, .046, .032, -.19, .76, .155), camera === "a1" ? 0x111214 : 0xb8babd, TELA, 0); poe(new THREE.CylinderGeometry(.034, .037, .065, n(14)).translate(-.19, .71, .096), 0x2a2b2f, TELA); } // quem tem câmera fotografa com ela
      else { poe(caixa(.075, .016, .15, -.23, .79, .1), 0x15171c, TELA, 0); if (fino) poe(caixa(.066, .004, .136, -.23, .8, .1), 0x9cc4e6, TELA, 0); } if (fino) { for (const s of [-1, 1]) poe(tuboEntre([-.23 + s * .01, .79, .07], [-.23 + s * .034, .69, .075], .0105, .009, 6), tom(PELE_), DEDOS); }
    }
    if (pasta && braco === "solto") { poe(caixa(.075, .23, .33, .25, .65, .06), pasta, par(MAO, 1), 0); poe(caixa(.02, .06, .12, .245, .785, .06), pasta, par(MAO, 1), 0); if (fino) poe(caixa(.08, .03, .03, .25, .72, .06), 0xc9a24a, par(MAO, 1), 0); }
  }
  // ---- o que se carrega ----
  if (mochila) { const m2 = _c.set(mochila).multiplyScalar(.75).getHex(); poe(new THREE.SphereGeometry(1, n(12), n(9)).applyMatrix4(matriz(0, 1.13, -.2, 0, 0, 0, .155, .22, .115)), mochila); poe(caixa(.24, .3, .13, 0, 1.08, -.2), mochila, CORPO, 0); poe(caixa(.18, .14, .05, 0, 1.03, -.285), m2, CORPO, 0); if (fino) poe(caixa(.15, .01, .056, 0, 1.075, -.285), 0xc9c4b8, CORPO, 0); for (const s of [-1, 1]) tira(curva([s * .1, 1.37], [s * .135, .98], 4), .034, m2, fora || veste === "jaqueta" ? .03 : .014); }
  if (bolsa) { const k = bolsaLado, d = veste === "casaco" ? .034 : .02, l = trico ? .034 : .022, b2 = _c.set(bolsa).multiplyScalar(.82).getHex(); if (trico) poe(new THREE.SphereGeometry(1, n(14), n(7), 0, PI * 2, PI * .4, PI * .6).applyMatrix4(matriz(k * .22, .9, -.03, 0, 0, k * .1, .052, .17, .145)), bolsa), poe(bola(k * .218, .945, -.03, .048, .02, .136, 10), b2); else poe(caixa(.075, .19, .25, k * .235, .85, -.05), bolsa, CORPO, 0); if (fino) poe(trico ? caixa(.01, .07, .13, k * .262, .845, -.03, 0, 0, k * -.22) : caixa(.08, .09, .255, k * .237, .905, -.05), b2, CORPO, 0); tira(curva([k * -.075, 1.385], [k * .14, .93]), l, bolsa, d); if (fino) tira(curva([k * -.075, 1.385], [k * .14, .93]), l, bolsa, d, true); }
  if (camera) { // no peito, com a alça; a "a1" é a Canon A-1 preta que o Victor trouxe do Japão
    const y = 1.03, f = z(0, y, .03) + .03; poe(caixa(.15, .085, .05, 0, y, f), 0x17181a, PEITO, 0); poe(new THREE.CylinderGeometry(.034, .037, .065, n(14)).rotateX(PI / 2).translate(0, y - .004, f + .05), 0x2a2b2f, PEITO); poe(caixa(.058, .032, .046, 0, y + .055, f), camera === "a1" ? 0x111214 : 0xb8babd, PEITO, 0);
    if (fino) { poe(new THREE.CylinderGeometry(.027, .027, .004, 14).rotateX(PI / 2).translate(0, y - .004, f + .084), 0x4a5f86, PEITO); poe(new THREE.CylinderGeometry(.012, .012, .012, 8).translate(.05, y + .048, f), 0x8a8c90, PEITO); if (camera === "a1") { poe(caixa(.036, .008, .003, 0, y + .056, f + .024), 0xe8e6e0, PEITO, 0); poe(caixa(.008, .045, .004, -.06, y - .005, f + .026), 0x2c2d31, PEITO, 0); } }
    for (const s of [-1, 1]) tira(curva([s * .068, 1.36], [s * .074, y + .03], 3), .016, camera === "a1" ? 0x8a2a22 : 0x3a2a20, .034);
  }
  // ---- cabeça ---- (tudo um pouco maior que o real, preso na nuca)
  const maior = new THREE.Matrix4().makeTranslation(0, 1.45, 0).multiply(new THREE.Matrix4().makeScale(1.1, 1.1, 1.1)).multiply(new THREE.Matrix4().makeTranslation(0, -1.45, 0)), cab = (g, cor, vinco) => poe(g.applyMatrix4(maior), cor, CABECA, vinco);
  const cranio = (g, e = 1) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { let [x, y, w] = [p.getX(i), p.getY(i), p.getZ(i)]; const k = Math.max(0, -y); x *= 1 - .3 * k ** 1.6; w = w * (1 - .14 * k) + (w > 0 ? .1 * k : 0); p.setXYZ(i, x * .11 * e, 1.587 + y * .134 * e, .002 + w * .116 * e); } return g; };
  poe(tuboEntre([0, 1.35, -.004], [0, 1.5, -.002], .056, .05, n(10)), tom(PELE_, .84)); cab(cranio(new THREE.SphereGeometry(1, n(18), n(13))), tom(PELE_), 1.4);
  cab(bola(0, 1.572, .117, .0135, .021, .016, 8), tom(PELE_, .97)); for (const s of [-1, 1]) { if (fino) cab(bola(s * .111, 1.578, -.002, .017, .032, .024, 7), tom(PELE_, .95)); if (fino) cab(bola(s * .118, 1.578, .004, .009, .018, .013, 6), tom(PELE_, .78, .68, .64)); }
  const fem = perfil === MULHER, sobrancelha = idoso ? tom(CABELO, .85) : tom(CABELO, 1.05);
  for (const s of [-1, 1]) {
    cab(fino ? bola(s * .041, 1.597, .1035, .0125, .0185, .0085, 8) : caixa(.02, .034, .01, s * .041, 1.597, .102), 0x17110e); if (fino) { cab(bola(s * .041 + .004, 1.605, .1115, .0042, .005, .003, 5), 0xffffff); cab(caixa(.031, .0055, .01, s * .042, 1.616, .104, 0, s * .3, s * (fem ? -.02 : -.06)), fem ? 0x17110e : tom(PELE_, .8), 0); if (fem) cab(caixa(.011, .005, .008, s * .057, 1.613, .099, 0, s * .4, s * .55), 0x17110e, 0); if (!mascara) cab(bola(s * .066, 1.557, .0865, .02, .012, .006, 8, 0, s * .62), tom(PELE_, 1.02, .84, .8)); }
    cab(caixa(.034, fem ? .006 : .0095, .01, s * .043, 1.637, .0985, 0, s * .32, s * (fem ? sorriso ? -.12 : -.03 : -.1)), sobrancelha, 0);
  }
  if (mascara) { const g = cranio(new THREE.SphereGeometry(1, n(14), n(7), .35, PI - .7, 1.62, .95), 1.09); g.translate(0, 0, .013); cab(g, 0xf4f5f6, .9); if (fino) for (const s of [-1, 1]) { cab(tuboEntre([s * .098, 1.572, .05], [s * .115, 1.595, .005], .0025, .0025, 4), 0xf4f5f6); cab(tuboEntre([s * .09, 1.525, .05], [s * .115, 1.56, .0], .0025, .0025, 4), 0xf4f5f6); } }
  else if (sorriso) { const meia = (a, b, y, w, cor) => cab(new THREE.SphereGeometry(1, n(12), n(5), 0, PI * 2, PI * .47, PI * .53).applyMatrix4(matriz(0, y, w, 0, 0, 0, a, b, .013)), cor); meia(.0315, .0225, 1.5445, .1, 0xb8554f); meia(.0265, .0165, 1.5428, .1025, 0xf7f3ea); }
  else if (fino) cab(new THREE.TorusGeometry(.026, .0035, 5, 9, PI * .62).rotateZ(PI * 1.19).translate(0, 1.5525, .111), fem ? 0xb5504c : 0x8f4840); else cab(caixa(.034, .006, .008, 0, 1.529, .111), 0x8f4840, 0);
  // cabelo: o casco, com a linha da testa, e as mechas de cada penteado
  const K = tom(CABELO), casco = (ate, tomba, e = 1, cor = K) => cab(new THREE.SphereGeometry(1, n(16), n(8), 0, PI * 2, 0, ate).rotateX(-tomba).applyMatrix4(matriz(0, 1.594, -.01, 0, 0, 0, .1215 * e, .142 * e, .13 * e)), cor, .9), mecha = (x, y, w, a, b, c, rx = 0, ry = 0, rz = 0, luz = 1) => cab(bola(x, y, w, a, b, c, 7, rx, ry, rz), tom(CABELO, luz), .45);
  const coberto = bone || gorro || balde || chapeu; // com chapéu, só o que sobra para fora
  if (penteado === "calvo") casco(1.28, 1.2, .985); else casco(1.68, .66, coberto || penteado === "raspado" ? .985 : 1);
  if (!coberto) {
    if (penteado === "curto") for (const [x, y, w, r] of [[-.075, 1.678, .068, .5], [-.036, 1.69, .096, .2], [.008, 1.692, .102, -.1], [.05, 1.686, .092, -.35], [.084, 1.672, .062, -.6]]) mecha(x, y, w, .028, .034, .018, -.5, 0, r, 1.08);
    if (penteado === "risca") { mecha(.03, 1.722, .045, .085, .024, .075, -.25, .2, -.14, 1.1); mecha(-.075, 1.7, .035, .034, .032, .075, -.2, 0, .6); }
    if (penteado === "topete") { for (const [x, y, w, a, r] of [[-.072, 1.69, .062, .036, .6], [-.03, 1.712, .078, .042, .2], [.022, 1.716, .08, .044, -.12], [.07, 1.694, .062, .038, -.55]]) mecha(x, y, w, a, .034, .046, -.5, 0, r, 1.1); for (const [x, w] of longe ? [[0, 0]] : [[-.045, .01], [.045, .01], [0, -.045], [.0, .03]]) mecha(x, 1.712, w, .06, .034, .062, 0, x * 9, 0, 1.04); }
    if (penteado === "ondulado") for (let i = 0; i < (longe ? 6 : 17); i++) { const a = i * 2.4, r = .025 + .085 * Math.sqrt(i / 17), y = 1.735 - r * r * 6; mecha(Math.sin(a) * r, y, Math.cos(a) * r - .004, .034, .026, .034, Math.sin(i * 7) * .5, i, Math.cos(i * 5) * .5, .95 + (i % 3) * .1); }
  }
  if (penteado === "cachos") for (let i = 0, k = longe ? 16 : 74; i < k; i++) { // curto e cheio: espiral do alto da cabeça até a nuca, deixando o rosto livre
    const a = i * 2.39996, u = (i + .5) / k, y = 1.735 - .235 * u, r = .128 * Math.sqrt(Math.max(.05, 1 - ((y - 1.6) / .15) ** 2)) + .006, f = Math.cos(a), t = longe ? .042 : .0235 + (i * 7 % 5) * .0014; if (f > .62 && y < 1.7 || f > .28 && y < 1.635 || f > -.05 && y < 1.545) continue;
    mecha(Math.sin(a) * r, y, f * r - .008, t, t * .86, t, i, a, i * 1.7, .82 + (i * 3 % 7) * .075);
  }
  if (penteado === "chanel" || penteado === "longo") { const pe = penteado === "longo" ? 1.29 : curtoAtras ? 1.55 : 1.468; cab(new THREE.CylinderGeometry(.127, penteado === "longo" ? .118 : .134, 1.62 - pe, n(18), 2, true, .95, PI * 2 - 1.9).scale(1, 1, 1.03).translate(0, (1.62 + pe) / 2, -.012), K, .5); cab(new THREE.CylinderGeometry(.12, penteado === "longo" ? .11 : .126, 1.62 - pe, n(18), 1, true, .95, PI * 2 - 1.9).scale(-1, 1, 1.03).translate(0, (1.62 + pe) / 2, -.012), tom(CABELO, .7), .5); }
  if (["chanel", "longo", "chiquinhas", "coque", "rabo"].includes(penteado) && !coberto && !idoso) { cab(new THREE.SphereGeometry(1, n(12), 3, PI * .14, PI * .72, .55, .72).applyMatrix4(matriz(0, 1.594, -.008, 0, 0, 0, .125, .146, .136)), tom(CABELO, 1.07), .35); } // franja
  if (penteado === "rabo") { mecha(0, 1.655, -.145, .026, .026, .026, 0, 0, 0, .9); cab(new THREE.TorusGeometry(.024, .008, 5, n(9)).rotateX(.5).translate(0, 1.65, -.147), tom(ACENTO)); mecha(0, 1.59, -.182, .036, .07, .032, .35); mecha(0, 1.49, -.19, .03, .075, .026, -.05, 0, 0, .94); }
  if (penteado === "coque") { mecha(0, 1.728, -.075, .054, .05, .052, 0, 0, 0, 1.05); mecha(0, 1.75, -.085, .034, .03, .034, .3, 0, 0, 1.15); if (quimono) { cab(bola(.062, 1.722, -.04, .018, .018, .018, 6), tom(ACENTO)); cab(bola(.074, 1.7, -.036, .013, .013, .013, 6), 0xf5f2ea); if (fino) cab(tuboEntre([-.08, 1.77, -.09], [.08, 1.72, -.07], .004, .004, 5), 0xd8b04a); } }
  if (penteado === "chiquinhas") for (const s of [-1, 1]) { cab(bola(s * .118, 1.66, -.03, .018, .018, .018, 6), tom(ACENTO)); mecha(s * .148, 1.61, -.032, .032, .06, .032, 0, 0, s * .35); }
  if (barba) { const B = barba === "rala" ? tom(PELE_, .56, .47, .4) : tom(CABELO, 1.12), q = (p0, pl, t0, tl, e) => cab(cranio(new THREE.SphereGeometry(1, n(12), n(5), p0, pl, t0, tl), e), B, .9); q(.42, PI - .84, 2.14, .72, 1.035); for (const p0 of [-.12, PI - .5]) q(p0, .62, 1.52, .95, 1.028); }
  if (bigode) for (const s of [-1, 1]) cab(bola(s * .0175, 1.5475, .1135, .021, .0085, .0095, 7, 0, s * .3, s * -.22), tom(CABELO, idoso ? 1 : 1.05));
  if (brincos) for (const s of [-1, 1]) cab(caixa(.007, .018, .014, s * .121, 1.54, .004), 0xd9a93f, 0);
  if (oculos) { const cor = oculos === true ? 0x2a221d : oculos, g = oculos === true ? 1 : 1.5; for (const s of [-1, 1]) { cab(new THREE.TorusGeometry(.0265, .0035 * g, 5, n(14)).scale(g > 1 ? 1.14 : 1, 1, 1).translate(s * .042, 1.597, .119), cor); if (fino) cab(tuboEntre([s * .068, 1.602, .117], [s * .112, 1.598, .01], .003 * g, .003 * g, 4), cor); } cab(caixa(.03, .005 * g, .005, 0, 1.601, .121), cor, 0); }
  if (escuros) { for (const s of [-1, 1]) { cab(bola(s * .042, 1.597, .113, .029, .023, .009, 8, 0, s * .25), 0x16181c); if (fino) cab(tuboEntre([s * .066, 1.602, .11], [s * .112, 1.598, .01], .0035, .0035, 4), 0x16181c); } cab(caixa(.03, .006, .006, 0, 1.604, .117), 0x16181c, 0); }
  if (bone) { cab(new THREE.SphereGeometry(1, n(14), n(6), 0, PI * 2, 0, PI / 2).applyMatrix4(matriz(0, 1.638, -.012, -.08, 0, 0, .131, .118, .14)), bone); cab(new THREE.CylinderGeometry(.09, .098, .012, n(14), 1, false, -PI / 2, PI).scale(1, 1, .95).rotateX(.12).translate(0, 1.652, .1), _c.set(bone).multiplyScalar(.85).getHex(), .5); if (fino) { cab(bola(0, 1.755, -.02, .011, .007, .011, 6), 0xf2efe6); cab(bola(0, 1.692, .11, .024, .02, .008, 8, -.4), 0xf2efe6); } }
  if (gorro) { cab(new THREE.SphereGeometry(1, n(14), n(6), 0, PI * 2, 0, PI / 2).applyMatrix4(matriz(0, 1.655, -.016, -.16, 0, 0, .13, .125, .138)), tom(ACENTO)); cab(new THREE.CylinderGeometry(.132, .134, .045, n(16)).scale(1, 1, 1.05).rotateX(-.16).translate(0, 1.664, -.014), tom(ACENTO, .85)); if (fino) cab(bola(0, 1.795, -.036, .03, .03, .03, 8), 0xf2efe6, .3); }
  if (balde) { cab(new THREE.CylinderGeometry(.1, .131, .1, n(16)).translate(0, 1.72, -.012), balde); cab(new THREE.CylinderGeometry(.131, .2, .055, n(16), 1, true).translate(0, 1.65, -.01), balde); cab(new THREE.CylinderGeometry(.129, .198, .055, n(16), 1, true).scale(-1, 1, 1).translate(0, 1.648, -.01), _c.set(balde).multiplyScalar(.65).getHex()); }
  if (chapeu) { cab(new THREE.CylinderGeometry(.097, .127, .105, n(16)).scale(1, 1, 1.08).translate(0, 1.722, -.012), chapeu); cab(new THREE.CylinderGeometry(.13, .13, .024, n(16)).scale(1, 1, 1.08).translate(0, 1.684, -.012), _c.set(chapeu).multiplyScalar(.5).getHex()); cab(new THREE.CylinderGeometry(.198, .205, .012, n(18)).scale(1, 1, 1.05).translate(0, 1.668, -.008), chapeu, .5); }
  if (faixa) cab(new THREE.CylinderGeometry(.1165, .1215, .026, n(18), 1, true).scale(1, 1, 1.07).rotateX(-.12).translate(0, 1.668, -.008), tom(ACENTO));
  if (fones) { cab(new THREE.TorusGeometry(.137, .009, 6, n(14), PI).translate(0, 1.6, -.01), fones); for (const s of [-1, 1]) { cab(new THREE.CylinderGeometry(.034, .034, .03, n(12)).rotateZ(PI / 2).translate(s * .133, 1.585, -.005), fones); cab(new THREE.CylinderGeometry(.027, .027, .012, n(12)).rotateZ(PI / 2).translate(s * .152, 1.585, -.005), 0x2a2b2f); } }
  if (cachecol) { poe(new THREE.TorusGeometry(.082, .034, n(8), n(14)).rotateX(PI / 2).translate(0, 1.425, .004), cachecol); poe(caixa(.07, .26, .025, .05, 1.27, z(.05, 1.27, .03), -.05), cachecol, CORPO, 0); }
  if (guardaChuva) { poe(tuboEntre([.13, 1.15, .22], [.1, 2.02, .1], .009, .009, 5), 0x9a9a9a); poe(new THREE.ConeGeometry(.58, .24, longe ? 8 : 16, 1, true).translate(.1, 1.97, .1), guardaChuva, CORPO, .1); poe(new THREE.ConeGeometry(.575, .235, longe ? 8 : 16, 1, true).scale(-1, 1, 1).translate(.1, 1.968, .1), _c.set(guardaChuva).multiplyScalar(.6).getHex(), CORPO, .1); }
  return mergeGeometries(l);
}

// ---------- shader ----------
// ia: passada (seno e cosseno, já com a força), pescoço (lado, cima); ib: ombro direito e esquerdo, cotovelo direito e esquerdo; ic: cintura, o que está na mão, braço direito aberto
// itom: roupa, calça, cabelo e pele, cada cor num número só; iest: estampa e a segunda cor
const JUNTAS_DEF = `attribute vec2 marca; attribute vec4 ia; attribute vec4 ib; attribute vec3 ic;
vec3 girX(vec3 p, vec3 o, float a) { float s = sin(a), c = cos(a); p -= o; return o + vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
vec3 girY(vec3 p, vec3 o, float a) { float s = sin(a), c = cos(a); p -= o; return o + vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
vec3 girZ(vec3 p, vec3 o, float a) { float s = sin(a), c = cos(a); p -= o; return o + vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }
vec3 juntar(vec3 g, float cintura) { float q = floor(marca.x + .5);
  if (q > 11.5) q = 0.; else if (q > 9.5) q = 7.;
  if (q > .5 && q < 4.5) { float k = mod(q, 2.) > .5 ? 1. : -1.; vec3 quadril = vec3(0., .82, 0.);
    if (q > 2.5) g = girX(g, vec3(0., .455, 0.), .85 * max(0., -k * ia.y)); g = girX(g, quadril, .42 * k * ia.x); }
  else if (q > 4.5 && q < 8.5) { float k = mod(q, 2.) > .5 ? 1. : -1.; vec3 ombro = vec3(-k * .205, 1.31, 0.); float sobe = k > 0. ? ib.x : ib.y, dobra = k > 0. ? ib.z : ib.w;
    if (q > 6.5) g = girX(g, vec3(-k * .245, 1.06, -.01), -dobra - .3 * max(0., k * ia.x)); g = girX(g, ombro, -sobe - .34 * k * ia.x * max(0., 1. - sobe)); if (k > 0.) g = girZ(g, ombro, -ic.z); }
  else if (q > 8.5) { vec3 nuca = vec3(0., 1.45, -.01); g = girX(g, nuca, ia.w); g = girY(g, nuca, ia.z); }
  if (q < .5 || q > 4.5) g = girX(g, vec3(0., .88, 0.), ic.x * cintura);
  return g; }
bool guardado() { return (marca.x > 9.5 && marca.x < 10.5 && abs(ic.y - 1.) > .5) || (marca.x > 10.5 && marca.x < 11.5 && ic.y < 1.5) || (marca.x > 11.5 && abs(ic.y - 1.) < .5); }`;
const JUNTAS = `{ float cint = smoothstep(.55, .95, position.y); transformed = guardado() ? vec3(-.2, 1.2, 0.) : juntar(position, cint); }`;
const TOM_DEF = `attribute vec4 itom; attribute vec2 iest; varying vec3 vCorpo; varying vec3 vAcento; varying float vEst;
vec3 abreCor(float v) { return pow(vec3(floor(v / 65536.), mod(floor(v / 256.), 256.), mod(v, 256.)) / 255., vec3(2.2)); }`;
const PINTA = `{ float q = floor(marca.y + .5); vAcento = abreCor(iest.y); vCorpo = position; vEst = q > .5 && q < 1.5 ? iest.x : 0.;
  if (q > .5) vColor.rgb *= q < 1.5 ? abreCor(itom.x) : q < 2.5 ? abreCor(itom.y) : q < 3.5 ? abreCor(itom.z) : q < 4.5 ? abreCor(itom.w) : vAcento;
  if (q > .5 && q < 1.5) vAcento *= color.r; }`;
// f: quanto há da segunda cor. De longe as listras viram a média, para não cintilar
const ESTAMPAR = `if (vEst > .5) { float e = floor(vEst + .5), u = vCorpo.x + vCorpo.z * .6, v = vCorpo.y, f = 0.;
  if (e < 1.5) f = listra(v * 15., .42); else if (e < 2.5) f = .5 * (listra(v * 9.5, .5) + listra(u * 9.5, .5)); else if (e < 3.5) f = .55 * listra(u * 24., .16); else if (e < 4.5) f = degrau(v - 1.17);
  else if (e < 5.5) f = vCorpo.z > 0. ? degrau(.055 - length(vec2(vCorpo.x, (v - 1.19) * 1.15))) * (1. - .85 * degrau(.03 - length(vec2(vCorpo.x - .012, v - 1.195)))) : 0.;
  else if (e < 6.5) { vec2 g = vec2(u * 16. + .5 * floor(v * 16.), v * 16.); float a = fwidth(v) * 16. + 1e-4; f = mix(1. - smoothstep(.27 - a, .27 + a, length(fract(g) - .5)), .23, clamp(a * 2. - .4, 0., 1.)); } else f = degrau(.045 - abs(v - 1.14));
  diffuseColor.rgb = mix(diffuseColor.rgb, vAcento, f); }`;
const ESTAMPAR_DEF = `varying vec3 vCorpo; varying vec3 vAcento; varying float vEst;
float listra(float u, float w) { float a = fwidth(u) + 1e-4, d = abs(fract(u) - .5); return mix(1. - smoothstep(w * .5 - a, w * .5 + a, d), w, clamp(a * 2. - .4, 0., 1.)); }
float degrau(float d) { float a = fwidth(d) + 1e-5; return smoothstep(-a, a, d); }`;
function articular(m, cor) {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${JUNTAS_DEF}${cor ? TOM_DEF : ""}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${JUNTAS}`);
    if (!cor) return;
    s.vertexShader = s.vertexShader.replace("#include <color_vertex>", `#include <color_vertex>\n${PINTA}`).replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n{ float cint = smoothstep(.55, .95, position.y); objectNormal = normalize(juntar(position + normal, cint) - juntar(position, cint)); }");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n${ESTAMPAR_DEF}`).replace("#include <color_fragment>", `#include <color_fragment>\n${ESTAMPAR}`);
  };
  m.customProgramCacheKey = () => `corpo${cor ? 1 : 0}`; return m;
}
export const novoMaterial = () => articular(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .88 }), true);
const daSombra = articular(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), false);
const DA_PESSOA = [["ia", 4], ["ib", 4], ["ic", 3], ["itom", 4], ["iest", 2]];
export const lote = (geo, mt, n) => {
  const o = new THREE.InstancedMesh(geo, mt, n); for (const [k, t] of DA_PESSOA) { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * t), t); a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute(k, a); }
  o.customDepthMaterial = daSombra; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; return o;
};
export const mudou = (o) => { o.instanceMatrix.needsUpdate = true; for (const [k] of DA_PESSOA) o.geometry.attributes[k].needsUpdate = true; };
// as cores da pessoa p (vestir) no lugar i do lote
export const colorir = (a, i, p) => { a.itom.setXYZW(i, p.cor, p.calca, p.cabelo, p.pele); a.iest.setXY(i, p.estampa, p.acento); };
