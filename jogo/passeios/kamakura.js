// O bairro em volta da passagem de nível de Kamakurakōkō-mae, pela planta real (satélite e vista da rua, só como referência):
// a leste da ladeira, a casa branca com a torre redonda em cima do muro de pedra e, depois dela, uma fila de casas olhando para o
// mar; a oeste, a pracinha da lontra (Koshigoe Rakko Park), o estacionamento e o prédio de tijolos, que segue até a estação.
//
// Cada peça é feita num "quadro": um canto do mundo com a frente em -z. Uma casa é um quadro; cada parede dela, outro.
import * as THREE from "three";
import * as B from "./base.js";
import { gerador } from "../estoque.js";

const PI = Math.PI;
export const PRACA = { x0: 4.4, x1: 20.6, z0: -4.2, z1: 5.6, y: .35, porta: [-3.1, -.9] }; // a pracinha é plana; entra-se pela calçada
const GLOBOS = [[12.4, 2.6], [19.2, -3]], POSTES = [25.6, 31.2]; // luzes da pracinha; e as do caminho ao lado dos trilhos, atrás da mureta do prédio
export const CURVA = 165; // depois daqui, a estrada e os trilhos fazem a curva e somem atrás das casas
const desvio = (x) => Math.max(0, Math.abs(x) - CURVA) ** 2 / 300;

function quadro(L, G) {
  const por = (g, m, mx, o) => L.por(g, m, mx ? G.clone().multiply(mx) : G, o);
  const q = { por, ...B.formas(por), sub: (x, y, z, giro = 0) => quadro(L, G.clone().multiply(B.matriz(x, y, z, 0, giro, 0))), mundo: (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(G).toArray() };
  // as quatro paredes de uma caixa de w × d com o meio em (x, z): frente, trás, esquerda e direita de quem olha de fora
  q.paredes = (x, y, z, w, d) => ({ f: q.sub(x, y, z - d / 2), t: q.sub(x, y, z + d / 2, PI), e: q.sub(x + w / 2, y, z, -PI / 2), d: q.sub(x - w / 2, y, z, PI / 2) });
  return q;
}

// ---------- materiais ----------
function materiais({ noite, neve, chuva, rnd }) {
  const tx = (w, h, f) => B.textura(B.tela(w, h, f), true), fosco = (map, r = .88, e = {}) => new THREE.MeshStandardMaterial({ map, roughness: r, ...e });
  const sujo = (g, w, h, n = 1500) => { for (let i = 0; i < n; i++) { g.fillStyle = rnd(0, 1) < .5 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.045)"; g.fillRect(rnd(0, w), rnd(0, h), rnd(.8, 2.4), rnd(.8, 3)); } };
  const reboco = (c) => fosco(tx(256, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 26000; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.035)"; g.fillRect(rnd(0, 256), rnd(0, 256), 1.3, 1.3); } }));
  const regua = (c, passo = 32, r = .7) => fosco(tx(256, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); sujo(g, 256, 256, 900); for (let y = 0; y < 256; y += passo) { g.fillStyle = "rgba(0,0,0,.24)"; g.fillRect(0, y, 256, 2); g.fillStyle = "rgba(255,255,255,.2)"; g.fillRect(0, y + 2, 256, 1.5); } g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(127, 0, 1.5, 256); }), r);
  const tijolo = (base, junta, nx = 4, ny = 16) => fosco(tx(512, 512, (g) => { g.fillStyle = junta; g.fillRect(0, 0, 512, 512); const a = 512 / nx, b = 512 / ny, k = new THREE.Color(); for (let j = 0; j < ny; j++) for (let i = -1; i < nx; i++) { const v = rnd(.86, 1.12); k.set(base).multiplyScalar(v); g.fillStyle = k.getStyle(); const x = (i + (j % 2) / 2) * a; g.fillRect(x + 1.5, j * b + 1.5, a - 3, b - 3); if (x < 0) g.fillRect(x + 513.5, j * b + 1.5, a - 3, b - 3); } }));
  const pedra = (tons, junta) => fosco(tx(512, 512, (g) => { g.fillStyle = junta; g.fillRect(0, 0, 512, 512); const N = 7, a = 512 / N; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const p = [[.04, .05], [.95, .03], [.96, .95], [.03, .96]].map(([x, y]) => [(i + x + rnd(-.05, .05)) * a, (j + y + rnd(-.05, .05)) * a]); g.fillStyle = tons[rnd(0, tons.length) | 0]; g.beginPath(); p.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(p[0][0], p[0][1], a * .8, 4); } sujo(g, 512, 512, 4000); }), .95);
  // telha: fileiras com a barriga de cada peça; u corre pelo beiral e v sobe o telhado
  const telha = (c, k = 1) => fosco(tx(256, 256, (g) => { const cor = new THREE.Color(neve ? 0xeef3f8 : c), s = (v) => cor.clone().multiplyScalar(v).getStyle(); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const v = rnd(.86, 1.1), gr = g.createLinearGradient(i * 32, 0, i * 32 + 32, 0); gr.addColorStop(0, s(v * (1 - .45 * k))); gr.addColorStop(.35, s(v * 1.12)); gr.addColorStop(1, s(v * (1 - .3 * k))); g.fillStyle = gr; g.fillRect(i * 32, j * 32, 32, 32); g.fillStyle = `rgba(0,0,0,${neve ? .12 : .42})`; g.fillRect(i * 32, j * 32 + 28, 32, 4); g.fillStyle = "rgba(255,255,255,.14)"; g.fillRect(i * 32, j * 32 + 25, 32, 2); } }), .62, { side: THREE.DoubleSide });
  // janela de correr de duas folhas, com cortina; acesa à noite
  const vidro = (tipo) => { const acesa = noite && tipo !== "escura", t = B.textura(B.tela(256, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 60, 256); if (acesa) { gr.addColorStop(0, "#ffdf9e"); gr.addColorStop(1, "#d9964a"); } else if (noite) { gr.addColorStop(0, "#1b2430"); gr.addColorStop(1, "#10161e"); } else { gr.addColorStop(0, "#9db7c6"); gr.addColorStop(.5, "#5d7686"); gr.addColorStop(1, "#3c4d58"); }
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    const pano = (x, w, c) => { g.fillStyle = c; g.fillRect(x, 0, w, 256); for (let i = 0; i < w; i += 9) { g.fillStyle = "rgba(0,0,0,.1)"; g.fillRect(x + i, 0, 4, 256); } };
    if (tipo === "cortina") { pano(0, 54, acesa ? "#ffeec4" : "#e4dfd2"); pano(202, 54, acesa ? "#ffeec4" : "#e4dfd2"); } if (tipo === "fechada") { pano(0, 256, acesa ? "#ffe3a8" : "#cfd3cf"); } if (tipo === "shoji") { g.fillStyle = acesa ? "#ffe2a6" : "#efe9da"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#6b4a30"; for (let i = 0; i <= 8; i++) g.fillRect(i * 32 - 1.5, 0, 3, 256); for (let i = 0; i <= 5; i++) g.fillRect(0, i * 51 - 1.5, 256, 3); }
    if (tipo === "escura") { pano(0, 34, noite ? "#2a3038" : "#d5d2c8"); }
    if (!noite && tipo !== "shoji") { g.fillStyle = "rgba(255,255,255,.16)"; g.beginPath(); g.moveTo(20, 256); g.lineTo(120, 0); g.lineTo(168, 0); g.lineTo(68, 256); g.fill(); } })); return new THREE.MeshStandardMaterial({ map: t, roughness: tipo === "shoji" ? .7 : .16, metalness: tipo === "shoji" ? 0 : .12, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: acesa ? 1.15 : 0 }); };
  const M = {
    parede: ["#eee9dd", "#ded6c6", "#d8dcda", "#e9dcc2", "#c9cfd2", "#f3f1ea"].map(reboco), regua: ["#e7e3d8", "#b9a487", "#8d9aa3", "#d9cbb1", "#5b6268", "#a9b7a8"].map(c => regua(c)), tabua: regua("#5a4030", 21, .85), cedro: regua("#a8794e", 21, .8), branco: reboco("#f4f3ee"), claro: fosco(tx(256, 256, (g) => { g.fillStyle = "#d4d1c9"; g.fillRect(0, 0, 256, 256); sujo(g, 256, 256, 3000); g.fillStyle = "rgba(0,0,0,.14)"; g.fillRect(0, 0, 256, 2); g.fillRect(0, 0, 2, 256); for (const [x, y] of [[64, 64], [192, 64], [64, 192], [192, 192]]) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } })),
    tijolo: tijolo("#c98d63", "#d9c9b4"), tijoloEscuro: tijolo("#8a4a34", "#b7a595"), pedraClara: pedra(["#cbb894", "#d6c6a6", "#b9a582", "#c4b18f"], "#8f8166"), arrimo: pedra(["#8f8c83", "#7d7a72", "#a09d93", "#86837b"], "#55534d"),
    bloco: fosco(tx(256, 256, (g) => { g.fillStyle = "#7f7c74"; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 4; j++) for (let i = -1; i < 2; i++) { const v = 172 + rnd(-9, 9), x = (i + (j % 2) / 2) * 128; g.fillStyle = `rgb(${v},${v - 3},${v - 10})`; g.fillRect(x + 1.5, j * 64 + 1.5, 125, 61); } sujo(g, 256, 256, 2500); })),
    telha: ["#4a5560", "#6e4236", "#3f4a44", "#565452"].map(c => telha(c)), ardosia: telha("#4c5157", .15), capa: B.mat(neve ? 0xf1f5f9 : 0x3d444b, .7), laje: B.mat(neve ? 0xeef3f8 : 0x9a9891, .95),
    esquadria: B.mat(0x34383b, .45, .3), aluminio: B.mat(0xc6c9ca, .4, .35), madeira: B.mat(0x4c3425, .8), madeiraClara: B.mat(0x9a7048, .8), forro: B.mat(0xd9d2c4, .85), calha: B.mat(0x54585b, .5, .2), calhaClara: B.mat(0xdcd9d0, .6), ferro: B.mat(0x2b2e31, .5, .4), grade: B.mat(0xe9ebeb, .45, .25), pisoCim: B.mat(neve ? 0xe2e8ee : 0xb3afa6, .95), ar: B.mat(0xe6e4dc, .55), preto: B.mat(0x1a1c1e, .7), marrom: B.mat(0x5a4434, .7), porta: ["#3d2a1f", "#6b4a32", "#2e3a3f", "#7a2f26"].map(c => B.mat(new THREE.Color(c).getHex(), .55)),
    vidro: ["cortina", "escura", "fechada", "cortina"].map(vidro), shoji: vidro("shoji"), fosco: noite ? B.aceso(0xffd9a0, 1.1) : B.mat(0xc7d3d6, .5), lampada: B.aceso(0xffe2ae, noite ? 5 : 1), correio: B.mat(0xa5342a, .5), placa: B.mat(0xf1efe6, .5), cascalho: fosco(B.chaoTex(neve ? "#e3e9ef" : "#8f8573", neve ? ["#fff", "#cfd8e0"] : ["#c4bdae", "#7d766a", "#b3a994", "#8d8779"], rnd, { n: 200, graos: 60000 }), .97), terra: fosco(B.chaoTex(neve ? "#dfe6ed" : "#6f6a4e", neve ? ["#fff", "#c9d3dd"] : ["#7d8f58", "#55603c", "#8a7a58"], rnd), .97),
    paralelo: fosco(tx(256, 256, (g) => { g.fillStyle = neve ? "#c9d1d8" : "#6e6a64"; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) for (let i = -1; i < 16; i++) { const v = (neve ? 225 : 142) + rnd(-15, 15); g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; const x = (i + (j % 2) / 2) * 16; g.fillRect(x + 1, j * 16 + 1, 14, 14); } }), .93), piso: fosco(tx(256, 256, (g) => { g.fillStyle = "#8d7468"; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const v = neve ? [226, 230, 236] : [186 + rnd(-12, 12), 148 + rnd(-10, 10), 132 + rnd(-10, 10)]; g.fillStyle = `rgb(${v})`; g.fillRect((i + (j % 2) / 2) * 64 + 1, j * 32 + 1, 62, 30); } }), .93), laranja: B.mat(0xd98a2c, .8), turquesa: B.mat(0x3fa3a0, .5), areia: fosco(B.chaoTex(neve ? "#e9eef3" : "#d2bd94", neve ? ["#fff"] : ["#e0cda8", "#b8a27a"], rnd), .97), roupa: [0xf4f4f0, 0x7fa3c7, 0xd98f7a, 0xe8cf7a, 0x4f6a86, 0xb8d0b0].map(c => B.mat(c, .9, 0, { side: THREE.DoubleSide })), futon: B.mat(0xf2ece4, .95), prancha: [0xf6f3e8, 0x6fc0c9, 0xf0b45a].map(c => B.mat(c, .25)), vaso: B.mat(0xb0623f, .85),
  };
  M.nome = (t) => fosco(B.letreiro([t], { w: 256, h: 96, fundo: "#efeade", cor: "#2a2522" }), .6);
  M.seco = !chuva && !neve; return M;
}

