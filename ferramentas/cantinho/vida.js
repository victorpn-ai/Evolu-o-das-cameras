// O que faz a versão 4 parecer habitada: rastros de quem estava ali agora há pouco e coisas que se mexem sozinhas.
// História: alguém separava fotos para levar, descascou uma mexerica, anotou alguma coisa e levantou. Volta logo: o chá ainda está quente.
// Material e luz são os da versão 1. porVida(cena) devolve andar(t), com t em segundos.
import * as THREE from "three";
import { mat, caixa, cano, torno, bola, cabo, placa, grupo, pintar } from "../../jogo/formas3d.js";

const JP = `"Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif`, MAO = `"Segoe Print","Bradley Hand",cursive`;
const decalque = (w, h, desenha) => new THREE.MeshStandardMaterial({ map: pintar(w, h, desenha), roughness: .95, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
const deitar = (o) => { o.rotation.x = -Math.PI / 2; return o; };

export function porVida(cena) {
  const v = new THREE.Group(); cena.add(v); const T = .33, mexe = [];
  const PAPEL = mat(0xf4eedf, .9), PRETO = mat(0x1d1c1b, .5), COURO = mat(0x5a3620, .75), ACO = mat(0xbfc2c5, .3, .9), LARANJA = mat(0xe8871e, .55), CASCA = mat(0xef9a3a, .8, 0, { side: THREE.DoubleSide }), LOUCA = mat(0xe9ebe6, .25), LONA = mat(0x5c5236, .95), VERDE = mat(0x5d8136, .8, 0, { side: THREE.DoubleSide });

  // ---------- em cima da mesa ----------
  // a alça da câmera, largada como caiu; a tampa da lente ao lado
  cabo(v, [[.869, .392, 1.234], [.822, .362, 1.225], [.762, .335, 1.16], [.735, .334, 1.06], [.8, .334, .985], [.885, .334, 1.01], [.955, .338, 1.075], [1.002, .366, 1.13], [.991, .392, 1.166]], .0042, COURO, 70);
  const tampa = grupo(v, .93, T, 1.395, .4); cano(tampa, .026, .026, .006, 0, 0, 0, PRETO, 32); cano(tampa, .02, .02, .001, 0, .006, 0, ACO, 32);
  // mexerica meio comida num pires, com a casca aberta em flor
  const pr = grupo(v, 1.232, T, .965); torno(pr, [[0, 0], [.034, 0], [.062, .012], [.06, .014], [.033, .004], [0, .004]], 0, 0, 0, LOUCA);
  for (let i = 0; i < 6; i++) { const a = i * .62 + .3, g = bola(pr, .017, Math.cos(a) * .011 - .012, .018, Math.sin(a) * .011, LARANJA); g.scale.set(.95, .9, .42); g.rotation.y = -a + Math.PI / 2; }
  for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.024, 10, 8, i * 1.256, 1.05, Math.PI * .42, Math.PI * .5), CASCA); s.position.set(.031, .03, .012); s.rotation.set(.35 * Math.cos(i), 0, .35 * Math.sin(i)); s.castShadow = true; pr.add(s); }
  // marcas redondas de copo no tampo
  const marca = deitar(placa(v, .2, .14, 1.17, T + .0008, 1.13, decalque(400, 280, (g) => { g.strokeStyle = "rgba(240,205,160,.42)"; g.lineWidth = 5; g.beginPath(); g.arc(120, 150, 58, .4, 5.7); g.stroke(); g.lineWidth = 3; g.strokeStyle = "rgba(240,205,160,.28)"; g.beginPath(); g.arc(205, 120, 56, 1, 6.6); g.stroke(); }))); marca.castShadow = false;
  // o vapor do chá: três véus que sobem e somem
  const veu = pintar(128, 256, (g, w, h) => { g.filter = "blur(9px)"; g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 13; g.beginPath(); g.moveTo(64, h - 24); g.bezierCurveTo(14, 180, 112, 128, 58, 84); g.bezierCurveTo(34, 58, 78, 44, 66, 26); g.stroke(); });
  const vapor = [0, 1, 2].map(i => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.06, .17), new THREE.MeshBasicMaterial({ map: veu, transparent: true, depthWrite: false, opacity: 0, side: THREE.DoubleSide })); v.add(p); return p; });
  mexe.push((t, cam) => vapor.forEach((p, i) => { const f = (t * .19 + i / 3) % 1; p.position.set(1.27 + Math.sin(t * .9 + i * 2) * .007, T + .075 + f * .1, 1.084 + Math.cos(t * .7 + i) * .004); p.scale.set(.7 + f * .7, .6 + f * .6, 1); p.material.opacity = Math.sin(f * Math.PI) * .5; if (cam) p.rotation.y = Math.atan2(cam.position.x - p.position.x, cam.position.z - p.position.z) + (i - 1) * .3; }));

  // ---------- no chão, ao lado da almofada ----------
  // caderno aberto com anotações, caneta sem tampa e os óculos por cima
  const cad = grupo(v, .72, .002, 1.86, .38), folha = (lado) => pintar(420, 600, (g, w, h) => {
    g.fillStyle = "#f6f0e0"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(70,100,140,.25)"; for (let y = 70; y < h; y += 38) { g.beginPath(); g.moveTo(20, y); g.lineTo(w - 20, y); g.stroke(); }
    g.fillStyle = "#27324d"; g.font = `30px ${MAO}`; (lado ? ["Sensō-ji, 6h30", "f/8   1/125", "chegar antes", "do sol", "", "levar 2 rolos!"] : ["rolo 14", "Fuji de manhã  ✓", "torii         ✓", "trem   tremeu", ""]).forEach((s, i) => g.fillText(s, 34, 100 + i * 76));
    if (!lado) { g.strokeStyle = "#27324d"; g.lineWidth = 3; g.strokeRect(70, 440, 260, 120); g.beginPath(); g.moveTo(80, 552); g.lineTo(190, 470); g.lineTo(300, 552); g.stroke(); } else { g.strokeStyle = "#b8432f"; g.lineWidth = 5; g.beginPath(); g.ellipse(150, 468, 130, 34, -.05, 0, 6.5); g.stroke(); }
  });
  caixa(cad, .3, .004, .21, 0, 0, 0, COURO, .001);
  for (const l of [0, 1]) { const geo = new THREE.PlaneGeometry(.145, .205, 12, 1).rotateX(-Math.PI / 2), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const u = l ? (p.getX(i) + .0725) / .145 : (.0725 - p.getX(i)) / .145; p.setY(i, .008 + Math.sin(Math.min(1, u * 1.25) * Math.PI) * .009); } geo.computeVertexNormals(); const f = new THREE.Mesh(geo, mat(0xffffff, .9, 0, { map: folha(l), side: THREE.DoubleSide })); f.position.x = l ? .0735 : -.0735; f.castShadow = f.receiveShadow = true; cad.add(f); }
  const can = cano(cad, .0045, .0045, .125, .02, 0, 0, mat(0x23406e, .3)); can.rotation.set(Math.PI / 2, 0, .9); can.position.set(.1, .023, .06);
  const oc = grupo(cad, -.075, .02, -.02, .5); for (const x of [-.032, .032]) { const a = new THREE.Mesh(new THREE.TorusGeometry(.024, .0017, 8, 32), PRETO); a.position.set(x, .018, 0); a.rotation.x = -.25; a.castShadow = true; oc.add(a); cabo(oc, [[x * 1.78, .026, 0], [x * 1.85, .02, -.06], [x * 1.7, .004, -.115]], .0015, PRETO, 14); } cabo(oc, [[-.009, .024, 0], [0, .028, .002], [.009, .024, 0]], .0015, PRETO, 8);
  // palha gasta onde sempre se senta
  const gasto = deitar(placa(v, 1.15, .85, 1.1, .0009, 1.72, decalque(512, 384, (g, w, h) => { const d = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2.1); d.addColorStop(0, "rgba(236,214,150,.5)"); d.addColorStop(1, "rgba(236,214,150,0)"); g.setTransform(1, 0, 0, .75, 0, h * .125); g.fillStyle = d; g.fillRect(0, -80, w, h * 1.5); }))); gasto.castShadow = false;
  // a bolsa que acabou de chegar, aberta, encostada na parede
  const bo = grupo(v, 2.36, 0, .2, -.32); caixa(bo, .34, .24, .15, 0, 0, 0, LONA, .03); caixa(bo, .3, .02, .11, 0, .225, 0, PRETO, .008); const aba = caixa(bo, .345, .012, .2, 0, .2, -.1, mat(0x6b5f3f, .95), .005); aba.rotation.x = .75; aba.position.set(0, .285, -.13); caixa(bo, .16, .11, .02, 0, .05, .08, mat(0x6b5f3f, .95), .008);
  cabo(bo, [[-.165, .2, 0], [-.23, .13, .06], [-.25, .012, .16], [-.1, .01, .25], [.08, .012, .2], [.2, .04, .12], [.17, .2, 0]], .008, LONA, 60); const rolo = grupo(bo, .07, .235, .01, .4); rolo.rotation.z = .5; cano(rolo, .015, .015, .05, 0, 0, 0, mat(0x3e7a4d, .6), 24);
  // o fio da luminária até a tomada
  cabo(v, [[.27, .008, .22], [.2, .006, .2], [.16, .005, .3], [.09, .005, .36], [.022, .02, .4], [.016, .14, .42], [.012, .2, .42]], .003, PRETO, 40); caixa(v, .008, .11, .07, .004, .16, .42, mat(0xe9e2d0, .5), .003);

  // ---------- nas paredes ----------
  // altura das crianças riscada no pilar
  placa(v, .09, .62, .05, 1.0, .1012, decalque(180, 1240, (g, w) => { g.fillStyle = g.strokeStyle = "rgba(28,16,8,.85)"; g.lineWidth = 5; g.font = `600 34px ${JP}`; [["ゆき 9才", 110], ["ゆき 8才", 270], ["けん 7才", 380], ["ゆき 6才", 590], ["けん 5才", 730], ["けん 4才", 930]].forEach(([s, y], i) => { g.beginPath(); g.moveTo(8, y); g.lineTo(w * (.5 + (i % 3) * .12), y + (i % 2 ? 4 : -3)); g.stroke(); g.fillText(s, 14, y - 12, w - 24); }); })).castShadow = false;
  // folhinha com os dias riscados e um dia marcado
  const cal = grupo(v, 2.21, 1.06, .004); placa(cal, .27, .38, 0, .19, 0, mat(0xffffff, .85, 0, { map: pintar(540, 760, (g, w, h) => {
    g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, w, h); const c = g.createLinearGradient(0, 0, 0, 300); c.addColorStop(0, "#f0b27a"); c.addColorStop(1, "#f7e3c4"); g.fillStyle = c; g.fillRect(0, 0, w, 300); g.fillStyle = "#54607c"; g.beginPath(); g.moveTo(40, 300); g.lineTo(240, 110); g.lineTo(300, 110); g.lineTo(500, 300); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(203, 145); g.lineTo(240, 110); g.lineTo(300, 110); g.lineTo(337, 145); g.lineTo(290, 135); g.lineTo(268, 158); g.lineTo(245, 134); g.fill();
    g.fillStyle = "#2a2824"; g.font = `800 60px ${JP}`; g.fillText("八月", 36, 378); g.font = `600 30px ${JP}`; for (let d = 1; d <= 31; d++) { const x = 40 + ((d + 2) % 7) * 70, y = 440 + Math.floor((d + 2) / 7) * 62; g.fillStyle = (d + 2) % 7 ? "#2a2824" : "#c0392b"; g.fillText(d, x, y); if (d < 17) { g.strokeStyle = "rgba(40,60,110,.8)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 4, y + 4); g.lineTo(x + 36, y - 26); g.stroke(); } if (d === 18) { g.strokeStyle = "#d1392b"; g.lineWidth = 6; g.beginPath(); g.ellipse(x + 17, y - 10, 32, 27, .1, .3, 6.9); g.stroke(); } }
  }) })); cal.children[0].rotation.x = -.02; caixa(cal, .27, .014, .006, 0, .375, .002, ACO, .002);
  // mancha clara onde morava outro quadro, com o prego ainda lá
  const claro = placa(v, .3, .38, .0015, 1.32, 1.72, decalque(300, 380, (g, w, h) => { g.filter = "blur(5px)"; g.fillStyle = "rgba(255,244,214,.42)"; g.fillRect(14, 14, w - 28, h - 28); })); claro.rotation.y = Math.PI / 2; claro.castShadow = false; const prego = cano(v, .003, .003, .018, 0, 0, 0, PRETO, 8); prego.rotation.z = Math.PI / 2; prego.position.set(.009, 1.47, 1.72);
  // fotos secando num barbante, que balançam
  const ponta = [[.006, 1.6, .16], [.02, 1.535, .52], [.006, 1.6, .9]]; cabo(v, ponta, .0016, PAPEL, 24);
  [[.27, 1.577, 0], [.45, 1.541, 1], [.65, 1.545, 2]].forEach(([z, y, k], i) => {
    const f = grupo(v, .022, y, z, Math.PI / 2); placa(f, .1, .12, 0, -.066, 0, mat(0xffffff, .5, 0, { side: THREE.DoubleSide, map: pintar(300, 360, (g, w, h) => {
      g.fillStyle = "#fbf9f2"; g.fillRect(0, 0, w, h); g.save(); g.beginPath(); g.rect(22, 22, 256, 256); g.clip(); const c = g.createLinearGradient(0, 22, 0, 278); [["#f3b66e", "#8a5b74"], ["#a9d0e4", "#e9e2c4"], ["#e6c3cb", "#f7ece6"]][k].forEach((x, j) => c.addColorStop(j, x)); g.fillStyle = c; g.fillRect(0, 0, w, h);
      if (k === 0) { g.fillStyle = "#3a2030"; for (const [x, w2, y2] of [[80, 14, 120], [206, 14, 120]]) g.fillRect(x, y2, w2, 170); g.fillRect(50, 104, 200, 16); g.fillRect(70, 136, 160, 10); } else if (k === 1) { g.fillStyle = "#3f5f7f"; g.fillRect(0, 190, w, 100); g.fillStyle = "#c94a35"; g.fillRect(110, 160, 90, 26); g.fillRect(150, 110, 6, 50); } else { g.fillStyle = "#6b4636"; g.fillRect(140, 130, 16, 160); g.fillStyle = "#e58fa3"; for (let j = 0; j < 50; j++) { g.beginPath(); g.arc(150 + Math.cos(j * 2.4) * j * 2, 110 + Math.sin(j * 2.4) * j * 1.3, 13, 0, 7); g.fill(); } } g.restore();
    }) })).castShadow = true; caixa(f, .009, .028, .009, 0, -.016, .002, mat(0xc99a5b, .7), .001); mexe.push(t => { f.rotation.x = Math.sin(t * 1.1 + i * 1.7) * .05 + Math.sin(t * 2.3 + i) * .02; });
  });
  // pano esquecido na gaveta aberta
  const pg = new THREE.PlaneGeometry(.12, .12, 12, 10), pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) { const k = .06 - pp.getY(i); pp.setXYZ(i, pp.getX(i), -Math.max(0, k - .03), Math.min(k, .03) + Math.sin(pp.getX(i) * 90) * .004); } pg.computeVertexNormals(); const pano = new THREE.Mesh(pg, mat(0xb5524a, 1, 0, { side: THREE.DoubleSide })); pano.castShadow = pano.receiveShadow = true; pano.position.set(.457, .415, 1.39); pano.rotation.y = Math.PI / 2; v.add(pano);

  // ---------- o que vem de fora ----------
  // sino de vento: o vidro mal se mexe, a tira de papel gira
  const si = grupo(v, 1.62, 1.7, .075), sino = grupo(si, 0, -.13, 0); cabo(si, [[0, 0, 0], [0, -.09, 0]], .001, PRETO, 4);
  torno(sino, [[.004, .045], [.022, .04], [.034, .022], [.035, .004], [.028, -.01]], 0, 0, 0, new THREE.MeshStandardMaterial({ color: 0x9fd0dc, roughness: .05, transparent: true, opacity: .5, side: THREE.DoubleSide })); torno(sino, [[.0345, .012], [.0352, .018], [.034, .023]], 0, 0, 0, mat(0xc8402f, .4)); cabo(sino, [[0, .02, 0], [0, -.05, 0]], .0008, PRETO, 4);
  const tira = grupo(sino, 0, -.05, 0); placa(tira, .034, .15, 0, -.075, 0, mat(0xffffff, .9, 0, { side: THREE.DoubleSide, map: pintar(68, 300, (g, w, h) => { g.fillStyle = "#f7f1e2"; g.fillRect(0, 0, w, h); g.fillStyle = "#c8402f"; g.font = `800 46px ${JP}`; g.fillText("涼", 11, 80); g.fillText("風", 11, 140); }) })).castShadow = true;
  mexe.push(t => { const b = .5 + .5 * Math.sin(t * .37); si.rotation.z = Math.sin(t * 1.9) * .05 * b; si.rotation.x = Math.sin(t * 1.5) * .06 * b; tira.rotation.y = Math.sin(t * 1.3) * .9; tira.rotation.x = -.12 * b + Math.sin(t * 2.6) * .12 * b; });
  // um galho lá fora: a sombra das folhas anda pelo tatame
  const galho = grupo(v, 2.5, 2.15, -1.15), folhaG = new THREE.CircleGeometry(.05, 6).scale(1, .42, 1).translate(.05, 0, 0), N = 90, folhas = new THREE.InstancedMesh(folhaG, VERDE, N), D = new THREE.Object3D(), ONDE = [];
  for (const p of [[[0, .1, 0], [-.45, 0, .1], [-.95, -.2, .12], [-1.35, -.5, .1]], [[-.45, 0, .1], [-.7, -.28, .2], [-.85, -.62, .22]], [[-.95, -.2, .12], [-1.1, .02, 0], [-1.4, .05, 0]]]) { cabo(galho, p, .009, mat(0x4b3626, .9), 24); const c = new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(...q))); for (let i = 0; i < N / 3; i++) ONDE.push([c.getPoint(.12 + .88 * i / (N / 3 - 1)), i * 2.4 + p[1][0], Math.sin(i * 7.7)]); }
  folhas.castShadow = true; folhas.frustumCulled = false; galho.add(folhas);
  mexe.push(t => { const ar = .6 + .4 * Math.sin(t * .31); galho.rotation.z = Math.sin(t * .8) * .022 * ar; galho.rotation.x = Math.sin(t * .6 + 1) * .02 * ar; ONDE.forEach(([p, a, k], i) => { D.position.copy(p); D.rotation.set(k * .8 + Math.sin(t * 2.1 + i) * .22 * ar, a, Math.sin(a) * .5 - .35 + Math.sin(t * 1.7 + i * .7) * .16 * ar); D.scale.setScalar(.8 + .35 * Math.abs(k)); D.updateMatrix(); folhas.setMatrixAt(i, D.matrix); }); folhas.instanceMatrix.needsUpdate = true; });
  // poeira que aparece só onde o sol passa
  const NP = 70, pos = new Float32Array(NP * 3), sorte = Array.from({ length: NP }, (_, i) => [0, 1, 2].map(k => (Math.sin(i * 127.1 + k * 311.7) * 43758.5453 % 1 + 1) % 1)), po = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(pos, 3)), new THREE.PointsMaterial({ color: 0xffe2b0, size: .0055, transparent: true, opacity: .55, depthWrite: false, map: pintar(32, 32, (g) => { const d = g.createRadialGradient(16, 16, 0, 16, 16, 16); d.addColorStop(0, "#fff"); d.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = d; g.fillRect(0, 0, 32, 32); }) })); po.frustumCulled = false; v.add(po);
  mexe.push(t => { sorte.forEach(([a, b, c], i) => { const f = (c + t * .008 * (1 + a)) % 1, w = 1.2 + a * .7, h = .5 + b * 1.1; pos[i * 3] = w - f * .85 + Math.sin(t * .3 + i) * .02; pos[i * 3 + 1] = h - f * 1.1 + Math.sin(t * .5 + i * 2) * .03; pos[i * 3 + 2] = .05 + f * 1.34; }); po.geometry.attributes.position.needsUpdate = true; });

  const andar = (t, cam) => mexe.forEach(f => f(t, cam)); andar(0); return andar;
}
