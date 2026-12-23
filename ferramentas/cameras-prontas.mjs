// Prepara as câmeras prontas do Sketchfab (CC BY 4.0) para o jogo: tira da cena o que não é a câmera, põe de frente (+z) e reta,
// acerta materiais e grava as quatro versões (completa, perto, longe e distante) em jogo/modelos/. Autores e links: jogo/modelos/CATALOGO.md.
// Uso, de uma pasta com os pacotes instalados (npm i @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer sharp):
//   node cameras-prontas.mjs <pasta dos originais> <pasta de saída> [nome ...]
// Na pasta dos originais: x_<nome>/scene.gltf (o zip "glTF" do Sketchfab, aberto).
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { pathToFileURL } from "node:url";
const pedir = createRequire(path.join(process.cwd(), "x.js")), traz = (n) => import(pathToFileURL(pedir.resolve(n)).href);
const { NodeIO } = await traz("@gltf-transform/core"), { ALL_EXTENSIONS } = await traz("@gltf-transform/extensions");
const { weld, simplify, textureCompress, meshopt, prune, dedup, flatten, join, metalRough, cloneDocument, transformPrimitive, getBounds, normals } = await traz("@gltf-transform/functions");
const { MeshoptSimplifier, MeshoptEncoder, MeshoptDecoder } = await traz("meshoptimizer"), sharp = (await traz("sharp")).default;
const [ORIG, SAIDA, ...SO] = process.argv.slice(2);

const contraste = (k, d) => (b) => sharp(b).linear(k, d).png().toBuffer();
// a 503CX pronta é a edição azul e dourada: tira a cor (azul vira preto, dourado vira cromado) e guarda só os vermelhos
async function classica(b) { const { data: p, info } = await sharp(b).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < p.length; i += 3) { const [r, g, a] = [p[i], p[i + 1], p[i + 2]]; if (r > 90 && r > g * 1.9 && r > a * 1.9) continue; const azul = a > r * 1.25 && a > 25, y = (r * .3 + g * .59 + a * .11) * (azul ? .55 : 1); p[i] = p[i + 1] = p[i + 2] = y; }
  return sharp(p, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toBuffer(); }

// giro: graus em torno de y para a frente ficar em +z; reto: endireita sozinho (1 pelas faces, 2 pela menor caixa); fora/so: partes pelo nome;
// caixa: só os triângulos dentro de [xmin, xmax, ymin, ymax, zmin, zmax], em fração do raio da cena, antes do giro;
// o autor da K-1 escreveu "PENTEX" no corpo e na lente: redesenha as letras (a textura é de cabeça para baixo)
async function pentax(uri, img) {
  const letreiro = (w, h, cor, fundo, gira = 0) => sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * 8}" height="${h * 8}"><rect width="100%" height="100%" fill="${fundo}"/><text x="50%" y="${h * 6.6}" font-family="DejaVu Sans" font-weight="bold" font-size="${h * 7}" textLength="${w * 7.7}" lengthAdjust="spacingAndGlyphs" text-anchor="middle" fill="${cor}">PENTAX</text></svg>`)).resize(w, h).flip().toBuffer().then((b) => (gira ? sharp(b).rotate(gira).toBuffer() : b));
  if (/K-I_baseColor/.test(uri)) return sharp(img).composite([{ input: await letreiro(178, 42, "#fff", "#111"), left: 1553, top: 689 }]).png().toBuffer();
  if (/K-I_normal/.test(uri)) return sharp(img).composite([{ input: { create: { width: 184, height: 46, channels: 3, background: { r: 128, g: 128, b: 255 } } }, left: 1550, top: 687 }]).png().toBuffer();
  if (/DAF85mm.*baseColor/.test(uri)) { const A = await sharp(img).extract({ left: 1210, top: 222, width: 14, height: 20 }).resize(12, 20, { fit: "fill" }).toBuffer(), liso = await sharp(img).extract({ left: 1160, top: 222, width: 14, height: 20 }).toBuffer();
    return sharp(img).composite([{ input: liso, left: 1272, top: 222 }, { input: A, left: 1273, top: 222 }, { input: await letreiro(72, 20, "#fff", "#121212"), left: 487, top: 624 }]).png().toBuffer(); }
  return null;
}

