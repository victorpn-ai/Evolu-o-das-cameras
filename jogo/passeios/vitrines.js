// Vitrines com fundo: cada loja é um plano só, mas quem olha vê a sala atrás do vidro (paredes, piso, teto, balcão, gente) no
// lugar certo para o ponto de vista. O sombreador lança o olhar numa caixa atrás do vidro e acha onde ele bate, então uma rua
// inteira de lojas ganha profundidade sem um triângulo a mais. O desenho de cada tipo de loja é uma folha de 1024 × 768:
//
//   frente (512 × 256, vazada no vidro) | camada do meio: balcão e gente (vazada)
//   parede do fundo                     | camada de trás: prateleiras ou cozinha (vazada)
//   parede do lado (256) | piso | teto
import * as THREE from "three";
import * as B from "./base.js";

export const LOJAS = [ // [luz, letreiro, cor do letreiro, cor da letra, jeito]
  ["#fff3d6", "本  BOOKS", "#23262b", "#fff", "livros"], ["#ffe0a0", "ラーメン  24時間", "#a8231c", "#fff", "balcao"], ["#e8f4ff", "薬  ドラッグ", "#1f5f3a", "#fff", "prateleiras"], ["#ffd9e2", "コスメ  BEAUTY", "#8a2050", "#fff", "prateleiras"],
  ["#f4ffe8", "コンビニ  もり", "#17456f", "#fff", "prateleiras"], ["#fff0e0", "喫茶  COFFEE", "#4a2f1c", "#fff", "cafe"], ["#f3ecff", "スマホ  修理", "#31245a", "#fff", "balcao"], ["#ffe9c8", "牛丼  定食", "#d2691e", "#fff", "balcao"],
  ["#fdf6ea", "古着  VINTAGE", "#d8c9a4", "#2a2420", "roupas"], ["#f2fff0", "花  フローリスト", "#e9efe2", "#2f6b3a", "flores"], ["#fff6e6", "くつ  SHOES", "#1c1d20", "#ffd76a", "livros"], ["#ffeedd", "パン工房  もり", "#b5803c", "#fff8e4", "cafe"],
];
const COR = ["#b5342b", "#2f5f8f", "#3d7a4a", "#d8a03c", "#6d5a86", "#3c3f45", "#f4f1e8", "#e07a9a", "#5aa0b8"], TECIDO = ["#b9543f", "#41607f", "#c9a86a", "#6d7a55", "#e6ded0", "#3a3d44", "#8a4f63", "#7f97a8"];

