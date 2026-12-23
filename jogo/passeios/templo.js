// Sensō-ji, em Asakusa: o pátio do salão principal (Kannon-dō), onde se reza (oracao.js). Fica perto da casa do jogador.
//
//   -z é o norte: chega-se do sul, com o portão Hōzōmon às costas e o pagode de cinco andares à esquerda de quem chega.
//      z 17         por onde se entra e se sai
//      z 14 a -3    barracas de papel da sorte e amuletos, dos dois lados, com telhado de cobre verde
//      z -5         o incensário (jōkōro), com o seu telhadinho
//      z -12 a -18  a escadaria; o piso do salão fica 3 m acima do pátio
//      z -26        a caixa de ofertas; depois dela não se passa
//
// Salão, lanterna e pagode seguem fotos do lugar, em tamanho real; as distâncias são menores. O altar aparece fechado, como é de
// verdade: a imagem de Kannon não é mostrada a ninguém. Devolve o mesmo que os outros lugares (passeios/santuario.js).
import * as THREE from "three";
import * as B from "./base.js";
import { gerador } from "../estoque.js";

const DEG = { z0: -12, passo: .34, n: 18, e: .17, m: 7 }, PISO = DEG.n * DEG.e, Z1 = DEG.z0 - DEG.passo * DEG.n;
export const CAIXA = { x: 0, z: -26, w: 4.4, d: 1.5, y: PISO + .86 }; // a boca da caixa de ofertas
const chao = (x, z) => z >= DEG.z0 ? 0 : z <= Z1 ? PISO : DEG.e * Math.ceil((DEG.z0 - z) / DEG.passo - 1e-6);
const FUMO = { x: 0, z: -5 };