// retoque: conserto na textura; deitada: giro em x; chao: corta o que fica abaixo dessa altura (o prato do tripé); frente: tampa a frente da lente com vidro escuro liso;
// vidro: material que vira vidro escuro; gravura: [texto, x, y, largura, altura] na frente; cor: acerto na textura; tex: lado máximo da completa
export const CAMERAS = {
  k1000: { reto: 1, vidro: /transmission/ }, leicam2: { de: "m2", giro: 180 }, f1: { fora: /String|Photo|Web|Roll|SD_Card|Floor/, reto: 1 },
  mesuper: { reto: 1, tex: 4096, cor: contraste(1.25, -38) }, polsx70: { de: "sx70", giro: 90, reto: 2 }, ymat124: { de: "mat124g" },
  lomolca: { de: "lca", giro: -90, fora: /^Part(2[89]|3[0-3])_/ }, instax8: { de: "mini8", reto: 1, tex: 4096, cor: contraste(1.1, -30) }, xt2: { giro: 90 },
  xt30: { giro: 180, reto: 1, tex: 4096, chao: .215, frente: { x: 0, y: 0, raio: .2 } }, "5d4": { de: "d5iv", giro: 180 }, "60d": { de: "e60d" }, g9x2: {},
  nd5200: { de: "d5300", reto: 1, tex: 4096 }, h503cx: { giro: 180, cor: classica }, exakta: { giro: 180 },
  zorki4: { gravura: ["ЗОРКИЙ-4", .112, .53, .088, .018] }, k1: { deitada: 90, fora: /^Object_25$/, retoque: pentax },
  "4000d": { de: "e400d", vidro: /transmission/ }, ql19: { reto: 1, tex: 4096, frente: { raio: .16 } }, x300: { giro: -90 }, ph2: { de: "h2", fora: /^Ribbon|^Pins|^Rings/ }, mamc330: { de: "c330", giro: 90 },
  yt4: { de: "t4", caixa: [-.68, -.03, -9, 9, -9, 9] }, kiev60: { reto: 1, tex: 4096 }, holga120: { de: "holga", reto: 1, tex: 4096 }, spotf: { reto: 1 },
};

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder, "meshopt.decoder": MeshoptDecoder });
await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready, MeshoptDecoder.ready]);
const R = Math.PI / 180, prims = (d) => d.getRoot().listMeshes().flatMap((m) => m.listPrimitives());
const conta = (d) => prims(d).reduce((s, p) => s + (p.getIndices() || p.getAttribute("POSITION")).getCount() / 3, 0);
const mult = (a, b) => { const r = Array(9).fill(0); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) r[i * 3 + j] += a[i * 3 + k] * b[k * 3 + j]; return r; };
const rot = (x, y, z) => { const [a, b, c] = [x, y, z].map((v) => v * R), C = Math.cos, S = Math.sin;
  return mult(mult([1, 0, 0, 0, C(a), -S(a), 0, S(a), C(a)], [C(b), 0, S(b), 0, 1, 0, -S(b), 0, C(b)]), [C(c), -S(c), 0, S(c), C(c), 0, 0, 0, 1]); };
const mat4 = (m, t = [0, 0, 0]) => [m[0], m[3], m[6], 0, m[1], m[4], m[7], 0, m[2], m[5], m[8], 0, ...t, 1];
const girar = (d, m, t) => { const s = new Set(); for (const p of prims(d)) if (!s.has(p)) { s.add(p); transformPrimitive(p, mat4(m, t)); } };

