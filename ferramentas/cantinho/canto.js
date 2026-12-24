// Um canto de 2 × 2 m da casa em Asakusa, para comparar jeitos de fazer cenário (ver LEIAME.md).
// A forma dos objetos é a mesma em todas as versões; só mudam material e luz.
//   1: como o jogo é hoje (texturas desenhadas em código, luz calculada na hora)
//   2: texturas reais do Poly Haven, mesma luz da 1
//   3: texturas da 2 e luz gravada no Blender (gravar-luz.py)
//   4: a 1 com rastros de vida e movimento (vida.js)
import * as THREE from "three";
import { mergeVertices } from "../../jogo/vendor/addons/utils/BufferGeometryUtils.js";
import { mat, caixa, cano, torno, cabo, placa, grupo, muro, pintar, madeira, juntar } from "../../jogo/formas3d.js";

export const LX = 2.7, LZ = 3, TETO = 2.3;                 // o que existe em volta do canto, para a câmera não ver o fim
export const JAN = { x0: .36, x1: 1.96, y0: .42, y1: 1.72 }; // a janela, na parede do fundo (z = 0)
export const SOL = new THREE.Vector3(1.55, 2.02, -2.45);   // de onde vem o sol
export const LAMPADA = [.27, .3, .3];
export const MOVEIS = { camera: { em: [.93, .333, 1.2], giro: .5 }, planta: { em: [.2, .44, .84], giro: .4 } };

