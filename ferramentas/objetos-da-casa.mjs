// Prepara os objetos prontos da casa, da loja e da oficina: lê o original (.obj + texture.png do Google Scanned Objects, ou .glb), põe em pé, no tamanho
// real (metros), com a base em y = 0 e o centro em x = z = 0, reduz malha e textura e grava em jogo/modelos/casa/.
// Uso, de uma pasta com os pacotes instalados (npm i @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer sharp):
//   node objetos-da-casa.mjs <pasta dos originais> <pasta de saída> [nome ...]
// Na pasta dos originais: <original>/model.obj e texture.png, ou <original>.glb. Fontes e licenças: jogo/modelos/casa/CREDITOS.md.
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { pathToFileURL } from "node:url";
const pedir = createRequire(path.join(process.cwd(), "x.js")), traz = (n) => import(pathToFileURL(pedir.resolve(n)).href);
const { Document, NodeIO } = await traz("@gltf-transform/core"), { ALL_EXTENSIONS } = await traz("@gltf-transform/extensions");
const { weld, simplify, textureCompress, meshopt, prune, dedup, flatten, join, transformMesh, getBounds } = await traz("@gltf-transform/functions");
const { MeshoptSimplifier, MeshoptEncoder, MeshoptDecoder } = await traz("meshoptimizer"), sharp = (await traz("sharp")).default;
const [ORIG, SAIDA, ...SO] = process.argv.slice(2);

