// A caixa de correio vermelha da calçada, entre a oficina e a loja de conveniência: é por ela que saem as fotos encomendadas.
// O modelo é o da caixa japonesa de coluna: duas bocas (cartas e envelopes grandes), a porta da coleta e o aviso dos horários.
import * as THREE from "three";
import { ESTACAO, CONVENIENCIA } from "./escada.js";
import { criarLotes, letreiro, matriz, aceso } from "./passeios/base.js";

const X = CONVENIENCIA.x1 + .46, Z = ESTACAO.z + .34, W = .52, D = .44; // na emenda dos dois prédios, longe das portas
export const naCaixaDoCorreio = (p) => Math.abs(p.x - X) < .95 && p.z > ESTACAO.z && p.z < Z + 1.35;

export function montarCorreio(escada) {
  const y = ESTACAO.y, g = new THREE.Group(), L = criarLotes(g), m = (cor, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ color: cor, roughness, metalness });
  const vermelho = m(0xc9201b, .38), escuro = m(0x16110f, .8), cinza = m(0x55585b, .7), inox = m(0xc4c9cc, .3, .7);
  L.bloco(0, 0, 0, .3, .5, .26, cinza); L.bloco(0, 0, 0, .46, .05, .4, cinza); // pé e base
  L.bloco(0, .48, 0, W, .8, D, vermelho); L.bloco(0, 1.28, .01, W + .05, .07, D + .07, vermelho); // corpo e a aba do tampo
  L.por(new THREE.CylinderGeometry(D / 2, D / 2, W, 24, 1, false, 0, Math.PI), vermelho, matriz(0, 1.345, 0, 0, 0, Math.PI / 2, .42, 1, 1)); // tampo abaulado
  const f = D / 2; for (const x of [-.125, .125]) { L.bloco(x, 1.15, f, .2, .075, .03, inox); L.bloco(x, 1.166, f + .008, .176, .038, .03, escuro); L.bloco(x, 1.222, f + .02, .21, .012, .05, vermelho); } // as duas bocas
  L.bloco(0, .53, f, .42, .36, .012, vermelho); L.bloco(.17, .68, f + .008, .022, .07, .02, inox); // porta da coleta e a fechadura
  L.fechar(); for (const o of g.children) o.castShadow = false;
  const chapa = (linhas, o, w, h, yy, luz = .8) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), aceso(0xffffff, luz, { map: letreiro(linhas, o) })); p.position.set(0, yy, f + .009); g.add(p); };
  chapa(["手紙・はがき　　大型郵便"], { w: 512, h: 48, fundo: "#c9201b", cor: "#ffffff" }, .44, .042, 1.115); chapa(["〒 POST", "取集 9:30 · 13:00 · 17:45"], { w: 512, h: 224, fundo: "#f7f4ec", cor: "#b3201a" }, .36, .16, .98);
  g.position.set(X, y, Z); escada.cena.add(g); escada.obstaculos.push([X - W / 2 - .03, X + W / 2 + .03, Z - D / 2, Z + D / 2]); return g;
}
