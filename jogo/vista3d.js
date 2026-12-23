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

  // ---------- céu com lua, estrelas e o Fuji ao longe ----------
  const ceu = pintar(2048, 1024, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h); [[0, "#0a0f2c"], [.45, "#232658"], [.72, "#5b4279"], [.88, "#b4687a"], [1, "#e79a72"]].forEach(([p, c]) => d.addColorStop(p, c)); g.fillStyle = d; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(255,250,235,${rnd(.2, .9) * (1 - i / 700)})`; const y = Math.pow(acaso(), 1.7) * h * .62; g.fillRect(rnd(0, w), y, rnd(1, 2.4), rnd(1, 2.4)); }
    const lx = w * .37, ly = h * .3, r = g.createRadialGradient(lx, ly, 20, lx, ly, 170); r.addColorStop(0, "rgba(255,244,214,.55)"); r.addColorStop(1, "rgba(255,244,214,0)"); g.fillStyle = r; g.fillRect(lx - 170, ly - 170, 340, 340);
    g.fillStyle = "#fff6dc"; g.beginPath(); g.arc(lx, ly, 30, 0, 7); g.fill(); g.fillStyle = "rgba(190,176,150,.35)"; for (const [x, y, q] of [[-9, -6, 8], [8, 5, 10], [-4, 13, 5]]) { g.beginPath(); g.arc(lx + x, ly + y, q, 0, 7); g.fill(); }
    for (let i = 0; i < 9; i++) { const y = h * rnd(.6, .85); g.fillStyle = `rgba(${acaso() < .5 ? "60,44,96" : "226,140,140"},.22)`; g.beginPath(); g.ellipse(rnd(0, w), y, rnd(120, 360), rnd(5, 15), 0, 0, 7); g.fill(); }
    const fx = w * .66, fy = h; g.fillStyle = "#3d3566"; g.beginPath(); g.moveTo(fx - 400, fy); g.bezierCurveTo(fx - 200, fy - 70, fx - 95, fy - 190, fx - 38, fy - 224); g.lineTo(fx + 36, fy - 222); g.bezierCurveTo(fx + 100, fy - 185, fx + 210, fy - 66, fx + 420, fy); g.fill();
    g.fillStyle = "#cfc3df"; g.beginPath(); g.moveTo(fx - 38, fy - 224); g.lineTo(fx + 36, fy - 222); g.lineTo(fx + 84, fy - 172); [58, 40, 20, 2, -18, -34, -56, -82].forEach((x, i) => g.lineTo(fx + x, fy - (i % 2 ? 176 : 150))); g.fill();
  });
  const domo = poe(new THREE.Mesh(new THREE.CylinderGeometry(290, 290, 230, 48, 1, true, Math.PI, Math.PI), new THREE.MeshBasicMaterial({ map: ceu, side: THREE.BackSide, fog: false }))); domo.position.y = 90;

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
  bloco(CHEIO, -300, -4.5, SOLO - .3, SOLO - .05, -200, 200, 0x24233a); bloco(CHEIO, -15, -8, SOLO - .05, SOLO, -90, 90, 0x3a3a4c, 1.4);
  for (let z = -60; z < 60; z += 3) bloco(CHEIO, -11.6, -11.45, SOLO, SOLO + .02, z, z + 1.5, 0xe8e4d8, 1.6);
  for (let i = 0; i < 7; i++) bloco(CHEIO, -14.4 + i * .95, -13.9 + i * .95, SOLO, SOLO + .02, -9, -6, 0xe8e4d8, 1.8);
  bloco(CHEIO, -25, -17, SOLO, SOLO + 3.9, -4, 6.4, 0x8a8a98); bloco(CHEIO, -17.02, -16.9, SOLO + .3, SOLO + 2.6, -3.6, 6, 0xfffbe8, 1.8); for (const z of [-1.7, .3, 2.3, 4.2]) bloco(CHEIO, -16.95, -16.86, SOLO + .2, SOLO + 2.7, z, z + .09, 0x60646c);
  const placa = (tex, w, h, x, y, z, ry = Math.PI / 2, f = 1.25) => { const m = poe(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(f, f, f), side: THREE.DoubleSide }))); m.position.set(x, y, z); m.rotation.y = ry; return m; };
  placa(pintar(1024, 128, (g, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.fillStyle = "#1f8f5a"; g.fillRect(0, 0, w, 22); g.fillRect(0, h - 34, w, 14); g.fillStyle = "#e88a1c"; g.fillRect(0, h - 18, w, 18); g.fillStyle = "#1f6b46"; g.font = `900 58px ${JP}`; g.textAlign = "center"; g.fillText("モリマート  24", w / 2, 82); }), 10.4, 1.1, -16.85, SOLO + 3.3, 1.2);
  const emPe = (txt, fundo, cor) => pintar(128, 512, (g, w, h) => { g.fillStyle = fundo; g.fillRect(0, 0, w, h); g.strokeStyle = cor; g.lineWidth = 7; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle"; const p = (h - 40) / txt.length; g.font = `900 ${Math.min(88, p * .92)}px ${JP}`; [...txt].forEach((l, i) => { g.save(); g.translate(w / 2, 20 + p * (i + .5)); if (l === "ー") g.rotate(Math.PI / 2); g.fillText(l, 0, 0); g.restore(); }); });
  for (const [t, a, b, x, y, z, w] of [["居酒屋", "#b3221a", "#fff3d6", -43, -1, -13, 2], ["カラオケ", "#1c2f8f", "#ffe45e", -43.5, 1.5, 19, 2.1], ["銭湯", "#0f5f68", "#e9fffb", -25, -3.6, 9.4, 1.4], ["薬局", "#0f7a4a", "#ffffff", -43, 0, -26, 2.4], ["ホテル", "#5a1f6b", "#ffd2f4", -66, 8, 27, 3]]) placa(emPe(t, a, b), w, w * (t.length > 1 ? 4 : 1.1), x, y, z, Math.PI / 2 - .35, 1.5);
  const halo = pintar(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.3, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  function brilhos(lista, cor, tam, forca) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(lista.flat(), 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: halo, color: cor, size: tam, transparent: true, opacity: forca, depthWrite: false, blending: THREE.AdditiveBlending })); p.frustumCulled = false; return poe(p); }
  const lampadas = [];
  for (let z = -56; z <= 64; z += 15) { // poste com transformador, luz e travessas
    const x = -7.4; bloco(CHEIO, x - .15, x + .15, SOLO, .2, z - .15, z + .15, 0x57546a); for (const y of [-.5, -1.3]) bloco(CHEIO, x - 1, x + 1, y, y + .12, z - .06, z + .06, 0x6a6678); bloco(CHEIO, x - .75, x - .25, -2.9, -1.9, z - .25, z + .25, 0x7d7a8c); bloco(CHEIO, x - 1.4, x, -5.2, -5.1, z - .05, z + .05, 0x6a6678); bloco(CHEIO, x - 1.6, x - 1.1, -5.32, -5.2, z - .12, z + .12, 0xfff2cf, 2); lampadas.push([x - 1.35, -5.4, z]);
  }
  const fios = []; for (const dx of [-.9, -.3, .4, .9]) for (let z = -56; z < 64; z += 15) for (let i = 0; i < 10; i++) for (const k of [i, i + 1]) { const t = k / 10; fios.push(-7.4 + dx, (dx < 0 ? -.38 : -1.18) - Math.sin(Math.PI * t) * .5, z + t * 15); }
  const gf = new THREE.BufferGeometry(); gf.setAttribute("position", new THREE.Float32BufferAttribute(fios, 3)); poe(new THREE.LineSegments(gf, new THREE.LineBasicMaterial({ color: 0x14131f })));
  brilhos(lampadas, 0xffd9a0, 5, .75); brilhos([[-16, SOLO + 1.6, -1], [-16, SOLO + 1.6, 3.4]], 0xe8fff0, 9, .35); brilhos([[TORRE[0] + 8, SOLO + ALT * .45, TORRE[1]]], 0xff7a35, 80, .3);

  // ---------- viaduto e trem ----------
  const XT = -37, YT = -4.6; bloco(CHEIO, XT - 2, XT + 2, YT - 1, YT, -160, 160, 0x6a6780); bloco(CHEIO, XT + 1.9, XT + 2.05, YT, YT + .8, -160, 160, 0x7d7a92); for (let z = -156; z < 160; z += 12) bloco(CHEIO, XT - 1.2, XT + 1.2, SOLO, YT - 1, z - .8, z + .8, 0x55526c);
  const vagao = pintar(1024, 160, (g, w, h) => { g.fillStyle = "#c9cdd4"; g.fillRect(0, 0, w, h); g.fillStyle = "#4fae5a"; g.fillRect(0, 98, w, 16); g.fillRect(0, 10, w, 9); for (let i = 0; i < 4; i++) { const x = 20 + i * 256; g.fillStyle = "#fff3cf"; g.fillRect(x + 74, 30, 128, 56); g.fillStyle = "#ffeab4"; g.fillRect(x, 28, 26, 112); g.fillRect(x + 30, 28, 26, 112); g.fillStyle = "rgba(50,40,50,.75)"; for (let k = 0; k < 4; k++) if (acaso() < .7) { const px = x + 84 + k * 30; g.beginPath(); g.arc(px, 56, 7, 0, 7); g.fill(); g.fillRect(px - 9, 63, 18, 23); } } });
  const trem = new THREE.Group(), gv = new THREE.BoxGeometry(2.7, 3, 19.4), mv = [new THREE.MeshBasicMaterial({ map: vagao }), new THREE.MeshBasicMaterial({ color: 0x8b8f9a })], caixas = [mv[0], mv[0], mv[1], mv[1], mv[1], mv[1]];
  for (let i = 0; i < 7; i++) { const v = new THREE.Mesh(gv, caixas); v.position.set(0, 1.75, i * 20); trem.add(v); } trem.position.set(XT, YT, -40); cena.add(trem); moveis.push(trem);
  const vermelhas = brilhos(alertas, 0xff2a20, 4.5, 1);

  for (const l of [...PREDIOS, CHEIO]) { if (!l.g.length) continue; const m = new THREE.Mesh(mergeGeometries(l.g.map(g => { const s = g.index ? g.toNonIndexed() : g; s.clearGroups(); return s; })), l.m); l.g.forEach(g => g.dispose()); poe(m); }

  let t = 0;
  function andar(dt) {
    t += dt; vermelhas.material.opacity = Math.max(.08, Math.sin(t * 2.1)) ** 2;
    trem.position.z += dt * 17; if (trem.position.z > 260) trem.position.z = -420; // passa, some, e volta depois de um tempo
  }
  return { andar, fora, moveis };
}
