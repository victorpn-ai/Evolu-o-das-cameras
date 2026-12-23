// Objetos prontos da casa: modelos 3D livres (Google Scanned Objects e outros) no lugar do que ficava ruim feito em código.
// De onde veio cada um e a licença: modelos/casa/CREDITOS.md. Para preparar um novo: ferramentas/objetos-da-casa.mjs.
// Os arquivos já vêm em metros, com a base em y = 0 e o centro em x = z = 0: aqui só se diz onde cada um fica.
import * as THREE from "three";
import { GLTFLoader } from "./vendor/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "./vendor/addons/libs/meshopt_decoder.module.js";

const VIRA = Math.PI;
// [arquivo, x, y, z, giro em y, { espelho: pé esquerdo, deita: giro em x, tomba: giro em z, cor: tinge o modelo }]
const LUGARES = [
  // entrada: sapatos com o bico para a porta, pantufas para dentro
  ["tenis", 1.925, -.13, 5.82, .06], ["tenis", 2.045, -.13, 5.83, -.04, { espelho: true }],
  ["sapato", 2.64, -.13, 6.08, .12], ["sapato", 2.77, -.13, 6.05, -.03, { espelho: true }],
  ["pantufa", 2.0, .008, 5.36, VIRA - .05], ["pantufa", 2.125, .008, 5.35, VIRA + .04, { espelho: true }],
  // cozinha
  ["frigideira", 2.596, .911, 5.036, Math.PI * .75], ["panela-arroz", 2.75, .835, 4.79, -Math.PI / 2],
  // sala
  ["bule", .42, .42, 1.66, .5], ["controle", .63, .438, 1.55, -.3, { deita: -Math.PI / 2 }], ["despertador", -.42, .34, 3.05, VIRA + .25], ["cesto", 2.79, 0, 2.3, Math.PI / 2],
  ["espada", 2.79, .792, 1.26, 1], ["gato", 2.78, .792, 1.82, -Math.PI / 2],
  // varanda
  ["lirio", -3.68, -.06, .4, .8],
  // banheiro
  ["escova", .432, 1.153, 5.17, VIRA + .5, { tomba: .12 }], ["escova", .448, 1.153, 5.17, VIRA - .5, { tomba: -.14, cor: 0xe8a090 }], ["pasta", .3, 1.144, 5.165, VIRA], ["saboneteira", .46, .84, 5.03, .1],
  ["vaso-sanitario", .83, .004, 3.69], ["toalha", .755, .762, 3.45], ["papel", .92, .762, 3.45, -.5],
  ["pato", -.05, .385, 3.9, .6], ["xampu", .255, .55, 3.52, Math.PI / 2],
];

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), cache = new Map();
// Cada arquivo é baixado uma vez só; ir e voltar de casa reaproveita. Sem o arquivo, o objeto apenas não aparece.
function abrir(nome) {
  if (!cache.has(nome)) cache.set(nome, loader.loadAsync(new URL(`./modelos/casa/${nome}.glb`, import.meta.url).href).then(g => g.scene, () => { cache.delete(nome); return null; }));
  return cache.get(nome);
}

// Põe os objetos na cena conforme chegam e avisa quando todos estão no lugar.
export function porObjetos(cena, pronto = () => {}) {
  return Promise.all(LUGARES.map(async ([nome, x, y, z, giro = 0, { espelho, deita = 0, tomba = 0, cor } = {}]) => {
    const modelo = await abrir(nome); if (!modelo) return;
    const o = new THREE.Group(); o.add(modelo.clone()); o.position.set(x, y, z); o.rotation.set(deita, giro, tomba, "YXZ"); if (espelho) o.scale.x = -1;
    o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.userData.glb = true; if (cor) { m.material = m.material.clone(); m.material.color.set(cor); } } }); // glb: o material é compartilhado, não descartar ao sair
    cena.add(o);
  })).then(pronto);
}
