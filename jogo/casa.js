// Casa: a estante com o que você comprou na loja (etapa 7).
//
// É uma cena à parte, montada a cada vez que você vai para casa (tecla H): um quarto pequeno com uma estante
// de madeira de 5 prateleiras. Cada peça diferente que você comprou ganha um lugar, das mais raras (em cima)
// para as comuns, com uma etiqueta embaixo. Câmera com modelo 3D aparece com ele; as outras, com uma
// miniatura da forma delas. Clique numa peça para ver a ficha.
import * as THREE from "three";
import { montarMesa } from "./bancada3d.js";

const LARG = 2.6, PRATELEIRAS = [1.86, 1.5, 1.14, .78, .42], VAO = .21, POR_FILEIRA = Math.floor((LARG - .1) / VAO);
export const CABEM = POR_FILEIRA * PRATELEIRAS.length;
// enche primeiro a prateleira na altura dos olhos, depois a de cima, a de baixo, a do topo e a do chão
const ORDEM = [2, 1, 3, 0, 4];

function canvasTex(w, h, desenha) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  desenha(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function texMadeira() {
  return canvasTex(512, 128, (g, w, h) => {
    g.fillStyle = "#6b4a2e"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(${40 + Math.random() * 30},${25 + Math.random() * 15},10,${.15 + Math.random() * .2})`; g.lineWidth = 1 + Math.random() * 2; g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + Math.random() * 10 - 5, w * .6, y + Math.random() * 10 - 5, w, y + Math.random() * 6 - 3); g.stroke(); }
  });
}
function etiquetaTex(nome, linha2, cor) {
  return canvasTex(256, 96, (g, w, h) => {
    g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, w, h);
    g.fillStyle = cor; g.fillRect(0, 0, 8, h);
    g.fillStyle = "#1a1a1a"; g.font = "600 22px system-ui, sans-serif";
    const palavras = nome.split(" "); let l1 = "", l2 = "";
    for (const p of palavras) { if (g.measureText(l1 + " " + p).width < w - 26 && !l2) l1 = (l1 + " " + p).trim(); else l2 = (l2 + " " + p).trim(); }
    g.fillText(l1, 16, 32); if (l2) g.fillText(l2.length > 22 ? l2.slice(0, 21) + "…" : l2, 16, 58);
    g.fillStyle = "#6b6153"; g.font = "18px system-ui, sans-serif"; g.fillText(linha2, 16, 86);
  });
}

// Miniatura de uma câmera ou lente sem modelo 3D (a forma lembra o tipo).
const PRETO = new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: .55, metalness: .2 });
const CROMO = new THREE.MeshStandardMaterial({ color: 0xc9c9c9, roughness: .25, metalness: .9 });
const VIDRO = new THREE.MeshStandardMaterial({ color: 0x223040, roughness: .1, metalness: .6 });
function bloco(g, w, h, d, x, y, z, m = PRETO) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); g.add(b); return b; }
function cano(g, r, c, x, y, z, m = PRETO) { const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, c, 28), m); b.rotation.x = Math.PI / 2; b.position.set(x, y, z); g.add(b); const v = new THREE.Mesh(new THREE.CircleGeometry(r * .75, 28), VIDRO); v.position.set(x, y, z + c / 2 + .0005); g.add(v); return b; }
export function miniatura(forma, antiga = false) {
  const g = new THREE.Group(), topo = antiga ? CROMO : PRETO;
  if (forma === "lente") { const b = new THREE.Mesh(new THREE.CylinderGeometry(.032, .032, .07, 28), PRETO); b.position.y = .035; g.add(b); const v = new THREE.Mesh(new THREE.CircleGeometry(.024, 28), VIDRO); v.rotation.x = -Math.PI / 2; v.position.y = .0705; g.add(v); return g; }
  if (forma === "compacta") { bloco(g, .11, .064, .034, 0, .032, 0, antiga ? CROMO : PRETO); cano(g, .019, .014, .02, .036, .024); return g; }
  if (forma === "tlr") { bloco(g, .075, .12, .07, 0, .06, 0); bloco(g, .07, .02, .065, 0, .13, 0, topo); cano(g, .02, .024, 0, .04, .046, CROMO); cano(g, .016, .024, 0, .092, .046, CROMO); return g; }
  if (forma === "medio") { bloco(g, .085, .09, .085, 0, .045, 0); bloco(g, .085, .09, .028, 0, .045, -.056, CROMO); bloco(g, .07, .02, .07, 0, .1, 0); cano(g, .036, .07, 0, .045, .077); return g; }
  if (forma === "dslr" || forma === "mirrorless") {
    const d = forma === "dslr"; bloco(g, d ? .145 : .125, d ? .078 : .07, d ? .07 : .042, 0, d ? .039 : .035, 0);
    bloco(g, .034, d ? .078 : .07, (d ? .07 : .042) + .02, -.055, d ? .039 : .035, .01);
    bloco(g, d ? .056 : .042, d ? .03 : .02, .05, 0, d ? .093 : .08, 0);
    cano(g, d ? .034 : .03, .07, .008, .04, (d ? .035 : .021) + .035); return g;
  }
  bloco(g, .14, .058, .05, 0, .03, 0); bloco(g, .14, .022, .048, 0, .07, 0, topo);
  if (forma === "slr") bloco(g, .05, .026, .042, 0, .093, .002, topo);
  cano(g, forma === "slr" ? .03 : .022, forma === "slr" ? .06 : .028, 0, .038, .025 + (forma === "slr" ? .03 : .014));
  return g;
}

// pecas: [{ id, tipo, nome, rr, n, linha2, cor, forma, antiga, modelo }] (já agrupadas e ordenadas).
// abrirModelo(modelo) → Promise<Object3D já no tamanho>.
// ferramentas: ids das que estão na mesa de trabalho (oficina.js).
export function montarCasa({ pecas, env, abrirModelo, ferramentas = [] }) {
  const cena = new THREE.Scene();
  cena.background = new THREE.Color(0x1c1814);
  cena.environment = env; cena.environmentIntensity = .5;
  const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .05, 30);
  camera.position.set(0, 1.15, 3); camera.lookAt(0, 1.12, 0);
  // quarto
  const parede = new THREE.MeshStandardMaterial({ color: 0xd9cfbf, roughness: .95 });
  const piso = new THREE.MeshStandardMaterial({ map: texMadeira(), roughness: .7 }); piso.map.wrapS = piso.map.wrapT = THREE.RepeatWrapping; piso.map.repeat.set(3, 8);
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), parede); fundo.position.set(0, 1.5, -.3); cena.add(fundo);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), parede); p.rotation.y = -s * Math.PI / 2; p.position.set(s * 3, 1.5, 1.7); cena.add(p); }
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), piso); chao.rotation.x = -Math.PI / 2; chao.position.set(0, 0, 1.7); cena.add(chao);
  // estante
  const mad = new THREE.MeshStandardMaterial({ map: texMadeira(), roughness: .6 });
  const tabua = (w, h, d, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mad); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; cena.add(b); };
  tabua(LARG + .06, .03, .3, 0, .03, 0); tabua(LARG + .06, .03, .3, 0, 2.12, 0);
  for (const y of PRATELEIRAS) tabua(LARG, .022, .28, 0, y - .011, 0);
  for (const s of [-1, 1]) tabua(.03, 2.12, .3, s * (LARG / 2 + .015), 1.06, 0);
  const fundoEst = new THREE.Mesh(new THREE.PlaneGeometry(LARG, 2.1), new THREE.MeshStandardMaterial({ color: 0x2a211a, roughness: .9 })); fundoEst.position.set(0, 1.06, -.14); fundoEst.receiveShadow = true; cena.add(fundoEst);
  // luz: teto quente e fitas de LED em cada prateleira
  cena.add(new THREE.HemisphereLight(0xfff4e0, 0x3a2d22, .7));
  const sol = new THREE.DirectionalLight(0xfff0dc, 1.6); sol.position.set(1, 3, 3); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024);
  Object.assign(sol.shadow.camera, { left: -2, right: 3, top: 2.5, bottom: -.5, near: .5, far: 8 }); cena.add(sol);
  for (const y of PRATELEIRAS) { const p = new THREE.PointLight(0xffe2b0, .5, 1.6, 2); p.position.set(0, y + .3, .12); cena.add(p); }
  // placa
  const placa = new THREE.Mesh(new THREE.PlaneGeometry(.9, .14), new THREE.MeshBasicMaterial({ map: canvasTex(512, 80, (g, w, h) => { g.fillStyle = "#1c1814"; g.fillRect(0, 0, w, h); g.fillStyle = "#e9b44c"; g.font = "600 40px system-ui"; g.textAlign = "center"; g.fillText("Minha coleção · 私のカメラ", w / 2, 54); }) }));
  placa.position.set(0, 2.32, -.29); cena.add(placa);

  // mesa de trabalho, à direita da estante
  let mesa = null;
  function arrumarMesa(ids) { if (mesa) { cena.remove(mesa); mesa.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); } mesa = montarMesa(ids); cena.add(mesa); }
  arrumarMesa(ferramentas);

  const alvos = [];
  pecas.slice(0, CABEM).forEach((p, i) => {
    const fil = Math.floor(i / POR_FILEIRA), col = i % POR_FILEIRA;
    const x = -LARG / 2 + .05 + VAO / 2 + col * VAO, y = PRATELEIRAS[ORDEM[fil]];
    const vaga = new THREE.Group(); vaga.position.set(x, y, .02); vaga.rotation.y = -.25; cena.add(vaga);
    const mini = miniatura(p.forma, p.antiga); mini.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); vaga.add(mini);
    if (p.modelo) abrirModelo(p.modelo).then(obj => {
      if (!obj) return;
      const cx = new THREE.Box3().setFromObject(obj); obj.position.y -= cx.min.y;
      obj.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
      vaga.remove(mini); vaga.add(obj); sol.shadow.needsUpdate = true;
    });
    const et = new THREE.Mesh(new THREE.PlaneGeometry(.17, .064), new THREE.MeshStandardMaterial({ map: etiquetaTex(p.nome, p.linha2, p.cor), roughness: .9 }));
    et.position.set(x, y + .002, .115); et.rotation.x = -Math.PI / 2 + .5; cena.add(et);
    const caixa = new THREE.Mesh(new THREE.BoxGeometry(VAO * .9, .17, .2), new THREE.MeshBasicMaterial({ visible: false }));
    caixa.position.set(x, y + .085, .02); caixa.userData.peca = p; cena.add(caixa); alvos.push(caixa);
  });
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  function apontar(px, py) {
    v2.set(px / innerWidth * 2 - 1, -(py / innerHeight) * 2 + 1); ray.setFromCamera(v2, camera);
    return ray.intersectObjects(alvos)[0]?.object.userData.peca || null;
  }
  // "bancada" ou "online" se o ponto da tela está na mesa ou no notebook
  function apontarMesa(px, py) {
    v2.set(px / innerWidth * 2 - 1, -(py / innerHeight) * 2 + 1); ray.setFromCamera(v2, camera);
    return ray.intersectObjects(mesa.userData.alvos)[0]?.object.userData.abre || null;
  }
  // olhar: o mouse mexe um pouco a câmera; A/D anda de lado; a roda aproxima
  let alvoX = 0, zoom = 3, olharX = 0, olharY = 0;
  function andar(dt, teclas) {
    const l = (teclas.KeyD || teclas.ArrowRight ? 1 : 0) - (teclas.KeyA || teclas.ArrowLeft ? 1 : 0);
    const f = (teclas.KeyW || teclas.ArrowUp ? 1 : 0) - (teclas.KeyS || teclas.ArrowDown ? 1 : 0);
    alvoX = Math.max(-1.1, Math.min(2.1, alvoX + l * dt * 1.2));
    zoom = Math.max(.6, Math.min(3.2, zoom - f * dt * 1.5));
    camera.position.x += (alvoX - camera.position.x) * Math.min(1, dt * 8);
    camera.position.z += (zoom - camera.position.z) * Math.min(1, dt * 8);
    camera.position.y = 1.15 + olharY * .7 * (1 - (zoom - .6) / 2.6);
    camera.lookAt(camera.position.x + olharX * .25, camera.position.y - .03, 0);
  }
  // mouse: perto da estante, subir e descer o mouse sobe e desce o olhar pelas prateleiras
  function mouse(px, py) { olharX = px / innerWidth * 2 - 1; olharY = -(py / innerHeight * 2 - 1); }
  function roda(dy) { zoom = Math.max(.6, Math.min(3.2, zoom + dy * .001)); }
  function redimensionar() { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
  return { cena, camera, apontar, apontarMesa, arrumarMesa, andar, mouse, roda, redimensionar, total: pecas.length };
}
