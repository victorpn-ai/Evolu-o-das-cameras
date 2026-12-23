// O que se vê da varanda do apartamento: Asakusa à noite, em 3D, então a vista muda conforme você anda.
//
// O apartamento fica no 4º andar; a rua está em y = SOLO e a cidade se estende para -x. Bem em frente à varanda abre-se uma rua
// calçada de pedra (VIELA), com casas de madeira dos dois lados, lanternas e salgueiros. No fim dela aparece uma parte do Senso-ji:
// o portão, o telhado do salão e o pagode, cortados pelas casas e por um prédio. Ao longe, a Skytree.
// Quase tudo é malha única por material, sem luz calculada (as luzes já estão nas cores e nas texturas). Só se mexem as pessoas
// e as luzes vermelhas dos prédios (andar).
import * as THREE from "three";
import { mergeGeometries } from "./vendor/addons/utils/BufferGeometryUtils.js";
import { gerador } from "./estoque.js";
import { pintar } from "./formas3d.js";
import { gente, matriz, telhado, JP, MINCHO } from "./passeios/base.js";

const SOLO = -11;
const VIELA = { z: 1.6, meia: 2.7, x0: -15.6, x1: -78 }; // a rua de pedra que sai da frente da varanda: eixo, meia largura, começo e fim