function folha([luz, nome, fundo, letra, jeito], rnd, um) {
  const claro = (k) => new THREE.Color(luz).multiplyScalar(k).getStyle();
  return B.tela(1024, 768, (g) => {
    const em = (x, y, w, h, f) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); f(w, h); g.restore(); }, ret = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    const produtos = (x0, x1, y, alt, cores = COR) => { for (let x = x0; x < x1 - 4;) { const w = Math.min(rnd(6, 15), x1 - x), h = alt * rnd(.55, .95), c = um(cores); ret(c, x, y - h, w, h); ret("rgba(255,255,255,.35)", x + 1.5, y - h * .72, w - 3, h * .2); ret("rgba(0,0,0,.18)", x + w - 1.6, y - h, 1.6, h); x += w + rnd(.5, 3); } };
    const pessoa = (x, pe, h, costas) => { const c = um(TECIDO), k = h / 100, pele = um(["#e3b190", "#f0c5a6", "#d8a27e"]), cab = um(["#17110d", "#2a1c14", "#4a3020"]); g.fillStyle = um(["#23262e", "#3b4a63", "#6d6552"]); g.fillRect(x - 9 * k, pe - 48 * k, 8 * k, 48 * k); g.fillRect(x + 1 * k, pe - 48 * k, 8 * k, 48 * k); g.fillStyle = c; g.beginPath(); g.roundRect(x - 13 * k, pe - 84 * k, 26 * k, 40 * k, 7 * k); g.fill(); g.fillStyle = "rgba(0,0,0,.16)"; g.fillRect(x + 6 * k, pe - 82 * k, 7 * k, 37 * k); g.fillStyle = pele; g.beginPath(); g.ellipse(x, pe - 93 * k, 7 * k, 8.5 * k, 0, 0, 7); g.fill(); g.fillStyle = cab; g.beginPath(); if (costas) g.ellipse(x, pe - 94 * k, 8 * k, 9 * k, 0, 0, 7); else g.ellipse(x, pe - 97 * k, 8 * k, 6.4 * k, 0, PI, 2 * PI); g.fill(); if (!costas) { g.fillStyle = "#2a1c18"; g.fillRect(x - 3.6 * k, pe - 94 * k, 1.6 * k, 2 * k); g.fillRect(x + 2 * k, pe - 94 * k, 1.6 * k, 2 * k); } };
    const estante = (x, y, w, h, n, cores) => { ret("#7d6a52", x, y, w, h); ret(claro(.5), x + 4, y + 4, w - 8, h - 4); for (let j = 1; j <= n; j++) { const b = y + h * j / n; ret("#8f7a5f", x, b - 4, w, 4); produtos(x + 6, x + w - 6, b - 4, h / n - 6, cores); } };
    const PI = Math.PI;
    // frente: letreiro, caixilhos, porta de correr e cartazes; o resto é vidro
    if (jeito === "porta") em(0, 0, 512, 256, () => { ret("rgba(190,215,225,.35)", 0, 0, 92, 256); ret("rgba(190,215,225,.35)", 420, 0, 92, 256); for (const x of [0, 84, 420, 504]) ret("#3a3f44", x, 0, 8, 256); for (const y of [0, 246]) { ret("#3a3f44", 0, y, 92, 10); ret("#3a3f44", 420, y, 92, 10); } ret("rgba(255,255,255,.8)", 10, 132, 72, 4); ret("rgba(255,255,255,.8)", 430, 132, 72, 4); });
    else em(0, 0, 512, 256, () => {
      ret(fundo, 0, 0, 512, 62); ret("rgba(255,255,255,.12)", 0, 0, 512, 5); ret("rgba(0,0,0,.35)", 0, 57, 512, 5); g.fillStyle = letra; g.font = `800 40px ${B.JP}`; g.textAlign = "center"; g.fillText(nome, 256, 45);
      for (const [x, w] of [[0, 7], [160, 5], [204, 4], [303, 4], [347, 5], [505, 7]]) ret("#24272b", x, 62, w, 194); ret("#24272b", 0, 62, 512, 5); ret("#24272b", 164, 84, 184, 4); ret("#33373c", 0, 236, 162, 20); ret("#33373c", 350, 236, 162, 20); ret("#24272b", 252, 88, 4, 168); ret("#c9ced2", 244, 150, 3, 34); ret("#c9ced2", 261, 150, 3, 34);
      ret("rgba(255,255,255,.75)", 208, 168, 40, 2); ret("rgba(255,255,255,.75)", 260, 168, 40, 2); for (const [x, y, w, h] of [[14, 196, 34, 36], [440, 72, 26, 36], [472, 72, 26, 36], [360, 200, 40, 30]]) { ret("#fbfaf4", x, y, w, h); const c = um(COR); ret(c, x + 2, y + 2, w - 4, h * .42); ret("#555", x + 5, y + h * .6, w - 10, 2); ret("#555", x + 5, y + h * .75, w - 14, 2); } g.fillStyle = "#d8322a"; g.beginPath(); g.arc(256, 76, 6, 0, 7); g.fill(); });
    // paredes, piso e teto
    em(0, 256, 512, 256, (w, h) => { ret(claro(.82), 0, 0, w, h); if (jeito === "balcao" || jeito === "cafe") { ret(jeito === "cafe" ? "#7a5638" : "#cfc6b4", 0, 0, w, 150); for (let i = 0; i < 6; i++) { ret(jeito === "cafe" ? "#1f2a24" : "#fffdf2", 20 + i * 82, 18, 68, 56); for (let j = 0; j < 4; j++) ret(jeito === "cafe" ? "#e8e2c8" : "#b5342b", 28 + i * 82, 28 + j * 11, 24 + (i * j * 7) % 26, 3); } for (const y of [104, 140]) { ret("#5a432e", 0, y, w, 5); produtos(12, w - 12, y, 24, ["#f4f1e8", "#d8cdb8", "#8a5a34", "#c9ced2", "#b5803c"]); } ret(claro(.6), 0, 150, w, h - 150); }
      else if (jeito === "roupas") { for (let i = 0; i < 3; i++) { const x = 16 + i * 166; ret("#8a8f94", x, 70, 146, 4); for (let k = 0; k < 13; k++) { g.fillStyle = um(TECIDO); g.beginPath(); g.moveTo(x + 6 + k * 11, 76); g.lineTo(x + 15 + k * 11, 82); g.lineTo(x + 16 + k * 11, 150 + rnd(0, 26)); g.lineTo(x + 3 + k * 11, 150 + rnd(0, 26)); g.fill(); } } ret("#5a432e", 0, 200, w, 6); produtos(10, 500, 200, 18, TECIDO); }
      else for (let i = 0; i < 4; i++) estante(6 + i * 127, 30, 119, 222, 5, jeito === "flores" ? ["#e0567a", "#f2c14e", "#fff", "#b86bd0", "#4f8f4a"] : COR); });
    em(0, 512, 256, 256, (w, h) => { ret(claro(.72), 0, 0, w, h); if (jeito === "cafe" || jeito === "balcao") { ret(jeito === "cafe" ? "#6b4a30" : "#b9ad96", 0, 120, w, 136); for (let i = 0; i < 2; i++) { ret("#2a2320", 34 + i * 110, 34, 74, 56); ret(um(TECIDO), 39 + i * 110, 39, 64, 46); } } else { estante(6, 34, 118, 218, 5); estante(132, 34, 118, 218, 5); } });
    em(256, 512, 256, 256, (w, h) => { const mad = jeito === "cafe" || jeito === "livros" || jeito === "roupas"; ret(mad ? "#8a6a48" : "#cfcabd", 0, 0, w, h); for (let i = 0; i < 8; i++) { ret(mad ? "rgba(40,24,10,.35)" : "rgba(90,85,75,.4)", i * 32, 0, 2, h); if (!mad) ret("rgba(90,85,75,.4)", 0, i * 32, w, 2); } });
    em(512, 512, 256, 256, (w, h) => { ret(claro(.86), 0, 0, w, h); for (let j = 0; j < 3; j++) for (const x of [36, 160]) ret("#ffffff", x, 26 + j * 80, 60, 22); });
    // as duas camadas soltas no meio da sala
    if (jeito === "porta") em(512, 256, 512, 256, () => { pessoa(150, 226, 150, true); estante(300, 120, 190, 136, 4); });
    else em(512, 0, 512, 256, (w, h) => { if (jeito === "balcao") { ret("#6b4a30", 0, 168, w, 12); ret("#8a6240", 0, 180, w, 76); for (let i = 0; i < 9; i++) { const x = 30 + i * 57; ret("#2a2d31", x - 2, 200, 4, 56); ret("#b5342b", x - 15, 192, 30, 9); } for (const x of [88, 201, 372]) pessoa(x, 240, 128, true); for (let i = 0; i < 7; i++) produtos(60 + i * 62, 74 + i * 62, 168, 18, ["#f4f1e8", "#d8a03c"]); }
      else if (jeito === "cafe") { for (const x of [66, 178, 330, 446]) { ret("#4a3524", x - 34, 196, 68, 7); ret("#2a2320", x - 3, 203, 6, 50); ret("#f8f6ee", x - 8, 187, 10, 9); } pessoa(34, 250, 122, false); pessoa(212, 250, 120, true); pessoa(478, 250, 124, true); }
      else if (jeito === "roupas") { for (const x of [58, 128, 402, 462]) { ret("#c9ced2", x - 2, 120, 4, 132); g.fillStyle = um(TECIDO); g.beginPath(); g.roundRect(x - 20, 96, 40, 76, 10); g.fill(); g.fillStyle = "#efe6da"; g.beginPath(); g.ellipse(x, 82, 9, 12, 0, 0, 7); g.fill(); g.fillStyle = um(TECIDO); g.fillRect(x - 15, 170, 30, 58); } pessoa(330, 252, 124, false); }
      else if (jeito === "flores") { for (let i = 0; i < 12; i++) { const x = 16 + i * 43; if (x > 200 && x < 310) continue; ret("#7a8086", x - 12, 214, 26, 40); for (let k = 0; k < 16; k++) { g.fillStyle = k % 3 ? um(["#e0567a", "#f2c14e", "#fff", "#b86bd0", "#f08a4a"]) : "#4f8f4a"; g.beginPath(); g.arc(x + rnd(-19, 19), 196 + rnd(-26, 18), 6, 0, 7); g.fill(); } } pessoa(352, 250, 126, false); }
      else { for (const [x, l] of [[14, 176], [322, 176]]) { ret("#8f7a5f", x, 172, l, 84); ret(claro(.75), x + 5, 178, l - 10, 74); produtos(x + 8, x + l - 8, 172, 26); produtos(x + 8, x + l - 8, 214, 26); produtos(x + 8, x + l - 8, 250, 26); } pessoa(226, 252, 124, rnd(0, 1) < .5); pessoa(466, 246, 118, false); } });
    if (jeito !== "porta") em(512, 256, 512, 256, (w, h) => { if (jeito === "balcao" || jeito === "cafe") { ret(jeito === "cafe" ? "#5a3f2a" : "#d9d2c2", 60, 158, 400, 98); ret("#e9e3d6", 52, 150, 416, 10); pessoa(150, 212, 118, false); pessoa(332, 212, 116, false); ret(jeito === "cafe" ? "#b9bdc1" : "#8a8f94", 220, 114, 60, 38); ret("#2a2d31", 228, 122, 44, 12); ret("#5a432e", 52, 150, 416, 4); for (let i = 0; i < 5; i++) { ret("#24272b", 70 + i * 92, 0, 2, 34); g.fillStyle = "#ffe9b8"; g.beginPath(); g.arc(71 + i * 92, 42, 11, 0, 7); g.fill(); } }
      else { for (const [x, l] of [[60, 130], [322, 130]]) estante(x, 104, l, 152, 4, jeito === "flores" ? ["#4f8f4a", "#7aa648", "#e0567a", "#fff"] : COR); pessoa(262, 250, 112, false); } });
  });
}