// ---------- materiais ----------
const grao = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = Math.random() < .5 ? `rgba(90,70,45,${a})` : `rgba(255,255,255,${a * 1.6})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 2); } };
const rep = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

function comuns() { // iguais nas três
  return {
    ceramica: mat(0x5a6f6a, .3), barro: mat(0x8a4a33, .55), cha: mat(0x7c8436, .15), ferro: mat(0x222326, .5, .3), latao: mat(0xb08a45, .35, .85),
    moldura: mat(0x222326, .6, .2), branco: mat(0xf1ede3, .8), heri: mat(0x2f3a2c, .9),
    livro1: mat(0x8c2f2a, .8), livro2: mat(0x2d4a63, .8), livro3: mat(0xd8cfb8, .8), filme: mat(0xe2b33a, .7),
    foto1: mat(0xffffff, .45, 0, { map: foto(0) }), foto2: mat(0xffffff, .45, 0, { map: foto(1) }), foto3: mat(0xffffff, .45, 0, { map: foto(2) }),
  };
}
function foto(tipo) {
  return pintar(420, 300, (g, w, h) => {
    const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, "#8f8f8d"); c.addColorStop(1, "#f0efec"); g.fillStyle = c; g.fillRect(0, 0, w, h);
    if (tipo === 0) { g.fillStyle = "#4d4d4c"; g.beginPath(); g.moveTo(0, h); g.lineTo(190, 90); g.lineTo(230, 90); g.lineTo(w, h); g.fill(); g.fillStyle = "#f4f4f1"; g.beginPath(); g.moveTo(150, 128); g.lineTo(190, 90); g.lineTo(230, 90); g.lineTo(272, 130); g.lineTo(235, 118); g.lineTo(210, 136); g.lineTo(185, 116); g.fill(); g.fillStyle = "#222"; g.fillRect(0, 262, w, 38); }
    else if (tipo === 1) { g.fillStyle = "#333"; g.fillRect(0, 230, w, 70); g.fillStyle = "#222"; for (const x of [110, 290]) g.fillRect(x, 70, 20, 190); g.fillRect(70, 62, 280, 18); g.fillRect(92, 104, 236, 12); }
    else { g.fillStyle = "#2a2a2a"; g.fillRect(0, 205, w, 95); g.fillStyle = "#575756"; g.fillRect(60, 95, 300, 115); g.fillStyle = "#e9e9e4"; for (let i = 0; i < 5; i++) g.fillRect(80 + i * 55, 118, 40, 38); }
  });
}
export function materiaisDeHoje() {
  return {
    ...comuns(),
    tatami: mat(0xffffff, .9, 0, { map: rep(pintar(1024, 1024, (g, w, h) => {
      g.fillStyle = "#b5ab78"; g.fillRect(0, 0, w, h); grao(g, w, h, 9000, .05);
      for (let x = 0; x < w; x += 6) { g.fillStyle = `rgba(80,72,30,${.06 + Math.random() * .1})`; g.fillRect(x, 0, 2, h); }
      g.fillStyle = "#3f4f34"; for (const y of [0, h / 2 - 17, h / 2, h - 17]) g.fillRect(0, y, w, 17);
    })) }),
    parede: mat(0xffffff, .95, 0, { map: rep(pintar(512, 512, (g, w, h) => { g.fillStyle = "#d9c9a6"; g.fillRect(0, 0, w, h); grao(g, w, h, 9000, .05); })) }),
    viga: mat(0xffffff, .5, 0, { map: madeira([27, 40, 40]) }), forro: mat(0xffffff, .6, 0, { map: madeira([30, 40, 48], [1, 1], 5) }),
    mesa: mat(0xffffff, .42, 0, { map: madeira([20, 42, 28]) }), movel: mat(0xffffff, .5, 0, { map: madeira([22, 42, 30]) }), caixilho: mat(0xffffff, .55, 0, { map: madeira([33, 42, 55]) }),
    tecido: mat(0x35507a, 1), papel: mat(0xfff6e4, .9, 0, { emissive: 0xffe9c8, emissiveIntensity: .5, side: THREE.DoubleSide }),
    abajur: mat(0xfff0d0, .9, 0, { emissive: 0xffc27a, emissiveIntensity: .9, side: THREE.DoubleSide }),
  };
}
// METROS: quanto a imagem cobre de verdade (o Poly Haven informa); a peça ganha o desenho nesse tamanho.
export const METROS = { tatami: 1.8, parede: 2, viga: .8, forro: 1.13, mesa: 1, movel: 1, caixilho: .8, tecido: .27 };
export const ARQUIVOS = ["tatami", "parede", "madeira-clara", "madeira-escura", "forro", "tecido"];
export async function materiaisReais(pasta, aniso = 8) {
  const l = new THREE.TextureLoader(), t = {};
  await Promise.all(ARQUIVOS.flatMap(n => [["cor", true], ["relevo", false], ["arm", false]].map(async ([k, srgb]) => {
    const x = rep(await l.loadAsync(`${pasta}${n}-${k}.webp`)); if (srgb) x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = aniso; (t[n] ||= {})[k] = x;
  })));
  const m = (n, cor = 0xffffff, relevo = 1, brilho = 1) => mat(cor, brilho, 0, { map: t[n].cor, normalMap: t[n].relevo, normalScale: new THREE.Vector2(relevo, relevo), roughnessMap: t[n].arm, aoMap: t[n].arm });
  const h = materiaisDeHoje();
  return { ...comuns(), papel: h.papel, abajur: h.abajur, tatami: m("tatami", 0xffffff, 1.4), parede: m("parede", 0xffffff, .55), viga: m("madeira-clara", 0xb98c62), caixilho: m("madeira-clara", 0xe0b98c),
    forro: m("forro"), mesa: m("madeira-escura", 0xffffff, 1, .8), movel: m("madeira-escura", 0xe0c8b8), tecido: m("tecido", 0xffffff, 1.5) };
}

// Desenho do tamanho real: cada face usa os dois eixos dela, e o veio segue o lado mais comprido da peça.
function uvReal(raiz, nomes) {
  let n = 0; raiz.updateMatrixWorld(true);
  raiz.traverse(o => {
    const metros = o.isMesh && METROS[nomes.get(o.material)]; if (!metros || o.userData.uvPronto) return;
    if (o.geometry.index) o.geometry = o.geometry.toNonIndexed();
    const g = o.geometry; g.computeBoundingBox();
    const s = g.boundingBox.getSize(new THREE.Vector3()).toArray(), p = g.attributes.position, uv = g.attributes.uv, longo = s.indexOf(Math.max(...s)), d = ++n * .377;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), v = [a, b, c];
    for (let i = 0; i < p.count; i += 3) {
      v.forEach((q, k) => q.fromBufferAttribute(p, i + k));
      const f = b.clone().sub(a).cross(c.clone().sub(a)).toArray().map(Math.abs), face = f.indexOf(Math.max(...f));
      const eixos = [0, 1, 2].filter(e => e !== face), U = eixos.includes(longo) ? longo : eixos[0], V = eixos.find(e => e !== U);
      v.forEach((q, k) => { const t = q.toArray(); uv.setXY(i + k, t[U] / metros + d, t[V] / metros + d * 1.7); });
    }
  });
}

// ---------- o canto ----------
export function montarCanto(M, { real = false, vida = false } = {}) {
  const c = new THREE.Group(), nomes = new Map(Object.entries(M).map(([k, m]) => (m.name = k, [m, k])));
  const chapa = (pontos, m, metros) => { // parede de uma face só: pontos em ordem, desenho em metros
    const g = new THREE.BufferGeometry(), P = pontos.map(p => new THREE.Vector3(...p)), nor = P[1].clone().sub(P[0]).cross(P[2].clone().sub(P[0])).normalize();
    const uv = (p) => Math.abs(nor.y) > .5 ? [p.x / metros, p.z / metros] : [(Math.abs(nor.x) > .5 ? p.z : p.x) / metros, p.y / metros], o = [0, 1, 2, 0, 2, 3].map(i => P[i]);
    g.setAttribute("position", new THREE.Float32BufferAttribute(o.flatMap(p => p.toArray()), 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(o.flatMap(() => nor.toArray()), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(o.flatMap(uv), 2));
    const s = new THREE.Mesh(g, m); s.castShadow = s.receiveShadow = true; s.userData.uvPronto = true; c.add(s); return s;
  };
  const { x0, x1, y0, y1 } = JAN;
  // piso, paredes e forro
  chapa([[0, 0, 0], [0, 0, LZ], [LX, 0, LZ], [LX, 0, 0]], M.tatami, 1.8);
  chapa([[0, 0, LZ], [0, 0, 0], [0, TETO, 0], [0, TETO, LZ]], M.parede, 2);
  const fundo = (a, b, u, v) => chapa([[a, u, 0], [b, u, 0], [b, v, 0], [a, v, 0]], M.parede, 2);
  fundo(0, x0, 0, TETO); fundo(x1, LX, 0, TETO); fundo(x0, x1, 0, y0); fundo(x0, x1, y1, TETO);
  chapa([[0, TETO, LZ], [0, TETO, 0], [LX, TETO, 0], [LX, TETO, LZ]], M.forro, real ? METROS.forro : 2);
  for (let x = .42; x < LX; x += .45) caixa(c, .028, .026, LZ, x, TETO - .026, LZ / 2, M.viga, .003);
  // pilar do canto, travessas, rodapé
  caixa(c, .1, TETO, .1, .05, 0, .05, M.viga, .004); caixa(c, .1, TETO, .05, x1 + .09, 0, .022, M.viga, .004); caixa(c, .06, TETO, .05, x0 - .02, 0, .012, M.viga, .004);
  caixa(c, LX - .1, .09, .035, (LX + .1) / 2, y1, .0185, M.viga, .004); caixa(c, .03, .09, LZ - .1, .016, y1, (LZ + .1) / 2, M.viga, .004);
  caixa(c, LX - .1, .045, .018, (LX + .1) / 2, 0, .01, M.viga, .003); caixa(c, .018, .045, LZ - .1, .01, 0, (LZ + .1) / 2, M.viga, .003);
  // peitoril e o vão da janela
  const LJ = x1 - x0, XM = (x0 + x1) / 2;
  caixa(c, LJ + .02, .035, .2, XM, y0 - .035, -.045, M.viga, .004); caixa(c, LJ, .03, .15, XM, y1 - .03, -.075, M.viga, .003); for (const x of [x0 + .012, x1 - .012]) caixa(c, .024, y1 - y0, .15, x, y0, -.075, M.viga, .003);
  // janela de vidro com travessas, por fora
  for (const [a, z] of [[x0 + .024, -.13], [XM - .02, -.105]]) { const w = LJ / 2 - .004, h = y1 - y0 - .03; for (const x of [a + .018, a + w - .018]) caixa(c, .036, h, .022, x, y0, z, M.caixilho, .002); for (const y of [y0, y0 + h * .36, y0 + h - .04]) caixa(c, w, y === y0 || y > 1.4 ? .04 : .022, .02, a + w / 2, y, z, M.caixilho, .002); }
  // shoji: duas folhas corridas para a esquerda, uma na frente da outra; à direita a janela fica aberta
  const folha = (a, z) => {
    const w = LJ / 2 + .02, h = y1 - y0 - .032, y = y0 + .001;
    for (const x of [a + .015, a + w - .015]) caixa(c, .03, h, .024, x, y, z, M.caixilho, .002); for (const v of [y, y + h - .04]) caixa(c, w, .04, .024, a + w / 2, v, z, M.caixilho, .002);
    for (let i = 1; i < 4; i++) caixa(c, .009, h - .06, .012, a + w * i / 4, y + .03, z + .003, M.caixilho, 0); for (let i = 1; i < 6; i++) caixa(c, w - .04, .009, .012, a + w / 2, y + h * i / 6, z + .003, M.caixilho, 0);
    placa(c, w - .05, h - .07, a + w / 2, y + h / 2, z - .006, M.papel);
  };
  folha(x0 + .026, -.02); folha(x0 + .05, -.052);

  // mesa baixa redonda
  const me = grupo(c, 1.02, 0, 1.12, .3), T = .33;
  torno(me, [[0, .296], [.37, .296], [.386, .301], [.392, .312], [.388, .325], [.378, T], [0, T]], 0, 0, 0, M.mesa, 72);
  const saia = torno(me, [[.27, .245], [.282, .245], [.282, .297], [.27, .297], [.27, .245]], 0, 0, 0, M.mesa, 48); saia.name = "saia";
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, p = grupo(me, Math.cos(a) * .265, 0, Math.sin(a) * .265, -a); caixa(p, .034, .3, .05, 0, 0, 0, M.mesa, .006); }
  // bule, dois copos, fotos e rolos de filme
  const bu = grupo(me, .13, T, -.15, -.5); torno(bu, [[0, 0], [.042, 0], [.06, .018], [.064, .038], [.056, .06], [.036, .072], [.034, .076], [.012, .083], [.008, .088], [.011, .096], [.006, .1], [0, .1]], 0, 0, 0, M.barro, 48);
  cabo(bu, [[0, .04, .055], [0, .056, .085], [0, .078, .103]], .0095, M.barro, 12); cabo(bu, [[.05, .045, 0], [.09, .056, 0], [.135, .066, 0]], .0085, M.barro, 12);
  const copo = (x, z) => { const o = grupo(me, x, T, z); torno(o, [[0, 0], [.023, 0], [.03, .012], [.032, .066], [.029, .066], [.027, .014], [0, .01]], 0, 0, 0, M.ceramica); cano(o, .0278, .0278, .001, 0, .05, 0, M.cha); };
  copo(-.03, -.21); copo(.25, .04);
  [["foto1", .1, .16, .2], ["foto2", .17, .2, -.35], ["foto3", .02, .24, .7]].forEach(([m, x, z, r], i) => { const f = grupo(me, x, T + .0004 + i * .0011, z, r); caixa(f, .13, .001, .09, 0, 0, 0, M.branco, 0); const p = placa(f, .118, .08, 0, .0013, 0, M[m]); p.rotation.x = -Math.PI / 2; });
  for (const [x, z, r] of [[-.24, .13, 0], [-.27, .07, 1]]) { const f = grupo(me, x, T, z, r); cano(f, .0125, .0125, .042, 0, .001, 0, M.filme, 24); cano(f, .0132, .0132, .003, 0, .043, 0, M.ferro, 24); cano(f, .0132, .0132, .003, 0, 0, 0, M.ferro, 24); cano(f, .005, .005, .005, 0, .046, 0, M.ferro, 16); }

  // almofada com volume, costura e botão no meio
  const almofada = (x, z, r, y = 0) => {
    const L = .54, H = .1, geo = mergeVertices(new THREE.BoxGeometry(L, H, L, 40, 4, 40).deleteAttribute("uv").deleteAttribute("normal")), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / L * 2, v = p.getZ(i) / L * 2, s = p.getY(i) / H * 2, m = Math.max(Math.abs(u), Math.abs(v)), q = Math.hypot(u, v), canto = Math.abs(u * v);
      const alt = Math.pow(Math.max(0, 1 - m ** 4), .5) * (1 - (vida ? .5 * Math.exp(-((u + .1) ** 2 + v * v) * 3.2) : .55 * Math.exp(-q * q * 26))) * (1 - .25 * canto) + .06, onda = Math.sin(Math.atan2(v, u) * 16) * .0022 * Math.exp(-q * 3.2) + Math.sin(u * 19 + v * 3) * Math.max(0, m - .72) * .008;
      p.setXYZ(i, u * L / 2 * (1 - .06 * (1 - canto)), H / 2 + s * H / 2 * alt + (s > 0 ? onda : 0), v * L / 2 * (1 - .06 * (1 - canto)));
    }
    geo.computeVertexNormals(); geo.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(p.count * 2), 2));
    const g = grupo(c, x, y, z, r), o = new THREE.Mesh(geo, M.tecido); o.castShadow = o.receiveShadow = true; g.add(o); caixa(g, .012, .01, .012, 0, vida ? .05 : .064, 0, M.livro3, .004);
  };
  almofada(1.22, 1.78, vida ? -.42 : .16);

  // cômoda baixa com livros; por cima, um quadro
  const co = grupo(c, .2, 0, 1.12, Math.PI / 2), CL = .92, CH = .44;
  caixa(co, CL, .024, .37, 0, CH - .024, 0, M.movel, .004); for (const x of [-CL / 2 + .012, CL / 2 - .012]) caixa(co, .024, CH - .024, .35, x, 0, 0, M.movel, .003); caixa(co, CL - .05, .04, .33, 0, 0, 0, M.movel, 0);
  for (const y of [.045, .232]) for (const x of [-.22, .22]) { const ab = vida && y > .2 && x < 0 ? .1 : 0, co_ = grupo(co, 0, 0, ab); caixa(co_, .43, .178, .33, x, y, .008, M.movel, .003); caixa(co_, .05, .05, .003, x, y + .065, .173, M.ferro, .001); cabo(co_, [[x - .02, y + .1, .176], [x - .018, y + .078, .186], [x + .018, y + .078, .186], [x + .02, y + .1, .176]], .0028, M.ferro, 16); }
  const li = grupo(co, -.2, CH, .01, .06); let ly = 0; [["livro2", .2, .026, .145], ["livro3", .19, .018, .14], ["livro1", .175, .022, .125]].forEach(([m, w, h, d], i) => { const b = grupo(li, 0, ly, 0, i * .13 - .08); caixa(b, w, h, d, 0, 0, 0, M[m], .002); caixa(b, w - .008, h - .006, d - .004, 0, .003, .005, M.branco, 0); ly += h; });
  const qd = grupo(c, .002, 1.08, 1.2, Math.PI / 2); caixa(qd, .44, .33, .02, 0, 0, .01, M.moldura, .003); placa(qd, .41, .3, 0, .165, .0206, M.branco); placa(qd, .28, .2, 0, .165, .0212, M.foto1);

  // luminária de papel no chão (andon)
  const [ax, , az] = LAMPADA, an = grupo(c, ax, 0, az, .15); for (const x of [-.09, .09]) for (const z of [-.09, .09]) caixa(an, .014, .52, .014, x, 0, z, M.movel, .002);
  for (const y of [.05, .5]) for (const s of [-1, 1]) { caixa(an, .18, .012, .012, 0, y, s * .09, M.movel, .001); caixa(an, .012, .012, .18, s * .09, y, 0, M.movel, .001); } caixa(an, .19, .012, .19, 0, .038, 0, M.movel, .001);
  for (let i = 0; i < 4; i++) { const f = grupo(an, 0, 0, 0, i * Math.PI / 2); placa(f, .17, .44, 0, .282, .084, M.abajur); for (const y of [.2, .35]) caixa(f, .17, .005, .005, 0, y, .088, M.movel, 0); }

  // casca por fora, que não se vê: impede o sol de vazar pelas emendas e por trás das paredes
  const casca = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); casca.name = "casca";
  for (const b of [[-.5, LX + 6, TETO + .004, TETO + .1, -.02, LZ + 1], [-.5, -.004, -.1, TETO + .1, -.02, LZ + 1], [-.5, x0, -.1, TETO + .1, -.02, -.004], [x1, LX + 6, -.1, TETO + .1, -.02, -.004], [x0, x1, -.1, y0 - .036, -.02, -.004], [x0, x1, y1, TETO + .1, -.02, -.004]]) muro(c, ...b, casca);

  if (real) uvReal(c, nomes);
  juntar(c);
  c.traverse(o => { if (o.isMesh) o.name = o.material.name; });
  return c;
}

// O que se vê pela janela: céu de fim de tarde e telhados, fora de foco. Igual nas três.
export function fundoDaJanela() {
  const t = pintar(1024, 768, (g, w, h) => {
    const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, "#a9c4d8"); c.addColorStop(.42, "#f3dcb4"); c.addColorStop(.62, "#ffe6b0"); g.fillStyle = c; g.fillRect(0, 0, w, h); g.filter = "blur(5px)";
    for (const [x, y, l, cor] of [[60, 420, 330, "#a58f86"], [420, 440, 300, "#98867f"], [730, 400, 330, "#a08a80"], [-60, 520, 420, "#6f6a70"], [330, 545, 400, "#645e66"], [720, 520, 380, "#6d666c"]]) { g.fillStyle = cor; g.beginPath(); g.moveTo(x - 20, y + 50); g.lineTo(x + l * .22, y); g.lineTo(x + l * .78, y); g.lineTo(x + l + 20, y + 50); g.fill(); g.fillStyle = "#c2ad92"; g.fillRect(x + 10, y + 50, l - 20, 300); g.fillStyle = "#6b6460"; for (let i = 0; i < 3; i++) g.fillRect(x + 40 + i * l * .3, y + 78, l * .16, 40); }
    g.strokeStyle = "#5a5558"; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 210); g.quadraticCurveTo(500, 290, 1024, 180); g.stroke(); g.fillStyle = "#5a5558"; g.fillRect(780, 120, 16, 500);
  });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(6, 4.5), new THREE.MeshBasicMaterial({ map: t })); o.position.set(.2, .9, -3); o.name = "fora"; return o;
}