// ---------- telhados, com a telha no sentido certo em cada água ----------
const TELHA = 2.2; // metros que o desenho da telha cobre
function malha(quads) { const p = [], uv = [], ix = []; for (const q of quads) { const b = p.length / 3; for (const [x, y, z, u, v] of q) { p.push(x, y, z); uv.push(u / TELHA, v / TELHA); } ix.push(b, b + 1, b + 2); if (q.length > 3) ix.push(b, b + 2, b + 3); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; }
// Quatro águas que vão de w0 × d0 (embaixo) a w1 × d1 (em cima). Serve de telhado e de saia entre os andares.
function aguas(w0, d0, w1, d1, h) {
  const lado = (a, b, r, gira) => { const s = Math.hypot(h, r), f = ([x, y, z, u, v]) => { let q = [x, z]; for (let i = 0; i < gira; i++) q = [q[1], -q[0]]; return [q[0], y, q[1], u, v]; }, z0 = (gira % 2 ? w0 : d0) / 2; return [[-a / 2, 0, z0, -a / 2, 0], [a / 2, 0, z0, a / 2, 0], [b / 2, h, z0 - r, b / 2, s], [-b / 2, h, z0 - r, -b / 2, s]].map(f); };
  return malha([lado(w0, w1, (d0 - d1) / 2, 0), lado(d0, d1, (w0 - w1) / 2, 1), lado(w0, w1, (d0 - d1) / 2, 2), lado(d0, d1, (w0 - w1) / 2, 3)]);
}
const duasAguas = (w, d, h) => { const s = Math.hypot(h, d / 2); return malha([[[-w / 2, 0, d / 2, 0, 0], [w / 2, 0, d / 2, w, 0], [w / 2, h, 0, w, s], [-w / 2, h, 0, 0, s]], [[w / 2, 0, -d / 2, 0, 0], [-w / 2, 0, -d / 2, w, 0], [-w / 2, h, 0, w, s], [w / 2, h, 0, 0, s]]]); };

// ---------- arbustos: um miolo escuro e folhas de verdade em volta ----------
function arbustos(cena, lugares, { neve, noite, inverno }) {
  const r = gerador(311), rnd = (a, b) => a + r() * (b - a), cores = neve ? ["#ffffff", "#e6eef5", "#d3dee8"] : inverno ? ["#5d7040", "#49592f", "#71804c"] : ["#5f8f3a", "#7aa648", "#466f2c", "#8bb052"];
  const t = B.textura(B.tela(128, 128, (g) => { for (let i = 0; i < 46; i++) { const a = rnd(0, 6.28), d = Math.sqrt(r()) * 48; g.save(); g.translate(64 + Math.cos(a) * d, 64 + Math.sin(a) * d); g.rotate(rnd(0, 6.28)); g.fillStyle = cores[r() * cores.length | 0]; g.beginPath(); g.ellipse(0, 0, 5.5, 11, 0, 0, 7); g.fill(); g.strokeStyle = "rgba(255,255,220,.25)"; g.beginPath(); g.moveTo(0, -10); g.lineTo(0, 10); g.stroke(); g.restore(); } }));
  const p = [], nn = [], uv = [], ix = [], v = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Quaternion(), giro = new THREE.Euler();
  for (let i = 0; i < 96; i++) { const a = i * 2.4, y = 1 - (i + .5) / 96 * 1.25, s = Math.sqrt(Math.max(0, 1 - y * y)), l = rnd(.3, .42), b = p.length / 3; n.set(Math.cos(a) * s, y, Math.sin(a) * s); q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n).multiply(new THREE.Quaternion().setFromEuler(giro.set(rnd(-.7, .7), rnd(-.7, .7), rnd(0, 6.28)))); for (const [cx, cy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { v.set(cx * l / 2, cy * l / 2, 0).applyQuaternion(q); p.push(n.x * .5 + v.x, Math.max(.02, n.y * .42 + .36 + v.y), n.z * .5 + v.z); nn.push(n.x * .7, n.y * .7 + .5, n.z * .7); uv.push((cx + 1) / 2, (cy + 1) / 2); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
  const mf = new THREE.MeshStandardMaterial({ map: t, alphaTest: .4, side: THREE.DoubleSide, roughness: .85, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: noite ? .015 : .05 }); mf.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", THREE.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0", "1.0")); };
  const folhas = new THREE.InstancedMesh(g, mf, lugares.length), miolo = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.47, 1).scale(1, .86, 1).translate(0, .34, 0), B.mat(neve ? 0xb9c4cc : 0x2f4422, 1), lugares.length), c = new THREE.Color();
  lugares.forEach(([x, y, z, e], i) => { const m = B.matriz(x, y, z, 0, rnd(0, 6.28), 0, e, e * rnd(.85, 1.1), e); folhas.setMatrixAt(i, m); miolo.setMatrixAt(i, m); folhas.setColorAt(i, c.setScalar(1).multiplyScalar(rnd(.8, 1.1))); });
  for (const o of [folhas, miolo]) { o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); cena.add(o); }
}