// forca: brilho; m: metros por loja [largura, altura, fundura]. O plano tem uv de 0 a 1 por loja (us: várias lojas em seguida).
export function criarVitrines({ rnd, acaso, forca, m = [5.2, 3.1, 4.6] }) {
  const um = (l) => l[acaso() * l.length | 0], cache = [];
  const GLSL_V = `varying vec3 vOnde; varying vec3 vFora;`, GLSL_F = `varying vec3 vOnde; varying vec3 vFora; uniform vec3 sala;
    vec4 pega(vec2 canto, vec2 tam, vec2 q, vec2 dx, vec2 dy) { q = clamp(q, .004, .996); vec2 k = tam / vec2(1024., 768.); return textureGrad(map, vec2(canto.x / 1024., 1. - (canto.y + tam.y) / 768.) + q * k, dx * k, dy * k); }`;
  // "porta": só o vão de uma porta de correr aberta, do tamanho da pessoa, com o corredor da loja atrás
  return (i) => { const porta = i === "porta"; if (!porta) i %= LOJAS.length; if (cache[i]) return cache[i];
    const mt = new THREE.MeshBasicMaterial({ map: B.textura(folha(porta ? ["#fff3d6", "", "#24272b", "#fff", "porta"] : LOJAS[i], rnd, um)), color: new THREE.Color(1, 1, 1).multiplyScalar(forca) });
    mt.onBeforeCompile = (s) => { s.uniforms.sala = { value: new THREE.Vector3(...(porta ? [1.9, 2.5, 5] : m)) };
      s.vertexShader = GLSL_V + "\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n vOnde = (modelMatrix * vec4(transformed, 1.)).xyz; vFora = mat3(modelMatrix) * normal;");
      s.fragmentShader = s.fragmentShader.replace("#include <map_pars_fragment>", "#include <map_pars_fragment>\n" + GLSL_F).replace("#include <map_fragment>", `
        vec2 loja = floor(vMapUv), p = fract(vMapUv), dx = dFdx(vMapUv), dy = dFdy(vMapUv); vec4 fr = pega(vec2(0.), vec2(512., 256.), p, dx, dy); vec3 n = normalize(vFora), v = normalize(vOnde - cameraPosition);
        vec3 lado = normalize(cross(vec3(0., 1., 0.), n)); float vira = fract(sin(loja.x * 12.99) * 43758.5) > .5 ? 1. : 0.; const float ALTO = ${porta ? ".985" : ".758"}; // onde acaba o vidro
        vec3 o = vec3(p.x, p.y / ALTO, 0.), d = vec3(dot(v, lado) / sala.x, v.y / (sala.y * ALTO), max(-dot(v, n), .02) / sala.z), sg = sign(d + 1e-6), tt = (max(sg, 0.) - o) / (d + sg * 1e-6); float t = min(tt.x, min(tt.y, tt.z)); vec3 q = o + d * t;
        vec2 ex = vec2(dx.x, dx.y / ALTO), ey = vec2(dy.x, dy.y / ALTO); float cresce = 1. + t * d.z * .6; ex *= cresce; ey *= cresce;
        vec4 c; if (t == tt.z) c = pega(vec2(0., 256.), vec2(512., 256.), q.xy, ex, ey) * .84; else if (t == tt.x) c = pega(vec2(0., 512.), vec2(256.), vec2(d.x > 0. ? 1. - q.z : q.z, q.y), ex, ey) * (1. - .2 * q.z); else if (d.y < 0.) c = pega(vec2(256., 512.), vec2(256.), q.xz, ex, ey) * (.95 - .25 * q.z); else c = pega(vec2(512., 512.), vec2(256.), q.xz, ex, ey) * (1.05 - .1 * q.z);
        for (int k = 0; k < 2; k++) { float z = k == 0 ? .66 : .27; vec3 h = o + d * (z / d.z); if (h.x > 0. && h.x < 1. && h.y > 0. && h.y < 1.) { vec4 a = pega(vec2(512., k == 0 ? 256. : 0.), vec2(512., 256.), vec2(vira > .5 ? 1. - h.x : h.x, h.y), ex, ey); c.rgb = mix(c.rgb, a.rgb * (k == 0 ? .92 : 1.), a.a); } }
        float brilho = pow(1. - max(-dot(v, n), 0.), 4.) * .5 + .05 * step(.5, fract(p.x * 1.5 + p.y * .5)); c.rgb = mix(c.rgb, vec3(.62, .7, .78), min(brilho, .6)); diffuseColor.rgb *= mix(c.rgb, fr.rgb, fr.a);`); };
    mt.customProgramCacheKey = () => porta ? "porta" : "vitrine"; return cache[i] = mt; };
}