// altura, largura (x) ou fundo (z) em metros, ou medidas [x, y, z] para ajustar cada lado; inclina: giro em x (graus) para endireitar o que veio torto; tri: teto de triângulos; tex: lado da textura; erro: quanto a malha pode se afastar do original
const G = (original, o) => ({ original, ...o });
const OBJETOS = {
  "tenis": G("Timberland_Mens_Earthkeepers_Casco_Bay_Canvas_Oxford", { tri: 5000 }),
  "sapato": G("Great_Jones_Wingtip", { tri: 5000 }),
  "frigideira": G("Chefmate_8_Frypan", { tri: 2500 }),
  "saboneteira": G("Threshold_Bamboo_Ceramic_Soap_Dish", { tri: 2000 }),
  "toalha": G("Home_Fashions_Washcloth_Olive_Green", { tri: 5000 }),
  "despertador": G("Crosley_Alarm_Clock_Vintage_Metal", { tri: 4000 }),
  "cesto": G("Hefty_Waste_Basket_Decorative_Bronze_85_liter", { tri: 2500 }),
  "escova": G("bamboo-toothbrush", { altura: .19, tri: 4000, inclina: 35 }),
  "pasta": G("white-toothpaste-tube", { altura: .15, tri: 3000 }),
  "pato": G("yellow-rubber-duck", { altura: .075, tri: 4000 }),
  "papel": G("toilet-paper-roll", { altura: .1, tri: 3000 }),
  "panela-arroz": G("rice-cooker", { altura: .235, tri: 6000 }),
  "controle": G("tv-remote-control", { medidas: [.046, .17, .02], tri: 2500 }),
  "pantufa": G("gray-wool-slipper", { fundo: .26, tri: 5000 }),
  "espada": G("potted-snake-plant", { altura: .36, tri: 8000 }),
  "lirio": G("potted-peace-lily", { altura: .62, tri: 11000, tex: 1024 }),
  "gato": G("lucky-cat-figurine", { altura: .16, tri: 6000 }),
  "xampu": G("plastic-shampoo-bottle", { altura: .19, tri: 2500 }),
  "vaso-sanitario": G("white-porcelain-toilet", { altura: .76, tri: 6000 }),
  "cama": G("single-metal-bed-frame", { medidas: [1.15, .94, 1.9], tri: 12000, tex: 1024 }),
  "banheira": G("modern-freestanding-bathtub", { medidas: [1.38, .54, .72], tri: 6000 }),
  "pia-banheiro": G("wooden-bathroom-vanity", { medidas: [.72, 1, .44], tri: 7000 }),
  "banquinho": G("wooden-bath-stool", { medidas: [.28, .24, .24], tri: 2500 }),
  "escova-vaso": G("toilet-brush-holder", { altura: .38, tri: 2500 }),
  "cesto-roupa": G("wicker-laundry-basket", { altura: .4, tri: 4000 }),
  "lavadora": G("front-load-washing-machine", { altura: .85, tri: 6000 }),
  "ar": G("wall-air-conditioner", { largura: .78, tri: 2500 }),
  "tripe": G("camera-tripod", { altura: 1.25, tri: 9000 }),
  "geladeira": G("white-top-freezer-refrigerator", { medidas: [.56, 1.42, .55], tri: 5000 }),
  "micro-ondas": G("countertop-microwave-oven", { largura: .46, tri: 4000 }),
  "escorredor": G("dish-drying-rack", { largura: .38, tri: 8000 }),
  "chaleira-ferro": G("japanese-cast-iron-teapot", { altura: .165, tri: 5000 }),
  "movel-tv": G("tv-stand-cabinet", { medidas: [1.2, .34, .33], tri: 5000 }),
  "videogame": G("home-game-console", { largura: .22, tri: 2500, erro: .02 }),
  "manete": G("white-game-controller", { largura: .155, tri: 4000 }),
  "banco": G("three-legged-wooden-stool", { altura: .46, tri: 4000 }),
  "porta-guarda-chuva": G("umbrella-stand", { altura: .48, tri: 2000 }),
  // loja
  "caixa-registradora": G("retail-cash-register", { largura: .34, tri: 7000, tex: 1024 }),
  "calculadora": G("pocket-calculator", { altura: .16, tri: 2500 }),
  "fita": G("desktop-tape-dispenser", { altura: .07, tri: 2500 }),
  "telefone": G("office-desk-phone", { largura: .23, tri: 4500 }),
  "extintor": G("fire-extinguisher", { altura: .5, tri: 4000 }),
  "camera-teto": G("dome-security-camera", { largura: .15, tri: 1500 }),
  "caixa-aberta": G("open-cardboard-box", { medidas: [.5, .32, .46], tri: 2500 }),
  "ventilador": G("electric-table-fan", { altura: .36, tri: 7000 }),
  "escada-dobravel": G("step-ladder", { altura: 1.05, tri: 4000 }),
  "relogio-parede": G("round-classroom-wall-clock", { altura: .3, tri: 3000 }),
  "rosas": G("pink-rose-bouquet", { altura: .4, tri: 9000 }),
  "alcool": G("lotion-pump-bottle", { altura: .2, tri: 2500 }),
  // oficina
  "radio": G("vintage-wooden-radio", { altura: .25, tri: 4000 }),
  "telefone-disco": G("vintage-rotary-telephone", { largura: .24, tri: 6000 }),
  "campainha": G("silver-desk-bell", { largura: .085, tri: 2500 }),
  "luminaria": G("desk-lamp", { altura: .44, tri: 6000 }),
  "banco-espera": G("wooden-bench", { medidas: [1.15, .45, .36], tri: 2500 }),
  "planta": G("potted-cast-iron-plant", { altura: .42, tri: 7000 }),
  "microscopio": G("stereo-dissecting-microscope", { altura: .4, tri: 6000 }),
  "multimetro": G("digital-multimeter", { altura: .19, tri: 4000 }),
  "alicate": G("combination-pliers", { altura: .18, tri: 2000 }),
  "alicate-bico": G("needle-nose-pliers", { altura: .18, tri: 2000 }),
  "chave-fenda": G("flathead-screwdriver", { fundo: .2, tri: 1500 }),
  "furadeira": G("manual-hand-drill", { altura: .28, tri: 5000 }),
  "caixa-ferramentas": G("red-metal-toolbox", { largura: .4, tri: 5000 }),
  "morsa": G("bench-vise", { largura: .24, tri: 5000 }),
};

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder, "meshopt.decoder": MeshoptDecoder });
await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready, MeshoptDecoder.ready]);