export function montar({ cena, renderer, sit }) {
  const noite = sit.hora === "noite", tarde = sit.hora === "tarde", neve = sit.tempo === "neve", chuva = sit.tempo === "chuva", est = sit.estacao;
  const acaso = gerador(145), rnd = (a, b) => a + acaso() * (b - a), L = B.criarLotes(cena), anim = [];
  const ceu = B.ceuELuz(cena, renderer, { hora: sit.hora, tempo: sit.tempo, giro: tarde ? 235 : 118, alcance: 34, centro: [0, 0, -4] });
  const M = { verm: B.mat(0xb8291d, .5), vermE: B.mat(0x7d1c15, .6), preto: B.mat(0x1f1c1a, .6), branco: B.mat(0xefe9dc, .9), ouro: B.mat(0xd2a548, .3, .9), bronze: B.mat(0x55574a, .45, .75), ferro: B.mat(0x2b2d2e, .5, .6), madeira: B.mat(0x6a4a33, .75), pedra: new THREE.MeshStandardMaterial({ map: B.chaoTex("#a7a49c", ["#b9b6ad", "#8f8c85", "#c4c0b6"], rnd), roughness: .92 }), palha: B.mat(0xc4a468, .95), escuro: B.mat(0x120c0a, .95) };

  // ---------- chão do pátio: lajes de pedra em fiadas ----------
  const lajes = B.textura(B.tela(1024, 1024, (g) => { g.fillStyle = neve ? "#dfe5ea" : "#9d9a93"; g.fillRect(0, 0, 1024, 1024); for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { const v = rnd(-11, 11) + (neve ? 72 : 0); g.fillStyle = `rgb(${158 + v},${155 + v},${148 + v})`; g.fillRect(i * 256 + (j % 2) * 128 + 3, j * 128 + 3, 250, 122); } for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${acaso() < .5 ? "255,255,255" : "40,38,34"},${rnd(.02, .09)})`; g.fillRect(rnd(0, 1024), rnd(0, 1024), rnd(1, 4), rnd(1, 3)); } }), true);
  const mChao = new THREE.MeshStandardMaterial({ map: lajes, roughness: chuva ? .35 : .9 });
  L.bloco(0, -.2, 12, 130, .2, 130, mChao, { metros: 7 });
  L.por(new THREE.CircleGeometry(900, 40).rotateX(-Math.PI / 2), B.mat(neve ? 0xdfe5ea : 0x8b8a84, 1), B.matriz(0, -.22, 0), { sombra: false });

  // ---------- telhados ----------
  // telhas em canaletas que descem do alto ao beiral, e fiadas atravessadas. Uma volta da textura = 8 canaletas.
  const canaletas = (r, gg, b) => B.textura(B.tela(512, 512, (g) => { for (let x = 0; x < 512; x++) { const k = x % 64 / 64, v = (k < .42 ? 1.12 - Math.abs(k - .18) * 1.1 : .62 + (k - .42) * .5) * (neve ? .35 : 1) + (neve ? .75 : 0); g.fillStyle = `rgb(${Math.min(250, r * v)},${Math.min(252, gg * v)},${Math.min(255, b * v)})`; g.fillRect(x, 0, 1, 512); } for (let y = 0; y < 512; y += 64) { g.fillStyle = "rgba(20,20,22,.22)"; g.fillRect(0, y, 512, 5); } }), true);
  const mTelha = new THREE.MeshStandardMaterial({ map: canaletas(142, 137, 130), roughness: .62, metalness: .15, side: THREE.DoubleSide }), mCobre = new THREE.MeshStandardMaterial({ map: canaletas(126, 170, 145), roughness: .7, side: THREE.DoubleSide }), mCume = B.mat(neve ? 0xe8edf2 : 0x8b8780, .6, .2), mVerdeC = B.mat(neve ? 0xe4ece8 : 0x6f9c85, .6, .2);
  // Telhado de salão (irimoya): em baixo, quatro águas; da altura k para cima, só a da frente e a de trás, com frontão dos lados.
  // w, d: beiral; cume: comprimento da cumeeira; bico: quanto as pontas do beiral sobem.
  function irimoya(x, y, z, w, d, h, cume, { k = .3, bico = 1.4, m = mTelha, mc = mCume, metros = 2.4, curva = 1.45, giro = 0 } = {}) {
    const G = B.matriz(x, y, z, 0, giro, 0), por = (geo, mt, mx = null) => L.por(geo, mt, mx ? G.clone().multiply(mx) : G), bl = (px, py, pz, a, c, e, mt) => por(new THREE.BoxGeometry(a, c, e), mt, B.matriz(px, py + c / 2, pz)), no = (p) => new THREE.Vector3(...p).applyMatrix4(G).toArray();
    const alt = (v) => h * Math.pow(v, curva), lado = (v) => v < k ? w / 2 + (cume / 2 + .6 - w / 2) * Math.pow(v / k, .85) : cume / 2 + .6 - .6 * (v - k) / (1 - k), prof = (v) => d / 2 * (1 - v), sobe = (u, v) => bico * Math.pow(Math.abs(u), 6) * Math.max(0, 1 - v / k) ** 2;
    const pos = [], uv = [], ix = [], malha = (n, q, f) => { const b = pos.length / 3; for (let j = 0; j <= q; j++) for (let i = 0; i <= n; i++) { const [px, py, pz, a, c] = f(i / n * 2 - 1, j / q); pos.push(px, py, pz); uv.push(a, c); } for (let j = 0; j < q; j++) for (let i = 0; i < n; i++) { const o = b + j * (n + 1) + i; ix.push(o, o + 1, o + n + 2, o, o + n + 2, o + n + 1); } };
    for (const s of [1, -1]) {
      malha(28, 24, (u, v) => [s * u * lado(v), alt(v) + sobe(u, v), s * prof(v), u * lado(v) / metros, v * d / 2 / metros]);
      malha(20, 8, (u, t) => { const v = t * k; return [s * lado(v), alt(v) + sobe(u, v), -s * u * prof(v), u * prof(v) / metros, v * d / 2 / metros]; });
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); por(g, m);
    for (const s of [-1, 1]) { // frontão, cumeeiras que descem e espigões das pontas
      const f = [], fi = [], N = 12; for (let i = 0; i <= N; i++) { const v = k + (1 - k) * i / N; f.push(s * (cume / 2 - .5), alt(v), prof(v), s * (cume / 2 - .5), alt(v), -prof(v)); } for (let i = 0; i < N; i++) { const o = i * 2; fi.push(o, o + 1, o + 3, o, o + 3, o + 2, o, o + 3, o + 1, o, o + 2, o + 3); }
      const gf = new THREE.BufferGeometry(); gf.setAttribute("position", new THREE.Float32BufferAttribute(f, 3)); gf.setIndex(fi); gf.computeVertexNormals(); por(gf, M.branco); bl(s * (cume / 2 - .45), alt(k), 0, .12, h * .9 - alt(k), .3, M.vermE);
      const r = Math.max(.1, h * .022), linha = (p) => { for (let i = 1; i < p.length; i++) L.barra(no(p[i - 1]), no(p[i]), r, mc, { quadrada: true }); };
      for (const t of [-1, 1]) { linha(Array.from({ length: 9 }, (_, i) => { const v = k + (1 - k) * i / 8; return [s * lado(v), alt(v) + r, t * prof(v)]; })); linha(Array.from({ length: 9 }, (_, i) => { const v = k * i / 8; return [s * lado(v), alt(v) + sobe(1, v) + r, t * prof(v)]; })); }
      bl(s * (cume / 2 + .1), h - .1, 0, r * 3.4, h * .13, r * 5, mc); // ponta da cumeeira
    }
    bl(0, h - .15, 0, cume + .4, h * .055 + .1, Math.max(.3, h * .05), mc);
  }
  // Beiral visto de baixo: forro vermelho, tábua e caibros com a ponta branca. lados: frente (+z) e, se pedir, os outros.
  function beiral(x, y, z, w, d, dentro, { passo = .55, bico = 0, todos = false } = {}) {
    L.bloco(x, y - .32, z, w - 1.2, .06, d - 1.2, M.vermE);
    for (const [g, W, D] of [[0, w, d], [Math.PI, w, d], [Math.PI / 2, d, w], [-Math.PI / 2, d, w]].slice(0, todos ? 4 : 1)) {
      const G = B.matriz(x, y, z, 0, g, 0), n = Math.round(W / passo); for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1, X = u * (W / 2 - .3), b = bico * Math.pow(Math.abs(u), 6), c = Math.max(.3, dentro * (1 - Math.pow(Math.abs(u), 5))); L.por(new THREE.BoxGeometry(.16, .18, c), M.verm, G.clone().multiply(B.matriz(X, b - .2, D / 2 - .25 - c / 2))); L.por(new THREE.BoxGeometry(.18, .2, .04), M.branco, G.clone().multiply(B.matriz(X, b - .2, D / 2 - .23))); }
      for (let i = 0; i < 24; i++) { const u0 = i / 12 - 1, u1 = (i + 1) / 12 - 1, b0 = bico * Math.pow(Math.abs(u0), 6), b1 = bico * Math.pow(Math.abs(u1), 6), dx = W / 24; L.por(new THREE.BoxGeometry(Math.hypot(dx, b1 - b0) + .03, .16, .14), M.branco, G.clone().multiply(B.matriz((u0 + u1) / 2 * W / 2, (b0 + b1) / 2 - .03, D / 2 - .1, 0, 0, Math.atan2(b1 - b0, dx)))); }
    }
  }

  // ---------- o salão ----------
  const LARG = 34.5, FRENTE = -21, ALTO = PISO + 8.6, ZC = FRENTE - 14; // parede da frente, altura do beiral e centro do telhado
  L.bloco(0, 0, (Z1 - 50) / 2, LARG + 5, PISO, 50 + Z1, M.pedra, { metros: 3 });
  for (let i = 0; i < DEG.n; i++) L.bloco(0, i * DEG.e, (DEG.z0 - i * DEG.passo + Z1) / 2, DEG.m * 2, DEG.e, DEG.z0 - i * DEG.passo - Z1, M.pedra, { metros: 2.2 });
  for (const s of [-1, 1]) { L.por(new THREE.BoxGeometry(.5, .5, Math.hypot(DEG.z0 - Z1, PISO) + .4), M.pedra, B.matriz(s * (DEG.m + .25), PISO / 2 + .25, (DEG.z0 + Z1) / 2, Math.atan2(PISO, DEG.z0 - Z1), 0, 0), { metros: 2 }); L.bloco(s * (DEG.m + .25), 0, (DEG.z0 + Z1) / 2 - 1.2, .48, PISO * .5, 4, M.pedra); }
  for (const x of [-2.4, 2.4]) { const r = .035, z0 = DEG.z0 + .2, z1 = Z1 - .1; L.barra([x, .95, z0], [x, PISO + .95, z1], r, M.ferro); for (const [z, y] of [[z0, 0], [(z0 + z1) / 2, chao(0, (z0 + z1) / 2)], [z1, PISO]]) L.bloco(x, y, z, .06, .97 + (z === z0 || z === z1 ? 0 : .02), .06, M.ferro); } // corrimões
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const x = s * (DEG.m + 1.2 + i * 1.35); L.bloco(x, PISO, Z1 - .3, .14, 1.1, .14, M.verm); if (i < 8) for (const h of [.35, .7, 1]) L.bloco(x + s * .675, PISO + h, Z1 - .3, 1.35, .08, .08, M.verm); } // guarda-corpo vermelho dos dois lados
  // colunas da varanda (kōhai) e da parede, vigas e plaquinhas brancas entre elas
  const coluna = (x, z, r, h) => { L.cilindro(x, PISO, z, r, r, h, M.verm, { lados: 18 }); L.cilindro(x, PISO, z, r * 1.25, r * 1.35, .22, M.ouro, { lados: 18 }); };
  const VAOS = [-17, -12.6, -8, -2.9, 2.9, 8, 12.6, 17];
  for (const x of [-8, -2.9, 2.9, 8]) coluna(x, FRENTE + 2.2, .34, 8.4);
  for (const x of VAOS) { coluna(x, FRENTE, .32, 8.4); L.barra([x, ALTO - 1.1, FRENTE], [x, ALTO - 1.1, FRENTE + 2.4], .16, M.verm, { quadrada: true }); }
  for (const [y, a] of [[ALTO - .55, .42], [ALTO - 1.9, .46], [ALTO - 3.1, .3]]) L.bloco(0, y, FRENTE, LARG + .6, a, .36, M.verm);
  L.bloco(0, ALTO - 1.45, FRENTE - .06, LARG, .9, .12, M.branco); L.bloco(0, ALTO - 2.7, FRENTE - .06, LARG, .8, .12, M.branco);
  for (const y of [ALTO - .7, ALTO - 1.55]) L.bloco(0, y, FRENTE + 2.2, 17, .42, .34, M.verm);
  for (let i = 0; i < 24; i++) { const x = -16.6 + i * 1.443; L.bloco(x, ALTO - 1.45, FRENTE + .02, .16, .9, .16, M.verm); } // peças entre as vigas
  for (const s of [-1, 1]) { // os dois vãos das pontas são fechados: parede branca e treliça verde-escura
    const x = s * 14.8; L.bloco(x, PISO, FRENTE - .1, 4.1, 5.4, .14, M.branco); L.bloco(x, PISO + 1.2, FRENTE + .02, 2.9, 2.5, .1, B.mat(0x24463b, .7)); for (let i = 0; i < 12; i++) L.bloco(x - 1.35 + i * .245, PISO + 1.2, FRENTE + .09, .07, 2.5, .05, B.mat(0x3b6a59, .7)); L.bloco(x, PISO + .5, FRENTE + .02, 4.1, .3, .2, M.verm);
    L.bloco(s * LARG / 2, PISO, FRENTE - 13, .3, 8.4, 26, M.branco); for (let i = 0; i < 7; i++) L.bloco(s * (LARG / 2 + .05), PISO, FRENTE - i * 4.2, .5, 8.4, .4, M.verm); L.bloco(s * (LARG / 2 + .05), ALTO - 3.1, FRENTE - 13, .4, .35, 26, M.verm); }
  L.bloco(0, PISO, -48, LARG, 8.4, .3, M.vermE);
  // tábuas verticais nas colunas do meio, com os versos dourados
  const tabua = (t) => new THREE.MeshStandardMaterial({ map: B.letreiro([t], { w: 128, h: 1024, fundo: "#15100d", cor: "#e6c364", emPe: true, fonte: B.MINCHO, borda: "#8a6a2c" }), roughness: .55 }); for (const [s, t] of [[-1, "佛身円満無背相"], [1, "十方来人皆対面"]]) { L.bloco(s * 2.9, PISO + 2.3, FRENTE + 2.56, .62, 4.5, .08, M.preto); L.por(new THREE.PlaneGeometry(.56, 4.4), tabua(t), B.matriz(s * 2.9, PISO + 4.55, FRENTE + 2.61)); }
  irimoya(0, ALTO, ZC, 46, 38, 15.6, 22, { k: .34, bico: 1.7 }); beiral(0, ALTO + .1, ZC, 46, 38, 5, { bico: 1.7, todos: true });

  // a grande lanterna vermelha, da ponte Shinbashi: 志ん橋
  const mLant = new THREE.MeshStandardMaterial({ map: B.textura(B.tela(2048, 1024, (g, w, h) => { g.fillStyle = "#c9281c"; g.fillRect(0, 0, w, h); for (let y = 20; y < h; y += 38) { g.fillStyle = "rgba(60,5,5,.3)"; g.fillRect(0, y, w, 5); g.fillStyle = "rgba(255,170,130,.12)"; g.fillRect(0, y + 8, w, 8); } g.textAlign = "center"; g.textBaseline = "middle"; for (const cx of [512, 1536]) { g.strokeStyle = "#f4ead8"; g.lineWidth = 16; g.fillStyle = "#120d0b"; g.lineJoin = "round"; [..."志ん橋"].forEach((l, i) => { g.font = `900 262px ${B.MINCHO}`; const y = h / 2 + (i - 1) * 246; g.strokeText(l, cx, y); g.fillText(l, cx, y); }); } })), roughness: .7, emissive: 0xff3a1c, emissiveIntensity: noite ? .5 : .16 });
  { const y = PISO + 3.1, z = FRENTE + 1.1; L.por(B.geoLanterna(1.75, 4.1), mLant, B.matriz(0, y, z, 0, -Math.PI / 2, 0)); L.cilindro(0, y - .22, z, 1.08, .96, .4, M.preto, { lados: 28 }); L.cilindro(0, y + 4, z, .96, 1.08, .4, M.preto, { lados: 28 }); L.cilindro(0, y - .26, z, .98, .9, .12, M.ouro, { lados: 28 }); L.cilindro(0, y + 4.4, z, .05, .05, ALTO - y - 4.4, M.ferro);
    for (const s of [-1, 1]) { const m = new THREE.MeshStandardMaterial({ map: B.texLanterna("奉納", "#f3dfb4", "#1c1511", "#7a1a12"), emissive: 0xffb060, emissiveIntensity: noite ? .7 : .2, roughness: .8 }); for (const x of [5.4, 10.3]) { L.por(B.geoLanterna(.55, 1.7), m, B.matriz(s * x, PISO + 4.1, FRENTE + .9)); L.cilindro(s * x, PISO + 5.8, FRENTE + .9, .03, .03, ALTO - PISO - 6.4, M.ferro); } } }

  // ---------- por dentro: o vão de fora, a caixa de ofertas e o altar fechado ----------
  L.bloco(0, PISO + 7.4, -34.5, LARG, .3, 27, M.preto);
  for (const s of [-1, 1]) { for (const z of [-27.5, -31.5]) coluna(s * 5.4, z, .3, 7.4); L.bloco(s * 11.2, PISO, -31.6, 11.4, 7.4, .2, M.vermE); L.bloco(s * 11.2, PISO + 2.8, -31.48, 11.4, .25, .1, M.ouro); for (let i = 0; i < 6; i++) L.bloco(s * (6.5 + i * 1.9), PISO + .6, -31.46, 1.5, 1.9, .06, M.madeira); }
  { const { x, z, w, d } = CAIXA; const y = PISO, mRipa = B.mat(0x9a7350, .6); // a caixa: madeira escura, cantos de metal e ripas por cima, por onde a moeda cai
    for (const s of [-1, 1]) { L.bloco(x, y, z + s * (d / 2 - .06), w, .82, .12, M.madeira); L.bloco(x + s * (w / 2 - .06), y, z, .12, .82, d, M.madeira); for (const t of [-1, 1]) L.bloco(x + s * (w / 2 - .02), y, z + t * (d / 2 - .02), .1, .86, .1, M.ouro); }
    L.bloco(x, y + .3, z, w - .2, .04, d - .2, new THREE.MeshBasicMaterial({ color: 0x060403 })); for (let i = 0; i < 6; i++) L.por(new THREE.BoxGeometry(w - .2, .062, .062), mRipa, B.matriz(x, y + .8, z + (i / 5 - .5) * (d - .32), Math.PI / 4, 0, 0)); for (const s of [-1, 0, 1]) L.bloco(x + s * (w / 2 - .12), y + .7, z, .1, .08, d - .1, M.madeira);
    L.por(new THREE.PlaneGeometry(1.5, .5), new THREE.MeshStandardMaterial({ map: B.letreiro(["奉納"], { w: 384, h: 128, fundo: "#5e402c", cor: "#e6c364", fonte: B.MINCHO }), roughness: .7 }), B.matriz(x, y + .42, z + d / 2 + .004)); }
  L.bloco(0, PISO, -27.6, 10.4, .9, .12, M.verm); L.bloco(0, PISO, -30.5, 10.4, .35, 5.4, M.madeira); // a divisa e o tablado de dentro
  const mOuroA = new THREE.MeshStandardMaterial({ color: 0xcf9d3c, roughness: .35, metalness: .75, emissive: 0xc8802a, emissiveIntensity: .35 }), chama = B.aceso(0xffc070, 3);
  L.bloco(0, PISO + .35, -36.4, 19.4, 7, .2, mOuroA); for (let i = -8; i <= 8; i++) L.bloco(i * 1.2, PISO + .35, -36.25, .1, 7, .1, M.vermE); // painéis dourados
  L.bloco(0, PISO + .35, -35, 5.2, 1.1, 1.8, M.preto); L.bloco(0, PISO + 1.45, -35.2, 3, 3.1, 1.4, mOuroA); L.por(B.telhado(4.2, 2.4, 1.1, { bico: .25, passos: 6 }), M.preto, B.matriz(0, PISO + 4.5, -35.2)); for (const s of [-1, 1]) { L.bloco(s * .66, PISO + 1.65, -34.47, 1.2, 2.6, .06, M.ouro); L.bloco(s * .66, PISO + 1.8, -34.43, .95, 2.3, .03, M.preto); } // o relicário, de portas fechadas
  for (const s of [-1, 1]) { for (const [x, h] of [[1.9, .7], [2.3, .5]]) { L.cilindro(s * x, PISO + 1.45, -34.4, .05, .09, h, M.ouro); L.por(new THREE.SphereGeometry(.05, 8, 6).scale(1, 1.8, 1), chama, B.matriz(s * x, PISO + 1.55 + h, -34.4)); } L.cilindro(s * 3.6, PISO + 5, -33.6, .42, .3, .8, M.ouro, { lados: 6 }); L.por(new THREE.SphereGeometry(.24, 12, 8), chama, B.matriz(s * 3.6, PISO + 4.95, -33.6)); L.cilindro(s * 3.6, PISO + 5.8, -33.6, .02, .02, 1.6, M.ouro); for (let k = 0; k < 6; k++) L.por(new THREE.SphereGeometry(.16, 9, 7), B.mat([0xf4efe2, 0xe8b83a, 0xd98aa8][k % 3], .9), B.matriz(s * (1.3 + (k % 3) * .16), PISO + 1.75 + (k >> 1) * .14, -34.2)); }
  const luz = (x, y, z, cor, f, d) => { const l = new THREE.PointLight(cor, f, d, 1.6); l.position.set(x, y, z); cena.add(l); };
  luz(0, PISO + 4.6, -32.6, 0xffb868, noite ? 34 : 55, 16); luz(0, PISO + 4.6, -23.4, 0xffc890, noite ? 26 : 34, 14);
  if (noite) { luz(0, PISO + 3, FRENTE + 5, 0xff9a60, 60, 26); luz(-12, 3.4, 6, 0xffd09a, 26, 18); luz(12, 3.4, 6, 0xffd09a, 26, 18); for (const s of [-1, 1]) { const f = new THREE.SpotLight(0xffc79a, 900, 60, .7, .8, 1.3); f.position.set(s * 15, 1, -7); f.target.position.set(s * 6, ALTO + 5, ZC + 8); cena.add(f, f.target); } }

  // ---------- incensário (jōkōro): caldeirão de bronze sob um telhadinho, com a fumaça ----------
  { const { x, z } = FUMO; L.bloco(x, 0, z, 4.6, .24, 4.6, M.pedra, { metros: 2 }); L.cilindro(x, .24, z, .5, .8, .45, M.bronze, { lados: 24 }); L.por(new THREE.LatheGeometry([[.3, 0], [.85, .14], [1.08, .5], [1.0, .82], [1.14, .92], [1.14, 1], [.98, 1], [.94, .86]].map(p => new THREE.Vector2(...p)), 32), M.bronze, B.matriz(x, .66, z)); L.cilindro(x, 1.38, z, .96, .96, .14, B.mat(0xb9b4a8, 1), { lados: 28 });
    for (const s of [-1, 1]) for (const t of [-1, 1]) { L.cilindro(x + s * 1.75, .24, z + t * 1.75, .13, .15, 2.1, M.bronze); L.bloco(x + s * 1.75, .24, z + t * 1.75, .42, .2, .42, M.pedra); } for (const s of [-1, 1]) { L.bloco(x, 2.1, z + s * 1.75, 3.9, .24, .16, M.bronze); L.bloco(x + s * 1.75, 2.1, z, .16, .24, 3.9, M.bronze); }
    L.por(B.telhado(5.2, 5.2, 1.2, { bico: .4, topo: .04, passos: 10 }), mVerdeC, B.matriz(x, 2.36, z)); L.bloco(x, 2.32, z, 4.8, .07, 4.8, M.bronze); L.por(new THREE.SphereGeometry(.2, 14, 10).scale(1, 1.3, 1), M.ouro, B.matriz(x, 3.7, z));
    const brasa = B.aceso(0xff5a20, 2.4); for (let i = 0; i < 34; i++) { const a = rnd(0, 6.28), r = Math.sqrt(acaso()) * .75, h = rnd(.1, .24), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; L.cilindro(px, 1.5, pz, .008, .008, h, B.mat(0x4c6b45, 1), { lados: 5 }); L.por(new THREE.SphereGeometry(.012, 6, 4), brasa, B.matriz(px, 1.5 + h, pz)); }
    // fumaça: sprites que sobem e somem. A posição só depende do instante, como tudo o que se mexe nos lugares.
    const tf = B.textura(B.tela(128, 128, (g) => { for (let i = 0; i < 9; i++) { const a = i * .7, px = 64 + Math.cos(a) * 18, py = 64 + Math.sin(a * 1.7) * 18, r = g.createRadialGradient(px, py, 0, px, py, 40); r.addColorStop(0, "rgba(255,255,255,.3)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); } }));
    const tons = noite ? 0x8d8078 : 0xc9cdd0, n = 26, nuvens = Array.from({ length: n }, (_, i) => { const m = new THREE.SpriteMaterial({ map: tf, color: tons, transparent: true, depthWrite: false, rotation: i }), o = new THREE.Sprite(m); cena.add(o); return o; });
    anim.push(t => nuvens.forEach((o, i) => { const v = (t / 7.5 + i / n) % 1, a = i * 2.4; o.position.set(x + Math.cos(a) * .45 * (1 - v) + v * v * 1.9 + Math.sin(t * .5 + i) * .25 * v, 1.55 + v * 1.1 + Math.max(0, v - .45) * 3, z + Math.sin(a) * .45 * (1 - v) + (v > .4 ? (v - .4) * 3.4 : 0)); const e = .5 + v * 2; o.scale.set(e, e, 1); o.material.opacity = Math.min(1, v * 8) * (1 - v) * .95; })); }

  // ---------- barracas de papel da sorte e amuletos, dos dois lados ----------
  const placaB = (t, w = 512) => new THREE.MeshStandardMaterial({ map: B.letreiro([t], { w, h: 128, fundo: "#8f1f16", cor: "#f3e3b8", fonte: B.MINCHO, borda: "#d2a548" }), roughness: .7 }), nomes = { [-1]: "おみくじ", 1: "御守" }, mGav = new THREE.MeshStandardMaterial({ map: B.textura(B.tela(1024, 256, (g, w, h) => { g.fillStyle = "#8d6a45"; g.fillRect(0, 0, w, h); for (let j = 0; j < 5; j++) for (let i = 0; i < 20; i++) { const x = i * 51.2, y = j * 51.2; g.fillStyle = "#a98357"; g.fillRect(x + 3, y + 3, 45, 45); g.fillStyle = "#2a1c12"; g.font = `700 17px ${B.MINCHO}`; g.textAlign = "center"; g.fillText(String(j * 20 + i + 1), x + 25, y + 23); g.beginPath(); g.arc(x + 25, y + 35, 3.4, 0, 7); g.fill(); } })), roughness: .75 });
  for (const s of [-1, 1]) { const x = s * 13.5, z = 5.5, w = 5, d = 17; L.bloco(x, 0, z, w - .6, .3, d - .6, M.pedra, { metros: 2 }); L.bloco(x + s * 1.1, .3, z, 2, 2.9, d - 1.4, M.vermE); for (let i = 0; i < 6; i++) { const zz = z - d / 2 + .6 + i * (d - 1.2) / 5; L.bloco(x - s * 1.75, .3, zz, .24, 2.9, .24, M.verm); } L.bloco(x - s * 1.75, 2.75, z, .2, .42, d - 1, M.verm);
    L.bloco(x, 3.18, z, w + .9, .1, d + .6, M.vermE); L.bloco(x - s * .7, .3, z, .8, .85, d - 2, M.madeira); // balcão
    for (let i = 0; i < 4; i++) { const zz = z - 6 + i * 4; L.por(new THREE.PlaneGeometry(3, 1.35), s < 0 ? mGav : placaB("御守護", 384), B.matriz(x + s * .08, 1.95, zz, 0, -s * Math.PI / 2, 0)); L.por(new THREE.PlaneGeometry(1.7, .42), placaB(nomes[s]), B.matriz(x - s * 1.88, 2.96, zz, 0, -s * Math.PI / 2, 0));
      if (s < 0) for (const o of [-.6, .3]) { L.cilindro(x - s * .7, 1.15, zz + o, .08, .08, .28, B.mat(0xb9bec2, .3, .9), { lados: 6 }); } else for (let k = 0; k < 14; k++) L.bloco(x - s * (.5 + (k % 2) * .28), 1.16, zz - .95 + (k >> 1) * .3, .12, .03, .17, B.mat([0xc8342b, 0x2f5fa8, 0xe0a92c, 0x4b8a57, 0x7a4b96][k % 5], .7)); }
    irimoya(x, 3.3, z, d + 1.6, w + 1.9, 2.5, d - 4, { m: mCobre, mc: mVerdeC, bico: .35, metros: 1.6, giro: Math.PI / 2 }); }

  // ---------- suporte onde se amarram os papéis de azar ----------
  const nos = []; for (const s of [-1, 1]) { const x = s * 8.4, z = -8.6; for (const o of [-1.5, 1.5]) L.bloco(x + o, 0, z, .08, 1.75, .08, M.ferro); for (let k = 0; k < 6; k++) { const y = .55 + k * .22; L.bloco(x, y, z, 3, .02, .02, M.ferro); for (let i = 0; i < 26; i++) if (acaso() < .8) nos.push([x - 1.4 + i * .112 + rnd(-.02, .02), y, z, rnd(-.5, .5)]); } }
  { const o = new THREE.InstancedMesh(new THREE.BoxGeometry(.035, .11, .03).translate(0, -.03, 0), B.mat(0xf6f3ea, .95), nos.length); nos.forEach(([x, y, z, g], i) => o.setMatrixAt(i, B.matriz(x, y, z, g, g * 2, g * .4))); o.castShadow = true; cena.add(o); }

  // ---------- atrás de quem chega: o portão Hōzōmon, com as sandálias de palha, e o pagode ----------
  { const z = 46, w = 21; for (const y of [0, 8.6]) for (let i = 0; i < 6; i++) for (const t of [-1, 1]) L.cilindro((i / 5 - .5) * w, y, z + t * 3.6, .42, .45, 6.8, M.verm, { lados: 12 }); for (const y of [5.6, 6.5, 13.2, 14.6]) L.bloco(0, y, z, w + 1, .5, 7.8, M.verm); L.bloco(0, 8, z, w + 3, .5, 10, M.verm); L.bloco(0, 8.6, z, w - .6, 5.8, 6.4, M.branco); for (const s of [-1, 1]) L.bloco(s * 7.4, 0, z, 6.4, 5.8, 6.4, M.vermE);
    for (let i = 0; i <= 26; i++) L.bloco((i / 26 - .5) * (w + 2.8), 8.5, z - 4.9, .1, 1, .1, M.verm); L.bloco(0, 9.4, z - 4.9, w + 3, .12, .14, M.verm);
    irimoya(0, 15.2, z, w + 9, 17, 7.4, w - 6, { bico: 1.2 }); beiral(0, 15.2, z, w + 9, 17, 3.4, { bico: 1.2, todos: true, passo: .7 });
    for (const s of [-1, 1]) { const e = new THREE.SphereGeometry(1, 20, 14).scale(.85, 2.2, .24); L.por(e, M.palha, B.matriz(s * 7.4, 3.1, z - 3.5)); for (let k = -5; k <= 5; k++) { const c = Math.sqrt(1 - (k / 6) ** 2); L.bloco(s * 7.4, 3.1 + k * .36, z - 3.76 + (1 - c) * .2, 1.6 * c, .06, .06, M.madeira); } for (const q of [-1, 1]) L.barra([s * 7.4 + q * .7, 2.4, z - 3.75], [s * 7.4, 4.4, z - 3.85], .09, M.vermE); } // as sandálias gigantes, waraji
    L.por(B.geoLanterna(1.35, 3.2), new THREE.MeshStandardMaterial({ map: B.texLanterna("小舟町", "#c9281c", "#f3e3b8", "#1c1511"), roughness: .75, emissive: 0xff3a1c, emissiveIntensity: noite ? .5 : .12 }), B.matriz(0, 2.6, z, 0, Math.PI, 0)); }
  { const X = -37, Z = 26; L.bloco(X, 0, Z, 16, 5, 16, M.branco); L.bloco(X, 4.8, Z, 17, .4, 17, M.verm); let y = 5.2; for (let k = 0; k < 5; k++) { const w = 8.6 - k * .75, a = 15.4 - k * 1.1, h = k ? 3 : 4; L.bloco(X, y, Z, w, h + 1, w, M.branco); for (let g = 0; g < 4; g++) for (let i = 0; i < 4; i++) { const m = B.matriz(X, y, Z, 0, g * Math.PI / 2, 0).multiply(B.matriz((i / 3 - .5) * w, (h + 1) / 2, w / 2)); L.por(new THREE.BoxGeometry(.4, h + 1, .3), M.verm, m); } for (const q of [.3, h - .3]) L.bloco(X, y + q, Z, w + .3, .35, w + .3, M.verm); if (k) { L.bloco(X, y - .1, Z, w + 2.2, .2, w + 2.2, M.verm); for (const s of [-1, 1]) { L.bloco(X, y + .8, Z + s * (w / 2 + 1), w + 2.2, .1, .1, M.verm); L.bloco(X + s * (w / 2 + 1), y + .8, Z, .1, .1, w + 2.2, M.verm); } } y += h; beiral(X, y + .5, Z, a, a, 2.6, { passo: .6, bico: .5, todos: true }); L.por(B.telhado(a, a, k < 4 ? 2.2 : 3.6, { bico: .55, topo: k < 4 ? .3 : .06, passos: 8 }), mCume, B.matriz(X, y + .5, Z)); y += 1.5; }
    L.cilindro(X, y + 2, Z, .08, .14, 13, M.ouro); for (let i = 0; i < 9; i++) L.cilindro(X, y + 4.4 + i * .85, Z, .85 - i * .04, .75 - i * .04, .2, M.ouro, { lados: 20 }); L.por(new THREE.SphereGeometry(.35, 12, 10), M.ouro, B.matriz(X, y + 15.2, Z)); }

  // ---------- em volta: árvores, a cidade baixa e a Skytree ----------
  const lug = []; for (const s of [-1, 1]) for (const [x, z, e] of [[26, -8, 1.1], [23, 12, 1], [27, 22, 1.2], [21, 31, .95], [34, 4, 1.3], [40, -14, 1.4], [30, 40, 1.3], [38, 52, 1.5], [44, 30, 1.4], [48, 10, 1.5], [50, -4, 1.5], [18, 58, 1.2]]) if (!(s < 0 && z > 10 && z < 45)) lug.push([s * x + rnd(-1, 1), 0, z + rnd(-1, 1), e, rnd(0, 6)]);
  B.arvores(cena, lug, { forma: est === 0 ? "sakura" : "alta", folha: neve ? "neve" : ["sakura", "verde", "seca", null][est], semente: 21, densidade: .8 });
  const cidade = []; for (let i = 0; i < 90; i++) { const a = rnd(0, Math.PI * 2), r = rnd(95, 240), x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 34 && Math.abs(z) < 66) continue; cidade.push([x, z, rnd(9, 17), rnd(9, 15), rnd(6, 13) + r * .04]); } B.predios(cena, cidade, { noite, tarde, semente: 12, y: -.2 });
  { const x = 330, z = 70, mS = noite ? B.aceso(0xffb070, .9) : B.mat(0xc9d3db, .6), H = 190; L.por(new THREE.CylinderGeometry(3, 9.5, H * .62, 12, 1), mS, B.matriz(x, H * .31, z), { sombra: false }); for (const [y, r, h] of [[.55, 9, 7], [.7, 7, 6]]) L.por(new THREE.CylinderGeometry(r, r * .7, h, 20), mS, B.matriz(x, H * y, z), { sombra: false }); L.por(new THREE.CylinderGeometry(1.4, 2.8, H * .14, 10), mS, B.matriz(x, H * .65, z), { sombra: false }); L.por(new THREE.CylinderGeometry(.4, 1.2, H * .28, 8), mS, B.matriz(x, H * .86, z), { sombra: false }); }

  // ---------- gente ----------
  const n = noite ? .45 : chuva ? .7 : 1, q = (v) => Math.max(1, Math.round(v * n));
  const povo = B.gente(cena, [{ pts: [[-5, 32], [-5, -10.6]], n: q(7), larg: 1.6, vel: .7 }, { pts: [[5, 32], [5, -10.6]], n: q(7), larg: 1.6, vel: .7 }, { pts: [[-4.8, -10], [-4.8, -22.6]], n: q(4), larg: 1.3, vel: .4 }, { pts: [[4.8, -10], [4.8, -22.6]], n: q(4), larg: 1.3, vel: .4 }, { pts: [[-9.7, 14], [-9.7, -5]], n: q(4), larg: .4, vel: .5 }, { pts: [[9.7, 14], [9.7, -5]], n: q(4), larg: .4, vel: .5 }], { chao, semente: 14, chuva, neve, quimonos: .3 });
  // quem já reza, um pouco para os lados: de mãos juntas, de frente para o altar
  const rezando = noite ? [[-3.4, -23.6]] : [[-3.5, -23.6], [3.3, -23.4], [-7.2, -23.8]]; rezando.forEach(([x, z], i) => B.pessoa(cena, x, PISO, z, Math.PI, B.roupa(i * 2 + 1), { braco: "prece" }));
  for (const t of [neve && ["neve", 2200, [.3, 1]], chuva && ["chuva", 2200, [.25, .8]], est === 0 && !chuva && !neve && ["petala", 260, [.16, 1]]].filter(Boolean)) B.caindo(cena, t[0], { n: t[1], centro: [0, 0, 4], area: [34, 14, 32] }).claridade(t[2][noite ? 0 : 1]);
  L.fechar();

  const obst = [...rezando.map(([x, z]) => [x, z, .35]), ...[-8, -2.9, 2.9, 8].map(x => [x, FRENTE + 2.2, .46]), ...VAOS.map(x => [x, FRENTE, .44])];
  for (const s of [-1, 1]) for (let o = -1.5; o <= 1.5; o += .5) obst.push([s * 8.4 + o, -8.6, .2]);
  return {
    pronto: Promise.resolve(), ceu, ev: ceu.ev, inicio: { x: .6, z: 13.5, giro: 0 }, saida: [0, 0, 17], volta: true, assuntos: [], espelhos: [], chao, caixa: CAIXA,
    alcancar: [["Caixa de ofertas", 0, CAIXA.z + 1.4], ["Incensário", 0, -1.8], ["Barraca de omikuji", -10.8, 6], ["Suporte dos papéis", 8.4, -7.8]],
    // perto da caixa de ofertas, de frente para ela
    naCaixa: (x, z) => Math.abs(x) < 2.6 && z < CAIXA.z + 3 && z > CAIXA.z,
    posicionar(t) { povo.posicionar(t); for (const f of anim) f(t); },
    livre(x, z, r = .25) {
      if (z > 17.8 || z < CAIXA.z + CAIXA.d / 2 + r) return false;
      if (Math.max(Math.abs(x - FUMO.x), Math.abs(z - FUMO.z)) < 2.3 + r) return false; // o incensário, com a sua base quadrada
      if (z > DEG.z0 + .35 + r ? Math.abs(x) > 11.2 - r : z > Z1 - .55 ? Math.abs(x) > DEG.m - r : Math.abs(x) > 12 - r) return false;
      if (z < DEG.z0 + .3 && z > Z1 - .2 && Math.abs(Math.abs(x) - 2.4) < .07 + r) return false; // corrimões
      return !obst.some(([a, b, q]) => Math.hypot(x - a, z - b) < q + r * .5);
    },
  };
}