export function montarVista(cena) {
  const acaso = gerador(0x70c10), rnd = (a, b) => a + acaso() * (b - a), sorteia = (l) => l[acaso() * l.length | 0];
  const fora = [], moveis = [], poe = (o) => { cena.add(o); fora.push(o); return o; };
  cena.background = new THREE.Color(0x1a1c3c); cena.fog = new THREE.Fog(0x3a3160, 45, 300);

  // ---------- céu com lua e estrelas ----------
  // Esfera inteira em volta da câmera: não há borda para aparecer, para onde quer que se olhe.
  const R = 300, OLHO = [-3.6, 1.5, 1.6];
  const ceu = pintar(2048, 1024, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h); [[0, "#080b24"], [.22, "#10153a"], [.36, "#232658"], [.44, "#5b4279"], [.48, "#b4687a"], [.5, "#e79a72"], [.515, "#8a5a78"], [.56, "#3a3160"], [1, "#24233a"]].forEach(([p, c]) => d.addColorStop(p, c)); g.fillStyle = d; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 22; i++) { const y = h * rnd(.4, .485); g.fillStyle = `rgba(${acaso() < .5 ? "60,44,96" : "226,140,140"},.2)`; g.beginPath(); g.ellipse(rnd(180, w - 180), y, rnd(60, 180), rnd(2, 7), 0, 0, 7); g.fill(); }
  });
  const semNevoa = (o) => new THREE.MeshBasicMaterial({ fog: false, depthWrite: false, ...o });
  const domo = poe(new THREE.Mesh(new THREE.SphereGeometry(R, 48, 48), semNevoa({ map: ceu, side: THREE.BackSide }))); domo.position.set(...OLHO); domo.renderOrder = -3;
  // estrelas soltas no céu (não esticam no alto) e a lua, um disco sempre de frente para a varanda
  for (const [n, tam] of [[520, 1.6], [110, 2.6]]) { const l = []; for (let i = 0; i < n; i++) { const a = rnd(0, Math.PI * 2), y = rnd(.1, 1), q = Math.sqrt(1 - y * y); l.push(Math.cos(a) * q * R * .97, y * R * .97, Math.sin(a) * q * R * .97); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(l, 3)); const e = poe(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xfff6e4, size: tam, sizeAttenuation: false, transparent: true, opacity: .8, fog: false, depthWrite: false }))); e.position.set(...OLHO); e.renderOrder = -2; }
  const lua = poe(new THREE.Mesh(new THREE.PlaneGeometry(90, 90), semNevoa({ transparent: true, map: pintar(512, 512, (g) => {
    const r = g.createRadialGradient(256, 256, 40, 256, 256, 250); r.addColorStop(0, "rgba(255,244,214,.5)"); r.addColorStop(1, "rgba(255,244,214,0)"); g.fillStyle = r; g.fillRect(0, 0, 512, 512);
    g.fillStyle = "#fff6dc"; g.beginPath(); g.arc(256, 256, 48, 0, 7); g.fill(); g.fillStyle = "rgba(190,176,150,.35)"; for (const [x, y, q] of [[-14, -10, 13], [13, 8, 16], [-6, 21, 8]]) { g.beginPath(); g.arc(256 + x, 256 + y, q, 0, 7); g.fill(); }
  }) }))); lua.position.set(-226, 150, 112); lua.lookAt(...OLHO); lua.renderOrder = -1;

  // ---------- prédios ----------
  const ANDAR = 3.1, VAO = 2.6; // uma janela da textura cobre VAO × ANDAR metros
  const fachada = (parede, acesas, larga) => pintar(1024, 1024, (g, w, h) => {
    g.fillStyle = parede; g.fillRect(0, 0, w, h); const n = 16, c = w / n;
    for (let y = 0; y < n; y++) { g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(0, y * c + c - 5, w, 5); const andar = acaso() < .16;
      for (let x = 0; x < n; x++) { const on = andar || acaso() < acesas, jx = x * c + (larga ? 3 : 14), jw = c - (larga ? 6 : 28); g.fillStyle = on ? sorteia(["#ffdf9e", "#ffd07a", "#fff0cf", "#ffe3b0", "#cfe4ff"]) : sorteia(["#10142a", "#161a33", "#1d2342"]); g.globalAlpha = on ? rnd(.62, 1) : 1; g.fillRect(jx, y * c + 13, jw, 34); g.globalAlpha = 1;
        if (on) { g.fillStyle = "rgba(60,34,20,.4)"; if (acaso() < .5) g.fillRect(jx, y * c + 13, jw * rnd(.15, .5), 34); if (acaso() < .3) { g.fillRect(jx + jw * .6, y * c + 27, 7, 20); } } g.fillStyle = "rgba(0,0,0,.5)"; g.fillRect(jx + jw / 2 - 1, y * c + 13, 2, 34); } }
  }, [1, 1]);
  const tipo = (tex) => ({ m: new THREE.MeshBasicMaterial({ map: tex, vertexColors: true }), g: [] });
  const PREDIOS = [tipo(fachada("#4a4766", .34, false)), tipo(fachada("#5d5064", .28, false)), tipo(fachada("#30365c", .5, true))], CHEIO = tipo(null);
  const _c = new THREE.Color();
  // bloco pelos cantos; cor = tom (número ou hexadecimal). Cada lado recebe uma sombra diferente.
  function bloco(l, x0, x1, y0, y1, z0, z1, cor = 0xffffff, forca = 1) {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).toNonIndexed().translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, k = new Float32Array(p.count * 3), du = Math.round(rnd(0, 15)) / 16, dv = Math.round(rnd(0, 15)) / 16;
    for (let i = 0; i < p.count; i++) {
      const ny = n.getY(i), lado = Math.abs(n.getX(i)) > .5; _c.set(cor).multiplyScalar(forca * (ny > .5 ? .5 : lado ? 1 : .72)); k.set([_c.r, _c.g, _c.b], i * 3);
      if (Math.abs(ny) > .5) uv.setXY(i, .002, .002); else uv.setXY(i, Math.round((lado ? p.getZ(i) - z0 : p.getX(i) - x0) / VAO) / 16 + du, (p.getY(i) - y1) / ANDAR / 16 + dv);
    }
    g.setAttribute("color", new THREE.BufferAttribute(k, 3)); l.g.push(g);
  }
  const alertas = [], REFUGOS = 0x35324c;
  function predio(x, z, w, d, h) {
    const l = sorteia(PREDIOS), y1 = SOLO + h; bloco(l, x - d / 2, x + d / 2, SOLO, y1, z - w / 2, z + w / 2, sorteia([0xffffff, 0xf0e4ee, 0xe4eaff, 0xffeede]));
    bloco(CHEIO, x - d / 2 - .1, x + d / 2 + .1, y1, y1 + .5, z - w / 2 - .1, z + w / 2 + .1, REFUGOS);
    bloco(CHEIO, x - 1.2, x + 1.2, y1 + .5, y1 + 2.8, z - w * .3, z - w * .3 + 2.6, REFUGOS, 1.15); if (acaso() < .6) bloco(CHEIO, x + .2, x + 2, y1 + .5, y1 + 1.8, z + w * .12, z + w * .3, REFUGOS, .9);
    if (h > 34) { bloco(CHEIO, x - .1, x + .1, y1, y1 + 5, z - .1, z + .1, REFUGOS); alertas.push([x, y1 + 5.2, z]); }
  }
  // casas comuns, baixas para não tapar a vista
  function casa(x, z, w, d, h) {
    bloco(PREDIOS[1], x - d / 2, x + d / 2, SOLO, SOLO + h, z - w / 2, z + w / 2, sorteia([0xf6ead8, 0xdfe2ec, 0xf0d8c8])); const s = new THREE.Shape([new THREE.Vector2(-d / 2 - .5, 0), new THREE.Vector2(d / 2 + .5, 0), new THREE.Vector2(0, 1.9)]);
    const g = new THREE.ExtrudeGeometry(s, { depth: w + .8, bevelEnabled: false }).translate(x, SOLO + h, z - w / 2 - .4), n = g.attributes.normal, k = new Float32Array(n.count * 3), cor = sorteia([0x2f3f63, 0x4a3a44, 0x3a4a4a]); for (let i = 0; i < n.count; i++) { _c.set(cor).multiplyScalar(n.getX(i) > .3 ? 1.25 : .7); k.set([_c.r, _c.g, _c.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(k, 3)); CHEIO.g.push(g);
  }
  const longeDaViela = (z) => Math.abs(z - VIELA.z);
  // telhados baixos atrás das casas da viela; os prédios ficam de lado, abrindo a vista para o templo
  for (let x = -31; x > -84; x -= rnd(9, 11)) for (const s of [-1, 1]) for (let d = 18.5; d < 46; d += rnd(9, 10.5)) if (!(x < -58 && d < 28)) casa(x, VIELA.z + s * d, 7.6, 7, rnd(5.2, 6.4));
  predio(-77.5, -18.8, 15, 9, 24); predio(-70, 19.4, 9.6, 10, 17.5); // os dois que cortam o templo
  for (let z = -64; z < 70; z += rnd(10, 13)) if (longeDaViela(z) > 46) predio(-50 + rnd(-3, 3), z, rnd(8, 11), rnd(8, 12), rnd(12, 23));
  for (let z = -100; z < 104; z += rnd(12, 16)) if (longeDaViela(z) > 44) predio(-78 + rnd(-5, 5), z, rnd(9, 14), rnd(10, 14), rnd(16, 34));
  for (let z = -150; z < 160; z += rnd(13, 21)) predio(-168 + rnd(-12, 12), z, rnd(12, 20), rnd(12, 18), longeDaViela(z) < 50 ? rnd(12, 20) : rnd(28, 62));

  // ---------- as laterais: a cidade continua até onde a vista alcança, dos dois lados ----------
  for (const s of [-1, 1]) {
    for (let d = 66; d < 215; d += rnd(9, 11)) casa(-21 + rnd(-1, 1), s * d, 8, 8, rnd(5.4, 8.4));
    for (let d = 50; d < 215; d += rnd(10, 13)) casa(-30.5, s * d, 8, 7, rnd(5.4, 6.4));
    for (let d = 78; d < 225; d += rnd(10, 14)) predio(-50 + rnd(-2, 2), s * d, rnd(8, 11), rnd(8, 12), rnd(12, 25));
    for (let d = 112; d < 235; d += rnd(12, 17)) predio(-76 + rnd(-5, 5), s * d, rnd(10, 14), rnd(10, 14), rnd(20, 42));
    for (let d = 172; d < 245; d += rnd(16, 22)) predio(-125 + rnd(-10, 10), s * d, rnd(13, 20), rnd(12, 18), rnd(32, 62));
    // o nosso lado da rua, com predinhos colados à calçada
    for (let d = 21; d < 225; d += rnd(10.5, 13)) predio(-.6, s * d, rnd(8.5, 10), 11, rnd(9, 24));
    // fundo: a rua faz uma curva e some atrás dos prédios
    for (const [x, w, h] of [[-3, 11, 27], [-15, 11, 21], [-27, 9, 33], [-37, 11, 26], [-47, 10, 38], [-60, 12, 52], [-76, 14, 41], [-94, 16, 63], [-114, 17, 47], [-136, 18, 70], [-160, 20, 52], [-184, 20, 44]]) predio(x, s * (236 + rnd(-5, 5)), 12, w, h);
  }

  // ---------- peças soltas com cor por vértice ----------
  // luz(nx, ny, nz, y): quanto da cor aparece em cada ponto; é ela que faz o papel dos refletores.
  function tingir(g, cor, luz = () => 1, l = CHEIO) {
    g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, n = g.attributes.normal, k = new Float32Array(p.count * 3); if (!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(p.count * 2), 2));
    for (let i = 0; i < p.count; i++) { _c.set(cor).multiplyScalar(luz(n.getX(i), n.getY(i), n.getZ(i), p.getY(i))); k.set([_c.r, _c.g, _c.b], i * 3); }
    g.setAttribute("color", new THREE.BufferAttribute(k, 3)); l.g.push(g);
  }
  const caixa = (l, w, h, d, m, cor, luz) => tingir(new THREE.BoxGeometry(w, h, d).applyMatrix4(m), cor, luz, l);

  // ---------- casas de madeira (machiya) ----------
  const MAD = "#24160f", LUZES = ["#ffc56e", "#ffd28a", "#ffb95a", "#ffdca6"];
  // Quatro fachadas de térreo e quatro de sobrado, 7 m de largura cada, numa textura só.
  const fachadas = pintar(1024, 1024, (g, W, H) => {
    const ret = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    const papel = (x, y, w, h, nx, ny, aceso = 1) => { const d = g.createRadialGradient(x + w / 2, y + h * .5, 4, x + w / 2, y + h / 2, Math.max(w, h) * .8); d.addColorStop(0, aceso ? sorteia(LUZES) : "#3b3548"); d.addColorStop(1, aceso ? "#c9772e" : "#262338"); ret(x, y, w, h, d); for (let i = 0; i <= nx; i++) ret(x + w * i / nx - 1.5, y, 3, h, MAD); for (let i = 0; i <= ny; i++) ret(x, y + h * i / ny - 1.5, w, 3, MAD); };
    const grade = (x, y, w, h, passo, aceso = 1) => { papel(x, y, w, h, 1, 1, aceso); for (let i = x; i < x + w; i += passo) ret(i, y, passo * .46, h, "#1c110b"); ret(x, y + h * .5, w, 4, "#1c110b"); };
    const noren = (x, y, w, h, cor, txt) => { const n = txt.length, q = w / n; for (let i = 0; i < n; i++) { ret(x + i * q + 1, y, q - 2, h, cor); g.fillStyle = "#fff4dc"; g.font = `700 ${Math.min(q, h) * .7}px ${MINCHO}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt[i], x + (i + .5) * q, y + h * .52); } ret(x - 4, y - 4, w + 8, 4, "#5a3a24"); };
    const quadro = (i, faz) => { g.save(); g.beginPath(); g.rect((i % 2) * 512, (i >> 1) * 256, 512, 256); g.clip(); g.translate((i % 2) * 512, (i >> 1) * 256); const d = g.createLinearGradient(0, 0, 0, 256); d.addColorStop(0, "#3a2417"); d.addColorStop(1, "#2a1a12"); ret(0, 0, 512, 256, d); faz(); for (const x of [0, 502]) ret(x, 0, 10, 256, "#1a0f0a"); ret(0, 0, 512, 9, "#1a0f0a"); g.restore(); };
    quadro(0, () => { grade(24, 40, 250, 176, 11); papel(312, 40, 160, 216, 4, 5); noren(306, 40, 172, 66, "#22345f", "そば"); });
    quadro(1, () => { papel(22, 34, 220, 222, 5, 5); papel(262, 34, 226, 222, 5, 5); noren(120, 34, 270, 60, "#8f2a22", "甘味処"); });
    quadro(2, () => { ret(16, 9, 480, 247, "#6b5a4c"); grade(40, 66, 170, 120, 12); ret(262, 50, 210, 206, "#1c110b"); grade(270, 58, 194, 198, 13); ret(16, 214, 230, 42, "#2d2a30"); });
    quadro(3, () => { ret(20, 40, 472, 216, "#ffce85"); for (let y = 0; y < 3; y++) for (let x = 0; x < 13; x++) ret(34 + x * 35, 74 + y * 44, rnd(12, 26), rnd(16, 32), sorteia(["#a8442c", "#4c6a72", "#c98f3e", "#6d4a34", "#efe3cc"])); for (let y = 0; y < 3; y++) ret(28, 108 + y * 44, 456, 5, "#5a3a24"); ret(20, 206, 472, 50, "#4a2e1e"); for (const x of [20, 176, 332, 484]) ret(x, 40, 8, 216, MAD); noren(150, 26, 212, 44, "#2c4a3c", "お茶"); });
    quadro(4, () => { grade(30, 62, 452, 120, 13); ret(12, 200, 488, 8, "#1a0f0a"); });
    quadro(5, () => { papel(40, 44, 200, 150, 5, 4); papel(272, 44, 200, 150, 5, 4, 0); for (let x = 20; x < 496; x += 15) ret(x, 176, 5, 64, "#6a4630"); ret(14, 172, 484, 7, "#7a5238"); ret(14, 236, 484, 8, "#7a5238"); });
    quadro(6, () => { ret(12, 9, 488, 247, "#74655a"); for (const x of [70, 290]) grade(x, 80, 152, 86, 14, x > 100); });
    quadro(7, () => { papel(30, 50, 452, 146, 12, 4); for (let i = 0; i < 6; i++) if (acaso() < .5) ret(34 + i * 75, 54, 71, 138, "rgba(40,20,10,.45)"); ret(12, 206, 488, 6, "#7a5238"); });
  });
  const telha = pintar(256, 256, (g, w, h) => { g.fillStyle = "#39405a"; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const d = g.createLinearGradient(x * 32, 0, x * 32 + 32, 0); d.addColorStop(0, "#1f2438"); d.addColorStop(.3, "#6b7698"); d.addColorStop(.55, "#444c69"); d.addColorStop(1, "#1c2033"); g.fillStyle = d; g.fillRect(x * 32, y * 32, 32, 32); g.fillStyle = "rgba(10,12,24,.6)"; g.fillRect(x * 32, y * 32 + 27, 32, 5); } }, [1, 1]);
  const FACHADA = tipo(fachadas), TELHA = tipo(telha); TELHA.m.side = THREE.DoubleSide;
  // retângulo em pé com um pedaço da textura das fachadas (i: 0 a 7)
  function painel(i, w, h, m, forca = 1) { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv; for (let k = 0; k < 4; k++) uv.setXY(k, ((i % 2) + uv.getX(k)) / 2, 1 - ((i >> 1) + 1 - uv.getY(k)) / 4); tingir(g.applyMatrix4(m), 0xffffff, () => forca, FACHADA); }
  // Água de telhado: do beiral (z1, y1) à cumeeira (z0, y0), com w metros de largura.
  function agua(w, z0, y0, z1, y1, m, forca = 1) { const c = Math.hypot(z1 - z0, y1 - y0), g = new THREE.PlaneGeometry(w, c), uv = g.attributes.uv; for (let k = 0; k < 4; k++) uv.setXY(k, uv.getX(k) * w / 2.2, uv.getY(k) * c / 2.4); g.rotateX(-Math.PI / 2 + Math.atan2(y0 - y1, Math.abs(z1 - z0))); if (z1 < z0) g.rotateY(Math.PI); g.translate(0, (y0 + y1) / 2, (z0 + z1) / 2); tingir(g.applyMatrix4(m), 0xffffff, () => forca, TELHA); }
  const acesas = [[], []]; // pontos de luz: lanternas de papel e lampiões de chão
  const LANTERNA = new THREE.SphereGeometry(1, 10, 8), lanterna = (x, y, z, r, cor) => { tingir(LANTERNA.clone().scale(r, r * 1.3, r).translate(x, y, z), cor, (a, b) => 1.9 - Math.abs(b) * .9); for (const s of [-1, 1]) bloco(CHEIO, x - r * .5, x + r * .5, y + s * r * 1.3 - .03, y + s * r * 1.3 + .03, z - r * .5, z + r * .5, 0x120c0a); acesas[0].push([x, y, z]); };
  // Casa de w metros com a frente virada para +z do referencial `base`, no chão.
  function machiya(base, w, f = 1, ponta = 0) { // ponta: o lado (-1 ou 1) que dá para a rua e também tem janelas
    const em = (x, y, z, rx = 0) => base.clone().multiply(matriz(x, y, z, rx)), t = rnd(0, 4) | 0, a = 4 + (rnd(0, 4) | 0), h1 = 2.9, h2 = rnd(2.25, 2.6), y2 = h1 + h2, D = 8, som = (nx, ny) => ny > .5 ? .5 : .75;
    caixa(CHEIO, w - .1, h1, D, em(0, h1 / 2, -D / 2), 0x33231c, som); caixa(CHEIO, w - .1, h2, D - .7, em(0, h1 + h2 / 2, -D / 2 - .35), t % 2 ? 0x57493f : 0x33231c, som);
    painel(t, w - .1, h1, em(0, h1 / 2, .02), 1.1 * f); painel(a, w - .1, h2, em(0, h1 + h2 / 2, -.68), .95 * f);
    agua(w + .1, -.7, h1 + .5, 1.05, h1 - .02, base, 1.05); caixa(CHEIO, w + .1, .07, .07, em(0, h1 - .04, 1.04), 0xc98a4a, () => .55); caixa(CHEIO, w, .1, 1.6, em(0, h1 - .1, .2, .28), 0xa86a38, () => .5); // beiral do térreo, com a luz da rua por baixo
    const meio = -D / 2 - .35, topo = y2 + 2.05; agua(w + .3, meio, topo, .25, y2 - .12, base, .95); agua(w + .3, meio, topo, -D - .8, y2 - .12, base, .6); caixa(CHEIO, w + .34, .26, .34, em(0, topo + .06, meio), 0x4a5270, som); caixa(CHEIO, w + .3, .08, .08, em(0, y2 - .14, .24), 0x8a6040, () => .5);
    for (const s of [-1, 1]) { const e = new THREE.BufferGeometry(), x = s * (w / 2 - .06), v = [[x, y2 - .1, -.7], [x, y2 - .1, -D], [x, topo - .1, meio]]; if (s > 0) v.reverse(); e.setAttribute("position", new THREE.Float32BufferAttribute(v.flat(), 3)); e.computeVertexNormals(); e.applyMatrix4(base); tingir(e, 0x57493f, () => .7); }
    if (ponta) { const lado = (z, y, dx, rx = 0) => base.clone().multiply(matriz(ponta * (w / 2 + dx), y, z, 0, ponta * Math.PI / 2)).multiply(matriz(0, 0, 0, rx)); painel(2, 7.2, h1, lado(-3.9, h1 / 2, -.02)); painel(5, 6.2, h2, lado(-4.35, h1 + h2 / 2, -.02), .95);
      agua(7.6, -.1, h1 + .42, 1, h1 - .02, lado(-3.9, 0, 0), 1.05); caixa(CHEIO, 7.6, .07, .07, lado(-3.9, h1 - .04, 1), 0xc98a4a, () => .55); for (const q of [-1.2, -6.6]) { const c = new THREE.Vector3().setFromMatrixPosition(lado(q, 2.1, .7)); lanterna(c.x, c.y, c.z, .21, 0xff5a34); } }
    const p = new THREE.Vector3(w * (t === 1 ? -.4 : .06), 2.15, .75).applyMatrix4(base); lanterna(p.x, p.y, p.z, .21, t % 2 ? 0xff5a34 : 0xffc37a);
    if (acaso() < .7) { const q = em(w * .42, .42, .55), c = new THREE.Vector3().setFromMatrixPosition(q); caixa(CHEIO, .3, .7, .3, q, 0xffd9a0, (nx, ny) => ny > .5 ? .2 : 1.35); caixa(CHEIO, .38, .07, .38, em(w * .42, .8, .55), 0x1a0f0a); acesas[1].push([c.x, c.y, c.z]); } // andon na porta
    else { const v = em(w * .4, .5, .5); tingir(new THREE.IcosahedronGeometry(.42, 1).scale(1, 1.3, 1).applyMatrix4(v), 0x4a6a40, (nx, ny) => .55 + ny * .3); caixa(CHEIO, .5, .36, .4, em(w * .4, .18, .5), 0x3a3d4a, som); }
  }
  for (const s of [-1, 1]) for (let x = VIELA.x0 - .4; x > VIELA.x1 + 5;) { const w = rnd(5.8, 7.6); machiya(matriz(x - w / 2, SOLO, VIELA.z + s * (VIELA.meia + .9), 0, s > 0 ? Math.PI : 0), w, 1, x > VIELA.x0 - 1 ? -s : 0); x -= w; }
  for (const s of [-1, 1]) for (let d = 13.2; d < 60;) { const w = rnd(6, 7.6); machiya(matriz(-16.4, SOLO, VIELA.z + s * (d + w / 2), 0, Math.PI / 2), w, .92); d += w; } // e na rua de cima

  for (const s of [-1, 1]) bloco(CHEIO, -16.9, -16.7, SOLO, SOLO + 2.3, VIELA.z + (s > 0 ? 11.4 : -13.3), VIELA.z + (s > 0 ? 13.3 : -11.4), 0x3a261b); // cerca entre as duas fileiras

  // ---------- calçamento: pedras com a luz das lanternas ----------
  bloco(CHEIO, -290, 8, SOLO - .3, SOLO - .05, -290, 290, 0x24233a);
  const pedras = (comp, larg, lajes, luzes) => pintar(Math.min(4096, comp * 48 | 0), larg * 64 | 0, (g, w, h) => {
    g.fillStyle = "#1d1b27"; g.fillRect(0, 0, w, h); const q = w / comp * (lajes ? .62 : .45);
    for (let y = 0, j = 0; y < h; y += q * .72, j++) for (let x = -(j % 2) * q / 2; x < w; x += q) { const v = rnd(48, 74); g.fillStyle = `rgb(${v},${v * .93 | 0},${v * 1.12 | 0})`; g.fillRect(x + 1.5, y + 1.5, q - 3, q * .72 - 3); }
    if (lajes) for (let x = 0; x < w; x += q * 2.2) { const v = rnd(82, 104); g.fillStyle = `rgb(${v},${v * .95 | 0},${v * 1.05 | 0})`; g.fillRect(x + 2, h * .37, q * 2.2 - 4, h * .26); } // fileira de lajes claras no meio
    g.globalCompositeOperation = "lighter"; for (const [x, y, r] of luzes) { const d = g.createRadialGradient(x * w, y * h, 2, x * w, y * h, r * w / comp); d.addColorStop(0, "rgba(255,160,70,.5)"); d.addColorStop(1, "rgba(255,150,60,0)"); g.fillStyle = d; g.fillRect(0, 0, w, h); }
  });
  const chaoDe = (tex, x0, x1, z0, z1, y, giro = 0) => { const m = poe(new THREE.Mesh(new THREE.PlaneGeometry(giro ? z1 - z0 : x1 - x0, giro ? x1 - x0 : z1 - z0), new THREE.MeshBasicMaterial({ map: tex }))); m.rotation.set(-Math.PI / 2, 0, giro); m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); return m; };
  const VX = VIELA.x1 - 10, meiaRua = VIELA.meia + .95, comp = VIELA.x0 + .6 - VX, naViela = acesas.flat().filter(([x, , z]) => Math.abs(z - VIELA.z) < meiaRua + .4 && x < VIELA.x0);
  chaoDe(pedras(comp, meiaRua * 2, true, naViela.map(([x, , z]) => [(x - VX) / comp, (z - VIELA.z + meiaRua) / meiaRua / 2, 3])), VX, VX + comp, VIELA.z - meiaRua, VIELA.z + meiaRua, SOLO + .01);
  chaoDe(pedras(120, 9, false, [...Array(20)].map((_, i) => [i / 19.5 + .01, i % 2 ? .95 : .06, 5])), -15.9, -6.9, VIELA.z - 60, VIELA.z + 60, SOLO, Math.PI / 2);
  for (const s of [-1, 1]) bloco(CHEIO, -15.9, -6.9, SOLO - .05, SOLO, s > 0 ? VIELA.z + 60 : -228, s > 0 ? 228 : VIELA.z - 60, 0x35333f, 1.6);
  for (let z = -73; z < 78; z += 7.5) if (longeDaViela(z) > 4) for (const x of [-7.3]) { bloco(CHEIO, x - .06, x + .06, SOLO, SOLO + 3.1, z - .06, z + .06, 0x2a2430); bloco(CHEIO, x - .2, x + .2, SOLO + 3.1, SOLO + 3.65, z - .2, z + .2, 0xffd9a0, 1.7); bloco(CHEIO, x - .28, x + .28, SOLO + 3.65, SOLO + 3.74, z - .28, z + .28, 0x1a1418); acesas[1].push([x, SOLO + 3.4, z]); } // lampiões, sem fios nem postes

  // ---------- salgueiros ----------
  const salgueiro = pintar(512, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.lineCap = "round"; g.strokeStyle = "#2a1c14"; for (const [l, x, y] of [[20, 262, 200], [9, 190, 130], [9, 330, 120]]) { g.lineWidth = l; g.beginPath(); g.moveTo(256, 512); g.quadraticCurveTo(246, 330, x, y); g.stroke(); }
    for (let i = 0; i < 210; i++) { const a = rnd(-1, 1), x0 = 256 + a * 150, y0 = 60 + a * a * 90 + rnd(-24, 40), c = rnd(120, 300) * (1 - a * a * .25), x1 = x0 + a * rnd(20, 70); g.strokeStyle = `hsl(${rnd(78, 104)},${rnd(26, 42)}%,${rnd(16, 40)}%)`; g.lineWidth = rnd(1.6, 3.6); g.beginPath(); g.moveTo(256 + a * 60, y0 + 20); g.quadraticCurveTo(x1, y0 - 24, x1, Math.min(490, y0 + c)); g.stroke(); }
  });
  { const l = []; for (const [x, z, t] of [[-14.6, VIELA.z - 5.6, 6.4], [-14.4, VIELA.z + 5.9, 5.8], [-8.2, -10.5, 6], [-8.2, 13.5, 6.4], [-14.6, 21, 6], [-14.6, -20, 6.2], [-46, VIELA.z + 2.5, 5], [-66, VIELA.z - 2.6, 5]]) for (const a of [.4, .4 + Math.PI / 2]) l.push(new THREE.PlaneGeometry(t, t).applyMatrix4(matriz(x, SOLO + t / 2, z, 0, a))); poe(new THREE.Mesh(mergeGeometries(l), new THREE.MeshBasicMaterial({ map: salgueiro, alphaTest: .4, side: THREE.DoubleSide, color: new THREE.Color(.8, .78, .74) }))); }

  // ---------- Senso-ji, no fim da viela, iluminado de baixo ----------
  // A frente do templo olha para a varanda (+x). O pagode tem os 53 m do verdadeiro.
  const VERM = 0xd8401f, refletor = (h) => (nx, ny, nz, y) => (ny < -.25 ? 1.5 : ny > .3 ? .42 : nx > .4 ? 1.25 : .8) * (1.12 - (y - SOLO) / h * .3), escuro = (nx, ny) => ny > .2 ? 1 : 1.25;
  const peca = (w, h, d, x, y, z, cor, luz) => caixa(CHEIO, w, h, d, matriz(x, SOLO + y + h / 2, z), cor, luz); // w em x, d em z
  // telhado de telha, com as fileiras descendo a água; o beiral pega a luz de baixo e a cumeeira some no escuro
  const teto = (w, d, h, x, y, z, op, f = 1) => {
    const g = telhado(d, w, h, op).applyMatrix4(matriz(x, SOLO + y, z, 0, Math.PI / 2)).toNonIndexed(), p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { const deFrente = Math.abs(n.getX(i)) > Math.abs(n.getZ(i)), a = p.getX(i) - x, b = p.getZ(i) - z; uv.set([(deFrente ? b : a) / 5, Math.abs(deFrente ? a : b) / 6], i * 2); } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    tingir(g, 0xf2eeff, (nx, ny, nz, Y) => f * (nx > .2 ? 1.5 : .85) * (1.25 - (Y - SOLO - y) / h * .6), TELHA);
 tingir(telhado(d - .2, w - .2, h * .3, op).applyMatrix4(matriz(x, SOLO + y - .35, z, 0, Math.PI / 2)), 0xc8502a, () => 1.05 * f); };
  { // pagode de cinco andares
    const X = -97, Z = 21.5, q = refletor(60); peca(15, 5, 15, X, 0, Z, 0xe8dcc8, q); let y = 5;
    for (let k = 0; k < 5; k++) { const w = 8.6 - k * .75, h = 3.9 - k * .1; peca(w, h, w, X, y, Z, 0xf3e6cf, q); for (let i = 0; i <= 3; i++) for (const s of [-1, 1]) { const o = (i / 3 - .5) * w; peca(.42, h, .42, X + s * w / 2, y, Z + o, VERM, q); peca(.42, h, .42, X + o, y, Z + s * w / 2, VERM, q); }
      peca(w + .5, .4, w + .5, X, y + h - .5, Z, VERM, q); peca(w + 1.9, .3, w + 1.9, X, y, Z, VERM, q); for (const s of [-1, 1]) { peca(.12, .14, w + 1.9, X + s * (w + 1.8) / 2, y + 1, Z, VERM, q); peca(w + 1.9, .14, .12, X, y + 1, Z + s * (w + 1.8) / 2, VERM, q); }
      peca(w + 2.2, .5, w + 2.2, X, y + h, Z, VERM, q); teto(w + 6.6, w + 6.6, 2.7, X, y + h + .9, Z, { topo: .3, bico: 1, passos: 8 }); y += h + 2.9; }
    tingir(new THREE.CylinderGeometry(.14, .26, 13.5, 8).translate(X, SOLO + y + 5.4, Z), 0xd8a24a); for (let i = 0; i < 9; i++) tingir(new THREE.TorusGeometry(.95 - i * .06, .13, 5, 14).rotateX(Math.PI / 2).translate(X, SOLO + y + 2 + i * .85, Z), 0xe8b45c, () => 1.1); }
  { // portão Hozomon: dois andares, com a lanterna vermelha no vão do meio
    const X = -90, Z = -6, q = refletor(30); peca(8, .8, 22, X, 0, Z, 0x8a8290, q); for (let i = 0; i < 6; i++) for (const x of [-3, 0, 3]) peca(.8, 7.6, .8, X + x, .8, Z + (i / 5 - .5) * 19, VERM, q); for (const s of [-1, 1]) peca(5, 7.6, 7, X, .8, Z + s * 6, 0xb8331a, q); peca(8.6, 1, 21, X, 7.7, Z, VERM, q);
    peca(10, .35, 22.6, X, 9, Z, VERM, q); for (const y of [9.8, 10.3]) peca(.12, .16, 22.6, X + 4.9, y, Z, VERM, q); for (let i = 0; i <= 14; i++) peca(.14, 1.2, .14, X + 4.9, 9.2, Z + (i / 14 - .5) * 22.4, VERM, q); peca(6.4, 4.2, 18.6, X, 9.3, Z, 0xf3e6cf, q); for (let i = 0; i < 6; i++) peca(.5, 4.2, .5, X + 3.3, 9.3, Z + (i / 5 - .5) * 18.4, VERM, q); for (let i = 0; i < 5; i++) peca(.1, 2.4, 2, X + 3.25, 10, Z + (i - 2) * 3.68, 0x8f2a18, q);
    peca(8.4, .8, 20.6, X, 13.5, Z, VERM, q); teto(14.5, 27, 7.6, X, 14.6, Z, { topo: .62, bico: 1.3, passos: 9 }); peca(.9, .8, 17.4, X, 21.9, Z, 0x59647f, escuro); tingir(new THREE.SphereGeometry(1, 14, 10).scale(1.5, 1.9, 1.5).translate(X + 3, SOLO + 5.3, Z), 0xff4526, () => 1.5); }
  { // salão principal, atrás: quase só telhado
    const X = -136, Z = -15, q0 = refletor(40), q = (...a) => q0(...a) * .75; peca(26, 3, 38, X, 0, Z, 0x8a8290, q); peca(22, 10, 33, X, 3, Z, 0xf3e6cf, q); for (let i = 0; i < 8; i++) peca(.9, 10, .9, X + 11.2, 3, Z + (i / 7 - .5) * 33, VERM, q); peca(24, 1.4, 35, X, 12, Z, VERM, q); teto(36, 46, 16.5, X, 14, Z, { topo: .62, bico: 1.8, passos: 10 }, .62); peca(1.3, 1.6, 30, X, 30.2, Z, 0x59647f, escuro); for (const s of [-1, 1]) peca(1.6, 2.6, .9, X, 30.4, Z + s * 14.6, 0xd8a24a); }
  // copas de árvore em volta do templo: escondem o pé de tudo
  for (let i = 0; i < 46; i++) { const lado = i % 2 ? 1 : -1, z = VIELA.z + lado * rnd(6, 44), x = rnd(-88, -80), r = rnd(2, 3.8); if (z > -18 && z < 5.5 && x < -84.5) continue; tingir(new THREE.IcosahedronGeometry(r, 2).scale(1, .85, 1).translate(x, SOLO + rnd(2.4, 5.6), z), sorteia([0x2c4634, 0x38523a, 0x27402f]), (nx, ny) => .62 + ny * .28 + nx * .22); }

  // ---------- Skytree, do outro lado do rio ----------
  { const X = -196, Z = -104, H = 118, lon = pintar(256, 1024, (g, w, h) => { g.fillStyle = "#2b2d5c"; g.fillRect(0, 0, w, h); g.strokeStyle = "#a9b4ff"; g.lineWidth = 4; for (let y = -64; y < h; y += 32) for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 64, y + 64); g.moveTo(x + 64, y); g.lineTo(x, y + 64); g.stroke(); } const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "rgba(190,150,255,.5)"); d.addColorStop(1, "rgba(60,70,170,.15)"); g.fillStyle = d; g.fillRect(0, 0, w, h); });
    const parte = (r1, r0, y0, y1, m) => { const c = poe(new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, (y1 - y0) * H, 18, 1), m)); c.position.set(X, SOLO + (y0 + y1) / 2 * H, Z); }, liso = (c) => new THREE.MeshBasicMaterial({ color: c, fog: false }), treli = new THREE.MeshBasicMaterial({ map: lon, fog: false });
    parte(2.1, 5.4, 0, .55, treli); parte(4.2, 2.6, .55, .585, liso(0x6a62b8)); parte(4.4, 4.2, .585, .6, liso(0xf2ecff)); parte(1.7, 1.9, .6, .7, treli); parte(2.9, 1.9, .7, .725, liso(0x6a62b8)); parte(3, 2.9, .725, .735, liso(0xf2ecff)); parte(.5, 1.1, .735, .87, liso(0x8f88d8)); parte(.12, .4, .87, 1, liso(0xb9b4f0)); alertas.push([X, SOLO + H + .5, Z]); }

  // ---------- brilhos ----------
  const halo = pintar(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.3, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  function brilhos(lista, cor, tam, forca) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(lista.flat(), 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: halo, color: cor, size: tam, transparent: true, opacity: forca, depthWrite: false, blending: THREE.AdditiveBlending })); p.frustumCulled = false; return poe(p); }
  brilhos(acesas[0], 0xff9a4a, 2.6, .6); brilhos(acesas[1], 0xffc98a, 2.2, .5); brilhos([[-86, SOLO + 9, -6], [-94, SOLO + 34, 21]], 0xff7a3a, 46, .16);
  const vermelhas = brilhos(alertas, 0xff2a20, 4.5, 1);

  for (const l of [...PREDIOS, CHEIO, FACHADA, TELHA]) { if (!l.g.length) continue; const m = new THREE.Mesh(mergeGeometries(l.g.map(g => { const s = g.index ? g.toNonIndexed() : g; s.clearGroups(); return s; })), l.m); l.g.forEach(g => g.dispose()); poe(m); }

  // ---------- quem passeia lá embaixo ----------
  const povo = new THREE.Group(); povo.name = "pessoas"; cena.add(povo); moveis.push(povo);
  const passeantes = gente(povo, [{ pts: [[VIELA.x1 - 6, VIELA.z], [-13, VIELA.z]], n: 13, larg: 1.7, vel: .8 }, { pts: [[-12, VIELA.z - 58], [-12, VIELA.z + 58]], n: 9, larg: 1.8, vel: .9 }], { chao: () => SOLO, semente: 14, quimonos: .4 });
  povo.traverse(o => { o.castShadow = o.receiveShadow = false; });

  let t = 0;
  function andar(dt) { t += dt; vermelhas.material.opacity = Math.max(.08, Math.sin(t * 2.1)) ** 2; passeantes.posicionar(t); }
  andar(0);
  return { andar, fora, moveis };
}
