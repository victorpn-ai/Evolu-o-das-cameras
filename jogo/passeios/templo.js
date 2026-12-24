// Sensō-ji, em Asakusa: o pátio do salão principal (Kannon-dō), onde se reza (oracao.js). Fica perto da casa do jogador.
//
//   -z é o norte: chega-se pelo portão Hōzōmon, com o salão ao fundo e o pagode de cinco andares à esquerda.
//      z 50         o vão do portão, por onde se entra e se sai
//      z 34 a 20    barracas de papel da sorte e amuletos, dos dois lados, com telhado de cobre verde
//      z 9          o incensário (jōkōro), entre a fonte de lavar as mãos, à direita, e o balcão do incenso
//      z -12 a -18  a escadaria; o piso do salão fica 3 m acima do pátio
//      z -26        a caixa de ofertas; depois dela não se passa
//
// Os prédios, as árvores e a luz da noite vêm de sensoji.js, o mesmo que se vê da varanda de casa; aqui fica só o que se vê de
// perto: escadaria, frente e interior do salão, balcões, chão e gente. O altar aparece fechado, como é de verdade: a imagem de
// Kannon não é mostrada a ninguém. À noite o salão de verdade fecha; no jogo continua aberto, para que se possa rezar.
// Devolve o mesmo que os outros lugares (passeios/santuario.js).
import * as THREE from "three";
import * as B from "./base.js";
import * as S from "./sensoji.js";
import { gerador } from "../estoque.js";

const { PISO, LARG, FRENTE, ALTO, PLANTA } = S;
const DEG = { z0: -12, passo: .34, n: 18, e: .17, m: 7 }, Z1 = DEG.z0 - DEG.passo * DEG.n;
export const CAIXA = { x: 0, z: -26, w: 4.4, d: 1.5, y: PISO + .86 }; // a boca da caixa de ofertas
const chao = (x, z) => z >= DEG.z0 || Math.abs(x) > 20 ? 0 : z <= Z1 ? PISO : Math.abs(x) > DEG.m + .5 ? 0 : DEG.e * Math.ceil((DEG.z0 - z) / DEG.passo - 1e-6);
const FUMO = PLANTA.incensario;
// O pátio por onde se anda: x0, x1, z0, z1. Em volta há casas do templo ou cerca viva.
const PATIO = [-32.4, 26.4, -17.2, 47.6];

