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

// [original, altura em metros, teto de triângulos, lado da textura]
const OBJETOS = {
  "kei-caminhao": ["japanese-kei-truck", 1.78, 8000, 1024],
  "bicicleta": ["city-commuter-bicycle", 1.08, 7000, 512],
  "moto": ["delivery-motorcycle-with-box", 1.32, 8000, 1024],
  "armario-eletrico": ["street-electrical-box", 1.15, 3000, 512],
  "cone": ["orange-traffic-cone", .7, 2000, 512],
};
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder, "meshopt.decoder": MeshoptDecoder });
await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready, MeshoptDecoder.ready]);
fs.mkdirSync(SAIDA, { recursive: true });
for (const [nome, [original, altura, maxTri, lado]] of Object.entries(OBJETOS)) {
  if (SO.length && !SO.includes(nome)) continue;
  const d = await io.read(path.join(ORIG, original + ".glb")); d.getRoot().listAnimations().forEach(a => a.dispose());
  await d.transform(flatten(), join());
  const cena = d.getRoot().getDefaultScene() || d.getRoot().listScenes()[0], { min, max } = getBounds(cena), tam = max.map((v, i) => v - min[i]), u = altura / tam[1];
  // aplica a posição de cada nó e a escala direto na malha
  for (const n of d.getRoot().listNodes()) {
    const m = n.getMesh(); if (!m) continue; const w = n.getWorldMatrix(), M = [u, 0, 0, 0, 0, u, 0, 0, 0, 0, u, 0, -(min[0] + max[0]) / 2 * u, -min[1] * u, -(min[2] + max[2]) / 2 * u, 1], r = new Array(16).fill(0);
    for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) for (let k = 0; k < 4; k++) r[c * 4 + l] += M[k * 4 + l] * w[c * 4 + k];
    transformMesh(m, r); n.setMatrix([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  }
  const tri = () => d.getRoot().listMeshes().flatMap(m => m.listPrimitives()).reduce((t, p) => t + (p.getIndices() || p.getAttribute("POSITION")).getCount() / 3, 0);
  await d.transform(weld()); const antes = tri();
  await d.transform(simplify({ simplifier: MeshoptSimplifier, ratio: Math.min(1, maxTri / antes), error: .004 }), prune(), dedup(),
    textureCompress({ encoder: sharp, targetFormat: "webp", resize: [lado, lado], quality: 82 }), meshopt({ encoder: MeshoptEncoder, level: "medium" }));
  const arq = path.join(SAIDA, nome + ".glb"); await io.write(arq, d);
  console.log(nome.padEnd(16), tam.map(v => (v * u).toFixed(2)).join(" × "), "m |", antes, "→", tri(), "tri |", (fs.statSync(arq).size / 1024).toFixed(0), "KB");
}
