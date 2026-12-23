// O que se vê da varanda do apartamento: um bairro de Tóquio à noite, em 3D, então a vista muda conforme você anda.
//
// O apartamento fica no 4º andar; a rua está em y = SOLO e a cidade se estende para -x. Quase tudo é uma malha só, sem luz calculada
// (as janelas acesas já estão na textura). Só o trem e as luzes vermelhas dos prédios se mexem (andar).
import * as THREE from "three";
import { mergeGeometries } from "./vendor/addons/utils/BufferGeometryUtils.js";
import { gerador } from "./estoque.js";
import { pintar } from "./formas3d.js";

const SOLO = -11;
const JP = `"Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif`;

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
  }) }))); lua.position.set(-226, 142, -96); lua.lookAt(...OLHO); lua.renderOrder = -1;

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
  // casas e predinhos do outro lado da rua, baixos para não tapar a vista
  function casa(x, z, w, d, h) {
    bloco(PREDIOS[1], x - d / 2, x + d / 2, SOLO, SOLO + h, z - w / 2, z + w / 2, sorteia([0xf6ead8, 0xdfe2ec, 0xf0d8c8])); const s = new THREE.Shape([new THREE.Vector2(-d / 2 - .5, 0), new THREE.Vector2(d / 2 + .5, 0), new THREE.Vector2(0, 1.9)]);
    const g = new THREE.ExtrudeGeometry(s, { depth: w + .8, bevelEnabled: false }).translate(x, SOLO + h, z - w / 2 - .4), n = g.attributes.normal, k = new Float32Array(n.count * 3), cor = sorteia([0x2f3f63, 0x4a3a44, 0x3a4a4a]); for (let i = 0; i < n.count; i++) { _c.set(cor).multiplyScalar(n.getX(i) > .3 ? 1.25 : .7); k.set([_c.r, _c.g, _c.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(k, 3)); CHEIO.g.push(g);
  }
  for (const [x, z, w, d, h] of [[-21, 13, 7, 8, 5.6], [-20, 21.5, 7, 7, 6], [-21, -14, 8, 8, 5.8], [-20, -23, 7, 7, 5.4], [-21, 30, 8, 8, 5.8], [-29, 10, 8, 7, 5.6], [-29, -4, 9, 7, 5.8], [-29, -14, 7, 7, 5.4], [-30, 20, 8, 7, 6]]) casa(x, z, w, d, h);
  for (let z = -60; z < 66; z += rnd(9, 13)) { if (Math.abs(z - 3) > 7) predio(-49 + rnd(-3, 3), z, rnd(7, 11), rnd(8, 12), rnd(12, 23)); else predio(-49, z, rnd(7, 9), 9, rnd(8, 11)); }
  for (let z = -90; z < 100; z += rnd(11, 16)) predio(-72 + rnd(-5, 5), z, rnd(9, 14), rnd(10, 14), Math.abs(z - 8) < 13 ? rnd(12, 17) : rnd(18, 40));
  for (let z = -150; z < 160; z += rnd(13, 21)) predio(-135 + rnd(-16, 16), z, rnd(12, 20), rnd(12, 18), Math.abs(z - 26) < 26 ? rnd(20, 32) : rnd(32, 82));

  // ---------- as laterais: a cidade continua até onde a vista alcança, dos dois lados ----------
  for (const s of [-1, 1]) {
    for (let d = 38; d < 215; d += rnd(9, 11)) casa(-21 + rnd(-1, 1), s * d, 8, 8, rnd(5.4, 8.4));
    for (let d = 28; d < 215; d += rnd(10, 13)) casa(-29.5, s * d, 8, 7, rnd(5.4, 6.4));
    for (let d = 74; d < 225; d += rnd(10, 14)) predio(-50 + rnd(-2, 2), s * d, rnd(8, 11), rnd(8, 12), rnd(12, 25));
    for (let d = 106; d < 235; d += rnd(12, 17)) predio(-74 + rnd(-5, 5), s * d, rnd(10, 14), rnd(10, 14), rnd(20, 42));
    for (let d = 172; d < 245; d += rnd(16, 22)) predio(-125 + rnd(-10, 10), s * d, rnd(13, 20), rnd(12, 18), rnd(32, 70));
    // o nosso lado da rua, com predinhos colados à calçada
    for (let d = 21; d < 225; d += rnd(10.5, 13)) predio(-.6, s * d, rnd(8.5, 10), 11, rnd(9, 24));
    // fundo: a rua faz uma curva e some atrás dos prédios; só o viaduto passa
    for (const [x, w, h] of [[-3, 11, 27], [-15, 11, 21], [-27, 9, 33], [-47, 10, 38], [-60, 12, 52], [-76, 14, 41], [-94, 16, 63], [-114, 17, 47], [-136, 18, 70], [-160, 20, 52], [-184, 20, 44]]) predio(x, s * (236 + rnd(-5, 5)), 12, w, h);
  }

  // ---------- a torre, em treliça iluminada ----------
  const TORRE = [-104, 11], ALT = 68, meia = (t) => 9.5 * Math.pow(1 - t, 2.1) + .5;
  const viga = (a, b, r, cor) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.BoxGeometry(r, d.length(), r).toNonIndexed(); g.applyMatrix4(new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1))); const k = new Float32Array(g.attributes.position.count * 3); _c.set(cor); for (let i = 0; i < k.length; i += 3) k.set([_c.r, _c.g, _c.b], i); g.setAttribute("color", new THREE.BufferAttribute(k, 3)); CHEIO.g.push(g); };
  for (let i = 0; i < 15; i++) {
    const a = i / 15, b = (i + 1) / 15, ma = meia(a), mb = meia(b), ya = SOLO + a * ALT, yb = SOLO + b * ALT, cor = i % 4 === 3 ? 0xffe9cf : 0xff7a35, q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z]) => [[TORRE[0] + x * ma, ya, TORRE[1] + z * ma], [TORRE[0] + x * mb, yb, TORRE[1] + z * mb]]);
    q.forEach(([p, r], k) => { const [p2, r2] = q[(k + 1) % 4]; viga(p, r, .62 - b * .3, cor); viga(r, r2, .3, cor); viga(p, r2, .22, 0xe0602a); viga(p2, r, .22, 0xe0602a); });
  }
  for (const [t, s, h] of [[.42, 5.4, 3], [.74, 2.4, 2]]) { bloco(CHEIO, TORRE[0] - s, TORRE[0] + s, SOLO + t * ALT, SOLO + t * ALT + h, TORRE[1] - s, TORRE[1] + s, 0xfff2d6, 1.15); bloco(CHEIO, TORRE[0] - s - .3, TORRE[0] + s + .3, SOLO + t * ALT + h, SOLO + t * ALT + h + .5, TORRE[1] - s - .3, TORRE[1] + s + .3, 0xb85028); }
  bloco(CHEIO, TORRE[0] - .25, TORRE[0] + .25, SOLO + ALT, SOLO + ALT + 13, TORRE[1] - .25, TORRE[1] + .25, 0xffd9b0); alertas.push([TORRE[0], SOLO + ALT + 13.3, TORRE[1]]);

  // ---------- rua lá embaixo, loja de conveniência, postes e fios ----------
  bloco(CHEIO, -290, 8, SOLO - .3, SOLO - .05, -290, 290, 0x24233a); bloco(CHEIO, -15, -8, SOLO - .05, SOLO, -228, 228, 0x3a3a4c, 1.4);
  for (let z = -225; z < 225; z += 3) bloco(CHEIO, -11.6, -11.45, SOLO, SOLO + .02, z, z + 1.5, 0xe8e4d8, 1.6);
  for (let i = 0; i < 7; i++) bloco(CHEIO, -14.4 + i * .95, -13.9 + i * .95, SOLO, SOLO + .02, -9, -6, 0xe8e4d8, 1.8);
  bloco(CHEIO, -25, -17, SOLO, SOLO + 3.9, -4, 6.4, 0x8a8a98); bloco(CHEIO, -17.02, -16.9, SOLO + .3, SOLO + 2.6, -3.6, 6, 0xfffbe8, 1.8); for (const z of [-1.7, .3, 2.3, 4.2]) bloco(CHEIO, -16.95, -16.86, SOLO + .2, SOLO + 2.7, z, z + .09, 0x60646c);
  const placa = (tex, w, h, x, y, z, ry = Math.PI / 2, f = 1.25) => { const m = poe(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(f, f, f), side: THREE.DoubleSide }))); m.position.set(x, y, z); m.rotation.y = ry; return m; };
  placa(pintar(1024, 128, (g, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.fillStyle = "#1f8f5a"; g.fillRect(0, 0, w, 22); g.fillRect(0, h - 34, w, 14); g.fillStyle = "#e88a1c"; g.fillRect(0, h - 18, w, 18); g.fillStyle = "#1f6b46"; g.font = `900 58px ${JP}`; g.textAlign = "center"; g.fillText("モリマート  24", w / 2, 82); }), 10.4, 1.1, -16.85, SOLO + 3.3, 1.2);
  const emPe = (txt, fundo, cor) => pintar(128, 512, (g, w, h) => { g.fillStyle = fundo; g.fillRect(0, 0, w, h); g.strokeStyle = cor; g.lineWidth = 7; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle"; const p = (h - 40) / txt.length; g.font = `900 ${Math.min(88, p * .92)}px ${JP}`; [...txt].forEach((l, i) => { g.save(); g.translate(w / 2, 20 + p * (i + .5)); if (l === "ー") g.rotate(Math.PI / 2); g.fillText(l, 0, 0); g.restore(); }); });
  for (const [t, a, b, x, y, z, w] of [["居酒屋", "#b3221a", "#fff3d6", -43, -1, -13, 2], ["カラオケ", "#1c2f8f", "#ffe45e", -43.5, 1.5, 19, 2.1], ["銭湯", "#0f5f68", "#e9fffb", -25, -3.6, 9.4, 1.4], ["薬局", "#0f7a4a", "#ffffff", -43, 0, -26, 2.4], ["ホテル", "#5a1f6b", "#ffd2f4", -66, 8, 27, 3]]) placa(emPe(t, a, b), w, w * (t.length > 1 ? 4 : 1.1), x, y, z, Math.PI / 2 - .35, 1.5);
  const halo = pintar(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.3, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  function brilhos(lista, cor, tam, forca) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(lista.flat(), 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: halo, color: cor, size: tam, transparent: true, opacity: forca, depthWrite: false, blending: THREE.AdditiveBlending })); p.frustumCulled = false; return poe(p); }
  const lampadas = [];
  for (let z = -206; z <= 214; z += 15) { // poste com transformador, luz e travessas
    const x = -7.4; bloco(CHEIO, x - .15, x + .15, SOLO, .2, z - .15, z + .15, 0x57546a); for (const y of [-.5, -1.3]) bloco(CHEIO, x - 1, x + 1, y, y + .12, z - .06, z + .06, 0x6a6678); bloco(CHEIO, x - .75, x - .25, -2.9, -1.9, z - .25, z + .25, 0x7d7a8c); bloco(CHEIO, x - 1.4, x, -5.2, -5.1, z - .05, z + .05, 0x6a6678); bloco(CHEIO, x - 1.6, x - 1.1, -5.32, -5.2, z - .12, z + .12, 0xfff2cf, 2); lampadas.push([x - 1.35, -5.4, z]);
  }
  const fios = []; for (const dx of [-.9, -.3, .4, .9]) for (let z = -206; z < 214; z += 15) for (let i = 0; i < 10; i++) for (const k of [i, i + 1]) { const t = k / 10; fios.push(-7.4 + dx, (dx < 0 ? -.38 : -1.18) - Math.sin(Math.PI * t) * .5, z + t * 15); }
  const gf = new THREE.BufferGeometry(); gf.setAttribute("position", new THREE.Float32BufferAttribute(fios, 3)); poe(new THREE.LineSegments(gf, new THREE.LineBasicMaterial({ color: 0x14131f })));
  brilhos(lampadas, 0xffd9a0, 5, .75); brilhos([[-16, SOLO + 1.6, -1], [-16, SOLO + 1.6, 3.4]], 0xe8fff0, 9, .35); brilhos([[TORRE[0] + 8, SOLO + ALT * .45, TORRE[1]]], 0xff7a35, 80, .3);

  // ---------- viaduto e trem ----------
  const XT = -37, YT = -4.6, FIM = 285; bloco(CHEIO, XT - 2, XT + 2, YT - 1, YT, -FIM, FIM, 0x6a6780); for (const s of [-1, 1]) bloco(CHEIO, XT + s * 1.97 - .08, XT + s * 1.97 + .08, YT, YT + .55, -FIM, FIM, 0x7d7a92); for (let z = -276; z < FIM; z += 12) bloco(CHEIO, XT - 1.2, XT + 1.2, SOLO, YT - 1, z - .8, z + .8, 0x55526c);
  for (let z = -270; z < FIM; z += 36) { bloco(CHEIO, XT - 2.2, XT - 2, YT, YT + 5.6, z - .1, z + .1, 0x7d7a92); bloco(CHEIO, XT - 2.2, XT + .3, YT + 5.2, YT + 5.3, z - .05, z + .05, 0x7d7a92); } bloco(CHEIO, XT - .02, XT + .02, YT + 4.72, YT + 4.76, -FIM, FIM, 0x2a2838);
  const trem = montarYamanote(acaso); trem.position.set(XT, YT, -150); trem.name = "trem"; cena.add(trem); moveis.push(trem);
  const vermelhas = brilhos(alertas, 0xff2a20, 4.5, 1);

  for (const l of [...PREDIOS, CHEIO]) { if (!l.g.length) continue; const m = new THREE.Mesh(mergeGeometries(l.g.map(g => { const s = g.index ? g.toNonIndexed() : g; s.clearGroups(); return s; })), l.m); l.g.forEach(g => g.dispose()); poe(m); }

  let t = 0;
  function andar(dt) {
    t += dt; vermelhas.material.opacity = Math.max(.08, Math.sin(t * 2.1)) ** 2;
    trem.position.z += dt * 17; if (trem.position.z > 300) trem.position.z = -560; // passa, some, e volta depois de um tempo
  }
  return { andar, fora, moveis };
}

