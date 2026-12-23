// O lado de fora da loja: o patamar do subsolo, a escada de prédio antigo que sobe até a calçada e a rua à noite.
//
// É uma cena separada, desenhada antes da loja com a mesma câmera (veja desenhar). Assim as luzes da rua não pesam
// nem vazam para dentro da loja, e quando a porta não está à vista a rua nem é desenhada.
// Tudo que é parado e usa o mesmo material vira uma malha só (veja por e fecharLotes).
// Medidas em metros, no mesmo sistema da loja: a porta fica em z = 0 e a escada sobe para +z.
import * as THREE from "three";
import { mergeGeometries } from "./vendor/addons/utils/BufferGeometryUtils.js";
import { gerador } from "./estoque.js";
import { miniatura } from "./casa.js";

const X0 = -.75, X1 = .9, XPAT = 1.75;             // paredes da escada; o patamar é mais largo à direita
const ZL = .06, ZE = 1.5;                          // fachada da loja no subsolo; primeiro degrau
const DEGRAUS = 15, ESPELHO = .19, PISO = .25;     // íngreme, como nos prédios antigos
const H = DEGRAUS * ESPELHO, ZT = ZE + (DEGRAUS - 1) * PISO; // altura da rua; último degrau
const ZF = ZT + .35, VERGA = H + 2.3;              // fachada do prédio na rua; alto da entrada
const ZMEIO = 7.4, ZLA = 12.6, ZP = 14;            // meio-fio, calçada de lá, prédios de lá
const RAIO = .2;
const OF = { x0: -3.9, x1: -1.7, janela: [-3.78, -2.68], porta: [-2.56, -1.8], alto: 2.12 };  // a oficina do Tanaka-san, no térreo
// na calçada, em frente à porta da oficina
export const naPortaDaOficina = (p) => p.z > ZF && p.z < ZF + 1.15 && p.x > OF.porta[0] - .35 && p.x < OF.porta[1] + .35;
export const SAIDA_DA_OFICINA = { x: (OF.porta[0] + OF.porta[1]) / 2, z: ZF + .75 };
const FONTE = `"Hiragino Sans","Yu Gothic","Noto Sans JP","Segoe UI",sans-serif`;
const MINCHO = `"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif`;

// altura do chão para quem anda: uma rampa pelas quinas dos degraus, para a vista não pular
const chao = (z) => H * Math.max(0, Math.min(1, (z - (ZE - PISO)) / (ZT - ZE + PISO)));
const teto = (z) => 2.5 + Math.max(0, z - .9) * (VERGA - 2.5) / (ZF - .9);

const obstaculos = []; // na calçada: [xmin, xmax, zmin, zmax]
function livre(x, z, vao) {
  const dentro = (a, b) => x > a + RAIO && x < b - RAIO;
  if (z < ZL + RAIO) return dentro(vao.x0, vao.x1);
  if (z < ZE - RAIO) { if (!dentro(X0, XPAT)) return false; }
  else if (z < ZF + RAIO) { if (!dentro(X0 + .06, X1 - .06)) return false; }
  else if (z > ZMEIO - .15 || Math.abs(x) > 3.6) return false;
  return !obstaculos.some(([a, b, c, d]) => x > a - RAIO && x < b + RAIO && z > c - RAIO && z < d + RAIO);
}

