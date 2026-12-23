// A rua da loja vira Shibuya: o cruzamento com telões e a torre redonda de um lado, o viaduto da JR com o trem do outro,
// gente andando, carros passando, árvores com as luzinhas de dezembro e o reflexo dos letreiros no asfalto molhado.
//
// É chamado por escada.js, que empresta as ferramentas dela (f) e a cena. Nada aqui acende luz de verdade: tudo que
// brilha é material aceso, para não pesar. O que se mexe fica em andar(dt); o resto entra nos lotes de escada.js.
// Marcas, lojas e anúncios são inventados.
import * as THREE from "three";
import { mergeGeometries } from "./vendor/addons/utils/BufferGeometryUtils.js";
import { GLTFLoader } from "./vendor/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "./vendor/addons/libs/meshopt_decoder.module.js";

export const PRACA = 21.3;          // a partir deste x a rua se abre no cruzamento
const VIADUTO = [-31, -26.4];       // x do viaduto

export function montarShibuya({ fora, f, Q, H, ZF, ZMEIO, ZLA, ZP, obstaculos }) {
  const { acaso, rnd, sorteia, tela, textura, graos, liso, matriz, por, bloco, cano, letreiro, aceso, impresso, chapa, halo, FONTE, MINCHO } = f;
  const RUA = H - .12;

  // ---------- asfalto molhado ----------
  // Meio transparente: embaixo dele está a rua de cabeça para baixo (veja espelhar), e as poças deixam ver mais.
  const molhado = tela(1024, 1024, (g, w, h) => {
    g.fillStyle = "rgba(34,35,40,.9)"; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = "destination-out"; g.filter = "blur(22px)";
    for (let i = 0; i < 26; i++) { const x = rnd(0, w), y = rnd(0, h), a = rnd(50, 170), b = rnd(18, 60); g.fillStyle = `rgba(0,0,0,${rnd(.25, .6)})`; for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.beginPath(); g.ellipse(x + dx, y + dy, a, b, 0, 0, 7); g.fill(); } }
    g.filter = "none"; g.globalCompositeOperation = "source-atop"; graos(g, w, h, 60000, .28, 3);
  });
  const tm = textura(molhado); tm.wrapS = tm.wrapT = THREE.RepeatWrapping;
  const asfalto = new THREE.MeshStandardMaterial({ map: tm, transparent: true, roughness: .42 }); asfalto.userData = { mundo: 7.5, semSombra: true };
  const chaoRua = (x0, x1, z0, z1) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-Math.PI / 2); por(g, asfalto, matriz((x0 + x1) / 2, RUA, (z0 + z1) / 2)); };
  chaoRua(-48, PRACA, ZMEIO, ZLA - .15); chaoRua(PRACA, 52, -24, 44);
  const risco = (x, z, w, d, giro = 0) => bloco(-w / 2, w / 2, .001, .004, -d / 2, d / 2, Q.faixa, matriz(x, RUA, z, 0, giro));
  for (let x = -40; x < 20; x += 3) if (x < 2.6 || x > 7.6) risco(x, 10, 1.5, .1);                       // eixo tracejado
  for (const z of [ZMEIO + .3, ZLA - .45]) risco((PRACA - 48) / 2, z, PRACA + 48, .1);
  risco(3.7, 8.7, .35, 2.3); risco(8.3, 11.2, .35, 2.3);                                                  // linhas de parada
  // o cruzamento: quatro faixas em volta e duas na diagonal
  for (let z = 6.2; z < 14; z += .9) { risco(23.2, z, 3, .45); risco(31, z, 3, .45); }
  for (let x = 25.2; x < 29.4; x += .9) { risco(x, 4, .45, 3); risco(x, 16, .45, 3); }
  for (const s of [-1, 1]) for (let t = -4.6; t <= 4.7; t += .9) risco(27.1 + t * .72, 10 + s * t * .72, .45, 2.6, s * -Math.PI / 4);

  // ---------- prédios do cruzamento ----------
  const janelas = (parede, chance, larga) => { // uma textura cobre 8 janelas por 8 andares
    const t = textura(tela(512, 512, (g, w, h) => {
      g.fillStyle = parede; g.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++) { const andar = acaso() < .3; for (let x = 0; x < 8; x++) { const on = andar || acaso() < chance; g.fillStyle = on ? sorteia(["#ffe2a4", "#fff3d6", "#d9ebff", "#ffd58a"]) : sorteia(["#141a2c", "#1b2238"]); g.fillRect(x * 64 + (larga ? 3 : 12), y * 64 + 14, larga ? 58 : 40, 34); if (on) { g.fillStyle = "rgba(60,50,50,.35)"; g.fillRect(x * 64 + 10, y * 64 + 36, rnd(12, 46), 12); } } g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, y * 64 + 58, w, 6); }
    })); t.wrapS = t.wrapT = THREE.RepeatWrapping; const m = new THREE.MeshBasicMaterial({ map: t }); m.userData = { mundo: 18 }; return m;
  };
  const TORRES = [janelas("#2c3046", .35, true), janelas("#3d3743", .3, false), janelas("#20263c", .55, true)];
  const torre = (x0, x1, z0, z1, alt, m) => { bloco(x0, x1, H, H + alt, z0, z1, TORRES[m]); bloco(x0 - .1, x1 + .1, H + alt, H + alt + .7, z0 - .1, z1 + .1, Q.concreto); };
  torre(33, 43, 11.6, 27, 24, 0); torre(34, 44, -16, 1.8, 20, 1); torre(44, 52, 0, 14, 38, 2); torre(22, 32, 24, 34, 26, 1); torre(23, 32, -20, -8, 24, 2); torre(33, 42, 30, 42, 30, 2);
  // a torre redonda de alumínio, bem no fim da rua
  { const r = 4.1, x = 38, z = 6.9, alt = 27, cil = (r0, h, y, mat) => por(new THREE.CylinderGeometry(r0, r0, h, 48), mat, matriz(x, H + y + h / 2, z));
    const chapas = textura(tela(512, 512, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#8b93a8"); d.addColorStop(1, "#c9c6cc"); g.fillStyle = d; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(30,34,52,.45)"; for (let y = 0; y < h; y += 32) g.fillRect(0, y, w, 3); for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 2, h); const e = g.createLinearGradient(0, 0, w, 0); e.addColorStop(0, "rgba(10,12,28,.7)"); e.addColorStop(.25, "rgba(10,12,28,.1)"); e.addColorStop(.6, "rgba(10,12,28,.55)"); e.addColorStop(1, "rgba(10,12,28,.7)"); g.fillStyle = e; g.fillRect(0, 0, w, h); }));
    cil(r, alt, 3.4, new THREE.MeshBasicMaterial({ map: chapas })); cil(r + .12, .5, 3.1, Q.luzQuente); cil(r - .3, 3.1, 0, aceso(textura(tela(1024, 256, (g, w, h) => { g.fillStyle = "#ffedc8"; g.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) { g.fillStyle = `hsl(${rnd(0, 360)},45%,${rnd(35, 70)}%)`; g.fillRect(i * 43 + 6, 60, 30, 150); } g.fillStyle = "#2b2623"; for (let i = 0; i <= 24; i++) g.fillRect(i * 43, 0, 5, h); })), .9));
    for (const y of [9, 15, 21, 27]) cil(r + .06, .16, 3.4 + y - 3, Q.luz);
    const nome = aceso(letreiro("渋谷丸塔", { w: 256, h: 1100, emPe: true, fundo: "#c3261c", cor: "#fff" }), 1.35); nome.fog = false; chapa(nome, 2.3, 9.9, x - r - .25, H + 21, z, -Math.PI / 2); bloco(x - r - .22, x - r + .4, H + 15.9, H + 26.1, z - 1.25, z + 1.25, Q.preto); halo(0xff5a48, 9, 16, x - r - 1, H + 21, z, .18); }

  // telões: uma textura com quatro anúncios empilhados, que troca de tempos em tempos
  const anuncios = tela(1024, 2304, (g, w) => {
    const A = 576, quadro = (i, fn) => { g.save(); g.translate(0, i * A); g.beginPath(); g.rect(0, 0, w, A); g.clip(); fn(); g.restore(); }, txt = (t, x, y, tam, cor, fonte = FONTE) => { g.font = `900 ${tam}px ${fonte}`; g.fillStyle = cor; g.textAlign = "center"; g.fillText(t, x, y, w * .9); };
    const fundo = (...cs) => { const d = g.createLinearGradient(0, 0, 0, A); cs.forEach((c, i) => d.addColorStop(i / (cs.length - 1), c)); g.fillStyle = d; g.fillRect(0, 0, w, A); };
    quadro(0, () => { fundo("#2a1450", "#d5397c", "#ffb05a"); g.fillStyle = "#ffe48a"; g.beginPath(); g.arc(w / 2, 330, 150, 0, 7); g.fill(); g.fillStyle = "#b83478"; for (let i = 0; i < 6; i++) g.fillRect(0, 340 + i * 26, w, 5 + i * 2); g.fillStyle = "#1a1038"; g.fillRect(0, 470, w, 106); for (let i = 0; i < 22; i++) g.fillRect(i * 48, 470 - (i * 53 % 70), 40, 80); txt("CITY POP NIGHT", w / 2, 120, 96, "#fff4d8"); txt("今夜 24時 · FM 80.6", w / 2, 545, 50, "#ffd9ec"); });
    quadro(1, () => { fundo("#e8f3ea", "#8cc79a"); g.fillStyle = "#2f7d4a"; g.beginPath(); g.roundRect(660, 110, 170, 420, 40); g.fill(); g.fillStyle = "#f8f4df"; g.fillRect(660, 230, 170, 170); g.fillStyle = "#e9e3c8"; g.fillRect(705, 70, 80, 46); txt("茶", 745, 355, 120, "#2f7d4a", MINCHO); g.textAlign = "center"; txt("森のお茶", 330, 270, 120, "#1d5c34", MINCHO); txt("ほっと、ひと息。", 330, 380, 56, "#1d5c34"); });
    quadro(2, () => { fundo("#0b1430", "#1c4f8f"); g.fillStyle = "#101216"; g.beginPath(); g.roundRect(560, 180, 380, 230, 24); g.fill(); g.fillStyle = "#c9ccd2"; g.fillRect(560, 176, 380, 56); g.fillRect(680, 130, 130, 56); g.fillStyle = "#05070c"; g.beginPath(); g.arc(745, 315, 112, 0, 7); g.fill(); g.fillStyle = "#33508f"; g.beginPath(); g.arc(745, 315, 78, 0, 7); g.fill(); g.fillStyle = "rgba(220,235,255,.8)"; g.beginPath(); g.arc(715, 285, 18, 0, 7); g.fill(); txt("フィルムで、", 290, 250, 76, "#fff"); txt("冬を撮る。", 290, 350, 84, "#ffd84a"); txt("カメラ森  この先すぐ 地下1階", w / 2, 520, 48, "#dbe8ff"); });
    quadro(3, () => { fundo("#fff", "#ffe1ea"); for (let i = 0; i < 60; i++) { g.fillStyle = `hsla(${rnd(330, 360)},80%,${rnd(60, 85)}%,.7)`; g.beginPath(); g.arc(rnd(0, w), rnd(0, A), rnd(6, 40), 0, 7); g.fill(); } txt("冬のセール", w / 2, 300, 170, "#c3164e"); txt("12.26 — 1.7  渋谷丸塔 全館", w / 2, 430, 60, "#5a1030"); });
    g.fillStyle = "rgba(0,0,0,.13)"; for (let y = 0; y < 2304; y += 4) g.fillRect(0, y, w, 1);  // linhas de LED
  });
  const teloes = [];
  function telao(w, h, x, y, z, ry, atraso) {
    const t = textura(anuncios); t.repeat.y = .25; const m = aceso(t, 1.35); m.fog = false; const p = chapa(m, w, h, x, y, z, ry); p.userData.refletir = true;
    bloco(-w / 2 - .25, w / 2 + .25, -h / 2 - .25, h / 2 + .25, -.4, -.03, Q.preto, matriz(x, y, z, 0, ry)); halo(0xbfc8ff, Math.max(w, h) * 2.2, h * 2.2, x - .8, y, z, .12); teloes.push({ t, atraso, quadro: -1 });
  }
  telao(8.4, 4.72, 32.6, H + 10.6, 16.6, -Math.PI / 2, 0); telao(5.6, 3.15, 33.6, H + 9.4, -1.6, -Math.PI / 2, 3); telao(7, 3.94, 27, H + 11, 23.6, Math.PI, 5);
  const grande = (linhas, o, w, h, x, y, z, ry, brilho) => { const m = aceso(letreiro(linhas, { w: 768, h: Math.round(768 * h / w), ...o }), 1.25); m.fog = false; chapa(m, w, h, x, H + y, z, ry); bloco(-w / 2 - .1, w / 2 + .1, -h / 2 - .1, h / 2 + .1, -.35, -.02, Q.preto, matriz(x, H + y, z, 0, ry)); halo(brilho, w * 1.6, h * 2.4, x - .5, H + y, z, .16); };
  grande([["カラオケ 銀の月", 1]], { fundo: "#1b2f8f", cor: "#ffe04a" }, 7.6, 1.5, 32.6, 6.6, 16.6, -Math.PI / 2, 0x6080ff);
  grande([["喫茶 · 音楽 · 映画", .8], ["六階建て 娯楽館", 1]], { fundo: "#e03a68", cor: "#fff" }, 6.6, 2.4, 32.6, 15.4, 15.6, -Math.PI / 2, 0xff6a98);
  grande([["渋谷眼鏡", 1]], { fundo: "#f4f4ee", cor: "#1a1a1a" }, 5.4, 1.4, 33.6, 5.6, -1.4, -Math.PI / 2, 0xffffff);

  // ---------- viaduto da JR e o trem ----------
  const [V0, V1] = VIADUTO, vb = H + 5.1;
  bloco(V0, V1, vb, vb + 1.15, -26, 46, Q.concreto); for (const x of [V0, V1 - .18]) bloco(x, x + .18, vb + 1.15, vb + 2.05, -26, 46, Q.concreto);
  bloco(V1, V1 + .06, vb + .1, vb + .75, ZF - .6, ZP + .6, Q.azul);
  for (const z of [ZF - .7, ZP + .2]) { bloco(V0 + .4, V1 - .4, H, vb, z, z + .8, Q.concreto); }
  chapa(impresso(letreiro([["渋谷橋架道橋", .9], ["制限高 4.7m", 1, "#c3261c"]], { w: 768, h: 220, fundo: "#f6f1df" })), 3.4, .95, V1 + .07, vb + .55, 10, Math.PI / 2);
  for (let z = -22; z < 46; z += 8) { cano([V1 - .3, vb + 1.1, z], [V1 - .3, vb + 6.4, z], .08, Q.ferro, 8); cano([V1 - .3, vb + 6.1, z], [V0 + .6, vb + 6.1, z], .05, Q.ferro, 6); }
  for (const x of [V0 + 1.5, V1 - 1.6]) cano([x, vb + 5.7, -26], [x, vb + 5.7, 46], .015, Q.preto, 5);
  for (const z of [7, 10, 13]) { bloco(V0 + 1.2, V1 - 1.2, vb - .08, vb - .02, z - .08, z + .08, Q.luz); }
  torre(-46, -35, -10, 7.5, 21, 1); torre(-47, -36, 11.8, 30, 26, 0); torre(-60, -50, 4, 15, 34, 2);
  const lado = textura(tela(2048, 256, (g, w, h) => { // um vagão: faixa verde, portas e janelas acesas
    g.fillStyle = "#cfd3d6"; g.fillRect(0, 0, w, h); g.fillStyle = "#7ab51d"; g.fillRect(0, 0, w, 22);
    for (let i = 0; i < 4; i++) { const x = 150 + i * 470; g.fillStyle = "#7ab51d"; g.fillRect(x, 22, 190, h - 34); g.fillStyle = "#fff6df"; for (const d of [12, 100]) g.fillRect(x + d, 50, 78, 118); if (i < 3) { g.fillStyle = "#fff6df"; g.fillRect(x + 215, 50, 230, 104); g.fillStyle = "rgba(50,50,70,.75)"; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + 240 + k * 44, 112 + (k * 7 % 9), 13, 0, 7); g.fill(); g.fillRect(x + 224 + k * 44, 124, 33, 30); } } }
    g.fillStyle = "#3a3d42"; g.fillRect(0, h - 12, w, 12);
  }));
  const trem = new THREE.Group(), mTrem = [lado].map(t => new THREE.MeshBasicMaterial({ map: t }))[0], mTeto = new THREE.MeshBasicMaterial({ color: 0x5b6068 });
  for (let i = 0; i < 4; i++) { const v = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.9, 14.6), [mTrem, mTrem, mTeto, mTeto, mTeto, mTeto]); v.position.set((V0 + V1) / 2, vb + 2.9, i * 15); trem.add(v); }
  trem.visible = false; fora.add(trem);

  // ---------- semáforos do cruzamento de pedestres: vermelhos, por isso ninguém atravessa ----------
  for (const [x, z, s] of [[7.85, ZLA + .45, -1], [4.25, ZMEIO - .4, 1], [7.85, ZMEIO - .4, 1]]) {
    cano([x, H, z], [x, H + 3.3, z], .05, Q.ferro, 12); bloco(x - .17, x + .17, H + 2.35, H + 3.05, z + (s < 0 ? -.3 : .06), z + (s < 0 ? -.06 : .3), Q.preto);
    const zc = z + s * .302, vermelho = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, .22, .12) });
    const b = new THREE.Mesh(new THREE.CircleGeometry(.05, 16), vermelho), c = new THREE.Mesh(new THREE.PlaneGeometry(.09, .17), vermelho); b.position.set(x, H + 2.92, zc); c.position.set(x, H + 2.77, zc); for (const o of [b, c]) { o.rotation.y = s < 0 ? Math.PI : 0; fora.add(o); } halo(0xff3a20, .7, .7, x, H + 2.85, zc, .35);
  }

  // ---------- árvores de inverno com luzinhas ----------
  const pontos = [], casca = liso(0x4a3c31, .95);
  function galho(p, d, c, r, n) {
    const q = p.clone().addScaledVector(d, c); cano(p.toArray(), q.toArray(), r, casca, n > 2 ? 9 : 5);
    for (let i = 0; i < c * (n > 3 ? 26 : 17); i++) { const k = p.clone().lerp(q, acaso()); pontos.push(k.x + rnd(-1, 1) * (r + .012), k.y + rnd(-.02, .02), k.z + rnd(-1, 1) * (r + .012)); }
    if (n) for (let i = 0; i < (n > 3 ? 4 : 2 + (acaso() < .55)); i++) { const e = d.clone().add(new THREE.Vector3(rnd(-.75, .75), rnd(-.05, .5), rnd(-.6, .6))).normalize(); galho(q, e, c * rnd(.55, .78), r * .62, n - 1); }
  }
  for (const x of [-17.5, -8.6, 4.75, 12.2, 19]) { bloco(x - .5, x + .5, H, H + .03, ZLA + .05, ZLA + .85, Q.ferro); galho(new THREE.Vector3(x, H, ZLA + .45), new THREE.Vector3(0, 1, 0), 2.1, .085, 4); halo(0xffd9a0, 4.6, 4.2, x, H + 3.6, ZLA + .4, .13); }
  { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pontos, 3));
    const luz = textura(tela(32, 32, (c) => { const r = c.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, "#fff"); r.addColorStop(.3, "rgba(255,225,170,.8)"); r.addColorStop(1, "rgba(255,190,110,0)"); c.fillStyle = r; c.fillRect(0, 0, 32, 32); }));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ map: luz, size: .085, color: 0xffe2b0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); p.userData.refletir = true; fora.add(p); }

  // ---------- modelos prontos (modelos/rua, origem em CREDITOS.md) ----------
  // Chegam depois da rua pronta; sem o arquivo, o objeto só não aparece (e o caminhãozinho continua sendo o carro branco).
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder); let sombrasVelhas = false;
  const abrir = (nome) => loader.loadAsync(new URL(`./modelos/rua/${nome}.glb`, import.meta.url).href).then(g => g.scene, () => null);
  // [x, z, giro, largura e fundo do obstáculo na calçada, cor que tinge o modelo]
  const PRONTOS = {
    "bicicleta": [[-5.5, ZMEIO - .5, 1.64, 1.5, .4], [-6.95, ZMEIO - .56, 1.5, 1.5, .4, 0xffb9a0]],
    "moto": [[-3.0, ZMEIO - .52, 1.62, 1.6, .4]],
    "armario-eletrico": [[10.45, ZMEIO - .5, Math.PI, .85, .7]],
    "cone": [[-7.75, ZF + .5, .3], [-7.8, ZF + 1.65, 1.1], [11.85, ZF + .45, .7], [11.9, ZF + 1.6, 0]],
  };
  for (const [nome, lugares] of Object.entries(PRONTOS)) {
    for (const [x, z, , l, p] of lugares) if (l) obstaculos.push([x - l / 2, x + l / 2, z - p / 2, z + p / 2]);
    abrir(nome).then(modelo => { if (!modelo) return;
      for (const [x, z, giro, , , cor] of lugares) { const o = modelo.clone(); o.position.set(x, H, z); o.rotation.y = giro; o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; if (cor) { m.material = m.material.clone(); m.material.color.set(cor); } } }); fora.add(o); }
      sombrasVelhas = true; });
  }

  // ---------- fim da calçada em obras ----------
  const zebra = impresso(textura(tela(512, 96, (g, w, h) => { g.fillStyle = "#f2c81c"; g.fillRect(0, 0, w, h); g.fillStyle = "#1a1a1a"; for (let x = -100; x < w; x += 90) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 45, h); g.lineTo(x + 100, 0); g.lineTo(x + 55, 0); g.fill(); } })));
  zebra.side = THREE.DoubleSide;
  for (const x of [-8.1, 12.2]) { for (const y of [.42, .82]) chapa(zebra, 1.8, .2, x, H + y, ZF + 1, Math.PI / 2); for (const z of [ZF + .15, ZF + 1, ZF + 1.85]) { cano([x, H + .95, z], [x - .22, H, z], .018, Q.branco, 8); cano([x, H + .95, z], [x + .22, H, z], .018, Q.branco, 8); }
    const p = impresso(letreiro([["歩道工事中", 1], ["ご迷惑をおかけします", .5]], { w: 512, h: 256, fundo: "#f6f1df", cor: "#1b3f8f" })); p.side = THREE.DoubleSide; chapa(p, .8, .4, x + (x < 0 ? .03 : -.03), H + 1.2, ZF + 1, x < 0 ? Math.PI / 2 : -Math.PI / 2); }

  // ---------- gente ----------
  // Cada parte do corpo é uma malha repetida; as pernas balançam. Uns andam na calçada de lá, a maioria no cruzamento.
  const torno = (pts, n = 14) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n);
  const junta = (gs) => mergeGeometries(gs.map(g => g.index ? g.toNonIndexed() : g));
  const braco = (s) => new THREE.CapsuleGeometry(.05, .5, 3, 8).rotateZ(s * .1).translate(s * .235, 1.13, .02);
  const PARTES = {
    casaco: junta([torno([[0, .72], [.2, .72], [.215, .8], [.185, 1.05], [.2, 1.28], [.185, 1.4], [.09, 1.47], [0, 1.48]]).scale(1.05, 1, .72), braco(-1), braco(1)]),
    cachecol: new THREE.TorusGeometry(.078, .036, 8, 14).rotateX(Math.PI / 2).translate(0, 1.485, .008),
    pele: junta([new THREE.SphereGeometry(.1, 14, 12).scale(.86, 1.12, .95).translate(0, 1.62, .012), new THREE.SphereGeometry(.035, 8, 6).translate(-.262, .84, .03), new THREE.SphereGeometry(.035, 8, 6).translate(.262, .84, .03)]),
    cabelo: junta([new THREE.SphereGeometry(.116, 16, 12).scale(.9, 1.1, .95).translate(0, 1.64, -.032)]),
    perna: junta([new THREE.CylinderGeometry(.078, .055, .72, 10).translate(0, -.38, 0), new THREE.BoxGeometry(.085, .07, .23).translate(0, -.77, .04)]),
  };
  const gente = [], CASACOS = [0x20242c, 0x2c3a52, 0x5b4a3a, 0x8a7a62, 0x6d2430, 0x3f4a3c, 0xb9ad98, 0x17181b, 0x47506a, 0x94502f];
  for (let i = 0; i < 13; i++) { const s = i % 2 ? 1 : -1; gente.push({ eixo: "x", s, x: rnd(-25, 20), z: ZLA + (s > 0 ? rnd(.95, 1.05) : rnd(.62, .72)) + .05, de: -26, ate: 21 }); }
  for (let i = 0; i < 26; i++) { const e = i % 3; gente.push(e === 0 ? { eixo: "x", s: i % 2 ? 1 : -1, x: rnd(21, 33), z: rnd(6, 14), de: 21, ate: 32.4 } : e === 1 ? { eixo: "z", s: i % 2 ? 1 : -1, x: rnd(24.8, 29.5), z: rnd(0, 20), de: -4, ate: 23 } : { eixo: "d", s: i % 2 ? 1 : -1, x: 0, z: rnd(-6, 6), lado: i % 4 < 2 ? 1 : -1, desvio: rnd(-1.2, 1.2), de: -8, ate: 8 }); }
  const corpo = (geo, cores, n = gente.length) => { const m = new THREE.InstancedMesh(geo, liso(0xffffff, .85), n), c = new THREE.Color(); for (let i = 0; i < n; i++) m.setColorAt(i, c.set(cores(i % gente.length))); m.frustumCulled = false; m.userData.movel = true; fora.add(m); return m; };
  gente.forEach(p => Object.assign(p, { v: rnd(.95, 1.5), alt: rnd(.93, 1.06), fase: rnd(0, 6), casaco: sorteia(CASACOS), pele: sorteia([0xe2b48f, 0xd9a680, 0xcf9a74]), cabelo: sorteia([0x17120f, 0x1f1813, 0x2c1f17, 0x6b4a30]), lenco: sorteia([0x9c2f2b, 0xd8cdb4, 0x2c4a6b, 0x20242c]), calca: sorteia([0x16181d, 0x232a3a, 0x3a342f]) }));
  const I = { casaco: corpo(PARTES.casaco, i => gente[i].casaco), lenco: corpo(PARTES.cachecol, i => gente[i].lenco), pele: corpo(PARTES.pele, i => gente[i].pele), cabelo: corpo(PARTES.cabelo, i => gente[i].cabelo), perna: corpo(PARTES.perna, i => gente[i].calca, gente.length * 2) };
  const _b = new THREE.Matrix4(), _p = new THREE.Matrix4(), D = Math.SQRT1_2;
  function andarGente(dt) {
    gente.forEach((p, i) => {
      const k = p.eixo === "x" ? "x" : "z"; p[k] += p.s * p.v * dt; if (p[k] > p.ate) p[k] = p.de; else if (p[k] < p.de) p[k] = p.ate; p.fase += p.v * dt * 4.6;
      let x = p.x, z = p.z, dx = p.eixo === "x" ? p.s : 0, dz = p.eixo === "z" ? p.s : 0;
      if (p.eixo === "d") { dx = D * p.s; dz = D * p.s * p.lado; x = 27.1 + p.z * D + p.desvio * D; z = 10 + p.z * D * p.lado - p.desvio * D * p.lado; }
      const y = p.eixo === "x" && z > ZLA ? H : RUA, naBorda = Math.min(1, (p.ate - p[k]) / .5, (p[k] - p.de) / .5), e = p.alt * Math.max(.001, naBorda);
      _b.copy(matriz(x, y + Math.abs(Math.sin(p.fase)) * .025, z, 0, Math.atan2(dx, dz), 0, e, e, e));
      for (const n of ["casaco", "lenco", "pele", "cabelo"]) I[n].setMatrixAt(i, _b);
      for (const s of [0, 1]) I.perna.setMatrixAt(i * 2 + s, _p.multiplyMatrices(_b, matriz(s ? .085 : -.085, .82, 0, Math.sin(p.fase + s * Math.PI) * .42)));
    });
    for (const m of Object.values(I)) m.instanceMatrix.needsUpdate = true;
  }
  // as cores das pernas vêm em pares
  { const c = new THREE.Color(); gente.forEach((p, i) => { I.perna.setColorAt(i * 2, c.set(p.calca)); I.perna.setColorAt(i * 2 + 1, c); }); }

  // ---------- carros ----------
  function carro(cor, taxi) {
    const g = new THREE.Group(), lata = liso(cor, .22, .35), vidro = liso(0x10151f, .08, .4), s = new THREE.Shape();
    s.moveTo(-2.1, .32); s.lineTo(2.08, .32); s.quadraticCurveTo(2.2, .34, 2.18, .62); s.quadraticCurveTo(2.1, .86, 1.5, .94); s.lineTo(1.12, .97); s.lineTo(.55, 1.5); s.quadraticCurveTo(.3, 1.6, -.4, 1.62); s.lineTo(-1.5, 1.58); s.quadraticCurveTo(-1.85, 1.52, -2.02, 1.0); s.quadraticCurveTo(-2.18, .8, -2.1, .32);
    const c = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 1.52, bevelEnabled: true, bevelSize: .06, bevelThickness: .07, bevelSegments: 3, curveSegments: 10 }).translate(0, 0, -.76), lata); g.add(c);
    const v = new THREE.Shape(); v.moveTo(-1.72, 1.0); v.lineTo(.98, 1.0); v.lineTo(.5, 1.46); v.lineTo(-.4, 1.54); v.lineTo(-1.52, 1.5); v.closePath();
    const jan = new THREE.Mesh(new THREE.ExtrudeGeometry(v, { depth: 1.69, bevelEnabled: false }).translate(0, 0, -.845), vidro); g.add(jan);
    const para = new THREE.Mesh(new THREE.PlaneGeometry(1.34, .72), vidro); para.position.set(.9, 1.25, 0); para.rotation.set(0, Math.PI / 2, 0); para.rotateX(-.82); g.add(para);
    const col = new THREE.Mesh(junta([-.42, .02].map(x => new THREE.BoxGeometry(.07, .56, 1.7).translate(x, 1.26, 0))), lata); g.add(col);
    const rodas = [-1.32, 1.32].map(x => { const r = new THREE.Mesh(junta([-.76, .76].map(z => new THREE.CylinderGeometry(.32, .32, .2, 24).rotateX(Math.PI / 2).translate(0, 0, z))), Q.borracha); r.position.set(x, .32, 0); const a = new THREE.Mesh(junta([-.87, .87].map(z => new THREE.CylinderGeometry(.19, .19, .01, 6).rotateX(Math.PI / 2).translate(0, 0, z))), Q.inox); r.add(a); g.add(r); return r; });
    const lum = (x, ys, w, h, cor3) => { const m = new THREE.Mesh(junta([-.58, .58].map(z => new THREE.BoxGeometry(.05, h, w).translate(x, ys, z))), new THREE.MeshBasicMaterial({ color: new THREE.Color(...cor3) })); g.add(m); };
    lum(2.2, .7, .3, .13, [2.6, 2.5, 2.1]); lum(-2.13, .85, .2, .2, [1.9, .1, .06]);
    if (taxi) { const l = new THREE.Mesh(new THREE.BoxGeometry(.18, .14, .5), aceso(letreiro([["タクシー"]], { w: 256, h: 80, fundo: "#fff4cf", cor: "#1b3f8f" }), 1.3)); l.position.set(-.1, 1.74, 0); g.add(l); }
    const clarao = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ map: f.texHalo, color: 0xfff0cf, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false })); clarao.rotation.x = -Math.PI / 2; clarao.position.set(4.6, .012, 0); g.add(clarao);
    const breu = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.3), new THREE.MeshBasicMaterial({ map: f.texHalo, color: 0x000000, transparent: true, opacity: .75, depthWrite: false })); breu.rotation.x = -Math.PI / 2; breu.position.y = .008; g.add(breu);
    g.userData.rodas = rodas; g.visible = false; fora.add(g); return g;
  }
  const carros = [[carro(0x2f5596, true), 1, 8.7, 0, 13], [carro(0xe4e6e8, false), -1, 11.2, 6, 17], [carro(0xc9641e, true), -1, 11.2, 14.5, 17]].map(([g, s, z, atraso, ciclo]) => ({ g, s, z, atraso, ciclo }));
  carros.forEach(c => { c.g.position.set(0, RUA, c.z); c.g.rotation.y = c.s > 0 ? 0 : Math.PI; });

  // o carro branco vira um caminhãozinho kei: some a lataria, ficam as rodas (escondidas), o clarão no chão e as lanternas
  abrir("kei-caminhao").then(modelo => { if (!modelo) return; const g = carros[1].g;
    for (const o of g.children) if (!o.material.transparent) o.visible = false;
    modelo.rotation.y = Math.PI / 2; modelo.traverse(m => { if (m.isMesh) m.receiveShadow = true; }); g.add(modelo);
    for (const [x, y, w, h, c] of [[1.62, .8, .17, .15, [2.6, 2.5, 2.1]], [-1.64, .62, .1, .12, [1.9, .1, .06]]]) for (const z of [-.58, .58]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.03, h, w), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c) })); l.position.set(x, y, z); g.add(l); }
  });

  let tempo = 3;
  andarGente(.01);
  return {
    asfalto,
    // true uma vez quando chega modelo novo: as sombras paradas da rua precisam ser refeitas
    sombrasMudaram() { const s = sombrasVelhas; sombrasVelhas = false; return s; },
    // Cópias de cabeça para baixo do que brilha do outro lado da rua, vistas pelo asfalto meio transparente.
    espelhar(tambem = []) {
      const g = new THREE.Group(), caixa = new THREE.Box3(), c = new THREE.Vector3(); g.scale.y = -1; g.position.y = 2 * RUA;
      for (const o of [...fora.children]) {
        const m = o.material; if (!(o.isMesh || o.isPoints) || o.isInstancedMesh || o.userData.semReflexo || m === Q.luz || m === Q.luzQuente || !(m?.isMeshBasicMaterial || o.userData.refletir || tambem.includes(m))) continue;
        if (caixa.setFromObject(o).getCenter(c).y < H || (c.z < ZMEIO && c.x < PRACA && !tambem.includes(m))) continue;
        const k = o.isPoints ? new THREE.Points(o.geometry, m) : new THREE.Mesh(o.geometry, m); k.position.copy(o.position); k.quaternion.copy(o.quaternion); k.scale.copy(o.scale); g.add(k);
      }
      fora.add(g);
    },
    andar(dt) {
      tempo += dt; andarGente(dt);
      for (const t of teloes) { const q = Math.floor((tempo + t.atraso) / 7) % 4; if (q !== t.quadro) { t.quadro = q; t.t.offset.y = q * .25; } }
      for (const c of carros) { const k = (tempo + c.atraso) % c.ciclo, x = -46 + k * 9.5; c.g.visible = x < 46; if (c.g.visible) { c.g.position.x = c.s * x; for (const r of c.g.userData.rodas) r.rotation.z -= 9.5 * dt / .32; } }
      const k = (tempo + 20) % 34, z = 62 - k * 13; trem.visible = z > -90; trem.position.z = z;
    },
  };
}
