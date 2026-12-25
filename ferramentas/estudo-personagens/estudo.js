// Estúdio do estudo: a mesma luz do jogo (ACES, RoomEnvironment, céu e sol), para comparar os estilos lado a lado.
// window.foto({ itens: [[pessoa, estilo, x, giro?], ...], olho, alvo, fov, w, h }) devolve a imagem. estilo: 0 = como é hoje; "mori" = o Mori-san do jogo.
import * as THREE from "three";
import { RoomEnvironment } from "../../jogo/vendor/addons/environments/RoomEnvironment.js";
import { criarVendedor } from "../../jogo/vendedor.js";
import { pessoa } from "../../jogo/gente.js";
import { TIPOS } from "../../jogo/corpos.js";
import { PESSOAS as CLIENTES } from "../../jogo/pedidos.js";
import { PESSOAS } from "./pessoas.js";
import { TECIDOS, tela, mapa, tramada, pincel } from "./texturas.js";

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
// 4: madeira laqueada, com veio. 5: ponto de crochê, na cor e no relevo. 6: plástico fosco de brinquedo
const VEIO = tecido("#ffffff", (g) => { for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(120,70,30,${.03 + (i * 7 % 5) * .016})`; g.fillRect(i * 5 + (i * 3 % 4), 0, 1 + i % 3, 128); } });
const ponto = (g, n, relevo) => { const s = 128 / n; g.lineCap = "round"; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (const l of [-1, 1]) { const X = (x + .5) * s, Y = (y + .5) * s; g.strokeStyle = relevo ? "#fff" : "rgba(255,255,255,.9)"; g.lineWidth = s * .36; g.beginPath(); g.moveTo(X + l * s * .3, Y - s * .42); g.lineTo(X + l * s * .1, Y + s * .42); g.stroke(); } };
const TRAMA = tecido("#cdc5c1", (g) => ponto(g, 6)), RELEVO = tecido("#000000", (g) => ponto(g, 6, true)); RELEVO.colorSpace = THREE.NoColorSpace;
const croche = (fundo) => { const t = tecido("#fff", (g) => { g.drawImage(fundo.image, 0, 0); g.globalCompositeOperation = "multiply"; const c = document.createElement("canvas"); c.width = c.height = 128; const h = c.getContext("2d"); h.fillStyle = "#cdc5c1"; h.fillRect(0, 0, 128, 128); ponto(h, 8); g.drawImage(c, 0, 0); }); return t; };
function materiaisNovos(S) {
  const cola = { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, side: THREE.DoubleSide }, base = { 4: { roughness: .38, map: VEIO }, 5: { roughness: 1, map: TRAMA, bumpMap: RELEVO, bumpScale: 2.2 }, 6: { roughness: .5 } }[S], faz = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...base, ...o }), liso = { map: null, bumpMap: null };
  return { liso: faz({}), tinta: faz({ ...cola, ...(S === 5 ? { map: null } : liso), roughness: 1 }), corado: faz({ ...cola, ...liso, transparent: true, opacity: .6 }), conta: faz({ ...liso, roughness: .12 }), bolinhas: faz({ map: S === 5 ? croche(BOLINHAS) : BOLINHAS }), xadrez: faz({ map: S === 5 ? croche(XADREZ) : XADREZ }) };
}
// 9: um tecido para cada peça, na cor e no relevo. 10: pinceladas em tudo
function texturizados() {
  const m = materiais(2), P = new THREE.Color(1.16, 1.16, 1.16), faz = (cor, relevo, forca, o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .92, map: cor, bumpMap: relevo, bumpScale: forca, color: P, ...o });
  for (const [k, [pinta, forca]] of Object.entries(TECIDOS)) { const c = tela(pinta); m[k] = faz(mapa(c), mapa(c, false), forca, k === "couro" ? { roughness: .5 } : k === "seda" || k === "brocado" ? { roughness: .6 } : k === "cabelo" ? { roughness: .62, color: new THREE.Color(1.55, 1.5, 1.45) } : {}); }
  m.bolinhas = faz(mapa(tramada(BOLINHAS.image, "seda")), null, 0, { roughness: .65 }); m.xadrez = faz(mapa(tramada(XADREZ.image, "algodao")), null, 0); return m;
}
function pintados() {
  const m = materiais(2), suave = (k) => tela((g) => { g.drawImage(pincel, 0, 0); g.globalAlpha = k; g.fillStyle = "#ece6e0"; g.fillRect(0, 0, 256, 256); }), t = mapa(suave(.3)), P = new THREE.Color(1.2, 1.2, 1.2), faz = (map) => new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1, map, color: P });
  for (const k of ["liso", ...Object.keys(TECIDOS)]) m[k] = faz(t); m.pele = faz(mapa(suave(.72))); const sobre = (b) => mapa(tela((g) => { g.drawImage(b, 0, 0, 256, 256); g.globalCompositeOperation = "multiply"; g.drawImage(suave(.3), 0, 0); })); m.bolinhas = faz(sobre(BOLINHAS.image)); m.xadrez = faz(sobre(XADREZ.image)); return m;
}
const MT = { 1: materiais(1), 2: materiais(2), 3: materiais(3), 4: materiaisNovos(4), 5: materiaisNovos(5), 6: materiaisNovos(6), 7: materiais(2), 8: materiais(1), 9: texturizados(), 10: pintados() };
const contorno = new THREE.MeshBasicMaterial({ color: 0x4a2e22, side: THREE.BackSide }); contorno.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed += normal * .0048;"); };

// 11 e 12: a 9 com contorno, fino e marcado
const TRACOS = Object.fromEntries([[11, .0024], [12, .005]].map(([S, larg]) => { const m = new THREE.MeshBasicMaterial({ color: 0x2c1a14, side: THREE.BackSide }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 traco;").replace("#include <begin_vertex>", `#include <begin_vertex>\ntransformed += traco * ${larg};`); }; m.customProgramCacheKey = () => `traco${larg}`; return [S, m]; }));
function novo(S, nome) {
  const base = TRACOS[S] ? 9 : S, { k } = PESSOAS[nome](base), g = k.fim(MT[base]), traco = TRACOS[S] || (S === 3 && contorno);
  if (traco) for (const o of [...g.children]) if (o.name !== "tinta" && o.name !== "corado") g.add(new THREE.Mesh(o.geometry, traco));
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