export function bairro({ cena, L, prontos, chaoY, zTrilho, rua, noite, neve, chuva, sit }) {
  const acaso = gerador(4177), rnd = (a, b) => a + acaso() * (b - a), um = (l) => l[acaso() * l.length | 0], M = materiais({ noite, neve, chuva, rnd }), Q = quadro(L, new THREE.Matrix4());
  const verao = sit.estacao === 1, inverno = sit.estacao === 3, vasos = { geranio: [], "vaso-hortensia": [], limoeiro: [], hortensia: [], cica: [], palmeira: [], bicicleta: [], moto: [] }, moitas = [], copas = [], obst = [];
  const vaso = (q, x, y, z) => { const n = inverno ? "limoeiro" : verao ? um(["geranio", "vaso-hortensia"]) : um(["geranio", "geranio", "limoeiro"]); vasos[n].push([...q.mundo(x, y, z), rnd(0, 6)]); };
  const moita = (q, x, y, z, e = 1) => { const p = q.mundo(x, y, z); if (verao && acaso() < .22) vasos.hortensia.push([...p, rnd(0, 6)]); else moitas.push([p[0], p[1], p[2], e]); };

  // ---------- peças de parede: p é o quadro da parede, u o meio da peça, y a base ----------
  function janela(p, u, y, w, h, { grade = false, caixa = false, cor = M.esquadria, vid = null, peitoril = true } = {}) {
    p.por(new THREE.PlaneGeometry(w, h).rotateY(PI), vid || um(M.vidro), B.matriz(u, y + h / 2, -.035));
    for (const s of [-1, 1]) { p.bloco(u + s * (w / 2 + .02), y - .04, -.045, .06, h + .08, .11, cor); p.bloco(u, s > 0 ? y + h - .01 : y - .05, -.045, w + .08, .06, .11, cor); } if (w > .75) p.bloco(u, y, -.05, .05, h, .05, cor);
    if (peitoril) p.bloco(u, y - .1, -.09, w + .16, .05, .2, M.calhaClara);
    if (caixa) { p.bloco(u + w / 2 + .33, y - .04, -.08, .52, h + .1, .16, M.aluminio); for (let i = 1; i < 4; i++) p.bloco(u + w / 2 + .33, y + h * i / 4, -.163, .5, .015, .01, M.calha); p.bloco(u, y + h + .05, -.1, w + .1, .06, .2, M.aluminio); }
    if (grade) { p.bloco(u, y + .62, -.3, w + .1, .04, .04, cor); p.bloco(u, y + .02, -.3, w + .1, .04, .04, cor); for (const s of [-1, 1]) p.bloco(u + s * (w / 2 + .04), y + .02, -.17, .04, .64, .3, cor); for (let i = 1; i < w / .13; i++) p.bloco(u - w / 2 + i * .13, y + .04, -.3, .018, .6, .018, cor, { sombra: false }); }
  }
  function porta(p, u, y, k = 0) {
    p.bloco(u, y, -.03, 1.16, 2.32, .1, M.esquadria); p.bloco(u, y + .03, -.07, .96, 2.18, .07, M.porta[k % 4]); p.bloco(u - .22, y + .4, -.11, .13, 1.5, .015, M.fosco); p.bloco(u + .36, y + .8, -.15, .035, .6, .035, M.aluminio); p.bloco(u, y, -.62, 1.7, .14, 1.2, M.pisoCim); p.bloco(u, y - .16, -.8, 2.1, .16, 1.6, M.pisoCim);
    p.bloco(u, y + 2.55, -.6, 1.9, .1, 1.25, M.calhaClara); p.bloco(u + .8, y + 1.72, -.08, .13, .26, .14, M.lampada); p.bloco(u + .78, y + 1.25, -.03, .12, .2, .05, M.placa); // luminária e interfone
  }
  function condensador(p, u, y, tubo = 1.5) {
    p.bloco(u, y + .08, -.36, .8, .58, .3, M.ar); for (const s of [-1, 1]) p.bloco(u + s * .28, y, -.36, .08, .08, .34, M.preto); p.por(new THREE.CylinderGeometry(.22, .22, .02, 18).rotateX(PI / 2), M.calha, B.matriz(u - .12, y + .37, -.515)); for (let i = -2; i <= 2; i++) p.bloco(u - .12, y + .37 + i * .085 - .005, -.53, .42, .012, .01, M.ar, { sombra: false }); p.bloco(u + .45, y + .3, -.06, .09, tubo, .08, M.calhaClara);
  }
  const descida = (p, u, h) => { p.cilindro(u, 0, -.08, .035, .035, h, M.calha, { lados: 6 }); for (const y of [.6, h - .7]) p.bloco(u, y, -.05, .11, .03, .1, M.calha, { sombra: false }); };
  const medidores = (p, u) => { p.bloco(u, 1.25, -.09, .24, .34, .16, M.ar); p.por(new THREE.CylinderGeometry(.075, .075, .05, 12).rotateX(PI / 2), M.fosco, B.matriz(u, 1.45, -.18)); p.bloco(u + .42, .75, -.1, .26, .3, .18, M.ar); p.cilindro(u + .42, 0, -.1, .018, .018, .76, M.calha, { lados: 6 }); p.cilindro(u, 1.58, -.05, .02, .02, 1.6, M.calha, { lados: 6 }); };
  // varanda do segundo andar: piso, guarda-corpo de barras ou de chapa, varal com roupa nos dias secos
  function varanda(p, u, y, w, { prof = 1.15, chapa = null, roupa = true } = {}) {
    p.bloco(u, y - .16, -prof / 2, w, .16, prof, M.calhaClara); if (chapa) { p.bloco(u, y, -prof + .05, w, .92, .1, chapa, { metros: 1.8 }); for (const s of [-1, 1]) p.bloco(u + s * (w / 2 - .05), y, -prof / 2, .1, .92, prof, chapa, { metros: 1.8 }); }
    p.bloco(u, y + 1, -prof + .05, w, .05, .08, M.aluminio); for (const s of [-1, 1]) p.bloco(u + s * (w / 2 - .04), y + 1, -prof / 2, .08, .05, prof, M.aluminio);
    if (!chapa) { for (let i = 0; i <= w / .14; i++) p.bloco(u - w / 2 + .04 + i * .14, y, -prof + .05, .022, 1, .022, M.aluminio, { sombra: false }); for (const s of [-1, 1]) for (let i = 1; i < prof / .14; i++) p.bloco(u + s * (w / 2 - .04), y, -i * .14, .022, 1, .022, M.aluminio, { sombra: false }); }
    if (roupa && M.seco) { for (const s of [-1, 1]) p.bloco(u + s * w * .38, y + 1.55, -.42, .04, .04, .84, M.aluminio); p.barra([u - w * .46, y + 1.6, -.72], [u + w * .46, y + 1.6, -.72], .016, M.aluminio); let x = u - w * .4; while (x < u + w * .3) { const a = rnd(.32, .7), b = rnd(.5, .95); p.por(new THREE.PlaneGeometry(a, b), um(M.roupa), B.matriz(x + a / 2, y + 1.57 - b / 2, -.72, rnd(-.05, .05), rnd(-.1, .1), 0)); x += a + rnd(.06, .3); } if (acaso() < .5) p.por(new THREE.BoxGeometry(1, .62, .07), M.futon, B.matriz(u + w * .24, y + .74, -prof - .02)); }
  }
  const antena = (q, x, y, z) => { q.cilindro(x, y, z, .018, .018, 1.7, M.aluminio, { lados: 5 }); q.barra([x - .5, y + 1.6, z], [x + .5, y + 1.6, z], .012, M.aluminio); for (let i = -4; i <= 4; i++) q.barra([x + i * .12, y + 1.6, z - .2 + Math.abs(i) * .01], [x + i * .12, y + 1.6, z + .2], .006, M.aluminio, { sombra: false }); };
  // telhado completo sobre uma caixa: forro, águas, cumeeira e calhas
  function telhado(q, x, y, z, w, d, m, { h = 1.5, bei = .55, tipo = "duas", parede = null, viga = M.calhaClara } = {}) {
    const W = w + bei * 2, D = d + bei * 2; q.bloco(x, y - .06, z, W - .06, .09, D - .06, M.forro);
    if (tipo === "duas") { q.por(duasAguas(W, D, h), m, B.matriz(x, y + .07, z)); if (parede) { const s = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h * d / D)]); q.por(new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(PI / 2), parede, B.matriz(x, y + .03, z), { metros: 1.8 }); }
      q.bloco(x, y + h + .02, z, W + .04, .13, .24, M.capa); for (const s of [-1, 1]) for (const k of [-1, 1]) q.barra([x + s * (W / 2), y + .03, z + k * D / 2], [x + s * (W / 2), y + h + .03, z], .07, viga, { quadrada: true }); }
    else { const c = Math.max(.02, w - d + .02), cw = w >= d ? c : .02, cd = w >= d ? .02 : d - w + .02; q.por(aguas(W, D, cw, cd, h), m, B.matriz(x, y + .07, z)); q.bloco(x, y + h, z, cw + .3, .16, cd + .3, M.capa); for (const s of [-1, 1]) for (const k of [-1, 1]) q.barra([x + s * W / 2, y + .1, z + k * D / 2], [x + s * cw / 2, y + h + .08, z + k * cd / 2], .06, M.capa); }
    for (const s of [-1, 1]) { q.bloco(x, y, z + s * (D / 2 + .03), W, .1, .1, M.calha); if (tipo !== "duas") q.bloco(x + s * (W / 2 + .03), y, z, .1, .1, D, M.calha); }
  }
  // muro de blocos com capa e uma fileira vazada; segue o chão em degraus. (a, b): de onde a onde, em x ou z do quadro
  function muro(q, x0, z0, x1, z1, base, alto, m = M.bloco, { vazado = true, capa = M.pisoCim } = {}) {
    const c = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(c / 1.6)), aoX = Math.abs(x1 - x0) > Math.abs(z1 - z0);
    for (let i = 0; i < n; i++) { const k = (i + .5) / n, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k, y = base(...q.mundo(x, 0, z)), t = c / n; q.bloco(x, y - .7, z, aoX ? t : .14, alto + .7, aoX ? .14 : t, m, { metros: 1.6 }); q.bloco(x, y + alto, z, aoX ? t : .2, .07, aoX ? .2 : t, capa); if (vazado && i % 3 === 1) q.bloco(x, y + alto - .36, z, aoX ? .3 : .15, .24, aoX ? .15 : .3, M.preto); }
  }
  // pilar do portão: placa com o nome, caixa de correio e interfone; e o portãozinho de alumínio
  const NOMES = ["佐藤", "田中", "小林", "渡辺", "高橋", "伊藤", "中村", "松本"].map(M.nome); let qualNome = 0;
  function portao(q, x, y, z, { m = M.branco, w = 1.1, folha = M.ferro, alto = 1.45 } = {}) {
    q.bloco(x + w / 2 + .32, y - .5, z, .62, alto + .5, .22, m, { metros: 1.4 }); q.bloco(x + w / 2 + .32, y + alto, z, .68, .06, .28, M.pisoCim); q.bloco(x - w / 2 - .1, y - .5, z, .2, alto + .4, .2, m, { metros: 1.4 }); q.por(new THREE.PlaneGeometry(.34, .13).rotateY(PI), NOMES[qualNome++ % NOMES.length], B.matriz(x + w / 2 + .32, y + 1.2, z - .116)); q.bloco(x + w / 2 + .32, y + .78, z - .13, .36, .22, .1, um([M.correio, M.aluminio, M.ferro])); q.bloco(x + w / 2 + .32, y + .93, z - .185, .28, .03, .01, M.preto); q.bloco(x + w / 2 + .32, y + alto + .06, z, .16, .2, .16, M.lampada);
    for (const h of [.12, .98]) q.bloco(x, y + h, z, w - .02, .05, .04, folha); for (let i = 0; i <= w / .11; i++) q.bloco(x - w / 2 + .02 + i * .11, y + .12, z, .022, .88, .022, folha, { sombra: false });
  }
  const escadinha = (q, x, y0, y1, z, w, m = M.pisoCim) => { const n = Math.max(1, Math.round((y1 - y0) / .18)); for (let i = 0; i < n; i++) q.bloco(x, y0 - .4, z + (i + .5) * .27, w, .4 + (i + 1) * (y1 - y0) / n, .272, m); return n * .27; };
  const prancha = (q, x, y, z, k) => q.por(new THREE.SphereGeometry(1, 14, 10), M.prancha[k % 3], B.matriz(x, y + .93, z, .16, rnd(-.2, .2), 0, .25, .95, .035));

  // ---------- casas ----------
  // Casa de dois andares. A frente é -z; o meio da fachada fica em (0, 0, 0) do quadro e ela ocupa z de 0 a d.
  // porta: onde fica a entrada (u). fino: com as miudezas que só se veem de perto.
  function casa(q, w, d, { estilo = "telha", cor = 0, fino = true, porta: pu = -w * .28, lavar = true } = {}) {
    const mar = estilo === "mar", caixa = estilo === "caixa", h1 = 2.85, h2 = 2.7, H = h1 + h2, m1 = mar ? M.branco : cor % 2 ? M.regua[cor % 6] : M.parede[cor % 6], m2 = mar ? M.branco : estilo === "telha" ? (cor % 3 ? m1 : M.regua[(cor + 1) % 6]) : [M.cedro, M.regua[4], M.pedraClara][cor % 3], zc = d / 2;
    q.bloco(0, -.6, zc, w + .06, .9, d + .06, M.pisoCim); // embasamento
    q.bloco(0, .3, zc, w, h1 - .3, d, m1, { metros: 1.8 }); q.bloco(0, h1, zc, w, h2, d, m2 === m1 ? m1 : estilo === "telha" ? m2 : m1, { metros: 1.8 }); q.bloco(0, h1 - .07, zc, w + .08, .14, d + .08, M.calhaClara);
    const F = q.paredes(0, 0, zc, w, d), lado = pu < 0 ? 1 : -1, sala = lado * w * .2;
    // volume que avança ao lado da porta, de outro material, nas casas de caixa
    if (caixa) { const a = w * .42, x = lado * (w / 2 - a / 2 + .12); q.bloco(x, .3, -.32, a, H - .1, .7, m2, { metros: 1.8 }); q.bloco(x, H + .2, -.32, a + .1, .08, .8, M.esquadria); const P = q.sub(x, 0, -.67); janela(P, 0, .75, a * .5, 1.5, { caixa: fino }); janela(P, 0, h1 + .75, a * .6, 1.15); }
    porta(F.f, pu, .3, cor);
    if (!caixa) { if (mar) { const vl = w * .52; janela(F.f, sala, .32, vl, 2.15, { peitoril: false }); varanda(F.f, 0, h1 + .1, w, { prof: 1.5, roupa: false }); janela(F.f, sala, h1 + .14, vl, 2.1, { peitoril: false, vid: M.vidro[0] }); janela(F.f, pu, h1 + .8, 1, 1.2); } else { janela(F.f, sala, .42, w * .36, 1.95, { caixa: fino, peitoril: false }); varanda(F.f, sala * .9, h1 + .1, w * .5, { chapa: cor % 2 ? m1 : null, roupa: lavar }); janela(F.f, sala * .9, h1 + .14, w * .3, 1.95, { peitoril: false }); janela(F.f, pu, h1 + .85, 1.1, 1.05, { grade: fino }); } }
    else janela(F.f, pu, h1 + .9, .55, 1.3, { peitoril: false });
    // laterais e fundos
    for (const [P, c] of [[F.e, d], [F.d, d], [F.t, w]]) { const a = rnd(-.06, .06); janela(P, c * (-.24 + a), 1.05, 1.5, 1.05, { grade: false }); janela(P, c * .26, 1.45, .6, .6); janela(P, c * -.24, h1 + .85, 1.5, 1.1, { grade: fino && acaso() < .5 }); janela(P, c * .25, h1 + .95, .9, .95); if (fino) { condensador(P, c * .06, .02, 2.1); descida(P, c / 2 - .12, H); p_vent(P, c * .4, 2.2); p_vent(P, c * .02, h1 + 1.9); } }
    if (fino) medidores(F.d, -d * .42);
    descida(F.f, w / 2 - .1, H);
    if (estilo === "telha") telhado(q, 0, H, zc, w, d, M.telha[cor % 4], { tipo: cor % 2 ? "quatro" : "duas", parede: m2, h: d * .24 }), fino && antena(q, w * .2, H + d * .2, zc);
    else if (mar) { q.bloco(0, H, zc - .55, w + .5, .24, d + 1.5, M.branco, { metros: 2 }); q.bloco(0, H + .24, zc - .55, w + .3, .02, d + 1.3, M.laje); for (const s of [-1, 1]) q.bloco(s * (w / 2 + .12), .1, -1.2, .16, H, .16, M.branco); }
    else { q.bloco(0, H, zc, w + .1, .45, d + .1, m1, { metros: 1.8 }); q.bloco(0, H + .45, zc, w + .18, .06, d + .18, M.esquadria); q.bloco(0, H + .3, zc, w - .1, .04, d - .1, M.laje); if (fino) q.bloco(-w * .2, H + .4, zc, 1.6, .9, .9, M.ar); }
  }
  const p_vent = (p, u, y) => p.por(new THREE.SphereGeometry(.09, 8, 6), M.calhaClara, B.matriz(u, y, -.03));

  // Casa antiga de madeira, com saia de telhado entre os andares, varandinha de tábuas (engawa) e entrada de treliça.
  function casaAntiga(q, w, d) {
    const zc = d / 2, h1 = 2.75, W2 = w - 1.5, D2 = d - 1.7, y2 = h1 + .75, H = y2 + 2.35, m = M.telha[0];
    q.bloco(0, -.6, zc, w + .1, .95, d + .1, M.arrimo, { metros: 2 }); q.bloco(0, .35, zc, w, 1, d, M.tabua, { metros: 1.4 }); q.bloco(0, 1.35, zc, w, h1 - 1.35, d, M.parede[3], { metros: 2 }); q.bloco(0, h1, zc, W2, H - h1, D2, M.parede[3], { metros: 2 });
    for (const [a, b, c, e, y0, y1] of [[w, d, 5, 6, .35, h1], [W2, D2, 4, 4, h1, H]]) { for (let i = 0; i <= c; i++) for (const s of [-1, 1]) q.bloco((i / c - .5) * a, y0, zc + s * (b / 2 + .01), .12, y1 - y0, .06, M.madeira); for (let i = 0; i <= e; i++) for (const s of [-1, 1]) q.bloco(s * (a / 2 + .01), y0, zc + (i / e - .5) * b, .06, y1 - y0, .12, M.madeira); q.bloco(0, y1 - .16, zc, a + .08, .16, b + .08, M.madeira); }
    q.bloco(0, h1 - .1, zc, w + 1.7, .08, d + 1.7, M.madeiraClara); q.por(aguas(w + 1.8, d + 1.8, W2, D2, .85), m, B.matriz(0, h1, zc)); for (const s of [-1, 1]) for (const k of [-1, 1]) q.barra([s * (w / 2 + .9), h1 + .05, zc + k * (d / 2 + .9)], [s * W2 / 2, h1 + .9, zc + k * D2 / 2], .07, M.capa);
    telhado(q, 0, H, zc, W2, D2, m, { tipo: "quatro", h: 1.75, bei: .85 }); for (const s of [-1, 1]) q.bloco(W2 >= D2 ? s * ((W2 - D2) / 2 + .15) : 0, H + 1.75, zc + (W2 >= D2 ? 0 : s * ((D2 - W2) / 2 + .15)), .3, .42, .3, M.capa);
    const F = q.paredes(0, 0, zc, w, d), A = q.paredes(0, 0, zc, W2, D2), md = { cor: M.madeira };
    // entrada: um corpinho com telhado próprio e porta de correr de treliça
    { const x = -w * .22; q.bloco(x, .2, -.55, 2.2, 2.35, 1.3, M.parede[3], { metros: 2 }); for (const s of [-1, 1]) q.bloco(x + s * 1.06, .1, -1.18, .14, 2.45, .14, M.madeira); const g = q.sub(x, 0, -.6, PI / 2); g.por(duasAguas(2.1, 3, .75), m, B.matriz(0, 2.62, 0)); g.bloco(0, 2.54, 0, 2, .08, 2.9, M.madeiraClara); g.bloco(0, 3.34, 0, 2.2, .14, .22, M.capa); const P = q.sub(x, .2, -1.2); P.por(new THREE.PlaneGeometry(1.8, 2).rotateY(PI), M.fosco, B.matriz(0, 1.03, -.02)); for (let i = 0; i <= 14; i++) P.bloco((i / 14 - .5) * 1.8, .05, -.05, i % 7 ? .028 : .08, 2, .05, M.madeira); for (const y of [0, .55, 1.35, 1.98]) P.bloco(0, y + .03, -.05, 1.8, .06, .06, M.madeira); P.bloco(0, -.2, -.5, 2.2, .18, .9, M.pedraClara, { metros: 1.4 }); P.bloco(.98, 1.62, -.16, .2, .3, .2, M.lampada); }
    // engawa: portas de vidro com shoji atrás, tábuas e pedra de descalçar
    { const x = w * .24, a = w * .44; for (const s of [-.5, .5]) janela(F.f, x + s * a / 2, .5, a / 2 - .05, 2, { ...md, vid: M.shoji, peitoril: false }); q.bloco(x, .4, -.42, a + .2, .07, .85, M.madeiraClara); for (const s of [-1, 0, 1]) q.bloco(x + s * a * .46, -.2, -.72, .1, .6, .1, M.madeira); q.bloco(x, -.1, -1.15, .9, .26, .42, M.arrimo, { metros: 1.4 }); }
    for (const P of [F.e, F.d]) { janela(P, -d * .25, 1.05, 1.7, 1.15, { ...md, caixa: true }); janela(P, d * .2, 1.4, 1.1, .8, { ...md, grade: true }); condensador(P, d * .38, .02, 1.8); descida(P, d / 2 - .1, h1); p_vent(P, d * .05, 2.3); } medidores(F.e, d * .02); janela(F.t, -w * .2, 1.1, 1.5, 1, md); janela(F.t, w * .25, 1.3, .8, .7, md);
    for (const [P, c] of [[A.f, W2], [A.e, D2], [A.d, D2], [A.t, W2]]) { janela(P, -c * .2, y2 + .55, 1.55, 1.15, { ...md, vid: um([M.shoji, M.vidro[0]]), grade: true }); janela(P, c * .27, y2 + .6, 1, 1.05, { ...md, vid: um([M.shoji, M.vidro[1]]), caixa: true }); } antena(q, 1, H + 1.2, zc);
  }

  // ---------- leste, na esquina dos trilhos: a casa da torre, em cima do muro de pedra ----------
  {
    const x0 = -16.6, x1 = -4.4, z0 = -4.3, z1 = 5.2, Y = 2.35, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, ze = 4.2; // ze: a escada da entrada, na ladeira
    Q.bloco(xm, -.6, zm - .75, x1 - x0, Y + .6, z1 - z0 - 1.5, M.arrimo, { metros: 2.6 }); Q.bloco((x0 + x1 - 2.4) / 2, -.6, z1 - .75, x1 - x0 - 2.4, Y + .6, 1.5, M.arrimo, { metros: 2.6 }); Q.bloco(xm, Y, zm - .75, x1 - x0 - .1, .03, z1 - z0 - 1.6, M.cascalho, { metros: 2 });
    Q.bloco(xm, Y - .12, z0 - .02, x1 - x0 + .1, .2, .34, M.claro, { metros: 2 }); Q.bloco(x1 + .02, Y - .12, zm - .75, .34, .2, z1 - z0 - 1.5, M.claro, { metros: 2 }); for (let i = 0; i < 5; i++) for (const y of [.55, 1.35]) Q.por(new THREE.CylinderGeometry(.04, .04, .06, 10).rotateX(PI / 2), M.preto, B.matriz(x0 + 1.4 + i * 2.4, y, z0 - .01)); // drenos do muro
    Q.bloco(x1 - .55, -.4, z0 + .55, 1.5, Y + .75, 1.5, M.pedraClara, { metros: 1.7 }); // o cunhal de pedra clara
    const e = Q.sub(x1, 0, ze, -PI / 2), yr = chaoY(ze) + .1; escadinha(e, 0, yr, Y, .05, 1.5); e.bloco(.86, -.4, 1.1, .16, Y + 1.05, 2.4, M.branco, { metros: 2 }); e.barra([-.7, yr + .95, .1], [-.7, Y + .95, 1.9], .025, M.ferro); for (const k of [0, .5, 1]) e.barra([-.7, yr + (Y - yr) * k, .1 + k * 1.8], [-.7, yr + .95 + (Y - yr) * k, .1 + k * 1.8], .02, M.ferro); portao(e, -.06, yr, -.02, { w: 1.2 });
    // grade branca com as plantas atrás, como na foto
    const grade = (a, b, z, aoX) => { const n = Math.round(Math.abs(b - a) / 1.5); for (let i = 0; i <= n; i++) { const k = a + (b - a) * i / n; Q.bloco(aoX ? k : z, Y, aoX ? z : k, .06, 1.1, .06, M.grade); if (i < n) { const c = k + (b - a) / n / 2, t = Math.abs(b - a) / n; for (const y of [.12, 1.02]) Q.bloco(aoX ? c : z, Y + y, aoX ? z : c, aoX ? t : .04, .04, aoX ? .04 : t, M.grade); for (let j = 1; j < 9; j++) { const u = k + (b - a) / n * j / 9; Q.bloco(aoX ? u : z, Y + .14, aoX ? z : u, .018, .9, .018, M.grade, { sombra: false }); } } } }; grade(x0 + .1, x1 - 1.4, z0 + .12, true); grade(z0 + 1.5, z1 - 1.8, x1 - .12, false);
    // corpo da casa: torre redonda, volume baixo com terraço, chaminé de pedra
    const hx = -11.2, w = 7.6, d = 6, hz = zm + .2; Q.bloco(hx, Y - .1, hz, w, 3.2, d, M.branco, { metros: 2 }); Q.bloco(hx - .8, Y + 3.1, hz + .5, w - 1.6, 2.7, d - 1, M.branco, { metros: 2 }); Q.bloco(hx, Y + 3.05, hz, w + .5, .18, d + .5, M.calhaClara);
    Q.por(new THREE.CylinderGeometry(1.75, 1.75, 6.7, 40), M.branco, B.matriz(hx + 3.2, Y + 3.25, hz + .3)); Q.por(new THREE.CylinderGeometry(1.85, 1.85, .16, 40), M.calhaClara, B.matriz(hx + 3.2, Y + 6.66, hz + .3)); Q.por(new THREE.CylinderGeometry(1.7, 1.7, .04, 40), M.laje, B.matriz(hx + 3.2, Y + 6.76, hz + .3)); Q.bloco(hx + 1.5, Y - .1, hz - 1.6, .95, 7.1, 1.1, M.tijoloEscuro, { metros: 1.1 }); Q.bloco(hx + 1.5, Y + 7, hz - 1.6, 1.1, .1, 1.25, M.pisoCim);
    for (const [g, y] of [[-.15, .9], [-.15, 4], [-1.15, 4], [-1.15, .9], [.75, 4.6]]) janela(Q.sub(hx + 3.2 + Math.cos(g) * 1.73, Y, hz + .3 + Math.sin(g) * 1.73, Math.atan2(-Math.cos(g), -Math.sin(g))), 0, y, .95, 1.35, { cor: M.aluminio });
    telhado(Q, hx - .8, Y + 5.85, hz + .5, w - 1.6, d - 1, M.ardosia, { h: 1.1, tipo: "duas", parede: M.branco });
    const F = Q.paredes(hx, Y, hz, w, d), A = Q.paredes(hx - .8, Y, hz + .5, w - 1.6, d - 1); janela(F.f, 1.9, .1, 2.9, 2.2, { cor: M.aluminio, peitoril: false }); janela(A.f, .8, 3.4, 2.3, 2, { cor: M.aluminio, peitoril: false, vid: M.vidro[0] }); janela(A.t, -1.5, 4, 1.5, 1.1); janela(A.d, 0, 4, 1.4, 1.1, { grade: true }); janela(F.d, 1, 1, 1.5, 1.1); janela(F.t, 1.6, 1.1, 1.3, 1); condensador(F.f, -1.4, 0, 1.2); descida(F.f, 3.6, 3); // terraço no telhado do volume baixo
    { const y = Y + 3.23; for (const [a, b] of [[[hx - 3.9, hz - 3.1], [hx + 1, hz - 3.1]]]) { Q.barra([a[0], y + 1, a[1]], [b[0], y + 1, b[1]], .025, M.grade); for (let i = 0; i <= 8; i++) Q.bloco(a[0] + (b[0] - a[0]) * i / 8, y, a[1], .035, 1, .035, M.grade); } }
    porta(F.t, -1.9, .02, 1); Q.bloco(-6.9, Y, 3.0, 2.2, .04, 1.1, M.piso, { metros: 1.2 });
    prancha(Q, hx - 3.2, Y, hz - 3.25, 1); prancha(Q, hx - 2.6, Y, hz - 3.25, 0); vaso(Q, -8, Y, -3.4); vaso(Q, -9.1, Y, -3.5); vaso(Q, -6.5, Y, 3.1); vasos.cica.push([-5.8, Y - .62, -1.9, 1], [-15.4, Y - .62, -3.1, 2]); vasos.palmeira.push([-15.9, Y - .1, -1.6, 0]); for (let i = 0; i < 7; i++) moita(Q, x0 + 1 + i * 1.25, Y, z0 + .55, .75); moita(Q, -5.2, Y, .4, .8); moita(Q, -5.2, Y, 1.6, .8);
  }
  // ---------- leste, na esquina de cima: a casa antiga, com muro, portão de telhado e jardim ----------
  {
    const x0 = -16.6, x1 = -4.4, z0 = 5.5, z1 = 14.35, Y = 1.85, chao = (x, y, z) => chaoY(z) + .08; Q.bloco((x0 + x1) / 2, .2, (z0 + z1) / 2, x1 - x0 - .2, Y - .2, z1 - z0 - .2, M.cascalho, { metros: 2 });
    const zp = 9.4; muro(Q, x1, z0, x1, zp - 1.15, chao, 1.42); muro(Q, x1, zp + 1.15, x1, z1, chao, 1.42); muro(Q, x1, z1, x0, z1, () => 2.27, 1.35); muro(Q, x0, z0, x0, z1, () => Y, 1.3, M.bloco, { vazado: false });
    // portão coberto (de cedro, com telhas) virado para a ladeira
    const g = Q.sub(x1 - .1, 0, zp, -PI / 2), y = chaoY(zp) + .1; for (const s of [-1, 1]) { g.bloco(s * 1.02, y - .3, 0, .18, 2.6, .18, M.madeira); g.bloco(s * 1.02, y - .3, .75, .14, 2.3, .14, M.madeira); } g.bloco(0, y + 2.2, .3, 2.5, .14, .16, M.madeira); g.por(duasAguas(3, 1.9, .55), M.telha[0], B.matriz(0, y + 2.42, .3)); g.bloco(0, y + 2.34, .3, 2.9, .07, 1.8, M.madeiraClara); g.bloco(0, y + 2.95, .3, 3.05, .13, .2, M.capa);
    for (const s of [-1, 1]) { g.bloco(s * .47, y + .06, .1 + (s > 0 ? .06 : 0), .92, 2.05, .05, M.cedro, { metros: 1 }); for (let i = 0; i < 6; i++) g.bloco(s * .47 - .38 + i * .15, y + 1.15, .05 + (s > 0 ? .06 : 0), .03, .85, .03, M.madeira); } g.por(new THREE.PlaneGeometry(.13, .34).rotateY(PI), M.nome("石川"), B.matriz(1.02, y + 1.65, -.095)); g.bloco(-1.02, y + 1.75, -.16, .15, .26, .14, M.lampada); g.bloco(1.5, y + .95, -.1, .34, .24, .12, M.correio); g.bloco(0, y - .3, -.05, 2, .34, .5, M.pedraClara, { metros: 1.4 });
    for (const [a, b] of [[-5.6, 9.4], [-6.3, 9.2], [-7, 9.5]]) Q.por(new THREE.CylinderGeometry(.33, .36, .1, 9), M.arrimo, B.matriz(a, Y + .04, b)); const q = Q.sub(-8.7, Y, 10, -PI / 2); casaAntiga(q, 7, 6.7);
    prontos.por("lanterna-de-pedra", [[-5.6, Y - .25, 12.9, 0]]); prontos.por("pedra", [[-6.5, Y - .3, 13, .6], [-5.4, Y - .35, 6.6, 2]]); B.arvores(cena, [[-7, Y + .35, 12.2, .5]], { forma: "pinho", folha: neve ? "neve" : "pinho", semente: 61, moldes: 1, luzPropria: noite ? .02 : .06 }); B.arvores(cena, [[-5.7, Y - .1, 7.4, .8]], { forma: "bordo", folha: neve ? "neve" : sit.estacao === 2 ? "momiji" : "broto", semente: 62, moldes: 1, luzPropria: noite ? .02 : .06 });
    for (const [a, b, e] of [[-5.3, 11.4, .9], [-5.4, 12.1, .8], [-7.3, 13.6, .9], [-8.6, 13.7, .8], [-10.2, 13.7, .9], [-11.8, 13.7, .8], [-13.6, 13.7, .9], [-5.3, 6.1, .8], [-6.6, 6.2, .9]]) moita(Q, a, Y, b, e); prontos.por("gato", [[x1 + .02, chaoY(12.1) + 1.57, 12.1, PI / 2]]); // no muro, olhando a rua
  }

  // ---------- filas de casas: a da frente olha para o mar, a de trás para a rua de cima ----------
  const ESTILOS = ["telha", "caixa", "mar", "telha", "telha", "caixa", "mar"];
  function fila(x0, x1, semSaida = false) {
    const s = Math.sign(x1 - x0), YF = 1.3, YT = 2.2, meio = (x0 + x1) / 2, larg = Math.abs(x1 - x0); Q.bloco(meio, -.5, 2.05, larg, YF + .5, 8.5, M.terra, { metros: 3 }); Q.bloco(meio, .4, 10.3, larg, YT - .4, 8, M.cascalho, { metros: 2 });
    for (let x = x0, i = 0; Math.abs(x1 - x) > 5; i++) {
      const c = Math.min(rnd(9.4, 11.8), Math.abs(x1 - x)), w = Math.min(8, c - 2), cx = x + s * c / 2, perto = Math.abs(cx) < 62, ex = cx - w * .28, xe = cx - c / 2, xd = cx + c / 2, arr = [M.arrimo, M.claro, M.bloco][i % 3];
      // frente: arrimo com escada e portão, jardim, casa
      for (const [a, b] of [[xe, ex - .75], [ex + .75, xd]]) if (b - a > .1) { Q.bloco((a + b) / 2, -.5, -3.2, b - a, YF + .5, 2.05, M.terra, { metros: 3 }); Q.bloco((a + b) / 2, -.5, -4.3, b - a, YF + .5, .3, arr, { metros: 2.4 }); if (i % 2) { Q.bloco((a + b) / 2, YF, -4.3, b - a, .34, .2, M.branco, { metros: 2 }); for (let k = 0; k <= (b - a) / .16; k++) Q.bloco(a + k * .16, YF + .34, -4.3, .025, .62, .025, M.ferro, { sombra: false }); Q.bloco((a + b) / 2, YF + .94, -4.3, b - a, .04, .05, M.ferro); } else for (let k = .5; k < b - a; k += .85) moita(Q, a + k, YF, -4, .85); }
      const e = Q.sub(ex, 0, -4.4); escadinha(e, 0, .05, YF, .1, 1.3); for (const k of [-1, 1]) e.bloco(k * .72, -.4, 1.1, .14, YF + .75, 2, arr, { metros: 2.4 }); portao(e, 0, .02, -.02, { m: [M.branco, M.tijoloEscuro, M.pedraClara][i % 3] });
      casa(Q.sub(cx, YF, -1.9), w, 6.9, { estilo: ESTILOS[(i + (s > 0 ? 2 : 0)) % 7], cor: i + (s > 0 ? 3 : 0), fino: perto, porta: -w * .28 }); if (perto) { vaso(Q, ex + 1.1, YF, -2.2); vaso(Q, ex - 1.1, YF, -2.3); if (i % 2) { moita(Q, cx + w * .3, YF, -3.4, 1); moita(Q, cx + w * .12, YF, -3.5, .8); } if (i % 3 === 1) prancha(Q, cx + w * .46, YF, -2.12, i); if (i === 1) vasos.palmeira.push([cx + w * .42, YF - .1, -3.3, 1]); } Q.bloco(xd, YF - .3, 1.2, .12, 1.4, 10.6, M.bloco, { metros: 1.6 });
      // trás: casa virada para a rua de cima, com muro, portão e vaga
      const q = Q.sub(cx, YT, 12.6, PI), pu = -w * .28; casa(q, w, 6.2, { estilo: ESTILOS[(i + 3) % 7] === "mar" ? "telha" : ESTILOS[(i + 3) % 7], cor: i + 2, fino: perto, porta: pu }); const vaga = i % 2 === 0;
      portao(q, pu, .05, -1.7, { m: [M.pedraClara, M.branco, M.tijoloEscuro][i % 3] }); const m0 = pu + 1.2, m1 = c / 2; if (vaga) { q.bloco((m0 + m1) / 2, .02, -.9, m1 - m0, .03, 1.7, M.piso, { metros: 1.2 }); if (perto) vasos.bicicleta.push([...q.mundo(m1 - 1.2, .05, -.9), 1.4]); } else { muro(q, m0, -1.7, m1, -1.7, () => .05, .95, M.bloco, { vazado: false }); if (perto) for (let k = m0 + .4; k < m1; k += .9) moita(q, k, 0, -1.3, .9); } muro(q, -c / 2, -1.7, pu - .8, -1.7, () => .05, 1.1, M.bloco, { vazado: false }); if (perto) { vaso(q, pu + 1, 0, -.4); vaso(q, pu - .9, 0, -.5); }
      x += s * c;
    }
  }
  fila(-16.9, -158); fila(90, 158);

  // ---------- oeste: a pracinha da lontra ----------
  {
    const { x0, x1, z0, z1, y: Y, porta: [pa, pb] } = PRACA, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2; Q.bloco(xm, -.5, zm, x1 - x0, Y + .5, z1 - z0, M.cascalho, { metros: 2.4 }); for (const [a, b, c, d] of [[x0 + .2, 13, -2.25, -.95], [7.6, 8.9, -.95, 2.3], [12.6, 13.9, -2.25, 2.4], [8.9, 18.6, 1.95, 3.15]]) Q.bloco((a + b) / 2, Y - .1, (c + d) / 2, b - a, .112, d - c, M.piso, { metros: 1.2 });
    for (const [a, b, c, d] of [[xm, z0 + .75, x1 - x0 - .4, 1.1], [x1 - .8, zm, 1.2, z1 - z0 - .4], [14.6, z1 - .7, 11.4, 1]]) { Q.bloco(a, Y - .2, b, c, .235, d, M.terra, { metros: 2.4 }); } if (!neve) B.capim(cena, 1500, [x0 + .3, x1 - .2, z0 + .2, z1 - .2], () => Y + .03, (x, z) => z < z0 + 1.25 || x > x1 - 1.35 || z > z1 - 1.15 && x > 9, inverno ? ["#8f8a58", "#7d7a4a"] : ["#6f9442", "#5b7f37", "#86a552"], { alto: .13 });
    // meio-fio de pedra, mureta e sebe em volta; o fundo é o arrimo do estacionamento
    Q.bloco(xm, -.4, z0, x1 - x0 + .2, .95, .22, M.arrimo, { metros: 2.2 }); for (const [a, b] of [[z0, pa], [pb, z1]]) { const n = Math.ceil((b - a) / 1.3); for (let i = 0; i < n; i++) { const za = a + (b - a) * (i + .5) / n; Q.bloco(x0 - .02, -.4, za, .22, Math.max(chaoY(za) + .42, .62) + .4, (b - a) / n, M.arrimo, { metros: 2.2 }); } }
    Q.bloco(xm, 0, z1, x1 - x0 + .2, 2.35, .24, M.claro, { metros: 2.4 }); Q.bloco(x1, -.3, zm, .24, 2.65, z1 - z0, M.claro, { metros: 2.4 });
    for (let x = x0 + .8; x < x1; x += .8) moita(Q, x, Y, z0 + .5, rnd(.8, 1)); for (let z = z0 + 1.2; z < z1 - 1; z += .95) moita(Q, x1 - .6, Y, z, rnd(1, 1.7)); for (let z = pb + .9; z < 2; z += .75) moita(Q, x0 + .5, Y, z, .85); for (let x = 9.4; x < x1 - .5; x += .9) moita(Q, x, Y, z1 - .55, rnd(.8, 1.1));
    for (const s of [-1, 1]) { Q.bloco(x0 + .02, Y - .3, s < 0 ? pa : pb, .4, 1.35, .3, M.pedraClara, { metros: 1.4 }); } Q.cilindro(x0 + .15, Y, pa + 1.1, .045, .045, .8, M.aluminio);
    // a lontra que dá nome à praça, num canteiro de pedra; bancos de pedra, areia, torneira, poste e o banheiro de tijolos
    const ox = 11, oz = .45; Q.por(new THREE.CylinderGeometry(1.15, 1.25, .34, 28), M.pedraClara, B.matriz(ox, Y + .17, oz), { metros: 1.4 }); prontos.por("lontra", [[ox, Y + .33, oz, -PI / 2 - .5]]); obst.push([ox, oz, 1.25]);
    { const z = new THREE.MeshStandardMaterial({ map: B.letreiro(["腰越ラッコ公園", "Koshigoe Rakko Park"], { w: 768, h: 240, fundo: "#f3efe2", cor: "#2c5a6b", borda: "#2c5a6b" }), roughness: .7, emissive: 0xffffff, emissiveIntensity: noite ? .12 : 0 }); for (const s of [-1, 1]) Q.bloco(5.35 + s * .75, Y, .35, .09, 1.45, .09, M.madeira); Q.bloco(5.35, Y + .82, .35, 1.6, .56, .05, M.madeira); Q.por(new THREE.PlaneGeometry(1.5, .47).rotateY(PI), z, B.matriz(5.35, Y + 1.1, .322)); Q.por(new THREE.PlaneGeometry(1.5, .47), z, B.matriz(5.35, Y + 1.1, .378)); obst.push([4.9, .35, .3], [5.8, .35, .3]); }
    prontos.por("banco-de-praca", [[14.6, Y, 3.5, PI], [17.3, Y, 3.5, PI]]); obst.push([14.1, 3.5, .5], [15.1, 3.5, .5], [16.8, 3.5, .5], [17.8, 3.5, .5]); for (const [x, z] of [[8.4, -2.7], [13.4, -2.7]]) { Q.bloco(x, Y, z, 1.7, .42, .5, M.claro, { metros: 1.2 }); obst.push([x - .5, z, .45], [x, z, .45], [x + .5, z, .45]); }
    { const a = 16.6, b = -.4; for (const s of [-1, 1]) { Q.bloco(a, Y, b + s * 1.3, 3.2, .24, .2, M.madeiraClara); Q.bloco(a + s * 1.5, Y, b, .2, .24, 2.5, M.madeiraClara); } Q.bloco(a, Y, b, 2.9, .1, 2.5, M.areia, { metros: 2 }); Q.por(new THREE.ConeGeometry(.42, .34, 14), M.areia, B.matriz(a - .4, Y + .24, b + .2)); Q.cilindro(a + .5, Y + .1, b - .4, .13, .1, .2, M.correio); for (const u of [-1.1, 0, 1.1]) for (const v of [-.8, .2, 1]) obst.push([a + u, b + v, .55]); }
    { const a = 9.9, b = 3.9; Q.bloco(a, Y, b, .28, .82, .28, M.claro); Q.barra([a, Y + .7, b - .12], [a, Y + .7, b - .3], .02, M.aluminio); Q.por(new THREE.CylinderGeometry(.36, .36, .08, 18), M.pisoCim, B.matriz(a, Y + .04, b - .42)); obst.push([a, b, .3], [a, b - .4, .35]); }
    for (const [a, b] of GLOBOS) { Q.cilindro(a, Y, b, .05, .08, 3.4, M.ferro); Q.por(new THREE.SphereGeometry(.2, 16, 12), M.lampada, B.matriz(a, Y + 3.55, b)); obst.push([a, b, .18]); }
    { const a = 6.6, b = 3.75, q = Q.sub(a, Y, b); q.bloco(0, 0, .2, 3.4, 2.5, 2.7, M.tijolo, { metros: 1.3 }); q.bloco(0, 2.5, .1, 3.9, .16, 3.3, M.calhaClara); q.bloco(0, 2.66, .1, 3.5, .14, 2.9, M.turquesa); for (const [u, t, c] of [[-.85, "男", "#2f5d9c"], [.85, "女", "#c0392b"]]) { q.bloco(u, 0, -1.16, .92, 2.05, .06, M.esquadria); q.bloco(u, .05, -1.2, .78, 1.95, .04, M.fosco); q.bloco(u, .95, -1.23, .06, .3, .03, M.aluminio); q.por(new THREE.PlaneGeometry(.3, .3).rotateY(PI), new THREE.MeshStandardMaterial({ map: B.letreiro([t], { w: 128, h: 128, fundo: c, cor: "#fff" }), roughness: .6 }), B.matriz(u + .62, 1.6, -1.16)); } q.bloco(0, 2.1, -1.2, .3, .12, .12, M.lampada); const P = q.sub(1.7, 0, .2, -PI / 2); for (const u of [-.6, .6]) P.bloco(u, 1.8, -.01, .8, .4, .04, M.fosco); for (let i = 0; i < 5; i++) for (const k of [-.7, .1, .9]) obst.push([a - 1.6 + i * .8, b + k, .6]); }
    B.arvores(cena, [[18.6, Y, 4.2, .8], [19.4, Y, 1.4, .62]], { forma: "pinho", folha: neve ? "neve" : "pinho", semente: 63, moldes: 2, luzPropria: noite ? .02 : .06 }); obst.push([18.6, 4.2, .4], [19.4, 1.4, .4]);
  }
  // ---------- estacionamento de paralelepípedo e a garagem do prédio ----------
  {
    const x0 = 4.4, x1 = 20.6, z0 = 5.7, z1 = 14.35, Y = 1.72, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2; Q.bloco(xm, -.2, zm, x1 - x0, Y + .2, z1 - z0, M.paralelo, { metros: 2.4 }); for (let i = 0; i < 4; i++) { Q.bloco(8.2 + i * 2.7, Y, 7.8, .1, .012, 4, M.laranja, { sombra: false }); } Q.bloco(12.2, Y, 9.8, 8.1, .012, .1, M.laranja, { sombra: false });
    prontos.por("perua", [[9.55, Y, 7.9, 0]]); prontos.por("kei-van", [[14.95, Y, 7.8, PI]]);
    muro(Q, x0, z0, x0, 8.6, (x, y, z) => chaoY(z) + .08, .95, M.tijoloEscuro, { vazado: false }); Q.bloco(x0 - .1, -.2, 10.4, .4, Y + .215, 3.4, M.claro, { metros: 2 }); muro(Q, x0, 12.2, x0, z1, (x, y, z) => chaoY(z) + .08, .9, M.tijoloEscuro, { vazado: false }); muro(Q, x0, z1, x1 + 68, z1, () => 2.27, .75, M.claro, { vazado: false }); for (let x = x0 + .8; x < x1; x += .9) moita(Q, x, 2.1, z1 - .72, rnd(.85, 1.05)); Q.bloco(xm, Y, z1 - .7, x1 - x0, .4, 1.2, M.claro, { metros: 2 }); Q.bloco(xm, Y, z0 + .02, x1 - x0, .08, .3, M.pisoCim); for (let i = 0; i <= 10; i++) Q.bloco(x0 + .1 + i * 1.6, Y, z0, .05, .95, .05, M.grade); for (const y of [.5, .93]) Q.bloco(xm, Y + y, z0, x1 - x0, .04, .04, M.grade);
    const g = Q.sub(x1 + .1, Y, 9.9, PI / 2); g.bloco(0, 0, .25, 8, 3, .5, M.branco, { metros: 2.4 }); g.bloco(.3, .02, -.03, 5.4, 2.3, .08, M.preto); for (let i = 0; i <= 36; i++) g.bloco(-2.4 + i * .15, .05, -.09, .05, 2.2, .04, M.marrom, { sombra: false }); g.bloco(.3, 2.32, -.06, 5.6, .1, .1, M.aluminio); g.bloco(-3.2, .8, -.02, .5, .3, .06, M.aluminio); { const t = new THREE.MeshStandardMaterial({ map: B.letreiro(["コーポ潮見坂"], { w: 512, h: 88, fundo: "#f4f3ee", cor: "#4a3a2c" }), roughness: .7 }); g.por(new THREE.PlaneGeometry(2.6, .44).rotateY(PI), t, B.matriz(.3, 2.7, -.02)); }
  }
  // ---------- o prédio de tijolos: blocos desencontrados, varandas para o mar, corredor para a rua de cima ----------
  function bloco(cx, w, z0, d, andares) {
    const Y = 1.72, h = 2.95, H = andares * h, q = Q.sub(cx, Y, z0), F = q.paredes(0, 0, d / 2, w, d), n = Math.round(w / 5); q.bloco(0, -2.2, d / 2, w + .3, 2.2, d + .3, M.claro, { metros: 2.4 }); q.bloco(0, 0, d / 2, w, H, d, M.tijolo, { metros: 1.3 }); q.bloco(0, H, d / 2 - .4, w + .7, .3, d + 1.5, M.branco, { metros: 2 }); q.bloco(0, H + .3, d / 2, w, .5, d, M.branco, { metros: 2 }); q.bloco(0, H + .8, d / 2, w + .1, .05, d + .1, M.laje); q.bloco(w * .2, H + .8, d / 2, 2.4, 1.9, 2.4, M.branco, { metros: 2 }); for (const x of [-.32, -.2]) q.bloco(w * x, H + .85, d * .5, .9, .8, .9, M.ar);
    for (let a = 0; a < andares; a++) { const y = a * h + .08; for (let i = 0; i < n; i++) { const u = ((i + .5) / n - .5) * w, c = w / n; varanda(F.f, u, y + .02, c - .25, { prof: 1.3, chapa: i % 2 === a % 2 ? M.tijolo : null, roupa: acaso() < .6 }); for (const s of [-.5, .5]) janela(F.f, u + s * c * .4, y + .08, c * .36, 2.1, { peitoril: false }); if (acaso() < .7) condensador(F.f, u + c * .3, y + .02, .4); janela(F.t, u - c * .25, y + .95, 1.1, 1.05, { grade: true }); F.t.bloco(u + c * .22, y + .05, -.04, .95, 2.05, .08, M.porta[(a + i) % 4]); F.t.bloco(u + c * .22 + .7, y + 1.6, -.08, .14, .22, .12, M.lampada); } F.f.bloco(0, y - .1, -.03, w, .16, .1, M.branco); F.t.bloco(0, y - .1, -.65, w, .16, 1.3, M.branco); F.t.bloco(0, y + .06, -1.25, w, 1, .08, a ? M.tijolo : M.branco, { metros: 1.3 }); for (const P of [F.e, F.d]) { for (const u of [-d * .27, d * .1]) { janela(P, u, y + .95, 1.5, 1.15); P.bloco(u, y + 2.18, -.1, 1.75, .1, .24, M.branco); P.bloco(u, y + .78, -.1, 1.75, .1, .24, M.branco); } P.bloco(d * .36, y + .5, -.06, .1, .1, .1, M.calha); } } for (const u of [-w / 2 + .15, w / 2 - .15]) { descida(F.f, u, H); descida(F.t, u, H); }
  }
  Q.bloco(53.8, -.3, 7, 66.4, 2.02, 14.7, M.claro, { metros: 2.4 });
  bloco(28.6, 15, .9, 9.6, 3); bloco(45.2, 15, -.4, 9.6, 3); bloco(61.8, 15, .9, 9.6, 3); bloco(78.6, 15.4, -.4, 9.6, 3);
  for (const x of [36.9, 53.5, 70.3]) { Q.bloco(x, -.4, 5.6, 1.9, 2.1, 9, M.claro, { metros: 2.4 }); for (let a = 0; a < 3; a++) { Q.bloco(x, 1.72 + a * 2.95, 6, 1.9, .16, 5, M.branco, { metros: 2 }); Q.bloco(x, 1.9 + a * 2.95, 3.55, 1.9, 1, .1, M.branco, { metros: 2 }); } } // passagens com escada entre os blocos
  Q.bloco(53, -.3, -2.3, 65, 1.1, .25, M.claro, { metros: 2.4 }); Q.bloco(53, -.3, -1.3, 65, 1.05, 2, M.terra, { metros: 3 }); for (let x = 21.5; x < 85; x += Math.abs(x) < 50 ? .95 : 1.6) moita(Q, x, .75, -1.8, rnd(.9, 1.3)); vasos.palmeira.push([22.2, .7, -.9, 0], [36.9, .7, -1.2, 2]); vasos.cica.push([24.6, .15, -1.3, 0], [33.6, .15, -1.2, 1]); Q.bloco(53, 1.7, 12.5, 65, .06, 3.4, M.paralelo, { metros: 2.4 }); for (let x = 22; x < 85; x += 2.6) Q.bloco(x, 1.755, 12.4, .08, .02, 2.8, M.placa, { sombra: false });
  prontos.por("hatch", [[24.6, 1.76, 12.4, PI]]); prontos.por("hibrido", [[29.8, 1.76, 12.4, 0]]); prontos.por("carro-coberto", [[37.6, 1.76, 11.95, PI]]);

  for (const x of POSTES) { Q.cilindro(x, 0, -2.05, .04, .06, 3, M.ferro); Q.barra([x, 2.95, -2.05], [x, 3, -2.75], .025, M.ferro); Q.por(new THREE.SphereGeometry(.15, 14, 10), M.lampada, B.matriz(x, 2.86, -2.75)); }
  // ---------- o caminho ao lado dos trilhos: cerca, motos, bueiros, até a entrada da estação ----------
  for (const [a, b] of [[-CURVA, -4.4], [4.4, 34.6]]) { const n = Math.round((b - a) / 2), z = zTrilho + 2.35; for (let i = 0; i <= n; i++) Q.bloco(a + (b - a) * i / n, 0, z, .08, .85, .08, M.marrom); for (const y of [.4, .78]) Q.bloco((a + b) / 2, y, z, b - a, .07, .05, M.marrom); }
  vasos.moto.push([24.5, 0, -4.95, PI / 2 + .15], [26.9, 0, -4.95, PI / 2 + .05], [-20.6, 0, -5, PI / 2]); vasos.bicicleta.push([28.8, 0, -4.8, 1.5], [31, 0, -4.8, 1.64]); for (const x of [24.5, 26.9, 28.8, 31]) for (const k of [-.75, 0, .75]) obst.push([x + k, -4.9, .52]); obst.push([PRACA.x0 + .15, PRACA.porta[0] + 1.1, .12]);
  for (let x = 9; x < 34; x += 8) { Q.por(new THREE.CylinderGeometry(.32, .32, .012, 20), M.calha, B.matriz(x, .004, -5.4)); }
  { const x = 34.9, q = Q.sub(x, 0, -5.5, PI / 2), t = new THREE.MeshStandardMaterial({ map: B.letreiro(["鎌倉高校前駅", "Kamakurakokomae Station"], { w: 768, h: 180, fundo: "#ffffff", cor: "#0f5a3c", borda: "#00865b" }), roughness: .6, emissive: 0xffffff, emissiveIntensity: noite ? .25 : 0 }); for (const s of [-1, 1]) q.bloco(s * 1.05, 0, 0, .14, 2.9, .14, M.turquesa); q.bloco(0, 2.75, .3, 2.7, .12, 1.7, M.turquesa); q.por(new THREE.PlaneGeometry(2, .47).rotateY(PI), t, B.matriz(0, 2.45, -.09)); q.bloco(0, 2.2, 0, 2.1, .52, .1, M.placa); for (const s of [-1, 1]) { q.bloco(s * .55, 0, 0, .22, 1, .7, M.aluminio); q.bloco(s * .55, 1, -.1, .2, .1, .3, M.preto); q.bloco(s * .55, 1.101, -.12, .13, .005, .13, M.turquesa); } q.bloco(0, .75, 0, .86, .05, .05, M.laranja); q.bloco(0, 0, .8, 2, .1, 1, M.pisoCim); } // a catraca: por aqui não se passa

  // ---------- plantas e objetos prontos ----------
  for (const [n, l] of Object.entries(vasos)) if (l.length) prontos.varios(n, l);
  arbustos(cena, moitas, { neve, noite, inverno });

  // ---------- as duas pontas da estrada da praia: a curva e o morro do cabo ----------
  const alturaCabo = (x, z) => { const a = Math.abs(x), beira = -21.8 + desvio(x) - z; return -4 + 27 * THREE.MathUtils.smoothstep(beira, -.5, 34) * THREE.MathUtils.smoothstep(a, 188, 236) * THREE.MathUtils.smoothstep(z, -88, -52) * (.85 + .15 * Math.sin(x * .11 + z * .07)) + 3.95 * THREE.MathUtils.smoothstep(a, 178, 200) * THREE.MathUtils.smoothstep(beira, -60, .5) * THREE.MathUtils.smoothstep(z, -70, -40); };
  const curva = (z, larg, alt, y, m, metros = 3) => { for (const s of [-1, 1]) for (let i = 0; i < 24; i++) { const a = CURVA + i * 4, b = a + 4, za = z + desvio(a), zb = z + desvio(b), c = Math.hypot(4, zb - za), zm = (za + zb) / 2; L.por(new THREE.BoxGeometry(c + larg * .06, alt, larg), m, B.matriz(s * (a + 2), y + alt / 2 + Math.max(0, chaoY(Math.max(zm, -5)) + .05 * (zm > -5)), zm, 0, -s * Math.atan2(zb - za, 4), 0), { metros, sombra: false }); } };
  return { M, globos: [...GLOBOS.map(([x, z]) => [x, z, PRACA.y]), ...POSTES.map(x => [x, -3.6, 0])], obst, curva, alturaCabo, desvio };
}
