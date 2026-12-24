// Monta as versões do canto, cada uma com a sua cena e a sua luz. Usado pela página e pela exportação para o Blender.
import * as THREE from "three";
import { GLTFLoader } from "../../jogo/vendor/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "../../jogo/vendor/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "../../jogo/vendor/addons/environments/RoomEnvironment.js";
import { porVida } from "./vida.js";
import { montarCanto, materiaisDeHoje, materiaisReais, fundoDaJanela, SOL, LAMPADA, MOVEIS, LX, LZ } from "./canto.js";

export function novoRenderizador(canvas) { // igual ao do jogo (jogo.js)
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false;
  return r;
}
const AQUI = (p) => new URL(p, import.meta.url).href;
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
async function porMoveis(cena, casa) { // a câmera e a planta: o que o jogador poderia pegar
  const abrir = async (url, { em, giro }, tam) => {
    const o = (await loader.loadAsync(url)).scene, cx = new THREE.Box3().setFromObject(o), s = cx.getSize(new THREE.Vector3()); o.scale.multiplyScalar(tam / Math.max(s.x, s.y, s.z)); cx.setFromObject(o);
    o.position.sub(new THREE.Vector3((cx.min.x + cx.max.x) / 2, cx.min.y, (cx.min.z + cx.max.z) / 2)); const g = new THREE.Group(); g.add(o); g.position.set(...em); g.rotation.y = giro; g.name = "movel"; g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); cena.add(g);
  };
  await Promise.all([abrir(casa + "modelos/spotf.glb", MOVEIS.camera, .143), abrir(casa + "modelos/casa/planta.glb", MOVEIS.planta, .3)]);
}
function sol(cena, forca) {
  const l = new THREE.DirectionalLight(0xffcf94, forca); l.target.position.set(1, .4, 1.1); l.position.copy(l.target.position).addScaledVector(SOL, 1.4); l.castShadow = true;
  l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: .1, far: 9 }); l.shadow.bias = -.0004; l.shadow.normalBias = .012; l.shadow.radius = 2; cena.add(l, l.target); return l;
}

export async function versao(n, renderer, { casa = AQUI("../../jogo/"), tex = AQUI("./tex/"), luz = AQUI("./luz/"), moveis = true } = {}) {
  const cena = new THREE.Scene(); cena.add(fundoDaJanela());
  const pm = new THREE.PMREMGenerator(renderer);
  if (n !== 3) { // a 4 é a 1 com vida (vida.js)
    const M = n !== 2 ? materiaisDeHoje() : await materiaisReais(tex, renderer.capabilities.getMaxAnisotropy());
    const canto = montarCanto(M, { real: n === 2, vida: n === 4 }); cena.add(canto); canto.traverse(o => { if (/papel|abajur/.test(o.name)) o.castShadow = o.name === "papel"; });
    // o mesmo tipo de luz da casa hoje: ambiente genérico, uma luz geral, o sol com sombra e a lâmpada
    cena.environment = pm.fromScene(new RoomEnvironment(), .04).texture; cena.environmentIntensity = .32;
    cena.add(new THREE.HemisphereLight(0xdfe6f0, 0x8a7350, .55)); sol(cena, 5.2);
    const p = new THREE.PointLight(0xffb46a, .55, 2.2, 1.6); p.position.set(...LAMPADA); cena.add(p);
    if (moveis) await porMoveis(cena, casa);
    if (n === 4) cena.userData.andar = porVida(cena);
  } else await gravada(cena, renderer, pm, { casa, tex, luz, moveis });
  return cena;
}

// ---------- versão 3 ----------
// A luz já vem pronta numa imagem (luz.webp), feita no Blender. O material só multiplica: nenhuma lâmpada nem sombra calculada no cenário.
const semLuz = THREE.ShaderChunk.lights_fragment_begin.replace(/#if \( NUM_(DIR|POINT|SPOT|RECT_AREA|HEMI)_LIGHTS > 0 \)/g, "#if 0");
const semAmbiente = THREE.ShaderChunk.lights_fragment_maps.replace(/iblIrradiance \+= getIBLIrradiance\( geometryNormal \);/, "")
  // o reflexo também respeita a sombra gravada: canto escuro não brilha. E o relevo reage um pouco à luz que vem da janela.
  .replace("irradiance += lightMapIrradiance;", `
    float relevo = clamp( 1.0 + 1.1 * dot( geometryNormal - normalize( vNormal ), normalize( ( viewMatrix * vec4( .45, .6, -.66, 0.0 ) ).xyz ) ), .35, 1.8 );
    irradiance += lightMapIrradiance * relevo; brilhoGravado = clamp( dot( lightMapIrradiance, vec3( .333 ) ) * .55, 0.0, 1.0 );`)
  + "\n#if defined( RE_IndirectSpecular )\n radiance *= brilhoGravado;\n#endif\n";
async function gravada(cena, renderer, pm, { casa, tex, luz, moveis }) {
  const [M, glb, info] = await Promise.all([materiaisReais(tex, renderer.capabilities.getMaxAnisotropy()), loader.loadAsync(luz + "canto.glb"), fetch(luz + "luz.json").then(r => r.json())]);
  const tl = new THREE.TextureLoader(), abrir = async (n) => { const t = await tl.loadAsync(luz + n); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.channel = 1; t.anisotropy = 4; return t; };
  const [LM, PAPEL] = await Promise.all([abrir("luz.webp"), abrir("papel.webp")]);
  const canto = glb.scene; canto.traverse(o => {
    if (!o.isMesh) return; const nome = o.name.replace(/[._]?00\d$/, "");
    if (/papel|abajur/.test(nome)) { o.material = new THREE.MeshBasicMaterial({ map: PAPEL, side: THREE.DoubleSide }); o.material.color.setScalar(info.papel); return; }
    const m = M[nome]; o.material = m; m.lightMap = LM; m.lightMapIntensity = Math.PI * info.luz * 1.25; m.aoMap = null;
    m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <lights_fragment_begin>", "float brilhoGravado = 1.0;\n" + semLuz).replace("#include <lights_fragment_maps>", semAmbiente); };
  });
  cena.add(canto);
  // o próprio canto vira o ambiente que se reflete no verniz, na louça e na câmera
  const amb = (x, y, z) => pm.fromScene(cena, .01, .05, 12, { position: new THREE.Vector3(x, y, z) }).texture;
  cena.environment = amb(1.15, .75, 1.35);
  if (moveis) {
    await porMoveis(cena, casa);
    const l = sol(cena, info.sol); cena.children.filter(o => o.name === "movel").forEach(g => g.traverse(o => { if (o.isMesh) o.material.envMapIntensity = 1; }));
    // só a câmera e a planta usam o sol calculado na hora; o cenário entra apenas como quem faz sombra nelas
    canto.traverse(o => { if (o.isMesh) o.castShadow = !/abajur/.test(o.name); });
  }
}
