// Monta jogo/modelos/gente/vendedor.glb a partir da Microsoft Rocketbox (licença MIT).
// 1. FBX2glTF -b no Male_Adult_09_facial.fbx (→ corpo.glb) e nas animações de MOVIMENTOS (→ <nome>.glb)
// 2. python3 texturas.py …   3. node montar.mjs <pasta dos .glb> <pasta das texturas> <saida.glb>
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { prune, dedup, resample, textureCompress, meshopt } from "@gltf-transform/functions";
import { MeshoptEncoder } from "meshoptimizer";
import sharp from "sharp";
import fs from "node:fs";
const [, , pasta, texturas, saida] = process.argv;
// nome no jogo ← animação da Rocketbox, começo e fim em segundos
const MOVIMENTOS = { parado: ["m_idle_neutral_01", 0, 99], olhar: ["m_idle_look_around_01", 0, 99], fala1: ["m_gestic_talk_neutral_01", 1, 13], fala2: ["m_gestic_talk_relaxed_01", 1, 13], aceno: ["m_gestic_listen_accept_01", 0, 99], tchau: ["m_wave_01", 0, 99] };
// expressões que ficam (o arquivo tem 175)
const CARAS = { AA_VI_01_PP: "fecha", AA_VI_10_aa: "a", AA_VI_11_E: "e", AA_VI_13_O: "o", AU_45_Blink: "pisca", AU_12_LipCornerPuller: "sorri", AK_03_BrowInnerUp: "sobe" };
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const doc = await io.read(`${pasta}/corpo.glb`), raiz = doc.getRoot(), buf = raiz.listBuffers()[0];
raiz.listAnimations().forEach(a => a.dispose());
// uma malha por material; só rosto e cílios levam as expressões
const no = raiz.listNodes().find(n => n.getMesh()), malha = no.getMesh(), ordem = Object.keys(CARAS);
for (const prim of malha.listPrimitives()) {
  const nome = prim.getMaterial().getName().replace(/^m\d+_/, ""), nova = doc.createMesh(nome);
  const alvos = ordem.map(k => prim.listTargets().find(t => t.getAttribute("POSITION").getName().endsWith("." + k)));
  if (alvos.includes(undefined)) throw new Error("expressão não encontrada");
  for (const t of prim.listTargets()) { prim.removeTarget(t); if (nome === "body" || !alvos.includes(t)) t.dispose(); }
  if (nome !== "body") { alvos.forEach((t, i) => { t.setName(CARAS[ordem[i]]).setAttribute("NORMAL", null); t.setAttribute("TANGENT", null); prim.addTarget(t); }); nova.setWeights(ordem.map(() => 0)); }
  nova.addPrimitive(prim);
  no.getParentNode().addChild(doc.createNode(nome).setMesh(nova).setSkin(no.getSkin()));
}
no.dispose(); malha.dispose();
const tex = (n) => doc.createTexture(n).setImage(fs.readFileSync(`${texturas}/${n}.png`)).setMimeType("image/png");
for (const m of raiz.listMaterials()) {
  const n = m.getName();
  m.setMetallicFactor(0).setBaseColorFactor([1, 1, 1, 1]).setExtras({});
  if (n.endsWith("body")) m.setName("corpo").setBaseColorTexture(tex("corpo")).setNormalTexture(tex("corpo_n")).setRoughnessFactor(.85);
  if (n.endsWith("head")) m.setName("rosto").setBaseColorTexture(tex("rosto")).setNormalTexture(tex("rosto_n")).setMetallicRoughnessTexture(tex("rosto_r")).setRoughnessFactor(1);
  if (n.endsWith("opacity")) m.setName("cabelo").setBaseColorTexture(tex("cabelo")).setNormalTexture(null).setRoughnessFactor(.6).setAlphaMode("BLEND").setDoubleSided(true);
}
// animações: só a rotação dos ossos do corpo e a posição do quadril (o rosto fica com as expressões)
const ossos = new Map(raiz.listNodes().map(n => [n.getName(), n]));
const FORA = /Nub|Eye|Jaw|Lip|lip|Tongue|Mouth|Masseter|Caninus|Cheek|Nose|Footsteps|Helper|Toe|Calf|Foot$/;
for (const [nome, [arq, de, ate]] of Object.entries(MOVIMENTOS)) {
  const fonte = (await io.read(`${pasta}/${arq}.glb`)).getRoot().listAnimations()[0], nova = doc.createAnimation(nome);
  for (const c of fonte.listChannels()) {
    const o = c.getTargetNode().getName(), via = c.getTargetPath();
    if (!ossos.has(o) || FORA.test(o) || via === "scale" || via === "weights" || (via === "translation" && o !== "Bip01")) continue;
    const s = c.getSampler(), t = s.getInput().getArray(), v = s.getOutput().getArray(), k = v.length / t.length, ts = [], vs = [];
    for (let i = 0; i < t.length; i++) if (t[i] >= de - 1e-4 && t[i] <= ate + 1e-4) { ts.push(t[i] - de); vs.push(...v.slice(i * k, i * k + k)); }
    if (!ts.length) continue;
    const ent = doc.createAccessor().setType("SCALAR").setArray(new Float32Array(ts)).setBuffer(buf), sai = doc.createAccessor().setType(k === 4 ? "VEC4" : "VEC3").setArray(new Float32Array(vs)).setBuffer(buf);
    const am = doc.createAnimationSampler().setInput(ent).setOutput(sai).setInterpolation("LINEAR");
    nova.addSampler(am).addChannel(doc.createAnimationChannel().setTargetNode(ossos.get(o)).setTargetPath(via).setSampler(am));
  }
}
await doc.transform(resample({ tolerance: 5e-4 }), prune(), dedup(), textureCompress({ encoder: sharp, targetFormat: "webp", quality: 86 }), meshopt({ encoder: MeshoptEncoder, level: "medium" }));
await io.write(saida, doc);
console.log(saida, (fs.statSync(saida).size / 1e6).toFixed(2), "MB");