// vao: a abertura da porta { x0, x1, alto }. M: materiais da loja (a porta de vidro é dela).
export function montarEscada({ cena, renderer, pmrem, M, vao }) {
  const acaso = gerador(0x3ca7), rnd = (a, b) => a + acaso() * (b - a), sorteia = (l) => l[acaso() * l.length | 0];
  const fora = new THREE.Scene();
  fora.fog = new THREE.Fog(0x232a44, 16, 60);

  // ---------- texturas ----------
  const tela = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; };
  const textura = (c, cor = true) => { const t = new THREE.CanvasTexture(c); if (cor) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const graos = (g, w, h, n, a, max = 2) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${acaso() < .5 ? "255,255,255" : "0,0,0"},${acaso() * a})`; g.fillRect(rnd(0, w), rnd(0, h), rnd(1, max), rnd(1, max)); } };
  // material cuja textura segue o mundo: metros = quanto a imagem cobre
  function matMundo(cv, metros, extra = {}, relevo = null, forca = 1) {
    const rep = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    const m = new THREE.MeshStandardMaterial({ map: rep(textura(cv)), ...extra });
    if (relevo) { m.bumpMap = rep(textura(relevo, false)); m.bumpScale = forca; }
    m.userData.mundo = metros; return m;
  }
  // azulejo esmaltado pequeno (小口タイル), assentado com junta desencontrada
  function azulejo([h, s, l], rejunte, varia = 5) {
    const N = 1024, col = 10, lin = 18, cw = N / col, ch = N / lin, j = 5;
    const cor = tela(N, N, g => { g.fillStyle = rejunte; g.fillRect(0, 0, N, N); graos(g, N, N, 5000, .12); });
    const rel = tela(N, N, g => { g.fillStyle = "#333"; g.fillRect(0, 0, N, N); });
    const a = cor.getContext("2d"), b = rel.getContext("2d");
    for (let y = 0; y < lin; y++) for (let x = 0; x < col; x++) {
      const ll = l + rnd(-varia, varia), hh = h + rnd(-4, 4), tom = rnd(200, 245) | 0, velho = acaso() < .02;
      for (const dx of [0, -N]) {            // a peça que passa da borda continua do outro lado
        const px = x * cw + (y % 2 ? cw / 2 : 0) + dx, py = y * ch;
        const gr = a.createLinearGradient(0, py, 0, py + ch);
        gr.addColorStop(0, `hsl(${hh},${s}%,${ll + 5}%)`); gr.addColorStop(.25, `hsl(${hh},${s}%,${ll}%)`); gr.addColorStop(1, `hsl(${hh},${s}%,${ll - 4}%)`);
        a.fillStyle = velho ? `hsl(${hh},${s * .5}%,${ll * .7}%)` : gr; a.beginPath(); a.roundRect(px + j / 2, py + j / 2, cw - j, ch - j, 3); a.fill();
        b.fillStyle = `rgb(${tom},${tom},${tom})`; b.beginPath(); b.roundRect(px + j / 2, py + j / 2, cw - j, ch - j, 5); b.fill();
      }
    }
    return [cor, rel];
  }
  const reboco = (cor, manchas) => tela(1024, 1024, (g, w, h) => {
    g.fillStyle = cor; g.fillRect(0, 0, w, h); graos(g, w, h, 26000, .05, 3);
    g.filter = "blur(9px)";
    for (let i = 0; i < manchas; i++) { // escorridos de umidade e retoques de tinta
      const x = rnd(0, w), y = rnd(0, h * .5), c = rnd(120, 480), l = rnd(6, 40);
      const gr = g.createLinearGradient(0, y, 0, y + c); gr.addColorStop(0, `rgba(92,74,48,${rnd(.08, .24)})`); gr.addColorStop(1, "rgba(92,74,48,0)");
      g.fillStyle = gr; g.fillRect(x, y, l, c);
      g.fillStyle = `rgba(255,250,235,${rnd(.03, .09)})`; g.fillRect(rnd(0, w), rnd(0, h), rnd(60, 220), rnd(40, 160));
    }
    g.filter = "none";
    g.strokeStyle = "rgba(60,50,40,.35)"; g.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) { let x = rnd(0, w), y = rnd(0, h); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 14; k++) g.lineTo(x += rnd(-14, 14), y += rnd(4, 26)); g.stroke(); }
  });
  const relevoFino = tela(512, 512, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); graos(g, w, h, 30000, .3, 3); });
  // granilite (人研ぎ): cimento polido com lascas de pedra
  const granilite = (base) => tela(1024, 1024, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 11000; i++) {
      g.fillStyle = sorteia(["#d9d4c8", "#8d8a83", "#5a5853", "#b9a98c", "#efeae0", "#7a5f4c", "#3e3d3b"]); g.globalAlpha = rnd(.35, .9);
      const x = rnd(0, w), y = rnd(0, h), r = rnd(1, 5); g.beginPath(); for (let k = 0; k < 5; k++) g.lineTo(x + Math.cos(k * 1.26) * r * rnd(.6, 1.2), y + Math.sin(k * 1.26) * r * rnd(.6, 1.2)); g.fill();
    }
    g.globalAlpha = 1; graos(g, w, h, 6000, .08);
  });
  const asfalto = tela(1024, 1024, (g, w, h) => { g.fillStyle = "#2b2c2f"; g.fillRect(0, 0, w, h); graos(g, w, h, 60000, .22, 3); });
  const lajota = tela(1024, 1024, (g, w, h) => { // calçada de blocos
    g.fillStyle = "#33322f"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) for (const d of [0, -w]) { const l = 38 + ((x * 7 + y * 13) % 11); g.fillStyle = `hsl(24,8%,${l}%)`; g.fillRect(x * 128 + (y % 2 ? 64 : 0) + 2 + d, y * 64 + 2, 124, 60); }
    graos(g, w, h, 24000, .1);
  });

  // ---------- materiais ----------
  const liso = (color, roughness = .6, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const [azA, azB] = azulejo([26, 34, 30], "#6f675b"), [cla, clb] = azulejo([36, 24, 58], "#8d8577", 4), [vea, veb] = azulejo([165, 16, 34], "#5d625e");
  const Q = {
    azulejo: matMundo(azA, 1.12, { roughness: .24 }, azB, 1.6),
    fachada: matMundo(cla, 1.12, { roughness: .42 }, clb, 1.4),
    fachada2: matMundo(vea, 1.12, { roughness: .42 }, veb, 1.4),
    reboco: matMundo(reboco("#cfc5ad", 12), 2.3, { roughness: .88 }, relevoFino, .5),
    teto: matMundo(reboco("#bdb8aa", 9), 2.3, { roughness: .95 }, relevoFino, .5),
    concreto: matMundo(reboco("#8b8a86", 16), 3.1, { roughness: .9 }, relevoFino, .8),
    degrau: matMundo(granilite("#8f8b82"), .9, { roughness: .42 }),
    espelho: matMundo(granilite("#6d6a63"), .9, { roughness: .6 }),
    calcada: matMundo(lajota, 1.6, { roughness: .5 }),
    asfalto: matMundo(asfalto, 2.4, { roughness: .36 }, asfalto, 1.2),
    granito: matMundo(granilite("#4a4644"), .7, { roughness: .22 }),
    inox: liso(0xb9bcc0, .28, .95), ferro: liso(0x4c5054, .55, .6), latao: liso(0xa98545, .38, .9), borracha: liso(0x1b1b1c, .85),
    madeira: liso(0x5a3520, .32), corrimao: liso(0x8f5f38, .28), tubo: liso(0xb7b1a0, .6), branco: liso(0xe4e2da, .5), vermelho: liso(0xb01d18, .35), preto: liso(0x17181a, .5),
    faixa: liso(0xc9c8c0, .55), poste: liso(0x77756f, .85), azul: liso(0x1f4f8f, .4),
    caixilho: liso(0x55585c, .4, .7),
    luz: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.35, 2.2) }),
    luzQuente: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.0, 1.2) }),
  };

  // ---------- montagem em lotes ----------
  const lotes = new Map(), I = new THREE.Matrix4(), geoCaixa = new THREE.BoxGeometry(1, 1, 1);
  const _pos = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
  const matriz = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(_pos.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz));
  function por(geo, mat, m = I) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(m);
    const k = mat.userData.mundo;
    if (k) { // a textura cai pela direção para onde a face olha
      const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
        if (ay > ax && ay > az) uv.setXY(i, p.getX(i) / k, p.getZ(i) / k); else if (ax > az) uv.setXY(i, p.getZ(i) / k, p.getY(i) / k); else uv.setXY(i, p.getX(i) / k, p.getY(i) / k);
      }
    }
    (lotes.get(mat) || lotes.set(mat, []).get(mat)).push(g);
  }
  // caixa pelos cantos, dentro de uma base opcional
  function bloco(x0, x1, y0, y1, z0, z1, mat, base = I) { por(geoCaixa, mat, base.clone().multiply(matriz((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0, 0, Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)))); }
  // quatro cantos em ordem anti-horária vistos de frente
  function quad(a, b, c, d, mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); g.computeVertexNormals(); por(g, mat);
  }
  // cano entre dois pontos
  function cano(a, b, r, mat, lados = 14) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), c = d.length();
    por(new THREE.CylinderGeometry(r, r, c, lados), mat, new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)));
  }
  const bola = (p, r, mat) => por(new THREE.SphereGeometry(r, 14, 10), mat, matriz(...p));
  function fecharLotes() {
    for (const [mat, geos] of lotes) {
      const m = new THREE.Mesh(mergeGeometries(geos), mat); geos.forEach(g => g.dispose());
      m.castShadow = m.receiveShadow = !mat.isMeshBasicMaterial && !mat.userData.semSombra; if (mat === Q.fachada) mat.shadowSide = THREE.DoubleSide; fora.add(m);  // a fachada é uma parede sem espessura: segura a luz dos dois lados
    }
    lotes.clear();
  }

  // ---------- letreiros ----------
  // texto deitado ou em pé (um caractere embaixo do outro)
  function letreiro(linhas, { w = 512, h = 160, fundo = "#f4efe2", cor = "#1a1a1a", emPe = false, fonte = FONTE, borda = null } = {}) {
    return textura(tela(w, h, g => {
      g.fillStyle = fundo; g.fillRect(0, 0, w, h);
      if (borda) { g.strokeStyle = borda; g.lineWidth = Math.min(w, h) * .05; g.strokeRect(g.lineWidth, g.lineWidth, w - 2 * g.lineWidth, h - 2 * g.lineWidth); }
      g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle";
      if (emPe) {
        const letras = [...linhas], passo = h * .92 / letras.length, tam = Math.min(w * .76, passo * .95); g.font = `900 ${tam}px ${fonte}`;
        letras.forEach((l, i) => { g.save(); g.translate(w / 2, h * .04 + passo * (i + .5)); if (l === "ー") g.rotate(Math.PI / 2); g.fillText(l, 0, 0, w * .9); g.restore(); });
      } else {
        const soma = linhas.reduce((s, l) => s + (l[1] || 1), 0); let y = h * .06;
        for (const [txt, esc = 1, c] of linhas) { const a = h * .88 * esc / soma; g.fillStyle = c || cor; g.font = `800 ${a * .78}px ${fonte}`; g.fillText(txt, w / 2, y + a / 2, w * .92); y += a; }
      }
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(0,0,0,.18)"); gr.addColorStop(.2, "rgba(0,0,0,0)"); gr.addColorStop(.85, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,.22)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }));
  }
  const aceso = (t, f = 1.25) => new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(f, f, f) });
  const impresso = (t) => liso(0xffffff, .75, 0, { map: t });
  function chapa(mat, w, h, x, y, z, ry = 0, rx = 0, rz = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz, "YXZ"); m.receiveShadow = true; fora.add(m); return m; }
  // halo de luz em volta de um letreiro
  const texHalo = textura(tela(128, 128, (g, w) => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.35, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, w, w); }));
  function halo(cor, w, h, x, y, z, forca = .35) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texHalo, color: cor, opacity: forca, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.scale.set(w, h, 1); s.position.set(x, y, z); fora.add(s); return s;
  }

  // ---------- escada ----------
  for (let i = 0; i < DEGRAUS; i++) {
    const z = ZE + i * PISO, y = (i + 1) * ESPELHO, fim = i === DEGRAUS - 1 ? ZF : z + PISO + .02;
    bloco(X0, X1, y - ESPELHO - .02, y - .03, z + .018, z + .06, Q.espelho);
    bloco(X0, X1, y - .035, y, z, fim, Q.degrau);                                     // piso com a quina saindo 2 cm
    bloco(X0 + .1, X1 - .1, y - .001, y + .004, z + .022, z + .062, Q.latao);         // antiderrapante de latão com borracha
    for (const d of [.029, .041, .053]) bloco(X0 + .11, X1 - .11, y, y + .0055, z + d - .0035, z + d + .0035, Q.borracha);
  }
  bloco(X0, XPAT, -.05, 0, -.05, ZE + .1, Q.degrau);                                   // patamar
  bloco(vao.x0 - .02, vao.x1 + .02, .001, .006, ZL - .06, ZL + .03, Q.inox);          // soleira
  bloco(vao.x0 + .02, vao.x1 - .02, 0, .014, .2, .78, Q.borracha);                    // capacho
  for (let x = vao.x0 + .06; x < vao.x1 - .03; x += .035) bloco(x, x + .014, .012, .019, .22, .76, Q.ferro);

  // paredes: barra de azulejo que acompanha os degraus, moldura e reboco até o teto
  const BARRA = 1.12;
  function paredeLado(x, dir, zs) {
    for (let i = 0; i + 1 < zs.length; i++) {
      const a = zs[i], b = zs[i + 1];
      const faixa = (fa, fb, mat) => { const p = [[x, fa(a), a], [x, fa(b), b], [x, fb(b), b], [x, fb(a), a]]; quad(...(dir < 0 ? p : [p[1], p[0], p[3], p[2]]), mat); };
      faixa(z => chao(z) - .25, z => chao(z) + BARRA, Q.azulejo); faixa(z => chao(z) + BARRA, teto, Q.reboco);
      const dy = chao(b) - chao(a), c = Math.hypot(b - a, dy);
      por(geoCaixa, Q.madeira, matriz(x + dir * .012, chao(a) + dy / 2 + BARRA, (a + b) / 2, -Math.atan2(dy, b - a), 0, 0, .026, .055, c + .004));
    }
  }
  const zr = ZE - PISO;
  paredeLado(X0, 1, [ZL, .9, zr, ZT, ZF]);
  paredeLado(X1, -1, [ZE, ZT, ZF]);
  paredeLado(XPAT, -1, [ZL, .9, zr, ZE]);
  // parede do fundo do patamar (ao lado da escada) e fachada da loja
  const frente = (x0, x1, y0, y1, z, dir, mat) => dir > 0 ? quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], mat) : quad([x1, y0, z], [x0, y0, z], [x0, y1, z], [x1, y1, z], mat);
  frente(X1, XPAT, 0, BARRA, ZE, -1, Q.azulejo); frente(X1, XPAT, BARRA, teto(ZE), ZE, -1, Q.reboco);
  bloco(X1, XPAT, BARRA - .027, BARRA + .027, ZE - .025, ZE, Q.madeira);
  bloco(X1 - .012, X1 + .03, 0, teto(ZE), ZE - .012, ZE + .03, Q.inox);               // cantoneira
  for (const [a, b] of [[X0, vao.x0], [vao.x1, XPAT]]) { frente(a, b, 0, BARRA, ZL, 1, Q.azulejo); frente(a, b, BARRA, vao.alto, ZL, 1, Q.reboco); bloco(a, b, BARRA - .027, BARRA + .027, ZL, ZL + .025, Q.madeira); }
  frente(X0, XPAT, vao.alto, teto(ZL), ZL, 1, Q.reboco);
  for (const x of [vao.x0 - .03, vao.x1 + .03]) bloco(x - .035, x + .035, 0, vao.alto + .07, ZL - .02, ZL + .03, Q.inox);
  bloco(vao.x0 - .065, vao.x1 + .065, vao.alto, vao.alto + .07, ZL - .02, ZL + .03, Q.inox);
  // teto
  const tetoQ = (x0, x1, a, b) => quad([x0, teto(a), a], [x1, teto(a), a], [x1, teto(b), b], [x0, teto(b), b], Q.teto);
  tetoQ(X0, XPAT, ZL, .9); tetoQ(X0, XPAT, .9, ZE); tetoQ(X0, X1, ZE, ZF);
  for (const z of [2.35, 3.95]) bloco(X0, X1, teto(z) - .1, teto(z) + .1, z - .1, z + .1, Q.teto);  // vigas

  // corrimãos: inox à direita, madeira gasta à esquerda
  function corrimao(x, dir, mat, r) {
    const y = (z) => chao(z) + .84, xc = x + dir * .075, a = zr - .22, b = ZT + .12;
    cano([xc, y(zr), a], [xc, y(zr), zr], r, mat); cano([xc, y(zr), zr], [xc, y(ZT), ZT], r, mat); cano([xc, y(ZT), ZT], [xc, y(ZT), b], r, mat);
    for (const p of [[xc, y(zr), zr], [xc, y(ZT), ZT]]) bola(p, r, mat);
    cano([xc, y(zr), a], [x, y(zr), a], r, mat); bola([xc, y(zr), a], r, mat); cano([xc, y(ZT), b], [x, y(ZT), b], r, mat); bola([xc, y(ZT), b], r, mat);
    for (let z = zr + .3; z < ZT; z += .82) { cano([xc, y(z) - r, z], [xc, y(z) - .07, z], .007, Q.inox, 8); cano([xc, y(z) - .07, z], [x, y(z) - .07, z], .007, Q.inox, 8); por(new THREE.CylinderGeometry(.028, .028, .006, 18), Q.inox, matriz(x + dir * .004, y(z) - .07, z, 0, 0, Math.PI / 2)); }
  }
  corrimao(X0, 1, Q.corrimao, .021);
  { // o da direita começa depois da quina do patamar
    const y = (z) => chao(z) + .84, xc = X1 - .075, a = ZE + .06, b = ZT + .12;
    cano([xc, y(a), a], [xc, y(ZT), ZT], .019, Q.inox); cano([xc, y(ZT), ZT], [xc, y(ZT), b], .019, Q.inox); cano([xc, y(a), a], [X1, y(a), a], .019, Q.inox); cano([xc, y(ZT), b], [X1, y(ZT), b], .019, Q.inox);
    for (const p of [[xc, y(a), a], [xc, y(ZT), ZT], [xc, y(ZT), b]]) bola(p, .019, Q.inox);
    for (let z = ZE + .4; z < ZT; z += .82) { cano([xc, y(z) - .019, z], [xc, y(z) - .07, z], .007, Q.inox, 8); cano([xc, y(z) - .07, z], [X1, y(z) - .07, z], .007, Q.inox, 8); }
  }

  // canos e conduítes à vista, luminárias de tubo
  const aoLongo = (x, folga, r, mat) => { const p = [ZL, .9, ZF - .02].map(z => [x, teto(z) - folga, z]); cano(p[0], p[1], r, mat); cano(p[1], p[2], r, mat); bola(p[1], r, mat); };
  aoLongo(X0 + .07, .07, .038, Q.tubo); aoLongo(X0 + .16, .035, .012, Q.ferro); aoLongo(X0 + .195, .035, .012, Q.ferro);
  for (let z = .4; z < ZF; z += .75) bloco(X0, X0 + .22, teto(z) - .012, teto(z), z - .012, z + .012, Q.ferro);
  cano([XPAT - .08, 0, ZL + .09], [XPAT - .08, teto(ZL), ZL + .09], .05, Q.tubo); // descida de água
  for (const y of [.5, 1.7]) cano([XPAT - .08, y, ZL + .09], [XPAT - .08, y + .05, ZL + .09], .057, Q.tubo);
  function calha(x, z, inclina, mat = Q.luz) {
    const b = matriz(x, teto(z) - .03, z, inclina ? -Math.atan((VERGA - 2.5) / (ZF - .9)) : 0);
    bloco(-.055, .055, -.02, .03, -.33, .33, Q.branco, b);
    por(new THREE.CylinderGeometry(.014, .014, .58, 12), mat, b.clone().multiply(matriz(0, -.045, 0, Math.PI / 2)));
    for (const s of [-.3, .3]) bloco(-.02, .02, -.065, -.02, s - .012, s + .012, Q.branco, b);
  }
  calha(.1, .62, false); calha(.1, 3.15, true);
  const luzPisca = new THREE.MeshBasicMaterial({ color: Q.luz.color.clone() }); calha(.1, 4.6, true, luzPisca); // esta falha de vez em quando

  // ---------- o que tem no patamar ----------
  const nomeLoja = letreiro([["カメラ森", 1.5], ["KAMERA MORI · 中古カメラ", .55]], { w: 1024, h: 256, fundo: "#f5d21a", cor: "#15120c" });
  { const x = (vao.x0 + vao.x1) / 2; bloco(x - .56, x + .56, 2.15, 2.44, ZL, ZL + .1, Q.preto); chapa(aceso(nomeLoja, 1.15), 1.08, .26, x, 2.295, ZL + .102); }
  // caixas de correio do prédio, na parede ao lado da escada
  for (let l = 0; l < 3; l++) for (let c = 0; c < 2; c++) {
    const x = X1 + .1 + c * .31, y = 1.24 + l * .19;
    bloco(x, x + .3, y, y + .18, ZE - .15, ZE, Q.inox); bloco(x + .03, x + .27, y + .125, y + .145, ZE - .153, ZE - .149, Q.preto); bloco(x + .25, x + .265, y + .05, y + .075, ZE - .16, ZE - .15, Q.ferro);
    chapa(impresso(letreiro([[["101", "102", "201", "202", "301", "B1 カメラ森"][l * 2 + c]]], { w: 128, h: 40 })), .1, .03, x + .08, y + .06, ZE - .1512, Math.PI);
  }
  // porta-guarda-chuvas
  { const cx = 1.45, cz = 1.22, cores = [Q.azul, Q.preto, Q.vermelho];
    for (const y of [.02, .26, .48]) for (const [a, b] of [[[-.17, -.11], [.17, -.11]], [[.17, -.11], [.17, .11]], [[.17, .11], [-.17, .11]], [[-.17, .11], [-.17, -.11]]]) cano([cx + a[0], y, cz + a[1]], [cx + b[0], y, cz + b[1]], .008, Q.ferro, 8);
    for (const sx of [-.17, .17]) for (const sz of [-.11, .11]) cano([cx + sx, 0, cz + sz], [cx + sx, .48, cz + sz], .009, Q.ferro, 8);
    cores.forEach((m, i) => { const x = cx - .1 + i * .1, t = .03 * (i - 1); por(new THREE.CylinderGeometry(.034, .012, .56, 9), m, matriz(x, .36, cz, t, 0, t)); cano([x, .62, cz], [x - t, .8, cz + t], .006, Q.inox, 8); por(new THREE.TorusGeometry(.032, .009, 8, 16, Math.PI), Q.madeira, matriz(x - t + .032, .8, cz + t)); });
    obstaculos.push([cx - .2, cx + .2, cz - .14, cz + .14]); }
  // extintor com a plaquinha
  { const x = XPAT - .14, z = .42; por(new THREE.CylinderGeometry(.065, .065, .4, 24), Q.vermelho, matriz(x, .24, z)); por(new THREE.SphereGeometry(.065, 24, 12, 0, 6.3, 0, 1.57), Q.vermelho, matriz(x, .44, z)); cano([x, .48, z], [x, .56, z], .016, Q.latao); bloco(x - .012, x + .012, .55, .575, z - .08, z + .05, Q.preto); cano([x, .53, z + .02], [x + .07, .25, z + .05], .009, Q.preto, 8);
    chapa(impresso(letreiro([["消火器"]], { w: 128, h: 256, fundo: "#c3261c", cor: "#fff" })), .1, .2, XPAT - .004, 1.0, z, -Math.PI / 2); obstaculos.push([x - .08, XPAT, z - .08, z + .08]); }
  // relógios de luz
  for (const z of [.72, .98]) { bloco(XPAT - .1, XPAT, 1.5, 1.78, z - .09, z + .09, Q.tubo); por(new THREE.CylinderGeometry(.062, .062, .04, 24), Q.inox, matriz(XPAT - .11, 1.66, z, 0, 0, Math.PI / 2)); cano([XPAT - .04, 1.78, z], [XPAT - .04, teto(z), z], .012, Q.ferro, 8); }
  // cartazes, com os cantos um pouco tortos
  const cartaz = (linhas, o) => impresso(letreiro(linhas, { w: 360, h: 512, ...o }));
  const poster = (mat, w, h, lado, z, y, t = 0) => chapa(mat, w, h, lado < 0 ? X0 + .004 : X1 - .004, chao(z) + y, z, lado < 0 ? Math.PI / 2 : -Math.PI / 2, 0, t);
  poster(cartaz([["中古", 1.3], ["カメラ", 1.3], ["高価買取", .8, "#fff6a8"], ["地下1階", .7]], { fundo: "#b3221a", cor: "#fff" }), .36, .51, -1, 1.05, 1.52, .01);
  poster(cartaz([["写真展", 1.2], ["路地の光", .7], ["十二月", .5], ["入場無料", .4]], { fundo: "#23303a", cor: "#e8dfc8", fonte: MINCHO }), .34, .48, -1, 2.0, 1.6, -.015);
  poster(cartaz([["フィルム", .9], ["現像", 1.5], ["承ります", .7]], { fundo: "#1f6b4a", cor: "#fdf6dc" }), .34, .48, -1, 2.85, 1.6, .02);
  poster(cartaz([["ジャンク市", 1], ["毎週土曜", .6], ["¥500〜", 1.2, "#c3261c"]], { fundo: "#f2d23c" }), .34, .48, 1, 2.3, 1.62, .012);
  poster(cartaz([["足元注意", 1], ["手すりを", .6], ["ご利用ください", .5]], { fundo: "#f6f1df", cor: "#1b3f8f", borda: "#1b3f8f" }), .26, .37, 1, 4.3, 1.55);
  chapa(impresso(letreiro([["B1F"]], { w: 256, h: 160, fundo: "#e4e0d2", cor: "#2a2a2a" })), .24, .15, X0 + .004, 1.6, .45, Math.PI / 2);

  // ---------- entrada na rua ----------
  // fachada do próprio prédio, com a moldura de granito em volta da escada
  frente(-4.6, OF.x0, H, H + 11, ZF, 1, Q.fachada); frente(OF.x1, X0, H, H + 11, ZF, 1, Q.fachada); frente(OF.x0, OF.x1, H + 2.5, H + 11, ZF, 1, Q.fachada); frente(X1, 4.6, H, H + 11, ZF, 1, Q.fachada); frente(X0, X1, VERGA, H + 11, ZF, 1, Q.fachada);
  for (const [a, b] of [[X0 - .16, X0], [X1, X1 + .16]]) bloco(a, b, H, VERGA + .16, ZF - .01, ZF + .05, Q.granito);
  bloco(X0 - .16, X1 + .16, VERGA, VERGA + .16, ZF - .01, ZF + .05, Q.granito);
  bloco(X0 - .3, X1 + .3, VERGA + .2, VERGA + .72, ZF, ZF + .2, Q.preto);
  chapa(aceso(letreiro([["カメラ森", 1.3], ["中古カメラ・レンズ 地下1階", .6]], { w: 1024, h: 256, fundo: "#f5d21a", cor: "#15120c" }), 1.2), 2.17, .46, (X0 + X1) / 2, VERGA + .46, ZF + .203);
  // quadro dos inquilinos, na parede da escada perto da rua
  { const z = 4.55, y = chao(z) + 1.62; bloco(X0, X0 + .05, y - .36, y + .36, z - .25, z + .25, Q.preto);
    chapa(aceso(letreiro([["4F  麻雀 東風"], ["3F  山根税理士事務所"], ["2F  喫茶 ポプラ"], ["1F  田中カメラ修理"], ["B1  カメラ森", 1.15, "#c3261c"]], { w: 512, h: 736, fundo: "#f1ecdc" }), .85), .46, .68, X0 + .053, y, z, Math.PI / 2); }
  // placa luminosa de pé na calçada
  { const x = -1.35, z = 6.0; bloco(x - .24, x + .24, H + .1, H + 1.35, z - .1, z + .1, Q.preto); for (const s of [-.2, .2]) for (const d of [-.09, .09]) por(new THREE.CylinderGeometry(.035, .035, .03, 14), Q.borracha, matriz(x + s, H + .045, z + d, 0, 0, Math.PI / 2)); bloco(x - .22, x + .22, H + .06, H + .11, z - .16, z + .16, Q.ferro);
    const t = aceso(letreiro([["中古カメラ", .75], ["カメラ森", 1.15, "#c3261c"], ["買取・販売", .6], ["B1F ↓", 1]], { w: 384, h: 1000, fundo: "#fbf6e6" }), 1.15);
    chapa(t, .44, 1.2, x, H + .725, z + .102); chapa(t, .44, 1.2, x, H + .725, z - .102, Math.PI); halo(0xffe9b0, 1.6, 2.4, x, H + .75, z, .13); obstaculos.push([x - .25, x + .25, z - .16, z + .16]); }
  // máquinas de bebida
  function maquina(x, cor, nome) {
    const z0 = ZF + .03, z1 = z0 + .68, w = .98, y0 = H + .06, y1 = H + 1.86; const corpo = liso(cor, .35);
    bloco(x, x + w, y0, y1, z0, z1, corpo); bloco(x + .05, x + w - .05, H, y0, z0 + .04, z1 - .06, Q.preto);
    const t = textura(tela(512, 512, (g, W, A) => {
      g.fillStyle = "#f7fbff"; g.fillRect(0, 0, W, A);
      for (let l = 0; l < 3; l++) for (let c = 0; c < 10; c++) { const px = 14 + c * 49, py = 26 + l * 160, hue = sorteia([0, 20, 45, 120, 200, 220, 280]), lata = l === 2;
        const gr = g.createLinearGradient(px, 0, px + 36, 0); const cc = (k) => `hsl(${hue},${lata ? 55 : 70}%,${k}%)`; gr.addColorStop(0, cc(28)); gr.addColorStop(.35, cc(62)); gr.addColorStop(1, cc(30));
        g.fillStyle = gr; g.beginPath(); if (lata) g.roundRect(px, py + 26, 36, 74, 5); else { g.roundRect(px, py + 22, 36, 80, 7); g.roundRect(px + 11, py + 4, 14, 22, 3); } g.fill();
        g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(px + 4, py + 52, 28, 20); g.fillStyle = "#222"; g.font = `bold 13px ${FONTE}`; g.fillText(sorteia(["茶", "水", "珈", "爽"]), px + 11, py + 67);
        g.fillStyle = "#dfe6ea"; g.fillRect(px - 4, py + 104, 44, 24); g.fillStyle = "#222"; g.font = "bold 12px sans-serif"; g.fillText(sorteia(["130", "150", "160"]), px + 6, py + 120); g.fillStyle = l === 2 ? "#e2362b" : "#2a7be0"; g.fillRect(px + 4, py + 130, 28, 9); }
    }));
    chapa(aceso(t, 1.3), .84, .82, x + w / 2, H + 1.33, z1 + .003);
    chapa(aceso(letreiro([[nome]], { w: 512, h: 72, fundo: "#ffffff", cor: "#1b3f8f" }), 1.1), .84, .1, x + w / 2, H + 1.8, z1 + .003);
    bloco(x + .12, x + w - .3, H + .22, H + .42, z1 - .01, z1 + .012, Q.preto); bloco(x + w - .22, x + w - .08, H + .5, H + .84, z1, z1 + .014, Q.inox); bloco(x + w - .19, x + w - .11, H + .72, H + .728, z1 + .012, z1 + .017, Q.preto);
    obstaculos.push([x, x + w, z0, z1]);
  }
  maquina(1.5, 0xd8dde0, "つめた〜い  あったか〜い"); maquina(2.52, 0xa81f1b, "森のお茶  DRINK");
  halo(0xdfeeff, 3.4, 2.6, 2.5, H + 1.3, ZF + .8, .12);
  // a oficina do Tanaka-san: vitrine funda com luz quente, porta de correr de madeira, noren e letreiro
  { const { x0, x1, janela: [j0, j1], porta: [p0, p1], alto } = OF, z0 = ZF - .55, zv = ZF - .04, mad = liso(0x5b3b24, .55), clara = liso(0x9a6b3f, .5), xp = (p0 + p1) / 2, xj = (j0 + j1) / 2;
    bloco(x0, x1, H, H + .02, z0, ZF + .1, Q.granito); bloco(x0, x1, H + 2.42, H + 2.5, z0, ZF, mad); bloco(x0, x1, H, H + 2.5, z0 - .03, z0, liso(0xe2c793, .9));   // piso, teto e fundo
    for (const [a, b] of [[x0, j0], [j1, p0], [p1, x1]]) bloco(a, b, H, H + 2.5, ZF - .1, ZF + .03, mad);                                                          // colunas
    bloco(x0, x1, H + alto, H + 2.5, ZF - .1, ZF + .03, mad); bloco(j0, j1, H, H + .62, ZF - .1, ZF + .02, Q.fachada2); bloco(j0 - .02, j1 + .02, H + .62, H + .66, z0, ZF + .06, clara); bloco(p0 - .06, p0 - .03, H, H + alto, z0, ZF - .1, mad);
    bloco(xj - .012, xj + .012, H + .66, H + alto, zv - .015, zv + .015, clara); bloco(j0, j1, H + 1.72, H + 1.745, zv - .015, zv + .015, clara);
    bloco(j0 + .03, j1 - .03, H + 1.18, H + 1.2, z0, z0 + .22, clara); bloco(j0 + .1, j1 - .1, H + 2.38, H + 2.41, z0 + .2, z0 + .26, Q.luzQuente);
    // câmeras consertadas, em dois andares
    [["slr", 1], ["tlr", 1], ["rf", 1], ["medio", 0]].forEach(([f, v], i) => { const m = miniatura(f, !!v); m.position.set(j0 + .16 + i * .26, H + .66, ZF - .24); m.rotation.y = (i - 1.5) * .15; fora.add(m); });
    [["rf", 1], ["lente", 0], ["compacta", 0], ["slr", 0]].forEach(([f, v], i) => { const m = miniatura(f, !!v); m.position.set(j0 + .16 + i * .26, H + 1.2, z0 + .11); m.rotation.y = (1.5 - i) * .12; fora.add(m); });
    chapa(liso(0x9fb6c8, .05, .3, { transparent: true, opacity: .14, depthWrite: false }), j1 - j0, alto - .66, xj, H + (alto + .66) / 2, zv);
    // porta: moldura, ripas e vidro leitoso aceso por dentro
    for (const x of [p0 + .035, p1 - .035]) bloco(x - .035, x + .035, H + .02, H + alto, zv - .02, zv + .02, clara); for (const [y, h] of [[.02, .42], [1.0, .05], [alto - .08, .08]]) bloco(p0, p1, H + y, H + y + h, zv - .018, zv + .018, clara);
    for (const x of [xp - .12, xp + .12]) bloco(x - .007, x + .007, H + .44, H + alto - .08, zv - .012, zv + .012, clara);
    chapa(aceso(textura(tela(128, 256, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#ffe2a6"); d.addColorStop(1, "#c98f4e"); g.fillStyle = d; g.fillRect(0, 0, w, h); })), .95), p1 - p0 - .1, alto - .5, xp, H + .42 + (alto - .5) / 2, zv - .005);
    bloco(p1 - .06, p1 - .03, H + .95, H + 1.2, zv + .02, zv + .035, Q.preto);
    cano([p0 - .03, H + 2.06, ZF + .07], [p1 + .03, H + 2.06, ZF + .07], .011, clara, 8);
    ["修", "理", "屋"].forEach((l, i) => { const w = (p1 - p0) / 3; const n = chapa(impresso(letreiro([[l]], { w: 200, h: 340, fundo: "#27476b", cor: "#f3ead2" })), w - .015, .4, p0 + w * (i + .5), H + 1.85, ZF + .075, 0, .03 * (i - 1)); n.material.side = THREE.DoubleSide; });
    chapa(impresso(letreiro([["営業中", 1.2], ["ABERTO", .7]], { w: 256, h: 140, fundo: "#f6f1df", cor: "#b3221a", borda: "#b3221a" })), .24, .13, xp, H + 1.3, zv + .021);
    // letreiro grande, placa saindo da parede e um quadro com os preços
    bloco(x0, x1, H + 2.54, H + 3.02, ZF, ZF + .16, mad); chapa(aceso(letreiro([["田中カメラ修理", 1.3], ["ASSISTÊNCIA TÉCNICA", .7]], { w: 1024, h: 232, fundo: "#f3ead2", cor: "#1e3c5c" }), 1.1), x1 - x0 - .08, .42, (x0 + x1) / 2, H + 2.78, ZF + .163);
    { const x = x1 + .16, y = H + 2.7, t = aceso(letreiro("修理", { w: 200, h: 400, emPe: true, fundo: "#27476b", cor: "#fff3cf" }), 1.2); bloco(x - .05, x + .05, y - .02, y + .72, ZF + .1, ZF + .48, Q.preto); cano([x, y + .35, ZF], [x, y + .35, ZF + .1], .02, Q.ferro, 8); chapa(t, .35, .7, x - .052, y + .35, ZF + .29, -Math.PI / 2); chapa(t, .35, .7, x + .052, y + .35, ZF + .29, Math.PI / 2); }
    halo(0xffd9a0, 3, 2.4, (x0 + x1) / 2, H + 1.5, ZF + .25, .1); }

  // ---------- rua ----------
  bloco(X0 - 6, X1 + 6, H - .3, H, ZF, ZMEIO - .15, Q.calcada); bloco(-42, X0 - 6, H - .3, H, ZF, ZMEIO - .15, Q.calcada); bloco(X1 + 6, 42, H - .3, H, ZF, ZMEIO - .15, Q.calcada);
  bloco(-42, 42, H - .3, H + .01, ZMEIO - .15, ZMEIO, Q.concreto); bloco(-42, 42, H - .3, H, ZLA, ZP + .2, Q.calcada); bloco(-42, 42, H - .3, H + .01, ZLA - .15, ZLA, Q.concreto);
  bloco(-42, 42, H - .4, H - .12, ZMEIO, ZLA - .15, Q.asfalto);
  for (const z of [ZMEIO + .35, ZLA - .5]) bloco(-42, 42, H - .12, H - .117, z - .07, z + .07, Q.faixa);
  for (let z = ZMEIO + .6; z < ZLA - .7; z += .9) bloco(4.6, 7.4, H - .12, H - .117, z, z + .45, Q.faixa);  // faixa de pedestres
  // grade de proteção no meio-fio
  for (const [a, b] of [[-9, -4.2], [-3.8, -1.2], [1.4, 4]]) { for (let x = a; x <= b + .01; x += (b - a) / Math.round((b - a) / 1.3)) cano([x, H, ZMEIO - .22], [x, H + .8, ZMEIO - .22], .026, Q.branco); for (const y of [.38, .78]) cano([a, H + y, ZMEIO - .22], [b, H + y, ZMEIO - .22], .02, Q.branco); }
  // postes de concreto com fios, transformador e luminária
  const postes = [-15, -4.1, 8.6, 21], zPoste = ZMEIO - .45, alto = H + 8.6;
  postes.forEach((x, i) => {
    por(new THREE.CylinderGeometry(.11, .17, 8.9, 18), Q.poste, matriz(x, H + 4.4, zPoste));
    for (const y of [7.4, 8.1]) { bloco(x - .8, x + .8, H + y, H + y + .07, zPoste - .04, zPoste + .04, Q.ferro); for (const d of [-.7, -.3, .3, .7]) por(new THREE.CylinderGeometry(.035, .045, .13, 10), Q.branco, matriz(x + d, H + y + .13, zPoste)); }
    por(new THREE.CylinderGeometry(.24, .24, .75, 22), Q.poste, matriz(x + .42, H + 6.55, zPoste)); 
    cano([x, H + 5.3, zPoste], [x, H + 5.6, zPoste + 1.5], .03, Q.ferro); bloco(x - .1, x + .1, H + 5.52, H + 5.62, zPoste + 1.3, zPoste + 1.85, Q.ferro); bloco(x - .075, x + .075, H + 5.5, H + 5.52, zPoste + 1.33, zPoste + 1.82, Q.luzQuente);
    halo(0xffd9a0, 1.8, 1.8, x, H + 5.45, zPoste + 1.6, .4);
    chapa(impresso(letreiro("質高価買取", { w: 120, h: 480, emPe: true, fundo: "#f6f1df", cor: "#1b3f8f" })), .22, .9, x, H + 2.2, zPoste - .172, Math.PI);
    if (i) for (const [y, d] of [[7.6, -.7], [7.6, -.3], [7.6, .7], [8.3, -.3], [8.3, .3], [6.1, 0], [5.95, .05]]) fio([postes[i - 1] + d, H + y, zPoste], [x + d, H + y, zPoste], .35);
  });
  function fio(a, b, barriga, r = .011) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - barriga * 2, (a[2] + b[2]) / 2]; por(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3(...m), new THREE.Vector3(...b)), 14, r, 5), Q.preto); }
  for (const [px, x, y] of [[-4.1, -6, 6.2], [-4.1, -.8, 6.8], [-4.1, 2.6, 6], [8.6, 5.2, 6.4], [8.6, 11, 6.1]]) fio([px, H + 7.6, zPoste], [x, H + y, ZP - .05], .3);
  obstaculos.push([-4.3, -3.9, zPoste - .2, zPoste + .2]);

  // ---------- prédios ----------
  // vidros das janelas: algumas acesas, outras só refletindo a rua
  const janela = (f, brilho) => { const t = textura(tela(256, 256, f)); const m = liso(0xffffff, .12, 0, { map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: brilho }); m.userData.semSombra = true; return m; };
  const cortina = (g, w, h, cor, abre) => { for (let x = 0; x < w; x += 9) { if (x > w * abre && x < w * (1 - abre)) continue; g.fillStyle = cor(rnd(0, 1)); g.fillRect(x, 0, 9.5, h); } };
  const interior = (cor0, cor1) => (g, w, h) => { const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, cor0); r.addColorStop(1, cor1); g.fillStyle = r; g.fillRect(0, 0, w, h); };
  const quente = interior("#ffd58c", "#a8662a"), frio = interior("#eaf6f0", "#7f9a94"), noite = interior("#26304a", "#0d111b");
  const JAN = {
    acesas: [
      janela((g, w, h) => { quente(g, w, h); g.fillStyle = "rgba(70,36,14,.75)"; g.fillRect(150, 120, 60, 136); g.fillRect(20, 190, 110, 66); g.fillStyle = "#fff3cf"; g.beginPath(); g.arc(96, 58, 20, 0, 7); g.fill(); cortina(g, w, h, k => `hsl(32,45%,${50 + k * 22}%)`, .16); }, 1),
      janela((g, w, h) => { quente(g, w, h); cortina(g, w, h, k => `hsl(38,60%,${58 + k * 20}%)`, .5); }, .85),
      janela((g, w, h) => { frio(g, w, h); g.fillStyle = "#fff"; for (const y of [22, 60]) g.fillRect(30, y, 196, 9); g.fillStyle = "rgba(40,55,60,.8)"; g.fillRect(0, 176, w, 80); for (let x = 10; x < w; x += 62) g.fillRect(x, 140, 44, 40); }, .95),
      janela((g, w, h) => { frio(g, w, h); for (let y = 0; y < h * .75; y += 8) { g.fillStyle = `rgba(70,84,84,${rnd(.4, .6)})`; g.fillRect(0, y, w, 4); } }, .75),
    ],
    apagadas: [
      janela((g, w, h) => { noite(g, w, h); g.fillStyle = "rgba(150,170,220,.12)"; g.beginPath(); g.moveTo(40, 0); g.lineTo(120, 0); g.lineTo(40, h); g.lineTo(0, h); g.lineTo(0, 90); g.fill(); }, .22),
      janela((g, w, h) => { noite(g, w, h); cortina(g, w, h, k => `hsl(220,12%,${16 + k * 10}%)`, .3); }, .22),
    ],
  };
  const geoPlano = new THREE.PlaneGeometry(1, 1);
  // vitrines do térreo
  const loja = (nome, fundo, corNome, dentro) => aceso(textura(tela(1024, 512, (g, w, h) => {
    g.fillStyle = "#1a1613"; g.fillRect(0, 0, w, h); g.fillStyle = fundo; g.fillRect(0, 0, w, 118); g.fillStyle = corNome; g.font = `900 84px ${FONTE}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(nome, w / 2, 62, w * .9);
    g.save(); g.translate(0, 130); dentro(g, w, h - 130); g.restore();
    g.fillStyle = "#2b2623"; for (let x = 0; x <= w; x += w / 4) g.fillRect(x - 6, 118, 12, h); g.fillRect(0, 118, w, 12);
  })), 1.05);
  const noren = (cor, letras) => (g, w, h) => { quente(g, w, h); g.fillStyle = "rgba(60,28,10,.7)"; g.fillRect(0, h * .72, w, h); for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(60 + i * 112, h * .62, 26, 0, 7); g.fill(); g.fillRect(28 + i * 112, h * .68, 64, 90); }
    const n = letras.length, L = w * .5 / n; for (let i = 0; i < n; i++) { g.fillStyle = cor; g.fillRect(w * .25 + i * L + 3, 8, L - 6, 150); g.fillStyle = "#fff8e6"; g.font = `900 78px ${MINCHO}`; g.textAlign = "center"; g.fillText(letras[i], w * .25 + (i + .5) * L, 88); } };
  const mercado = (g, w, h) => { // gôndolas ao fundo, um pouco desfocadas, e cartazes no vidro
    const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, "#f4fbf8"); r.addColorStop(.3, "#d9e6e2"); r.addColorStop(1, "#8d9a97"); g.fillStyle = r; g.fillRect(0, 0, w, h);
    g.filter = "blur(1.4px)"; g.fillStyle = "#fff"; for (let i = 0; i < 6; i++) for (const [y, l] of [[14, 130], [34, 90], [48, 60]]) g.fillRect(i * 180 + (130 - l) / 2, y, l, 7);
    for (let i = 0; i < 5; i++) { const x0 = i * 208 + 14, base = rnd(0, 360); g.fillStyle = "#56605f"; g.fillRect(x0, 84, 176, h); for (let l = 0; l < 6; l++) { const y = 92 + l * 50; g.fillStyle = "#e9efed"; g.fillRect(x0 + 5, y, 166, 42); for (let x = x0 + 8; x < x0 + 160;) { const n = 2 + acaso() * 4 | 0, lw = rnd(8, 15), a = rnd(20, 36), c = `hsl(${base + rnd(-50, 50)},${rnd(20, 55)}%,${rnd(35, 68)}%)`; for (let k = 0; k < n && x < x0 + 160; k++, x += lw + 1) { g.fillStyle = c; g.fillRect(x, y + 41 - a, lw, a); } } } }
    g.filter = "none"; for (const [x, c] of [[60, "#c3261c"], [w - 200, "#1b5fae"]]) { g.fillStyle = "#fffdf4"; g.fillRect(x, 110, 120, 160); g.fillStyle = c; g.fillRect(x, 110, 120, 46); g.fillStyle = "#fff"; g.font = `900 34px ${FONTE}`; g.textAlign = "center"; g.fillText("特価", x + 60, 146); g.fillStyle = c; g.font = "900 56px sans-serif"; g.fillText("¥98", x + 60, 236); } };
  const enrolada = (g, w, h) => { for (let y = 0; y < h; y += 14) { g.fillStyle = y / 14 % 2 ? "#4a4d50" : "#3b3e41"; g.fillRect(0, y, w, 14); } };
  const TERREO = [
    loja("ラーメン 一番星", "#c3261c", "#fff3c4", noren("#a51c16", "らーめん")), loja("ミドリマート 24H", "#eafff0", "#0f8a4a", mercado), loja("居酒屋 とりまる", "#2a1a10", "#ffcf6a", noren("#1c2f55", "とりまる")),
    loja("ことり薬局", "#ffffff", "#d23a6b", mercado), loja("古書 すずかけ", "#3a2a1c", "#f0dfb4", (g, w, h) => { quente(g, w, h); for (let l = 0; l < 5; l++) for (let x = 0; x < w; x += 13) { g.fillStyle = `hsl(${rnd(10, 60)},${rnd(20, 50)}%,${rnd(22, 55)}%)`; g.fillRect(x, 10 + l * 74, 12, 62); } }), loja("クリーニング 白鳩", "#7d93a5", "#e8eef2", enrolada),
  ];
  // base: um prédio local com a frente em z = 0, olhando para +z, e o chão em y = 0
  function predio(base, w, andares, mat, terreo, letras) {
    const pe = 3.1, t0 = 3.4, topo = t0 + andares * pe, n = Math.max(2, Math.round(w / 2.1)), passo = w / n;
    bloco(-w / 2, w / 2, 0, topo, -7, 0, mat, base); bloco(-w / 2 - .04, w / 2 + .04, topo, topo + .5, -7, .06, Q.concreto, base);
    if (terreo) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w - .5, 2.75), terreo); m.applyMatrix4(base.clone().multiply(matriz(0, 1.42, .02))); fora.add(m); bloco(-w / 2 + .1, w / 2 - .1, 2.85, 2.95, 0, .55, Q.ferro, base); }
    for (let a = 0; a < andares; a++) {
      const y = t0 + a * pe; bloco(-w / 2, w / 2, y - .14, y, 0, .07, Q.concreto, base);
      for (let i = 0; i < n; i++) {
        const x = -w / 2 + (i + .5) * passo, jw = passo * .7, jh = 1.5, y0 = y + .85, vidro = acaso() < .58 ? sorteia(JAN.acesas) : sorteia(JAN.apagadas);
        por(geoPlano, vidro, base.clone().multiply(matriz(x, y0 + jh / 2, .012, 0, 0, 0, jw, jh, 1)));
        for (const s of [-1, 0, 1]) bloco(x + s * jw / 2 - .025, x + s * jw / 2 + .025, y0, y0 + jh, 0, .07, Q.caixilho, base);
        bloco(x - jw / 2 - .05, x + jw / 2 + .05, y0 - .07, y0, 0, .14, Q.concreto, base); bloco(x - jw / 2 - .03, x + jw / 2 + .03, y0 + jh, y0 + jh + .05, 0, .1, Q.caixilho, base);
        if (acaso() < .4) { bloco(x - .38, x + .38, y + .08, y + .66, .08, .38, Q.tubo, base); por(new THREE.CylinderGeometry(.21, .21, .02, 22), Q.ferro, base.clone().multiply(matriz(x - .08, y + .37, .385, Math.PI / 2))); bloco(x - .36, x + .36, y + .02, y + .08, .02, .4, Q.ferro, base); }
        else if (acaso() < .35) { for (let k = -4; k <= 4; k++) bloco(x + k * jw / 9 - .008, x + k * jw / 9 + .008, y0, y0 + .45, .12, .136, Q.caixilho, base); bloco(x - jw / 2, x + jw / 2, y0 + .44, y0 + .47, .11, .145, Q.caixilho, base); }
      }
    }
    cano3(base, [w / 2 - .12, 0, .07], [w / 2 - .12, topo, .07], .045, Q.tubo);
    // letreiros verticais saindo da fachada
    letras.forEach(([txt, fundo, cor, lado, y0, alt, brilho]) => {
      const x = lado * (w / 2 - .25), L = .72, m = aceso(letreiro(txt, { w: 160, h: Math.round(160 * alt / L), emPe: true, fundo, cor }), 1.25);
      bloco(x - .12, x + .12, y0 - .04, y0 + alt + .04, .18, .18 + L + .08, Q.preto, base); for (const y of [y0 + .3, y0 + alt - .3]) bloco(x - .03, x + .03, y - .03, y + .03, 0, .2, Q.ferro, base);
      for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(L, alt), m); p.applyMatrix4(base.clone().multiply(matriz(x + s * .123, y0 + alt / 2, .22 + L / 2, 0, s * Math.PI / 2))); fora.add(p); }
      const c = new THREE.Vector3(x, y0 + alt / 2, .6).applyMatrix4(base); halo(brilho, 3.2, alt * 1.7, c.x, c.y, c.z, .16);
    });
    return topo;
  }
  const _a = new THREE.Vector3(), _b = new THREE.Vector3();
  const cano3 = (base, a, b, r, mat) => { _a.set(...a).applyMatrix4(base); _b.set(...b).applyMatrix4(base); cano(_a.toArray(), _b.toArray(), r, mat); };
  // letreiros deitados de frente para a escada: são eles que aparecem lá em cima para quem está no patamar
  const deFrente = (linhas, o, w, h, x, y, brilho) => { bloco(x - w / 2 - .05, x + w / 2 + .05, H + y - .05, H + y + h + .05, ZP - .5, ZP, Q.preto); chapa(aceso(letreiro(linhas, { w: 768, h: Math.round(768 * h / w), ...o }), 1.3), w, h, x, H + y + h / 2, ZP - .505, Math.PI); halo(brilho, w * 1.7, h * 3, x, H + y + h / 2, ZP - .8, .2); };
  const la = (x) => matriz(x, H, ZP, 0, Math.PI), ca = (x) => matriz(x, H, ZF);
  predio(la(-21), 8, 4, Q.concreto, TERREO[5], [["歯科", "#ffffff", "#1b5fae", 1, 4.4, 2, 0xcfe4ff]]);
  predio(la(-12.6), 8.6, 5, Q.fachada, TERREO[2], [["居酒屋", "#c3261c", "#fff3c4", -1, 4.2, 3.4, 0xff5a40], ["ホテル山吹", "#2b1b52", "#ffd84a", 1, 5, 6.2, 0xb070ff]]);
  predio(la(-4.9), 6.6, 4, Q.fachada2, TERREO[4], [["カラオケ星", "#d61f6e", "#ffffff", -1, 4.2, 5.4, 0xff4f9a]]);
  predio(la(1.55), 6.1, 5, Q.concreto, TERREO[0], [["スナック夕凪", "#143a7a", "#8fe6ff", -1, 4.4, 5.6, 0x4fb0ff]]);
  predio(la(8.4), 7.4, 4, Q.fachada, TERREO[1], [["まんが喫茶", "#f2c81c", "#1a1a1a", -1, 4.3, 5, 0xffd040]]);
  predio(la(16.4), 8.4, 6, Q.fachada2, TERREO[3], [["薬", "#ffffff", "#d23a6b", 1, 4.2, 1.2, 0xffc0d8], ["麻雀", "#0f6b3c", "#ffffff", -1, 4.4, 2.6, 0x50e090]]);
  predio(la(25), 8.4, 5, Q.concreto, TERREO[5], []);
  deFrente([["ラーメン一番星", 1], ["深夜3時まで営業", .5]], { fundo: "#c3261c", cor: "#fff3c4" }, 3.2, .95, 1.1, 3.35, 0xff5a40);
  deFrente([["BAR ミモザ 2F"]], { fundo: "#1a1030", cor: "#ffb3e2", fonte: MINCHO }, 2.6, .55, -4.9, 6.4, 0xff70c8);
  for (const [x, w, n, m, t, l] of [[-8.6, 8, 4, Q.fachada2, TERREO[3], [["珈琲", "#4a2a16", "#ffe2a8", 1, 4.2, 2.2, 0xffb060]]], [-17, 8.6, 5, Q.concreto, TERREO[0], []], [8.4, 7.6, 5, Q.concreto, TERREO[2], [["本", "#1f6b45", "#ffffff", -1, 4.2, 1.1, 0x70e0a0]]], [16.8, 9, 4, Q.fachada, TERREO[1], []]]) predio(ca(x), w, n, m, t, l);
  // janelas do próprio prédio, acima da entrada
  for (let a = 0; a < 3; a++) for (const x of [-3, -1, 1, 3]) { const y = H + 3.9 + a * 2.9; por(geoPlano, acaso() < .5 ? JAN.acesas[2] : JAN.apagadas[1], matriz(x, y + .75, ZF + .012, 0, 0, 0, 1.5, 1.5, 1)); for (const s of [-.75, 0, .75]) bloco(x + s - .025, x + s + .025, y, y + 1.5, ZF, ZF + .07, Q.caixilho); bloco(x - .8, x + .8, y - .07, y, ZF, ZF + .14, Q.concreto); }

  // asfalto úmido: as vitrines e letreiros se alongam no chão, na direção de quem olha
  for (const [x, cor, w, f] of [[1.55, 0xff6a45, 5, .42], [-4.9, 0xffc070, 5.5, .3], [8.4, 0xcfe8ff, 6.5, .34], [-12.6, 0xffb060, 7, .26], [16.4, 0xe0ecff, 7, .3], [-7.6, 0xff4f9a, 1.6, .3], [4.5, 0x4fb0ff, 1.6, .4]]) {
    const m = new THREE.Mesh(geoPlano, new THREE.MeshBasicMaterial({ map: texHalo, color: cor, transparent: true, opacity: f, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.scale.set(w * 1.25, 7.5, 1); m.position.set(x, H - .113, ZLA - 1.9); fora.add(m);
  }

  // céu de cidade: nunca fica preto, e atrás dos prédios aparecem as torres com luzes vermelhas
  const ceu = new THREE.Mesh(new THREE.CylinderGeometry(48, 48, 46, 48, 1, true), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: textura(tela(4096, 1024, (g, w, h) => {
    const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, "#0a0f22"); r.addColorStop(.45, "#1b2346"); r.addColorStop(.72, "#4a3a5e"); r.addColorStop(.86, "#8a5a5c"); r.addColorStop(1, "#a87457"); g.fillStyle = r; g.fillRect(0, 0, w, h);
    for (const [tom, min, max] of [["#262a48", 420, 700], ["#161a31", 300, 560]]) for (let x = 0; x < w;) {
      const l = rnd(50, 150), a = rnd(min, max); g.fillStyle = tom; g.fillRect(x, h - a, l, a);
      for (let y = h - a + 12; y < h; y += 13) for (let k = x + 7; k < x + l - 8; k += 11) if (acaso() < .3) { g.fillStyle = sorteia(["#ffdf9c", "#fff2cc", "#cfe6ff", "#ffc878"]); g.globalAlpha = rnd(.25, .9); g.fillRect(k, y, 5, 6); g.globalAlpha = 1; }
      if (acaso() < .4) { g.fillStyle = "#ff3b30"; g.beginPath(); g.arc(x + l / 2, h - a - 4, 4, 0, 7); g.fill(); }
      x += l + rnd(-8, 26);
    }
  })) }));
  ceu.position.set(0, H + 20, 9.5); fora.add(ceu); fora.background = new THREE.Color(0x0a0f22);
  fecharLotes();

  // ---------- luzes (só desta cena) ----------
  const ponto = (cor, forca, x, y, z, alcance = 0, sombra = false) => {
    const l = new THREE.PointLight(cor, forca, alcance, 2); l.position.set(x, y, z);
    if (sombra) { l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -.003; l.shadow.normalBias = .01; l.shadow.camera.near = .08; l.shadow.camera.far = 30; }
    fora.add(l); return l;
  };
  fora.add(new THREE.HemisphereLight(0x8d9bd0, 0x776d62, .42));
  ponto(0xe9fff2, 1.5, .1, teto(.62) - .2, .62, 7, true);
  ponto(0xe9fff2, 1.6, .1, teto(3.15) - .22, 3.15, 9, true);
  ponto(0xff8a62, 42, .9, H + 4.2, ZP - 1.4, 0, true);         // letreiros do outro lado: entram pela boca da escada
  ponto(0x7f9dff, 18, -6, H + 6, ZP - 2.5, 26);
  ponto(0xe6f1ff, 4, 2.5, H + 1.4, ZF + 1.2, 5);                // máquinas de bebida
  ponto(0xffcf8c, 3.2, -3.2, H + 2.2, ZF - .2, 4); ponto(0xffd9a0, 2.4, -2.5, H + 2.3, ZF + .7, 4);      // a oficina do Tanaka-san
  const poste = new THREE.SpotLight(0xffd9a0, 90, 0, 1.1, .6, 2); poste.position.set(-4.1, H + 5.45, zPoste + 1.6); poste.target.position.set(-.6, H, 6.2);
  poste.castShadow = true; poste.shadow.mapSize.set(1024, 1024); poste.shadow.bias = -.001; poste.shadow.camera.near = .3; fora.add(poste, poste.target);
  const daLoja = new THREE.SpotLight(0xf3f7ff, 7, 5, 1.15, .7, 2); daLoja.position.set((vao.x0 + vao.x1) / 2, 1.75, -.7); daLoja.target.position.set(.1, .3, 1.6); // a loja iluminando o patamar
  daLoja.castShadow = true; daLoja.shadow.mapSize.set(512, 512); daLoja.shadow.bias = -.002; fora.add(daLoja, daLoja.target);
  // reflexos: a própria rua, fotografada uma vez da altura da entrada
  const sombraAntes = renderer.shadowMap.needsUpdate; renderer.shadowMap.needsUpdate = true;
  fora.environment = pmrem.fromScene(fora, .02, .1, 80, { position: new THREE.Vector3(0, H + 1.8, 8.5) }).texture;
  fora.environmentIntensity = .55; renderer.shadowMap.needsUpdate = sombraAntes;

  // ---------- a porta de correr (fica na cena da loja) ----------
  const larg = vao.x1 - vao.x0, porta = new THREE.Group(); cena.add(porta);
  const peca = (sx, sy, sz, x, y, z, mat) => { const m = new THREE.Mesh(geoCaixa, mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.receiveShadow = true; porta.add(m); };
  { const x0 = vao.x0 + .025, x1 = vao.x1 - .025, m = (x0 + x1) / 2, a = vao.alto;
    for (const x of [x0 + .025, x1 - .025]) peca(.05, a - .02, .03, x, a / 2, .025, M.aluminio);
    for (const [y, h] of [[.08, .14], [a - .04, .06], [.98, .035]]) peca(x1 - x0 - .1, h, .028, m, y, .025, M.aluminio);
    const v = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - .1, a - .2), M.vidro); v.position.set(m, a / 2 + .04, .025); porta.add(v);
    for (const z of [-.002, .052]) peca(.022, .3, .022, x0 + .025, 1.0, z, M.cinza);
    const adesivo = new THREE.Mesh(new THREE.PlaneGeometry(.5, .125), new THREE.MeshBasicMaterial({ map: nomeLoja })); adesivo.position.set(m, 1.28, .03); porta.add(adesivo);
    const verso = new THREE.Mesh(new THREE.PlaneGeometry(.3, .075), new THREE.MeshBasicMaterial({ map: letreiro([["自動ドア"]], { w: 256, h: 64, fundo: "#f6f1df", cor: "#1b3f8f" }) })); verso.position.set(m, 1.28, .02); verso.rotation.y = Math.PI; porta.add(verso); }
  let abertura = 0;

  // ---------- por quadro ----------
  const caixaVao = new THREE.Box3(new THREE.Vector3(vao.x0, 0, -.05), new THREE.Vector3(vao.x1, vao.alto, .1)), vista = new THREE.Frustum(), _m = new THREE.Matrix4();
  let sombrasProntas = false, tempo = 0;
  return {
    cena: fora, chao, ALTURA: H,
    livre: (x, z) => (z > ZL + RAIO || abertura > .8) && livre(x, z, vao),
    // abre a porta para quem chega perto e faz a lâmpada velha falhar
    andar(dt, pos) {
      const perto = Math.abs(pos.z) < 1.15 && Math.abs(pos.x - (vao.x0 + vao.x1) / 2) < 1 && pos.y < 2.2;
      abertura = Math.max(0, Math.min(1, abertura + (perto ? 1 : -1) * dt * 1.7));
      porta.position.x = (larg - .06) * abertura * abertura * (3 - 2 * abertura);
      tempo += dt; const f = tempo % 11; luzPisca.color.copy(Q.luz.color).multiplyScalar(f > 9.6 && Math.sin(f * 47) > .1 ? .25 : 1);
    },
    // a rua primeiro, a loja por cima, com a mesma profundidade: uma cobre a outra pela porta
    desenhar(camera) {
      camera.updateMatrixWorld();
      const vaoVisivel = vista.setFromProjectionMatrix(_m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)).intersectsBox(caixaVao);
      const foraVisivel = camera.position.z > -.1 || vaoVisivel, lojaVisivel = camera.position.z < .2 || vaoVisivel;
      renderer.info.autoReset = false; renderer.info.reset();
      if (foraVisivel) {
        const s = renderer.shadowMap.needsUpdate; renderer.shadowMap.needsUpdate = !sombrasProntas; sombrasProntas = true; // sombras da rua: uma vez só
        renderer.render(fora, camera); renderer.shadowMap.needsUpdate = s; renderer.autoClear = false;
      }
      if (lojaVisivel) renderer.render(cena, camera);
      renderer.autoClear = true; renderer.info.autoReset = true; // o medidor (P) soma as duas cenas
    },
  };
}