function achatar(d) { // tudo em coordenadas do mundo, um nó só, sem reaproveitar vértices entre malhas
  const cena = d.getRoot().getDefaultScene() || d.getRoot().listScenes()[0], fim = [];
  cena.traverse((n) => { const m = n.getMesh(); if (m) for (const p of m.listPrimitives()) fim.push([n.getName() + "|" + m.getName(), p, n.getWorldMatrix()]); });
  const malha = d.createMesh("camera"), no = d.createNode("camera").setMesh(malha);
  for (const [nome, p, w] of fim) { const q = p.clone(); for (const s of q.listSemantics()) { const a = q.getAttribute(s); if (/COLOR|TANGENT|JOINTS|WEIGHTS|TEXCOORD_[1-9]/.test(s) && !(s === "COLOR_0")) q.setAttribute(s, null); else q.setAttribute(s, a.clone()); }
    if (q.getIndices()) q.setIndices(q.getIndices().clone()); transformPrimitive(q, w); q.setExtras({ nome }); malha.addPrimitive(q); }
  for (const f of cena.listChildren()) cena.removeChild(f); cena.addChild(no); d.getRoot().listAnimations().forEach((a) => a.dispose()); return malha;
}
function cortar(d, malha, fica) { for (const p of malha.listPrimitives()) {
  const P = p.getAttribute("POSITION"), I = p.getIndices(), n = (I || P).getCount(), r = [], e = [0, 0, 0];
  for (let i = 0; i < n; i += 3) { const t = [0, 1, 2].map((k) => (I ? I.getScalar(i + k) : i + k)), m = [0, 0, 0]; for (const v of t) { P.getElement(v, e); for (let k = 0; k < 3; k++) m[k] += e[k] / 3; } if (fica(m)) r.push(...t); }
  if (!r.length) malha.removePrimitive(p); else p.setIndices(d.createAccessor().setType("SCALAR").setArray(new Uint32Array(r)).setBuffer(d.getRoot().listBuffers()[0])); } }
function peca(d, malha, pos, uv, idx, mat) { const b = d.getRoot().listBuffers()[0], ac = (t, x) => d.createAccessor().setType(t).setArray(x).setBuffer(b);
  malha.addPrimitive(d.createPrimitive().setMaterial(mat).setAttribute("POSITION", ac("VEC3", new Float32Array(pos))).setAttribute("NORMAL", ac("VEC3", new Float32Array(pos.map((_, i) => +(i % 3 === 2))))).setAttribute("TEXCOORD_0", ac("VEC2", new Float32Array(uv))).setIndices(ac("SCALAR", new Uint16Array(idx)))); }
