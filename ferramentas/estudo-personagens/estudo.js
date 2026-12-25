// Estúdio do estudo: a mesma luz do jogo (ACES, RoomEnvironment, céu e sol), para comparar os estilos lado a lado.
// window.foto({ itens: [[pessoa, estilo, x, giro?], ...], olho, alvo, fov, w, h }) devolve a imagem. estilo: 0 = como é hoje; "mori" = o Mori-san do jogo.
import * as THREE from "three";
import { RoomEnvironment } from "../../jogo/vendor/addons/environments/RoomEnvironment.js";
import { criarVendedor } from "../../jogo/vendedor.js";
import { pessoa } from "../../jogo/gente.js";
import { TIPOS } from "../../jogo/corpos.js";
import { PESSOAS as CLIENTES } from "../../jogo/pedidos.js";
import { PESSOAS } from "./pessoas.js";

const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); document.body.append(R.domElement);
R.toneMapping = THREE.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
const env = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture;

function tecido(fundo, desenha) { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"); g.fillStyle = fundo; g.fillRect(0, 0, 128, 128); desenha(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
const BOLINHAS = tecido("#2f5d8c", (g) => { g.fillStyle = "#f2ecdc"; for (const [x, y] of [[32, 32], [96, 96]]) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); } });
const XADREZ = tecido("#dbe5ee", (g) => { g.fillStyle = "rgba(70,105,150,.55)"; g.fillRect(0, 0, 44, 128); g.fillRect(0, 0, 128, 44); g.fillStyle = "rgba(180,70,60,.6)"; g.fillRect(82, 0, 7, 128); g.fillRect(0, 82, 128, 7); });
const degraus = (() => { const t = new THREE.DataTexture(new Uint8Array([178, 178, 178, 255, 225, 225, 225, 255, 255, 255, 255, 255, 255, 255, 255, 255]), 4, 1); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
function materiais(S) {
  const faz = (o) => S === 3 ? new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: degraus, color: new THREE.Color(1.22, 1.2, 1.18), ...o }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: S === 1 ? .8 : .9, flatShading: S === 2, ...o }), cola = { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, side: THREE.DoubleSide };
  return { liso: faz({}), tinta: S === 3 ? faz(cola) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: S === 1 ? .35 : .7, ...cola }), corado: faz({ ...cola, transparent: true, opacity: .62 }), bolinhas: faz({ map: BOLINHAS }), xadrez: faz({ map: XADREZ }) };
}
const MT = { 1: materiais(1), 2: materiais(2), 3: materiais(3) };
const contorno = new THREE.MeshBasicMaterial({ color: 0x4a2e22, side: THREE.BackSide }); contorno.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed += normal * .0048;"); };

function novo(S, nome) {
  const { k } = PESSOAS[nome](S), g = k.fim(MT[S]);
  if (S === 3) for (const o of [...g.children]) if (o.name !== "tinta" && o.name !== "corado") { const c = new THREE.Mesh(o.geometry, contorno); g.add(c); }
  if (S === 3) for (const o of g.children) o.receiveShadow = false; // no desenho animado a sombra é só a do degrau
  return g;
}
export const peso = (o) => { let t = 0; o.traverse((m) => { if (m.isMesh && m.visible) t += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3; }); return Math.round(t); };

window.foto = ({ itens, olho, alvo, fov = 24, w, h, fundo = 0xece4d6, gesto = null }) => {
  const cena = new THREE.Scene(); cena.background = new THREE.Color(fundo); cena.environment = env; cena.environmentIntensity = .45; cena.add(new THREE.HemisphereLight(0xf4f7ff, 0x8a7a68, 1.15));
  const sol = new THREE.DirectionalLight(0xfff0dc, 2.1); sol.position.set(-2.4, 4.2, 4); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -2.5, right: 2.5, top: 2.5, bottom: -2.5 }); sol.shadow.bias = -.0006; sol.shadow.normalBias = .012; cena.add(sol);
  const chao = new THREE.Mesh(new THREE.CircleGeometry(40, 48).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: .22 })); chao.receiveShadow = true; cena.add(chao);
  const cam = new THREE.PerspectiveCamera(fov, w / h, .1, 60); cam.position.set(...olho); cam.lookAt(...alvo); const pesos = {};
  for (const [nome, S, x, giro = 0, z = 0] of itens) {
    let o;
    if (S === "mori") { const v = criarVendedor({ cena, lugar: { x, z }, giro }); v.gesto(gesto); const perto = { position: new THREE.Vector3(x, 1.4, z + 2) }; for (let i = 0; i < 90; i++) v.andar(.02, perto); o = v.no; o.children[0].visible = false; }
    else if (S === 0) { const p = CLIENTES[nome], c = p.cores; o = pessoa(cena, x, 0, z, giro, { camisa: c.cor, calca: c.calca, cabelo: nome === "okada" ? 0xd8d5ce : 0x17110d, estampa: c.estampa, faixa: c.acento }, { ...TIPOS[p.tipo].op, pele: 0xe3b190, fala: false }); }
    else { o = novo(S, nome); o.position.set(x, 0, z); o.rotation.y = giro; cena.add(o); }
    pesos[`${nome}-${S}`] = peso(o);
  }
  R.setPixelRatio(1); R.setSize(w, h); R.render(cena, cam); R.render(cena, cam); return { png: R.domElement.toDataURL("image/png"), pesos };
};
window.pronto = true;
