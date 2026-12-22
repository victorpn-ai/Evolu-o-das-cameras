// A mesa de trabalho no quarto, ao lado da estante: começa quase vazia e ganha cada ferramenta que você compra.
// Clicar na mesa abre a bancada; clicar no notebook abre a venda online (userData.abre).
import * as THREE from "three";

const mat = (color, roughness = .6, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
export const LUGAR = { x: 2.12, z: .16 };

export function montarMesa(ferramentas = []) {
  const g = new THREE.Group(); g.position.set(LUGAR.x, 0, LUGAR.z);
  const MAD = mat(0x8a6238), ACO = mat(0xb8bcc0, .3, .85), ESCURO = mat(0x222326, .5, .3), VERDE = mat(0x2f6b52, .9), AZUL = mat(0x2d6fa8, .5), AMARELO = mat(0xe3b22e, .5), CLARO = mat(0xe6e2d6, .6);
  const Y = .76; // altura do tampo
  const caixa = (w, h, d, x, y, z, m, pai = g) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y + h / 2, z); b.castShadow = b.receiveShadow = true; pai.add(b); return b; };
  const cano = (r1, r2, h, x, y, z, m, pai = g) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 24), m); b.position.set(x, y + h / 2, z); b.castShadow = true; pai.add(b); return b; };
  // mesa, painel de parede e tapete de corte
  caixa(1.36, .04, .6, 0, Y - .04, 0, MAD);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) caixa(.05, Y - .04, .05, sx * .63, 0, sz * .25, MAD);
  caixa(1.3, .62, .02, 0, 1.02, -.42, mat(0xb99a6b, .95));
  const mestre = ferramentas.includes("mestre");
  caixa(mestre ? .8 : .5, .004, mestre ? .46 : .34, -.12, Y, .05, mestre ? AZUL : VERDE);
  // luminária
  cano(.06, .07, .02, -.56, Y, -.18, ESCURO);
  const braco = cano(.008, .008, .42, -.5, Y + .01, -.16, ACO); braco.rotation.z = -.3;
  const cupula = cano(.03, .075, .09, -.42, Y + .38, -.14, AMARELO); cupula.rotation.z = .25;
  const luz = new THREE.PointLight(0xffe0a8, .7, 1.5, 2); luz.position.set(-.35, Y + .36, 0); g.add(luz);
  // câmera aberta em cima do tapete, e o kit básico
  caixa(.13, .05, .045, -.14, Y + .004, .07, ESCURO); caixa(.13, .02, .043, -.14, Y + .054, .07, ACO); cano(.028, .028, .02, -.03, Y + .004, .16, ESCURO); cano(.024, .024, .008, .04, Y + .004, .12, ACO);
  cano(.018, .018, .07, -.32, Y, -.16, CLARO); caixa(.1, .008, .08, -.3, Y, .2, mat(0xd9a7a0, .95));
  // notebook
  const nb = new THREE.Group(); nb.position.set(.46, Y, .02); nb.rotation.y = -.3; g.add(nb);
  caixa(.3, .014, .2, 0, 0, 0, ACO, nb); caixa(.26, .002, .1, 0, .014, -.02, ESCURO, nb);
  const c = document.createElement("canvas"); c.width = 300; c.height = 190; const p = c.getContext("2d");
  p.fillStyle = "#f4f1ea"; p.fillRect(0, 0, 300, 190); p.fillStyle = "#b8452c"; p.fillRect(0, 0, 300, 34); p.fillStyle = "#fff"; p.font = "600 18px system-ui, sans-serif"; p.fillText("Câmeras usadas", 12, 23);
  for (let k = 0; k < 6; k++) { const px = 14 + k % 3 * 94, py = 48 + (k / 3 | 0) * 70; p.fillStyle = "#d5cfc2"; p.fillRect(px, py, 82, 42); p.fillStyle = "#2b2b2d"; p.fillRect(px + 22, py + 12, 38, 22); p.fillStyle = "#b8452c"; p.fillRect(px, py + 48, 40, 7); }
  const tela = new THREE.CanvasTexture(c); tela.colorSpace = THREE.SRGBColorSpace;
  const tampa = new THREE.Group(); tampa.position.set(0, .014, -.1); tampa.rotation.x = -.25; nb.add(tampa);
  caixa(.3, .2, .01, 0, 0, 0, ACO, tampa);
  const vis = new THREE.Mesh(new THREE.PlaneGeometry(.28, .18), new THREE.MeshBasicMaterial({ map: tela })); vis.position.set(0, .1, .006); tampa.add(vis);
  // ferramentas compradas
  const F = {
    limpeza() { cano(.022, .022, .09, .1, Y, -.2, mat(0x7fb6d6, .2)); cano(.01, .01, .02, .1, Y + .09, -.2, CLARO); cano(.025, .025, .06, .17, Y, -.18, CLARO); },
    chaves() { for (let k = 0; k < 6; k++) { cano(.009, .009, .09, -.52 + k * .055, 1.32, -.395, k % 2 ? AMARELO : AZUL); cano(.004, .004, .08, -.52 + k * .055, 1.24, -.395, ACO); } },
    eletronica() { caixa(.13, .09, .1, -.2, Y, -.2, AMARELO); caixa(.09, .035, .004, -.2, Y + .045, -.149, mat(0xa9c2a0, .4)); const f = cano(.007, .004, .19, -.05, Y + .02, -.15, AZUL); f.rotation.z = 1.2; },
    lupa() { const base = caixa(.15, .02, .16, .2, Y, -.02, CLARO); base.rotation.y = .3; caixa(.03, .26, .03, .2, Y, -.1, CLARO); caixa(.07, .09, .1, .2, Y + .2, -.04, CLARO); cano(.018, .022, .07, .2, Y + .13, -.02, ESCURO); for (const s of [-1, 1]) { const o = cano(.014, .014, .07, .2 + s * .022, Y + .28, -.02, ESCURO); o.rotation.x = .6; } },
    obturador() { caixa(.24, .11, .02, -.1, 1.36, -.39, ESCURO); caixa(.2, .06, .004, -.1, 1.39, -.379, mat(0x103018, .4, 0, { emissive: 0x2fae5a, emissiveIntensity: .7 })); },
    optica() { const t = cano(.032, .032, .24, .32, 1.36, -.34, ACO); t.rotation.z = Math.PI / 2; const o = cano(.04, .04, .03, .2, 1.465, -.34, ESCURO); o.rotation.z = Math.PI / 2; caixa(.3, .015, .1, .32, 1.41, -.36, MAD); },
    mestre() { for (let k = 0; k < 4; k++) caixa(.13, .06, .004, .1 + k * .14, 1.1, -.405, [AZUL, AMARELO, CLARO, VERDE][k]); },
  };
  for (const id of ferramentas) F[id]?.();
  // caixas invisíveis para o clique
  const area = (w, h, d, x, y, z, abre) => { const a = caixa(w, h, d, x, y, z, new THREE.MeshBasicMaterial({ visible: false })); a.castShadow = a.receiveShadow = false; a.userData.abre = abre; return a; };
  g.userData.alvos = [area(.34, .3, .3, .46, Y, .02, "online"), area(1.36, .95, .5, 0, Y - .05, -.18, "bancada")];
  return g;
}