// ---------- o trem: série E235 da linha Yamanote ----------
// 11 carros de inox com 4 portas verdes por lado (o verde fica nas portas, em pontinhos que somem para as bordas, sem faixa
// comprida) e a frente preta e reta com pontinhos verdes. Origem no trilho, na traseira; anda para +z.
function montarYamanote(acaso) {
  const VERDE = "#80c241", CARRO = 19.5, PASSO = 20, N = 11, MEIA = 1.42, Y0 = 1.02, Y1 = 3.45, trem = new THREE.Group();
  const pontos = (g, x0, x1, y0, y1, passo, forca) => { g.fillStyle = VERDE; for (let y = y0; y < y1; y += passo) for (let x = x0; x < x1; x += passo) { const r = passo * .62 * forca(x, y); if (r > .4) { g.beginPath(); g.arc(x + passo / 2, y + passo / 2, r, 0, 7); g.fill(); } } };
  const lado = pintar(2048, 256, (g, w, h) => {
    const m = w / CARRO, py = (y) => h * (1 - (y - Y0) / (Y1 - Y0)), d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#d9dde2"); d.addColorStop(.55, "#c3c8ce"); d.addColorStop(1, "#9aa0a8"); g.fillStyle = d; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(90,96,106,.35)"; for (const y of [1.25, 1.8, 3.3]) g.fillRect(0, py(y), w, 2);
    const janela = (x0, x1, y0, y1) => { g.fillStyle = "#23262c"; g.fillRect(x0 * m - 3, py(y1) - 3, (x1 - x0) * m + 6, py(y0) - py(y1) + 6); const l = g.createLinearGradient(0, py(y1), 0, py(y0)); l.addColorStop(0, "#fffbee"); l.addColorStop(1, "#ffeec4"); g.fillStyle = l; g.fillRect(x0 * m, py(y1), (x1 - x0) * m, py(y0) - py(y1)); };
    const gente = (x) => { g.fillStyle = ["#3a3f52", "#5a4148", "#46524a", "#2c2f3a"][acaso() * 4 | 0]; const b = py(1.98), q = m * .11; g.beginPath(); g.arc(x * m, b - m * .36, q, 0, 7); g.fill(); g.fillRect(x * m - q * 1.7, b - m * .24, q * 3.4, m * .24); };
    const PORTAS = [2.35, 7.28, 12.22, 17.15];
    for (const c of PORTAS) { // porta dupla verde, com os pontinhos se espalhando para os lados
      pontos(g, (c - 1.05) * m, (c + 1.05) * m, 0, h, 8, (x) => Math.max(0, 1 - (Math.abs(x / m - c) - .6) / .42) * .95);
      g.fillStyle = VERDE; g.fillRect((c - .66) * m, py(3.18), 1.32 * m, h); g.fillStyle = "#4c7d22"; g.fillRect((c - .66) * m, py(3.18), 1.32 * m, 3); g.fillRect(c * m - 1, py(3.18), 2, h); for (const s of [-1, 1]) { g.fillRect((c + s * .66) * m - 1, py(3.18), 2, h); janela(c + s * .34 - .2, c + s * .34 + .2, 2.02, 2.95); }
    }
    for (let i = 0; i < 3; i++) { const a = PORTAS[i] + 1.2, b = PORTAS[i + 1] - 1.2; janela(a, b, 1.98, 2.9); for (let x = a + .25; x < b - .1; x += .42) if (acaso() < .72) gente(x); g.fillStyle = "#23262c"; g.fillRect((a + (b - a) * .62) * m, py(2.9), 4, py(1.98) - py(2.9)); }
    janela(.35, 1.0, 1.98, 2.9); janela(18.5, 19.15, 1.98, 2.9);
    g.fillStyle = "#14161a"; g.fillRect(4.05 * m, py(3.26), 1.7 * m, py(3.0) - py(3.26)); g.fillStyle = "#a6e05a"; g.font = `800 23px ${JP}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("山手線", 4.9 * m, py(3.13)); // letreiro
  });
  const rosto = (cauda) => pintar(512, 560, (g, w, h) => {
    const px = (x) => w * (x + 1.475) / 2.95, py = (y) => h * (1 - (y - .55) / 3.1); g.fillStyle = "#c9ced4"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#0d0f12"; g.beginPath(); g.roundRect(px(-1.34), py(3.52), px(1.34) - px(-1.34), py(1.0) - py(3.52), 34); g.fill();
    pontos(g, px(-1.32), px(1.32), py(1.98), py(1.03), 13, (x, y) => Math.min(1, Math.max(0, (y - py(1.98)) / (py(1.12) - py(1.98)))) * .95); // o verde sobe em pontinhos
    const l = g.createLinearGradient(0, py(3.1), 0, py(2.0)); l.addColorStop(0, "#3c4658"); l.addColorStop(1, "#1b2029"); g.fillStyle = l; g.beginPath(); g.roundRect(px(-1.2), py(3.08), px(1.2) - px(-1.2), py(2.02) - py(3.08), 14); g.fill(); g.strokeStyle = "#07080a"; g.lineWidth = 5; g.beginPath(); g.moveTo(px(-.4), py(3.08)); g.lineTo(px(-.4), py(2.02)); g.stroke();
    g.fillStyle = "#050607"; g.fillRect(px(-.72), py(3.44), px(.72) - px(-.72), py(3.14) - py(3.44)); g.fillStyle = "#b8f060"; g.font = `800 40px ${JP}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("山手線", w / 2, py(3.285));
    for (const s of [-1, 1]) { g.fillStyle = cauda ? "#ff2a1c" : "#fffdf0"; g.beginPath(); g.roundRect(px(s * 1.03) - 34, py(3.4), 68, 26, 10); g.fill(); }
    g.fillStyle = "#3b3f46"; g.fillRect(0, py(.92), w, h);
  });
  // carroceria: perfil com ombros arredondados e saia para dentro, mais escuro no teto e embaixo
  const partes = [], c = new THREE.Color(), pinta = (g, cor, f = () => 1) => { const q = g.index ? g.toNonIndexed() : g, n = q.attributes.normal, k = new Float32Array(n.count * 3); q.clearGroups(); q.deleteAttribute("uv"); for (let i = 0; i < n.count; i++) { c.set(cor).multiplyScalar(f(n.getX(i), n.getY(i), n.getZ(i))); k.set([c.r, c.g, c.b], i * 3); } q.setAttribute("color", new THREE.BufferAttribute(k, 3)); partes.push(q); };
  const LUZ = (x, y, z) => y > .3 ? .62 + (1 - y) * .5 : y < -.5 ? .3 : Math.abs(z) > .5 ? .35 : .95, cx = (w, h, d, x, y, z, cor) => pinta(new THREE.BoxGeometry(w, h, d).translate(x, y, z), cor, LUZ);
  const perfil = new THREE.Shape(); perfil.moveTo(-1.36, .95); perfil.lineTo(1.36, .95); perfil.lineTo(MEIA, 1.15); perfil.lineTo(MEIA, 3.3); perfil.bezierCurveTo(MEIA, 3.62, 1.1, 3.72, .7, 3.76); perfil.lineTo(-.7, 3.76); perfil.bezierCurveTo(-1.1, 3.72, -MEIA, 3.62, -MEIA, 3.3); perfil.lineTo(-MEIA, 1.15); perfil.closePath();
  const lados = [], caras = [];
  for (let i = 0; i < N; i++) {
    const z = i * PASSO; pinta(new THREE.ExtrudeGeometry(perfil, { depth: CARRO, bevelEnabled: false, curveSegments: 5 }).translate(0, 0, z), 0xc4c9d0, LUZ);
    for (const s of [-1, 1]) lados.push(new THREE.PlaneGeometry(CARRO, Y1 - Y0 - .18).rotateY(s * Math.PI / 2).translate(s * (MEIA + .012), (Y0 + Y1) / 2, z + CARRO / 2));
    if (i < N - 1) cx(2.3, 2.5, PASSO - CARRO + .1, 0, 2.25, z + CARRO + .25, 0x2c2e36); // sanfona
    for (const t of [3, CARRO - 3]) { cx(2.1, .5, 2.7, 0, .5, z + t, 0x3a3b46); for (const e of [-1.05, 1.05]) for (const x of [-.95, .95]) pinta(new THREE.CylinderGeometry(.42, .42, .14, 14).rotateZ(Math.PI / 2).translate(x, .42, z + t + e), 0x55575f, LUZ); }
    cx(2.4, .5, 6.4, 0, .68, z + CARRO / 2, 0x44464f); cx(1.9, .34, 4, 0, 3.9, z + CARRO / 2, 0xaab0b8);  // caixas embaixo e ar-condicionado
    if (i % 3 === 1) { const b = (y0, z0, y1, z1) => pinta(new THREE.BoxGeometry(.07, Math.hypot(y1 - y0, z1 - z0), .07).rotateX(Math.atan2(z1 - z0, y1 - y0)).translate(0, (y0 + y1) / 2, z + 4 + (z0 + z1) / 2), 0x8d929b); b(3.78, 0, 4.25, .75); b(4.25, .75, 4.68, .1); cx(1.5, .05, .12, 0, 4.7, z + 4.1, 0x9aa0a8); } // pantógrafo
  }
  const FIMT = (N - 1) * PASSO + CARRO; for (const [z, s] of [[FIMT + .03, 1], [-.03, -1]]) { const g = new THREE.PlaneGeometry(2.86, 3.0).translate(0, 2.12, 0); if (s < 0) g.rotateY(Math.PI); caras.push(g.translate(0, 0, z)); cx(2.6, .45, .5, 0, .62, z - s * .2, 0x30323a); }
  const cor = new THREE.MeshBasicMaterial({ vertexColors: true }), junta = (l) => mergeGeometries(l);
  trem.add(new THREE.Mesh(junta(partes), cor), new THREE.Mesh(junta(lados), new THREE.MeshBasicMaterial({ map: lado })), new THREE.Mesh(caras[0], new THREE.MeshBasicMaterial({ map: rosto(false) })), new THREE.Mesh(caras[1], new THREE.MeshBasicMaterial({ map: rosto(true) })));
  for (const x of [-1.03, 1.03]) { const f = new THREE.Mesh(new THREE.CircleGeometry(.2, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false })); f.position.set(x, 3.33, FIMT + .05); f.scale.y = .45; trem.add(f); }
  return trem;
}