export function montar({ cena, renderer, sit }) {
  const noite = sit.hora === "noite", tarde = sit.hora === "tarde", neve = sit.tempo === "neve", chuva = sit.tempo === "chuva", est = sit.estacao;
  const acaso = gerador(145), rnd = (a, b) => a + acaso() * (b - a), L = B.criarLotes(cena), anim = [];
  const ceu = B.ceuELuz(cena, renderer, { hora: sit.hora, tempo: sit.tempo, giro: tarde ? 235 : 118, alcance: 52, centro: [-6, 0, 14], mudar: noite ? { alto: 0x070b18, meio: 0x161c30, hor: 0x54494f, amb: .6 } : {} }); // o céu da noite é o que se vê da varanda

  // ---------- materiais ----------
  const uma = (f) => { const m = new Map(); return (...a) => { const k = a.join(); if (!m.has(k)) m.set(k, f(...a)); return m.get(k); }; }, tinta = uma(B.mat), luzente = uma(B.aceso); // a mesma cor é sempre o mesmo material, e vira uma malha só
  // À noite, a luz dos refletores vem pintada em cada ponto (iluminar, em sensoji.js), igual à que se vê da varanda.
  const refletido = (m) => { if (!noite) return m; m.vertexColors = true; m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", "").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * vColor.rgb;"); }; return m; };
  const cores = S.coresDe(noite), cor = (n, r, me = 0, c = cores[n]) => refletido(B.mat(c, r, me)), comMapa = (map, r, me = 0, extra = {}) => refletido(new THREE.MeshStandardMaterial({ map, roughness: r, metalness: me, ...extra }));
  const M = { verm: cor("verm", .5), vermE: cor("vermE", .6), branco: cor("branco", .9), ouro: cor("ouro", .3, noite ? .3 : .9), cume: cor("cume", .6, .2, neve ? 0xe8edf2 : S.CORES.cume), cumeC: cor("cumeC", .6, .2, neve ? 0xe4ece8 : S.CORES.cumeC), grade: cor("grade", .7), porta: cor("porta", .7), escuro: cor("escuro", .9),
    pedra: comMapa(B.chaoTex("#a7a49c", ["#b9b6ad", "#8f8c85", "#c4c0b6"], rnd), .92), telha: comMapa(S.texTelha(S.TELHA, neve), .62, .15, { side: THREE.DoubleSide }), cobre: comMapa(S.texTelha(S.COBRE, neve), .7, 0, { side: THREE.DoubleSide }), forro: comMapa(S.texForro(noite), .75) };
  Object.assign(M, { preto: B.mat(0x1f1c1a, .6), bronze: B.mat(0x55574a, .45, .75), ferro: B.mat(0x2b2d2e, .5, .6), madeira: B.mat(0x6a4a33, .75), palha: B.mat(0xc4a468, .95), corda: B.mat(0x94723c, .95) }); // o que não pega refletor
  let zona = "salao"; const T = { por(g, m, mx = null, o = {}) { if (!m.vertexColors) { L.por(g, m, mx, o); return; } const q = g.index ? g.toNonIndexed() : g.clone(); if (mx) q.applyMatrix4(mx); if (!q.attributes.normal) q.computeVertexNormals(); L.por(S.iluminar(q, zona), m, null, o); } }; Object.assign(T, B.formas(T.por));
  S.construir(T, M, { zona: (n) => { zona = n; } });

  // ---------- chão: lajes claras no caminho do meio, pedrisco nos lados, cerca viva em volta ----------
  const lajes = B.textura(B.tela(1024, 1024, (g) => { g.fillStyle = neve ? "#dfe5ea" : "#8d8a83"; g.fillRect(0, 0, 1024, 1024); for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { const v = rnd(-11, 11) + (neve ? 58 : 0); g.fillStyle = `rgb(${178 + v},${175 + v},${167 + v})`; g.fillRect(i * 256 + (j % 2) * 128 + 3, j * 128 + 3, 250, 122); } for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${acaso() < .5 ? "255,255,255" : "40,38,34"},${rnd(.02, .09)})`; g.fillRect(rnd(0, 1024), rnd(0, 1024), rnd(1, 4), rnd(1, 3)); } }), true);
  const mLaje = new THREE.MeshStandardMaterial({ map: lajes, roughness: chuva ? .35 : .9 }), mPedrisco = new THREE.MeshStandardMaterial({ map: neve ? B.chaoTex("#dfe5ea", ["#eef2f5", "#d2dae1"], rnd) : B.chaoTex("#979189", ["#a69f95", "#857f77", "#b0a99e"], rnd), roughness: chuva ? .45 : .95 });
  T.bloco(-14, -.2, -15, 196, .2, 200, mPedrisco, { metros: 5 }); T.bloco(0, -.19, 135, 10.4, .2, 290, mLaje, { metros: 7 }); T.bloco(-8, -.19, 16.8, 50, .195, 4.4, mLaje, { metros: 7 }); T.bloco(0, -.19, -10, 24, .195, 4, mLaje, { metros: 7 });
  T.por(new THREE.CircleGeometry(900, 40).rotateX(-Math.PI / 2), tinta(neve ? 0xdfe5ea : 0x8b8a84, 1), B.matriz(0, -.22, 0), { sombra: false });
  const mSebe = new THREE.MeshStandardMaterial({ map: neve ? B.chaoTex("#c9d6d2", ["#eef3f4", "#5a7350", "#dfe8e8"], rnd) : B.chaoTex("#41592f", ["#587542", "#2c3f20", "#6d8a4c"], rnd), roughness: 1 }), sebe = (x0, z0, x1, z1) => { const x = (x0 + x1) / 2, z = (z0 + z1) / 2, w = Math.abs(x1 - x0), d = Math.abs(z1 - z0); T.bloco(x, 0, z, w + 1, .3, d + 1, M.pedra0 ||= new THREE.MeshStandardMaterial({ map: B.chaoTex("#a7a49c", ["#b9b6ad", "#8f8c85"], rnd), roughness: .92 }), { metros: 2 }); T.bloco(x, .3, z, w + .7, .95, d + .7, mSebe, { metros: 1.4 }); };
  const [X0, X1, Z0, Z2] = PATIO; sebe(X1 + .6, Z0 - .6, X1 + .6, Z2 + .6); sebe(20.4, Z0 - .6, X1 + .6, Z0 - .6); sebe(X0 - .6, Z0 - .6, -20.4, Z0 - .6); sebe(X0 - .6, Z0 - .6, X0 - .6, 19); sebe(16, Z2 + .6, X1 + .6, Z2 + .6); sebe(X0 - .6, Z2 + .6, -30, Z2 + .6);

  // ---------- frente do salão ----------
  zona = "salao";
  for (let i = 0; i < DEG.n; i++) T.bloco(0, i * DEG.e, (DEG.z0 - i * DEG.passo + Z1) / 2, DEG.m * 2, DEG.e, DEG.z0 - i * DEG.passo - Z1, M.pedra, { metros: 2.2 });
  for (const s of [-1, 1]) { T.por(new THREE.BoxGeometry(.5, .5, Math.hypot(DEG.z0 - Z1, PISO) + .4), M.pedra, B.matriz(s * (DEG.m + .25), PISO / 2 + .25, (DEG.z0 + Z1) / 2, Math.atan2(PISO, DEG.z0 - Z1), 0, 0), { metros: 2 }); T.bloco(s * (DEG.m + .25), 0, (DEG.z0 + Z1) / 2 - 1.2, .48, PISO * .5, 4, M.pedra); }
  for (const x of [-2.4, 2.4]) { const r = .035, z0 = DEG.z0 + .2, z1 = Z1 - .1; T.barra([x, .95, z0], [x, PISO + .95, z1], r, M.ferro); for (const [z, y] of [[z0, 0], [(z0 + z1) / 2, chao(0, (z0 + z1) / 2)], [z1, PISO]]) T.bloco(x, y, z, .06, .97 + (z === z0 || z === z1 ? 0 : .02), .06, M.ferro); } // corrimões
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const x = s * (DEG.m + 1.2 + i * 1.35); T.bloco(x, PISO, Z1 - .3, .14, 1.1, .14, M.verm); if (i < 8) for (const h of [.35, .7, 1]) T.bloco(x + s * .675, PISO + h, Z1 - .3, 1.35, .08, .08, M.verm); } // guarda-corpo vermelho dos dois lados
  // colunas da varanda (kōhai) e da parede, vigas e plaquinhas brancas entre elas
  const coluna = (x, z, r, h) => { T.cilindro(x, PISO, z, r, r, h, M.verm, { lados: 18 }); T.cilindro(x, PISO, z, r * 1.25, r * 1.35, .22, M.ouro, { lados: 18 }); };
  const VAOS = [-17, -12.6, -8, -2.9, 2.9, 8, 12.6, 17];
  for (const x of [-8, -2.9, 2.9, 8]) coluna(x, FRENTE + 2.2, .34, 8.4);
  for (const x of VAOS) { coluna(x, FRENTE, .32, 8.4); T.barra([x, ALTO - 1.1, FRENTE], [x, ALTO - 1.1, FRENTE + 2.4], .16, M.verm, { quadrada: true }); }
  for (const [y, a] of [[ALTO - .55, .42], [ALTO - 1.9, .46], [ALTO - 3.1, .3]]) T.bloco(0, y, FRENTE, LARG + .6, a, .36, M.verm);
  T.bloco(0, ALTO - 1.45, FRENTE - .06, LARG, .9, .12, M.branco); T.bloco(0, ALTO - 2.7, FRENTE - .06, LARG, .8, .12, M.branco);
  for (const y of [ALTO - .7, ALTO - 1.55]) T.bloco(0, y, FRENTE + 2.2, 17, .42, .34, M.verm);
  for (let i = 0; i < 24; i++) { const x = -16.6 + i * 1.443; T.bloco(x, ALTO - 1.45, FRENTE + .02, .16, .9, .16, M.verm); } // peças entre as vigas
  for (const s of [-1, 1]) { // os dois vãos das pontas são fechados: parede branca e treliça verde-escura
    const x = s * 14.8; T.bloco(x, PISO, FRENTE - .1, 4.1, 5.4, .14, M.branco); T.bloco(x, PISO + 1.2, FRENTE + .02, 2.9, 2.5, .1, tinta(0x24463b, .7)); for (let i = 0; i < 12; i++) T.bloco(x - 1.35 + i * .245, PISO + 1.2, FRENTE + .09, .07, 2.5, .05, tinta(0x3b6a59, .7)); T.bloco(x, PISO + .5, FRENTE + .02, 4.1, .3, .2, M.verm); }
  // tábuas verticais nas colunas do meio, com os versos dourados
  const tabua = (t) => new THREE.MeshStandardMaterial({ map: B.letreiro([t], { w: 128, h: 1024, fundo: "#15100d", cor: "#e6c364", emPe: true, fonte: B.MINCHO, borda: "#8a6a2c" }), roughness: .55 }); for (const [s, t] of [[-1, "佛身円満無背相"], [1, "十方来人皆対面"]]) { T.bloco(s * 2.9, PISO + 2.3, FRENTE + 2.56, .62, 4.5, .08, M.preto); T.por(new THREE.PlaneGeometry(.56, 4.4), tabua(t), B.matriz(s * 2.9, PISO + 4.55, FRENTE + 2.61)); }
  // a grande lanterna vermelha, da ponte Shinbashi: 志ん橋
  const mLant = new THREE.MeshStandardMaterial({ map: B.textura(B.tela(2048, 1024, (g, w, h) => { g.fillStyle = "#c9281c"; g.fillRect(0, 0, w, h); for (let y = 20; y < h; y += 38) { g.fillStyle = "rgba(60,5,5,.3)"; g.fillRect(0, y, w, 5); g.fillStyle = "rgba(255,170,130,.12)"; g.fillRect(0, y + 8, w, 8); } g.textAlign = "center"; g.textBaseline = "middle"; for (const cx of [512, 1536]) { g.strokeStyle = "#f4ead8"; g.lineWidth = 16; g.fillStyle = "#120d0b"; g.lineJoin = "round"; [..."志ん橋"].forEach((l, i) => { g.font = `900 262px ${B.MINCHO}`; const y = h / 2 + (i - 1) * 246; g.strokeText(l, cx, y); g.fillText(l, cx, y); }); } })), roughness: .7, emissive: 0xff3a1c, emissiveIntensity: noite ? .5 : .16 });
  { const y = PISO + 3.1, z = FRENTE + 1.1; T.por(B.geoLanterna(1.75, 4.1), mLant, B.matriz(0, y, z, 0, -Math.PI / 2, 0)); T.cilindro(0, y - .22, z, 1.08, .96, .4, M.preto, { lados: 28 }); T.cilindro(0, y + 4, z, .96, 1.08, .4, M.preto, { lados: 28 }); T.cilindro(0, y - .26, z, .98, .9, .12, M.ouro, { lados: 28 }); T.cilindro(0, y + 4.4, z, .05, .05, ALTO - y - 4.4, M.ferro);
    for (const s of [-1, 1]) { const m = new THREE.MeshStandardMaterial({ map: B.texLanterna("奉納", "#f3dfb4", "#1c1511", "#7a1a12"), emissive: 0xffb060, emissiveIntensity: noite ? .7 : .2, roughness: .8 }); for (const x of [5.4, 10.3]) { T.por(B.geoLanterna(.55, 1.7), m, B.matriz(s * x, PISO + 4.1, FRENTE + .9)); T.cilindro(s * x, PISO + 5.8, FRENTE + .9, .03, .03, ALTO - PISO - 6.4, M.ferro); } } }

  // ---------- por dentro: o vão de fora, a caixa de ofertas e o altar fechado ----------
  T.bloco(0, PISO + 7.4, -34.5, LARG, .3, 27, M.preto);
  for (const s of [-1, 1]) { for (const z of [-27.5, -31.5]) coluna(s * 5.4, z, .3, 7.4); T.bloco(s * 11.2, PISO, -31.6, 11.4, 7.4, .2, M.vermE); T.bloco(s * 11.2, PISO + 2.8, -31.48, 11.4, .25, .1, M.ouro); for (let i = 0; i < 6; i++) T.bloco(s * (6.5 + i * 1.9), PISO + .6, -31.46, 1.5, 1.9, .06, M.madeira); }
  { const { x, z, w, d } = CAIXA; const y = PISO, mRipa = tinta(0x9a7350, .6); // a caixa: madeira escura, cantos de metal e ripas por cima, por onde a moeda cai
    for (const s of [-1, 1]) { T.bloco(x, y, z + s * (d / 2 - .06), w, .82, .12, M.madeira); T.bloco(x + s * (w / 2 - .06), y, z, .12, .82, d, M.madeira); for (const t of [-1, 1]) T.bloco(x + s * (w / 2 - .02), y, z + t * (d / 2 - .02), .1, .86, .1, M.ouro); }
    T.bloco(x, y + .3, z, w - .2, .04, d - .2, new THREE.MeshBasicMaterial({ color: 0x060403 })); for (let i = 0; i < 6; i++) T.por(new THREE.BoxGeometry(w - .2, .062, .062), mRipa, B.matriz(x, y + .8, z + (i / 5 - .5) * (d - .32), Math.PI / 4, 0, 0)); for (const s of [-1, 0, 1]) T.bloco(x + s * (w / 2 - .12), y + .7, z, .1, .08, d - .1, M.madeira);
    T.por(new THREE.PlaneGeometry(1.5, .5), new THREE.MeshStandardMaterial({ map: B.letreiro(["奉納"], { w: 384, h: 128, fundo: "#5e402c", cor: "#e6c364", fonte: B.MINCHO }), roughness: .7 }), B.matriz(x, y + .42, z + d / 2 + .004)); }
  T.bloco(0, PISO, -27.6, 10.4, .9, .12, M.verm); T.bloco(0, PISO, -30.5, 10.4, .35, 5.4, M.madeira); // a divisa e o tablado de dentro
  const mOuroA = new THREE.MeshStandardMaterial({ color: 0xcf9d3c, roughness: .35, metalness: .75, emissive: 0xc8802a, emissiveIntensity: .35 }), chama = B.aceso(0xffc070, 3);
  T.bloco(0, PISO + .35, -36.4, 19.4, 7, .2, mOuroA); for (let i = -8; i <= 8; i++) T.bloco(i * 1.2, PISO + .35, -36.25, .1, 7, .1, M.vermE); // painéis dourados
  T.bloco(0, PISO + .35, -35, 5.2, 1.1, 1.8, M.preto); T.bloco(0, PISO + 1.45, -35.2, 3, 3.1, 1.4, mOuroA); T.por(B.telhado(4.2, 2.4, 1.1, { bico: .25, passos: 6 }), M.preto, B.matriz(0, PISO + 4.5, -35.2)); for (const s of [-1, 1]) { T.bloco(s * .66, PISO + 1.65, -34.47, 1.2, 2.6, .06, M.ouro); T.bloco(s * .66, PISO + 1.8, -34.43, .95, 2.3, .03, M.preto); } // o relicário, de portas fechadas
  for (const s of [-1, 1]) { for (const [x, h] of [[1.9, .7], [2.3, .5]]) { T.cilindro(s * x, PISO + 1.45, -34.4, .05, .09, h, M.ouro); T.por(new THREE.SphereGeometry(.05, 8, 6).scale(1, 1.8, 1), chama, B.matriz(s * x, PISO + 1.55 + h, -34.4)); } T.cilindro(s * 3.6, PISO + 5, -33.6, .42, .3, .8, M.ouro, { lados: 6 }); T.por(new THREE.SphereGeometry(.24, 12, 8), chama, B.matriz(s * 3.6, PISO + 4.95, -33.6)); T.cilindro(s * 3.6, PISO + 5.8, -33.6, .02, .02, 1.6, M.ouro); for (let k = 0; k < 6; k++) T.por(new THREE.SphereGeometry(.16, 9, 7), tinta([0xf4efe2, 0xe8b83a, 0xd98aa8][k % 3], .9), B.matriz(s * (1.3 + (k % 3) * .16), PISO + 1.75 + (k >> 1) * .14, -34.2)); }

  const luz = (x, y, z, cor, f, d) => { const l = new THREE.PointLight(cor, f, d, 1.6); l.position.set(x, y, z); cena.add(l); };
  luz(0, PISO + 4.6, -32.6, 0xffb868, noite ? 34 : 55, 16); luz(0, PISO + 4.6, -23.4, 0xffc890, noite ? 26 : 34, 14);
  if (noite) for (const [x, y, z, f, d] of [[0, PISO + 4, FRENTE + 7, 90, 30], [0, 3.6, 27, 60, 24], [0, 4.6, 48, 70, 24]]) luz(x, y, z, 0xffb070, f, d);
  const postes = [[-20.6, 21], [-29.6, 12], [18.4, 13.4]]; for (const [x, z] of postes) { T.cilindro(x, 0, z, .07, .11, 4.6, M.ferro); for (const [a, b] of [[.45, 0], [-.45, 0], [0, .45], [0, -.45]]) { T.barra([x, 4.2, z], [x + a, 4.45, z + b], .03, M.ferro); T.por(new THREE.SphereGeometry(.19, 12, 9), noite ? luzente(0xffdca8, 1.6) : tinta(0xf0ece2, .5), B.matriz(x + a, 4.65, z + b)); } if (noite) luz(x, 5.2, z, 0xffc890, 130, 34); }

  // ---------- incensário (jōkōro): caldeirão de bronze sob um telhadinho, com a fumaça ----------
  { const { x, z } = FUMO; T.bloco(x, 0, z, 4.6, .24, 4.6, M.pedra, { metros: 2 }); T.cilindro(x, .24, z, .5, .8, .45, M.bronze, { lados: 24 }); T.por(new THREE.LatheGeometry([[.3, 0], [.85, .14], [1.08, .5], [1.0, .82], [1.14, .92], [1.14, 1], [.98, 1], [.94, .86]].map(p => new THREE.Vector2(...p)), 32), M.bronze, B.matriz(x, .66, z)); T.cilindro(x, 1.38, z, .96, .96, .14, tinta(0xb9b4a8, 1), { lados: 28 });
    for (const s of [-1, 1]) for (const t of [-1, 1]) { T.cilindro(x + s * 1.75, .24, z + t * 1.75, .13, .15, 2.1, M.bronze); T.bloco(x + s * 1.75, .24, z + t * 1.75, .42, .2, .42, M.pedra); } for (const s of [-1, 1]) { T.bloco(x, 2.1, z + s * 1.75, 3.9, .24, .16, M.bronze); T.bloco(x + s * 1.75, 2.1, z, .16, .24, 3.9, M.bronze); }
    T.por(B.telhado(5.2, 5.2, 1.2, { bico: .4, topo: .04, passos: 10 }), M.cumeC, B.matriz(x, 2.36, z)); T.bloco(x, 2.32, z, 4.8, .07, 4.8, M.bronze); T.por(new THREE.SphereGeometry(.2, 14, 10).scale(1, 1.3, 1), M.ouro, B.matriz(x, 3.7, z));
    const brasa = B.aceso(0xff5a20, 2.4); for (let i = 0; i < 34; i++) { const a = rnd(0, 6.28), r = Math.sqrt(acaso()) * .75, h = rnd(.1, .24), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; T.cilindro(px, 1.5, pz, .008, .008, h, tinta(0x4c6b45, 1), { lados: 5 }); T.por(new THREE.SphereGeometry(.012, 6, 4), brasa, B.matriz(px, 1.5 + h, pz)); }
    // fumaça: sprites que sobem e somem. A posição só depende do instante, como tudo o que se mexe nos lugares.
    const tf = B.textura(B.tela(128, 128, (g) => { for (let i = 0; i < 9; i++) { const a = i * .7, px = 64 + Math.cos(a) * 18, py = 64 + Math.sin(a * 1.7) * 18, r = g.createRadialGradient(px, py, 0, px, py, 40); r.addColorStop(0, "rgba(255,255,255,.3)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); } }));
    const tons = noite ? 0x8d8078 : 0xc9cdd0, n = 26, nuvens = Array.from({ length: n }, (_, i) => { const m = new THREE.SpriteMaterial({ map: tf, color: tons, transparent: true, depthWrite: false, rotation: i }), o = new THREE.Sprite(m); cena.add(o); return o; });
    anim.push(t => nuvens.forEach((o, i) => { const v = (t / 7.5 + i / n) % 1, a = i * 2.4; o.position.set(x + Math.cos(a) * .45 * (1 - v) + v * v * 1.9 + Math.sin(t * .5 + i) * .25 * v, 1.55 + v * 1.1 + Math.max(0, v - .45) * 3, z + Math.sin(a) * .45 * (1 - v) + (v > .4 ? (v - .4) * 3.4 : 0)); const e = .5 + v * 2; o.scale.set(e, e, 1); o.material.opacity = Math.min(1, v * 8) * (1 - v) * .95; })); }

  // ---------- balcões: amuletos, papel da sorte e incenso ----------
  const placaB = uma((t, w = 512) => new THREE.MeshStandardMaterial({ map: B.letreiro([t], { w, h: 128, fundo: "#8f1f16", cor: "#f3e3b8", fonte: B.MINCHO, borda: "#d2a548" }), roughness: .7, emissive: 0xff9a50, emissiveIntensity: noite ? .12 : 0 })), mGav = new THREE.MeshStandardMaterial({ map: B.textura(B.tela(1024, 256, (g, w, h) => { g.fillStyle = "#8d6a45"; g.fillRect(0, 0, w, h); for (let j = 0; j < 5; j++) for (let i = 0; i < 20; i++) { const x = i * 51.2, y = j * 51.2; g.fillStyle = "#a98357"; g.fillRect(x + 3, y + 3, 45, 45); g.fillStyle = "#2a1c12"; g.font = `700 17px ${B.MINCHO}`; g.textAlign = "center"; g.fillText(String(j * 20 + i + 1), x + 25, y + 23); g.beginPath(); g.arc(x + 25, y + 35, 3.4, 0, 7); g.fill(); } })), roughness: .75 });
  zona = "barracas"; const mPapel = new THREE.MeshStandardMaterial({ map: B.texLanterna("浅草寺", "#f3dfb4", "#1c1511", "#7a1a12"), emissive: 0xffb060, emissiveIntensity: noite ? .8 : .12, roughness: .8 });
  PLANTA.barracas.forEach(({ x, z, w, d }, q) => { const s = Math.sign(x), a = w / 2 - 1.3, b = d / 2 - 1.1, n = Math.round(d / 2.9), passo = 2 * b / n, frente = x - s * a, gira = -s * Math.PI / 2; T.bloco(frente + s * .5, .16, z, .8, .85, 2 * b - .7, M.madeira);
    for (let i = 0; i < n; i++) { const zz = z - b + (i + .5) * passo; T.por(new THREE.PlaneGeometry(passo - .3, 1.35), q === 1 ? mGav : placaB(["御守護", "", "線香"][q], 384), B.matriz(x + s * (a - .13), 1.9, zz, 0, gira, 0)); T.por(new THREE.PlaneGeometry(1.9, .4), placaB(["御守", "おみくじ", "御線香"][q]), B.matriz(frente - s * .125, 3.06, zz, 0, gira, 0)); T.por(B.geoLanterna(.24, .62), mPapel, B.matriz(frente - s * .5, 2.55, zz + passo / 2 - .1));
      if (q === 1) for (const o of [-.7, 0, .7]) T.cilindro(frente + s * .5, 1.01, zz + o, .08, .08, .28, tinta(0xb9bec2, .3, .9), { lados: 6 });
      else if (q === 0) for (let k = 0; k < 14; k++) T.bloco(frente + s * (.36 + (k % 2) * .28), 1.02, zz - .95 + (k >> 1) * .3, .12, .03, .17, tinta([0xc8342b, 0x2f5fa8, 0xe0a92c, 0x4b8a57, 0x7a4b96][k % 5], .7));
      else for (let k = 0; k < 8; k++) T.bloco(frente + s * .5, 1.01, zz - .9 + k * .26, .34, .1, .12, tinta([0x4c6b45, 0x7a3b2a, 0xd9c79a][k % 3], .9)); } });
  // a fonte de lavar as mãos: bacia de pedra de oito lados, com a figura de bronze no meio e as conchas de bambu na borda
  { const { x, z } = PLANTA.fonte, agua = new THREE.MeshStandardMaterial({ color: 0x24505a, roughness: .08, metalness: .2 }), bambu = tinta(0xc9a86a, .7); T.cilindro(x, 0, z, 2.3, 2.4, .16, M.pedra, { lados: 8 }); T.por(new THREE.LatheGeometry([[1.5, .5], [1.5, .84], [1.86, .84], [1.92, .74], [1.8, .16]].map(p => new THREE.Vector2(...p)).reverse(), 8), M.pedra, B.matriz(x, 0, z)); T.por(new THREE.CircleGeometry(1.52, 8).rotateX(-Math.PI / 2), agua, B.matriz(x, .74, z, 0, Math.PI / 8, 0));
    T.cilindro(x, .5, z, .5, .7, .9, M.bronze, { lados: 8 }); T.por(new THREE.LatheGeometry([[.4, 0], [.36, .5], [.3, .95], [.34, 1.25], [.12, 1.42], [.15, 1.52], [.17, 1.66], [.1, 1.8], [0, 1.86]].map(p => new THREE.Vector2(...p)), 18), M.bronze, B.matriz(x, 1.4, z)); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, c = Math.cos(a), t = Math.sin(a); T.barra([x + c * .55, 1.15, z + t * .55], [x + c * .95, 1.08, z + t * .95], .04, M.bronze); T.barra([x + c * .95, 1.08, z + t * .95], [x + c * 1, .74, z + t * 1], .012, tinta(0xcfe4ea, .1), { lados: 5 }); for (const o of [-.16, .16]) T.barra([x + Math.cos(a + o) * 1.45, .87, z + Math.sin(a + o) * 1.45], [x + Math.cos(a + o) * 1.95, .87, z + Math.sin(a + o) * 1.95], .012, bambu, { lados: 5 }); } }

  // ---------- suporte onde se amarram os papéis de azar ----------
  const nos = []; for (const s of [-1, 1]) { const x = s * 10.6, z = -7.6; for (const o of [-1.5, 1.5]) T.bloco(x + o, 0, z, .08, 1.75, .08, M.ferro); for (let k = 0; k < 6; k++) { const y = .55 + k * .22; T.bloco(x, y, z, 3, .02, .02, M.ferro); for (let i = 0; i < 26; i++) if (acaso() < .8) nos.push([x - 1.4 + i * .112 + rnd(-.02, .02), y, z, rnd(-.5, .5)]); } }
  { const o = new THREE.InstancedMesh(new THREE.BoxGeometry(.035, .11, .03).translate(0, -.03, 0), tinta(0xf6f3ea, .95), nos.length); nos.forEach(([x, y, z, g], i) => o.setMatrixAt(i, B.matriz(x, y, z, g, g * 2, g * .4))); o.castShadow = true; cena.add(o); }

  // ---------- portão Hōzōmon, visto do pátio: as sandálias de palha gigantes (waraji) e as lanternas ----------
  zona = "portao"; { const { z } = PLANTA.portao, zf = z - 4.25; for (const s of [-1, 1]) { T.por(new THREE.SphereGeometry(1, 20, 14).scale(.86, 2.25, .24), M.palha, B.matriz(s * 8.5, 3.25, zf)); for (let k = -11; k <= 11; k++) { const c = Math.sqrt(1 - (k / 12.4) ** 2); T.por(new THREE.CylinderGeometry(.055, .055, 1.6 * c, 6).rotateZ(Math.PI / 2), k % 2 ? M.corda : M.palha, B.matriz(s * 8.5, 3.25 + k * .18, zf - .24 * c)); } for (const q of [-1, 1]) for (let k = 0; k < 6; k++) { const f = (t) => [s * 8.5 + q * .72 * Math.cos(t * 1.45) ** .8, 2.7 + t * 1.75, zf - .22 - .2 * Math.sin(t * Math.PI / 2)]; T.barra(f(k / 6), f((k + 1) / 6), .075, M.corda); }
      T.por(B.geoLanterna(.62, 2.5), M.bronze, B.matriz(s * 4.6, 3.7, z)); T.cilindro(s * 4.6, 6.2, z, .04, .04, 1.4, M.ferro); }
    T.por(B.geoLanterna(1.35, 3.6), new THREE.MeshStandardMaterial({ map: B.texLanterna("小舟町", "#c9281c", "#f3e3b8", "#1c1511"), roughness: .75, emissive: 0xff3a1c, emissiveIntensity: noite ? .5 : .12 }), B.matriz(0, 2.9, z, 0, Math.PI, 0)); T.cilindro(0, 6.5, z, .05, .05, 1.1, M.ferro); }

  // ---------- árvores: as do pátio têm canteiro de pedra; as de longe são só a copa ----------
  const perto = [], longe = [], canteiros = []; for (const a of S.ARVORES) if (Math.hypot(a.x + 3, a.z - 15) < 62) perto.push(a); else longe.push(a);
  for (const { x, z } of perto) if (x > X0 && x < X1 && z > Z0 && z < Z2) { canteiros.push([x, z]); T.bloco(x, 0, z, 2.3, .38, 2.3, M.pedra0, { metros: 2 }); for (const [a, b, e] of [[-.6, .5, .5], [.55, .6, .42], [.5, -.6, .5], [-.55, -.5, .4]]) T.por(new THREE.IcosahedronGeometry(1, 2), mSebe, B.matriz(x + a, .45, z + b, 0, a * 5, 0, e, e * .8, e), { metros: 1.4 }); }
  const lug = (l) => l.map(({ x, z, e }) => [x, 0, z, e * 1.25]), folha = neve ? "neve" : null;
  B.arvores(cena, lug(perto.filter(a => a.perene)), { folha: folha || "verde", semente: 21, densidade: .7 }); B.arvores(cena, lug(perto.filter(a => !a.perene)), { forma: est === 0 ? "sakura" : "alta", folha: folha || ["sakura", "verde", "seca", null][est], semente: 22, densidade: .7 });
  B.mata(cena, longe.flatMap(({ x, z, e }) => [[x, 5.4 * e, z, 4 * e], [x + 1.6, 7.6 * e, z - 1, 2.9 * e]]), neve ? ["#e9eff2", "#c6d3cf"] : est === 2 ? ["#4d6b35", "#a8742f", "#8a7a34"] : ["#4d6b35", "#5f8040", "#466238"]); for (const { x, z, e } of longe) T.cilindro(x, 0, z, .22, .34, 3.4 * e, M.madeira, { lados: 6 });

  // ---------- fora do templo: Nakamise, o bairro, o hotel alto a oeste e a Skytree ----------
  zona = "redor"; for (const s of [-1, 1]) for (let z = 92; z < 330; z += 34) { T.bloco(s * 7.4, 0, z, 4.6, 3.3, 32, M.vermE); T.por(B.telhado(33, 6.2, 1.7, { bico: .1, topo: .8, passos: 4 }), M.cobre, B.matriz(s * 7.4, 3.3, z, 0, Math.PI / 2, 0), { metros: 2 }); }
  const [t0, t1, t2, t3] = PLANTA.terreno, cidade = [[-255, 24, 16, 46, 82]]; for (let i = 0; i < 210; i++) { const a = rnd(0, Math.PI * 2), r = rnd(92, 290), x = -14 + Math.cos(a) * r, z = -15 + Math.sin(a) * r, w = rnd(9, 17), d = rnd(9, 15); if (x > t0 - 12 && x < t1 + 12 && z > t2 - 12 && z < t3 + 12 || z > 0 && Math.abs(x) < 20 || cidade.some(c => Math.abs(c[0] - x) < (c[2] + w) / 2 + 1 && Math.abs(c[1] - z) < (c[3] + d) / 2 + 1)) continue; cidade.push([x, z, w, d, rnd(7, 15) + r * .05]); } B.predios(cena, cidade, { noite, tarde, semente: 12, y: -.2 });
  { const { x, z, alto } = PLANTA.skytree, k = 330 / Math.hypot(x, z), claro = noite ? { emissive: 0xffffff, emissiveIntensity: .75 } : {}, trelica = S.texSkytree(noite); S.skytree(L.por, { trelica: new THREE.MeshStandardMaterial({ map: trelica, roughness: .6, ...claro, ...(noite ? { emissiveMap: trelica } : {}) }), escuro: tinta(noite ? 0x4c4338 : 0x9fb0be, .6), luz: noite ? B.aceso(0xffeec4, 1) : tinta(0xe8eef2, .5), antena: noite ? B.aceso(0xd9b878, .9) : tinta(0xd5dde3, .5) }, x * k, -1, z * k, alto * k); }

  // ---------- gente ----------
  const n = noite ? .45 : chuva ? .7 : 1, q = (v) => Math.max(1, Math.round(v * n));
  const povo = B.gente(cena, [{ pts: [[4.1, 44], [4.1, -10]], n: 0, visita: true }, { pts: [[-4.1, 46], [-4.1, -10.6]], n: q(13), larg: .9, vel: .7 }, { pts: [[4.1, 46], [4.1, -10.6]], n: q(13), larg: .6, vel: .7 }, { pts: [[-4.8, -10], [-4.8, -22.6]], n: q(4), larg: 1.3, vel: .4 }, { pts: [[4.8, -10], [4.8, -22.6]], n: q(4), larg: 1.3, vel: .4 }, { pts: [[-15.6, 43], [-15.6, 17.5]], n: q(5), larg: .7, vel: .6 }, { pts: [[16, 43], [16, 17.5]], n: q(4), larg: .7, vel: .6 },
    { pts: [[-29.5, 21], [-29.5, 41]], n: q(5), larg: 1, vel: .5 }, { pts: [[-22, 16], [-31, 4], [-27, -14]], n: q(4), larg: .8, vel: .6 }, { pts: [[24.6, 44], [24.6, -14]], n: q(5), larg: .5, vel: .7 }], { chao, semente: 14, chuva, neve, quimonos: .3 });
  // quem já reza, um pouco para os lados: de mãos juntas, de frente para o altar. No pátio, quem para nos balcões e quem olha o pagode.
  const rezando = noite ? [[-3.4, -23.6]] : [[-3.5, -23.6], [3.3, -23.4], [-7.2, -23.8]]; rezando.forEach(([x, z], i) => B.pessoa(cena, x, PISO, z, Math.PI, B.roupa(i * 2 + 1), { braco: "prece" }));
  const parados = [[-5.95, 24.2, -Math.PI / 2], [-5.95, 29.6, -Math.PI / 2], [5.95, 26, Math.PI / 2], [5.95, 31.2, Math.PI / 2], [-6.1, 6, -Math.PI / 2], [7, 6.4, Math.PI / 2], [9.4, 9.4, Math.PI], [-23.4, 34.5, -1.4], [-22.6, 34, -1.3], [-25.5, 20.5, -1.05], [21.4, 3, .9]].filter((_, i) => !noite || i % 2); parados.forEach(([x, z, g], i) => B.pessoa(cena, x, 0, z, g, i % 3 ? B.roupa(i + 3) : B.QUIMONOS[i % B.QUIMONOS.length], { quimono: !(i % 3) }));
  for (const t of [neve && ["neve", 2200, [.3, 1]], chuva && ["chuva", 2200, [.25, .8]], est === 0 && !chuva && !neve && ["petala", 260, [.16, 1]]].filter(Boolean)) B.caindo(cena, t[0], { n: t[1], centro: [0, 0, 14], area: [44, 14, 44] }).claridade(t[2][noite ? 0 : 1]);
  L.fechar();

  // ---------- por onde se anda ----------
  const obst = [...rezando.map(([x, z]) => [x, z, .35]), ...parados.map(([x, z]) => [x, z, .35]), ...[-8, -2.9, 2.9, 8].map(x => [x, FRENTE + 2.2, .46]), ...VAOS.map(x => [x, FRENTE, .44]), ...postes.map(([x, z]) => [x, z, .14])];
  const caixas = [[FUMO.x - 2.3, FUMO.x + 2.3, FUMO.z - 2.3, FUMO.z + 2.3], ...PLANTA.barracas.map(({ x, z, w, d }) => [x - w / 2 + .85, x + w / 2 - .85, z - d / 2 + .65, z + d / 2 - .65]), ...canteiros.map(([x, z]) => [x - 1.18, x + 1.18, z - 1.18, z + 1.18]), ...[-1, 1].map(s => [s * 10.6 - 1.6, s * 10.6 + 1.6, -7.7, -7.5]), [-29.62, -19.58, 44.75, 48]]; // incensário, balcões, árvores, papéis e a casinha perto do portão
  { const { x, z, w, d } = PLANTA.fonte; caixas.push([x - 2.45, x + 2.45, z - 2.45, z + 2.45]); for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) if (u || v) obst.push([x + u * (w / 2 - 1.7), z + v * (d / 2 - 1.7), .28]); }
  return {
    pronto: Promise.resolve(), ceu, ev: ceu.ev, inicio: { x: .6, z: 43, giro: 0 }, saida: [0, 0, 49.6], volta: true, assuntos: [], espelhos: [], chao, caixa: CAIXA,
    alcancar: [["Caixa de ofertas", 0, CAIXA.z + 1.4], ["Incensário", 0, 11.8], ["Balcão de omikuji", -5.4, 27], ["Suporte dos papéis", 10.6, -6.6], ["Fonte", 9.35, 10], ["Largo do pagode", -31, 34], ["Portão", 0, 49.6]],
    // perto da caixa de ofertas, de frente para ela; e no vão do portão, para sair
    naCaixa: (x, z) => Math.abs(x) < 2.6 && z < CAIXA.z + 3 && z > CAIXA.z, naSaida: (x, z) => z > 46.6 && Math.abs(x) < 4.5,
    posicionar(t) { povo.posicionar(t); for (const f of anim) f(t); },
    livre(x, z, r = .25) {
      if (z < CAIXA.z + CAIXA.d / 2 + r) return false;
      if (z > Z2 - r && (z > 50.5 || Math.abs(x) > 2.2 - r)) return false; // só se passa pelo vão do meio do portão
      if (z < Z1 - .55 ? Math.abs(x) > 12 - r : z < DEG.z0 + .35 + r && Math.abs(x) < DEG.m + .5 + r) { if (z < Z1 - .55 || Math.abs(x) > DEG.m - r) return false; } // o salão e a mureta da escadaria
      else if (z > Z1 - .55 && !(z < DEG.z0 + .35 + r && Math.abs(x) < DEG.m) && (x < X0 + r || x > X1 - r || z < Z0 + r)) return false;
      if (z < DEG.z0 + .3 && z > Z1 - .2 && Math.abs(Math.abs(x) - 2.4) < .07 + r) return false; // corrimões
      return !caixas.some(([a, b, c, d]) => x > a - r && x < b + r && z > c - r && z < d + r) && !obst.some(([a, b, q]) => Math.hypot(x - a, z - b) < q + r * .5);
    },
  };
}
