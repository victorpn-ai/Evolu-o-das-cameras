// Prepara os objetos prontos da rua: lê os .glb originais, põe em metros, com a base em y = 0 e o centro
// em x = z = 0, reduz malha e textura e grava em jogo/modelos/rua/. Fontes e licença: jogo/modelos/rua/CREDITOS.md.
// Uso, de uma pasta com os pacotes instalados (npm i @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer sharp):
//   node objetos-da-rua.mjs <pasta dos originais> <pasta de saída> [nome ...]
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { pathToFileURL } from "node:url";
const pedir = createRequire(path.join(process.cwd(), "x.js")), traz = (n) => import(pathToFileURL(pedir.resolve(n)).href);
const { NodeIO } = await traz("@gltf-transform/core"), { ALL_EXTENSIONS } = await traz("@gltf-transform/extensions");
const { weld, simplify, textureCompress, meshopt, prune, dedup, flatten, join, transformMesh, getBounds } = await traz("@gltf-transform/functions");
const { MeshoptSimplifier, MeshoptEncoder, MeshoptDecoder } = await traz("meshoptimizer"), sharp = (await traz("sharp")).default;
const [ORIG, SAIDA, ...SO] = process.argv.slice(2);

// [original, altura em metros ou [largura, altura, comprimento], teto de triângulos, lado da textura, { saturation, brightness } para mudar a cor, quanto a forma pode mudar (0,004 se faltar)]
const OBJETOS = {
  "kei-caminhao": ["japanese-kei-truck", 1.78, 8000, 1024],
  "bicicleta": ["city-commuter-bicycle", 1.08, 7000, 512],
  "moto": ["delivery-motorcycle-with-box", 1.32, 8000, 1024],
  "armario-eletrico": ["street-electrical-box", 1.15, 3000, 512],
  "cone": ["orange-traffic-cone", .7, 2000, 512],
  // loja de conveniência (conveniencia.js)
  "caixa-eletronico": ["atm-machine", 1.5, 4000, 512],
  "copiadora": ["office-photocopier", 1.25, 5000, 512],
  "freezer": ["chest-freezer", [1.1, .86, .62], 2500, 512],
  "lixeiras": ["public-recycling-bin-station", [1.35, .95, .5], 5000, 512],
  "lanterna-de-pedra": ["stone-pagoda-lantern", 2.25, 3500, 512], // santuário Arakurayama
  "pedra": ["mossy-boulder", 1, 500, 512],
  "banco-de-praca": ["slatted-park-bench", .86, 2500, 512],
  // jardins e a pracinha de Kamakura (passeios/kamakura.js)
  "hortensia": ["flowering-hydrangea-shrub", 1, 2600, 512],
  "geranio": ["potted-red-geranium", .46, 1500, 512],
  "vaso-hortensia": ["potted-pink-hydrangea", .5, 1500, 512],
  "limoeiro": ["potted-lemon-tree", 1.15, 2200, 512],
  "cica": ["potted-sago-palm", 1.5, 2000, 512],
  "palmeira": ["windmill-palm-tree", 4.6, 2200, 512],
  "lontra": ["sea-otter", .82, 3000, 512, { saturation: .06, brightness: 2.1 }], // vira estátua clara
  "gato": ["tabby-house-cat", .34, 1800, 512],
  "gaivota": ["seagull", .4, 1400, 512],
  // Sensō-ji (passeios/redor-do-sensoji.js) e as mãos de quem joga (maos.js)
  "mao": ["realistic-male-hand", .27, 3000, 512],
  "pombo": ["city-pigeon", .27, 700, 256, null, .06],
  "carpa": ["koi-fish", [.2, .2, .62], 700, 256, null, .06],
  "buda-de-pedra": ["stone-buddha-garden-statue", 1.9, 3000, 512],
  "cerca-de-bambu": ["bamboo-fence-panel", [1.8, 1.05, .16], 900, 512, null, .06],
  "banco-de-madeira": ["wooden-bench", [1.7, .44, .5], 300, 256, null, .06],
  "shishi-odoshi": ["bamboo-shishi-odoshi-fountain", 1.05, 2500, 512, null, .06],
  // miudezas de calçada, da coleção ChrisWu132/real-3d-models, branch glb (passeios/miudezas.js)
  "caixa-de-papelao": ["cardboard_box_01", .34, 500, 512, null, .03],
  "engradado": ["plastic_crate_02", .25, 1400, 512, null, .06],
  "bicicleta-classica": ["roadster_bicycle", 1.05, 4500, 512, null, .02],
  "vassoura": ["wooden_broom", 1.45, 900, 256, null, .06],
  "balde-de-madeira": ["wooden_bucket_02", .32, 900, 256, null, .03],
  "regador": ["watering_can_metal_01", .24, 900, 256, null, .03],
  "vaso-alto": ["potted_plant_01", .78, 2200, 512, null, .06],
  "vaso-folhas": ["potted_plant_02", .62, 2200, 512, null, .06],
  "vaso-branco": ["potted_plant_04", .3, 1500, 256, null, .06],
  "carro-coberto": ["covered_car", [1.75, 1.42, 4.4], 2500, 512, null, .03],
  "banqueta": ["metal_stool_02", .46, 900, 256, null, .03],
  "mesa-de-cafe": ["outdoor_table_chair_set_01", .86, 3000, 512, null, .03],
  // carros do dia a dia (carros3d.js)
  "taxi": ["white-taxi-sedan", [1.7, 1.56, 4.6], 6000, 1024],
  "kei-van": ["compact-boxy-minivan", [1.6, 1.88, 3.3], 6000, 1024],
  "hibrido": ["hybrid-hatchback-car", [1.8, 1.5, 4], 6000, 1024, { saturation: .08, brightness: 1.45 }],
  "seda-preto": ["black-sedan-car", [1.88, 1.47, 4.8], 6000, 1024],
  "perua": ["1980s-boxy-station-wagon", [1.8, 1.5, 4.65], 6000, 1024],
  "hatch": ["1990s-compact-hatchback", [1.72, 1.42, 3.85], 6000, 1024],
  "viatura": ["japanese-style-police-car", [1.83, 1.6, 4.75], 6000, 1024],
  // esportivos japoneses, mais raros
  "cupe-70": ["1970s-japanese-coupe", [1.6, 1.36, 4.1], 6000, 1024],
  "farol-escamoteavel": ["1990s-pop-up-headlight-car", [1.84, 1.25, 4.4], 6000, 1024],
  "gt-90": ["1990s-supercar", [1.86, 1.23, 4.5], 6000, 1024],
  "gt-asa": ["jdm-tuner-sports-car", [1.92, 1.42, 4.7], 6000, 1024],
  "rali": ["rally-sedan", [1.8, 1.45, 4.4], 6000, 1024],
  "drift": ["widebody-drift-car", [1.88, 1.29, 4.5], 6000, 1024],
};
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder, "meshopt.decoder": MeshoptDecoder });
await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready, MeshoptDecoder.ready]);
fs.mkdirSync(SAIDA, { recursive: true });
for (const [nome, [original, altura, maxTri, lado, cor, erro = .004]] of Object.entries(OBJETOS)) {
  if (SO.length && !SO.includes(nome)) continue;
  const d = await io.read(path.join(ORIG, original + ".glb")); d.getRoot().listAnimations().forEach(a => a.dispose());
  await d.transform(flatten(), join());
  const cena = d.getRoot().getDefaultScene() || d.getRoot().listScenes()[0], { min, max } = getBounds(cena), tam = max.map((v, i) => v - min[i]), u = Array.isArray(altura) ? altura.map((v, i) => v / tam[i]) : Array(3).fill(altura / tam[1]);
  if (cor) for (const t of d.getRoot().listMaterials().map(m => m.getBaseColorTexture()).filter(Boolean)) t.setImage(await sharp(t.getImage()).modulate(cor).png().toBuffer()).setMimeType("image/png");
  // aplica a posição de cada nó e a escala direto na malha
  for (const n of d.getRoot().listNodes()) {
    const m = n.getMesh(); if (!m) continue; const w = n.getWorldMatrix(), M = [u[0], 0, 0, 0, 0, u[1], 0, 0, 0, 0, u[2], 0, -(min[0] + max[0]) / 2 * u[0], -min[1] * u[1], -(min[2] + max[2]) / 2 * u[2], 1], r = new Array(16).fill(0);
    for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) for (let k = 0; k < 4; k++) r[c * 4 + l] += M[k * 4 + l] * w[c * 4 + k];
    transformMesh(m, r); n.setMatrix([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  }
  const tri = () => d.getRoot().listMeshes().flatMap(m => m.listPrimitives()).reduce((t, p) => t + (p.getIndices() || p.getAttribute("POSITION")).getCount() / 3, 0);
  await d.transform(weld()); const antes = tri();
  await d.transform(simplify({ simplifier: MeshoptSimplifier, ratio: Math.min(1, maxTri / antes), error: erro }), prune(), dedup(),
    textureCompress({ encoder: sharp, targetFormat: "webp", resize: [lado, lado], quality: 82 }), meshopt({ encoder: MeshoptEncoder, level: "medium" }));
  const arq = path.join(SAIDA, nome + ".glb"); await io.write(arq, d);
  console.log(nome.padEnd(16), tam.map((v, i) => (v * u[i]).toFixed(2)).join(" × "), "m |", antes, "→", tri(), "tri |", (fs.statSync(arq).size / 1024).toFixed(0), "KB");
}