// OBJ do Google Scanned Objects: um material só, z para cima, já em metros.
function lerObj(pasta) {
  const V = [], U = [], pos = [], uv = [];
  for (const l of fs.readFileSync(path.join(pasta, "model.obj"), "utf8").split("\n")) {
    const a = l.trim().split(/\s+/);
    if (a[0] === "v") V.push([+a[1], +a[3], -a[2]]); else if (a[0] === "vt") U.push([+a[1], 1 - a[2]]);
    else if (a[0] === "f") for (let i = 2; i < a.length - 1; i++) for (const k of [1, i, i + 1]) { const [v, t] = a[k].split("/"); pos.push(...V[v - 1]); uv.push(...U[t - 1]); }
  }
  // normais suaves por posição
  const N = new Map(), ch = (i) => `${pos[i * 3]},${pos[i * 3 + 1]},${pos[i * 3 + 2]}`, n = pos.length / 3, nor = [];
  for (let i = 0; i < n; i += 3) {
    const p = (k, e) => pos[(i + k) * 3 + e], u = [0, 1, 2].map(e => p(1, e) - p(0, e)), w = [0, 1, 2].map(e => p(2, e) - p(0, e));
    const c = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    for (let k = 0; k < 3; k++) { const s = N.get(ch(i + k)) || [0, 0, 0]; for (let e = 0; e < 3; e++) s[e] += c[e]; N.set(ch(i + k), s); }
  }
  for (let i = 0; i < n; i++) { const s = N.get(ch(i)), l = Math.hypot(...s) || 1; nor.push(s[0] / l, s[1] / l, s[2] / l); }
  const d = new Document(), b = d.createBuffer(), ac = (t, x) => d.createAccessor().setType(t).setArray(new Float32Array(x)).setBuffer(b);
  const tex = d.createTexture("cor").setImage(fs.readFileSync(path.join(pasta, "texture.png"))).setMimeType("image/png");
  const m = d.createMaterial("objeto").setBaseColorTexture(tex).setMetallicFactor(0).setRoughnessFactor(.75);
  const pr = d.createPrimitive().setMaterial(m).setAttribute("POSITION", ac("VEC3", pos)).setAttribute("NORMAL", ac("VEC3", nor)).setAttribute("TEXCOORD_0", ac("VEC2", uv));
  d.createScene().addChild(d.createNode("objeto").setMesh(d.createMesh().addPrimitive(pr))); return d;
}

fs.mkdirSync(SAIDA, { recursive: true });
for (const [nome, o] of Object.entries(OBJETOS)) {
  if (SO.length && !SO.includes(nome)) continue;
  const pasta = path.join(ORIG, o.original), glb = pasta + ".glb", ehObj = fs.existsSync(path.join(pasta, "model.obj"));
  if (!ehObj && !fs.existsSync(glb)) { console.log("falta o original:", nome); continue; }
  const d = ehObj ? lerObj(pasta) : await io.read(glb);
  d.getRoot().listAnimations().forEach(a => a.dispose());
  await d.transform(flatten(), join());
  const mexe = (M) => { for (const n of d.getRoot().listNodes()) { const m = n.getMesh(); if (!m) continue; const w = n.getWorldMatrix(), r = new Array(16).fill(0); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) r[i * 4 + j] += M[k * 4 + j] * w[i * 4 + k]; transformMesh(m, r); n.setMatrix([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); } };
  if (o.inclina) { const a = o.inclina * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); mexe([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }
  const cena = d.getRoot().getDefaultScene() || d.getRoot().listScenes()[0], { min, max } = getBounds(cena), tam = max.map((v, i) => v - min[i]);
  const u = o.altura ? o.altura / tam[1] : o.largura ? o.largura / tam[0] : o.fundo ? o.fundo / tam[2] : 1, e = o.medidas ? o.medidas.map((v, i) => v / tam[i]) : [u, u, u];
  mexe([e[0], 0, 0, 0, 0, e[1], 0, 0, 0, 0, e[2], 0, -(min[0] + max[0]) / 2 * e[0], -min[1] * e[1], -(min[2] + max[2]) / 2 * e[2], 1]);
  const tri = () => d.getRoot().listMeshes().flatMap(m => m.listPrimitives()).reduce((t, p) => t + (p.getIndices() || p.getAttribute("POSITION")).getCount() / 3, 0);
  await d.transform(weld());
  const antes = tri();
  await d.transform(simplify({ simplifier: MeshoptSimplifier, ratio: Math.min(1, o.tri / antes), error: o.erro || .004 }), prune(), dedup(),
    textureCompress({ encoder: sharp, targetFormat: "webp", resize: [o.tex || 512, o.tex || 512], quality: 82 }), meshopt({ encoder: MeshoptEncoder, level: "medium" }));
  const arq = path.join(SAIDA, nome + ".glb"); await io.write(arq, d);
  console.log(nome.padEnd(16), tam.map((v, i) => (v * e[i]).toFixed(3)).join(" × "), "m |", antes, "→", tri(), "tri |", (fs.statSync(arq).size / 1024).toFixed(0), "KB");
}