function filtrar(d, malha, c) {
  const b = getBounds(d.getRoot().listScenes()[0]), centro = b.min.map((v, i) => (v + b.max[i]) / 2), raio = Math.hypot(...b.min.map((v, i) => b.max[i] - v)) / 2;
  for (const p of malha.listPrimitives()) {
    if (c.fora?.test(p.getExtras().nome.split("|")[0]) || c.fora?.test(p.getExtras().nome.split("|")[1])) { malha.removePrimitive(p); continue; }
  }
  if (c.caixa) cortar(d, malha, (m) => m.every((v, k) => { const u = (v - centro[k]) / raio; return u > c.caixa[k * 2] && u < c.caixa[k * 2 + 1]; }));
}
function normais(malha) { // direção e área das faces, juntas em 4 mil grupos
  const g = new Map(), a = [0, 0, 0], b = [0, 0, 0], c = [0, 0, 0];
  for (const p of malha.listPrimitives()) { const P = p.getAttribute("POSITION"), I = p.getIndices(), n = (I || P).getCount(); const k = (i) => (I ? I.getScalar(i) : i);
    for (let i = 0; i < n; i += 3) { P.getElement(k(i), a); P.getElement(k(i + 1), b); P.getElement(k(i + 2), c); const u = b.map((v, j) => v - a[j]), w = c.map((v, j) => v - a[j]);
      const x = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...x); if (!l) continue; const q = x.map((v) => Math.round(v / l * 40)).join(); const e = g.get(q) || [0, 0, 0]; for (let j = 0; j < 3; j++) e[j] += x[j]; g.set(q, e); } }
  return [...g.values()].map((e) => { const l = Math.hypot(...e) || 1; return [e[0] / l, e[1] / l, e[2] / l, l]; }).sort((x, y) => y[3] - x[3]).slice(0, 4000);
}
function pelasFaces(malha) { // quanto mais área olhando para os eixos, mais reta
  const N = normais(malha), nota = (m) => { let t = 0; for (const n of N) for (let a = 0; a < 3; a++) { const v = m[a * 3] * n[0] + m[a * 3 + 1] * n[1] + m[a * 3 + 2] * n[2]; t += n[3] * v ** 40; } return -t; };
  let a = [0, 0, 0], v = Infinity; for (let y = -32; y <= 32; y += 4) for (let x = -12; x <= 12; x += 4) for (let z = -12; z <= 12; z += 4) { const w = nota(rot(x, y, z)) * (1 - (Math.abs(x) + Math.abs(y) + Math.abs(z)) * .002); if (w < v) { v = w; a = [x, y, z]; } }
  v = nota(rot(...a)); for (const s of [2, 1, .5, .25, .1]) for (let mudou = true; mudou;) { mudou = false; for (let i = 0; i < 3; i++) for (const q of [s, -s]) { const b = [...a]; b[i] += q; const w = nota(rot(...b)); if (w < v - 1e-12) { a = b; v = w; mudou = true; } } }
  return a.map((x) => +x.toFixed(2));
}
function endireitar(malha) {
  const pts = [], e = [0, 0, 0]; let n = 0; for (const p of malha.listPrimitives()) n += p.getAttribute("POSITION").getCount();
  const passo = Math.max(1, Math.floor(n / 6000)); let k = 0;
  for (const p of malha.listPrimitives()) { const P = p.getAttribute("POSITION"); for (let i = 0; i < P.getCount(); i++) if (k++ % passo === 0) { P.getElement(i, e); pts.push([...e]); } }
  // área das três faces da caixa, com os extremos aparados (0,5%) para alça e poeira do escaneamento não mandarem
  const vol = (m) => { const l = [0, 1, 2].map((a) => { const v = pts.map((p) => m[a * 3] * p[0] + m[a * 3 + 1] * p[1] + m[a * 3 + 2] * p[2]).sort((x, y) => x - y), c = Math.floor(v.length * .005); return v[v.length - 1 - c] - v[c]; }); return l[0] * l[1] + l[1] * l[2] + l[0] * l[2]; };
  let a = [0, 0, 0], v = vol(rot(...a)); for (const s of [8, 4, 2, 1, .5, .25]) for (let volta = 0, mudou = true; mudou && volta < 8; volta++) { mudou = false; for (let i = 0; i < 3; i++) for (const q of [s, -s]) { const b = [...a]; b[i] += q; const w = vol(rot(...b)); if (w < v * .9999) { a = b; v = w; mudou = true; } } }
  return a;
}
async function preparar(nome) {
  const c = CAMERAS[nome], d = await io.read(`${ORIG}/x_${c.de || nome}/scene.gltf`); await d.transform(metalRough());
  if (c.retoque) for (const t of d.getRoot().listTextures()) { const b = await c.retoque(t.getURI(), t.getImage()); if (b) t.setImage(b).setMimeType("image/png"); }
  const malha = achatar(d); filtrar(d, malha, c); await d.transform(prune());
  if (c.deitada) girar(d, rot(c.deitada, 0, 0)); if (c.giro) girar(d, rot(0, c.giro, 0)); let ang = [0, 0, 0]; if (c.reto) { ang = c.reto === 1 ? pelasFaces(malha) : endireitar(malha); girar(d, rot(...ang)); } if (c.ajuste) girar(d, rot(...c.ajuste));
  if (c.chao) { const q = getBounds(d.getRoot().listScenes()[0]), y = q.min[1] + (q.max[1] - q.min[1]) * c.chao; const zc = q.min[2] + (q.max[2] - q.min[2]) * .42; cortar(d, malha, (m) => m[1] > y || m[2] > zc); }
  const b = getBounds(d.getRoot().listScenes()[0]), L = b.max.map((v, i) => v - b.min[i]), k = c.tamanho ? c.tamanho / Math.max(...L) : 1 / Math.max(...L);
  girar(d, [k, 0, 0, 0, k, 0, 0, 0, k], [-(b.min[0] + b.max[0]) / 2 * k, -b.min[1] * k, -(b.min[2] + b.max[2]) / 2 * k]);
  for (const m of d.getRoot().listMaterials()) { const x = m.getExtension("KHR_materials_transmission"), u = m.getExtension("KHR_materials_unlit");
    if (u) m.setMetallicFactor(0).setRoughnessFactor(.62); m.setAlphaMode("OPAQUE"); if (x && c.vidro) { m.setBaseColorTexture(null).setBaseColorFactor([.02, .018, .03, 1]).setMetallicFactor(.3).setRoughnessFactor(.08).setMetallicRoughnessTexture(null); } for (const e of m.listExtensions()) if (!/specular/i.test(e.extensionName)) m.setExtension(e.extensionName, null); c.material?.(m); }
  if (c.frente) { // disco de vidro na ponta da lente: centro pela média dos vértices da frente
    const e = [0, 0, 0], v = [], zmax = L[2] * k / 2; for (const p of malha.listPrimitives()) { const P = p.getAttribute("POSITION"); for (let i = 0; i < P.getCount(); i++) { P.getElement(i, e); if (e[2] > zmax - .035) v.push([...e]); } }
    const meio = (i) => { const o = v.map((q) => q[i]).sort((x, y) => x - y), n = o.length; return (o[Math.floor(n * .01)] + o[Math.floor(n * .99)]) / 2; }, cx = meio(0), cy = meio(1), r = c.frente.raio, z = zmax - .012, pos = [cx, cy, z], uv = [0, 0], idx = [];
    for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2; pos.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z); uv.push(0, 0); if (i) idx.push(0, i, i + 1); }
    cortar(d, malha, (m) => !(Math.hypot(m[0] - cx, m[1] - cy) < r * 1.02 && m[2] > z - .03)); peca(d, malha, pos, uv, idx, d.createMaterial("vidro da lente").setBaseColorFactor([.012, .012, .022, 1]).setMetallicFactor(.35).setRoughnessFactor(.06)); }
  if (c.gravura) { const [t, x, y, w, h] = c.gravura, png = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="768" height="128"><text x="384" y="98" font-family="DejaVu Sans" font-weight="bold" font-size="104" textLength="740" lengthAdjust="spacingAndGlyphs" text-anchor="middle" fill="#111">${t}</text></svg>`)).png().toBuffer();
    // encosta na face da frente: maior z dos vértices em volta
    const e = [0, 0, 0]; let z = -9; for (const p of malha.listPrimitives()) { const P = p.getAttribute("POSITION"); for (let i = 0; i < P.getCount(); i++) { P.getElement(i, e); if (Math.abs(e[1] - y) < .05 && Math.abs(e[0]) < .4 && Math.abs(e[0]) > .0 && e[2] < .2) z = Math.max(z, e[2]); } }
    z = c.gravura[5] ?? z; const q = d.createTexture("gravura").setImage(png).setMimeType("image/png");
    peca(d, malha, [x - w / 2, y - h / 2, z + .0015, x + w / 2, y - h / 2, z + .0015, x + w / 2, y + h / 2, z + .0015, x - w / 2, y + h / 2, z + .0015], [0, 1, 1, 1, 1, 0, 0, 0], [0, 1, 2, 0, 2, 3], d.createMaterial("gravura").setBaseColorTexture(q).setAlphaMode("MASK").setMetallicFactor(.1).setRoughnessFactor(.5)); }
  if (c.cor) for (const m of d.getRoot().listMaterials()) { const t = m.getBaseColorTexture(); if (t) t.setImage(await c.cor(t.getImage())).setMimeType("image/png"); }
  await d.transform(dedup(), prune(), join(), weld());
  const T = conta(d), grava = async (pasta, alvo, erro, tex, q) => { const x = cloneDocument(d); if (T > alvo) await x.transform(simplify({ simplifier: MeshoptSimplifier, ratio: alvo / T, error: erro }));
    if (pasta === "distante" && conta(x) > 6e3) { for (const p of prims(x)) p.setAttribute("NORMAL", null); await x.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: Math.min(1, 8e3 / conta(x)), error: .02 }), normals({ overwrite: true }), weld()); } // muitas emendas de sombreado travam a redução
    await x.transform(textureCompress({ encoder: sharp, targetFormat: "webp", resize: [tex, tex], quality: q }), prune(), meshopt({ encoder: MeshoptEncoder, level: "medium" }));
    const f = path.join(SAIDA, pasta, nome + ".glb"); fs.mkdirSync(path.dirname(f), { recursive: true }); await io.write(f, x); return `${pasta || "completa"} ${Math.round(conta(x) / 1e3)}k ${(fs.statSync(f).size / 1e6).toFixed(2)}MB`; };
  const s = [await grava("", 3e5, .0005, c.tex || 2048, 86), await grava("perto", 1.2e5, .001, 1024, 82), await grava("longe", 2e4, .004, 512, 78), await grava("distante", 3e3, .05, 256, 75)];
  console.log(nome, "ângulos", ang.join(), "medidas", L.map((v) => (v * k).toFixed(3)).join(" × "), "|", s.join(" | "));
}
for (const n of SO.length ? SO : Object.keys(CAMERAS)) try { await preparar(n); } catch (e) { console.log(n, "ERRO", e.stack.split("\n").slice(0, 3).join(" ")); }
