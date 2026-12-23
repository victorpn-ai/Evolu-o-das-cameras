// Máquinas de bebida japonesas (自動販売機) da calçada: vitrine funda e acesa com garrafas e latas de verdade em três
// prateleiras, etiquetas de preço com botão, painel de moedas, leitor de cartão, gaveta de retirada e a arte da marca.
//
// escada.js empresta as ferramentas (f). Tudo entra nos lotes dela: as máquinas dividem os mesmos produtos e quase não
// custam chamadas de desenho. As marcas e as bebidas são inventadas.
import * as THREE from "three";

const L = .99, FUNDO = .7, ALTO = 1.83;                       // largura, fundura e altura, em metros
const VID = { x0: .065, x1: .925, y0: .885, y1: 1.655 };      // a vitrine, a partir do canto de baixo à esquerda
const RECUO = .13;                                            // quanto a vitrine entra na máquina
const COLUNAS = 10, FILAS = [1.42, 1.165, .92];               // altura do pé de cada fila de produtos

// [nome no rótulo, cor da garrafa, cor do rótulo, cor da letra, tampa]
const PET = [["森の緑茶", "#5d8f2c", "#e9efcf", "#1f5a22", "#f3f3ee"], ["朝露の水", "#a9d8ee", "#2f86c9", "#ffffff", "#2f86c9"], ["麦の香", "#8a4a1c", "#f0d9a4", "#5b2a10", "#f3f3ee"], ["炭酸雷", "#cfeaf2", "#f4d21f", "#1c1c1c", "#f4d21f"], ["みかん", "#f08a1d", "#fff3d6", "#d2540b", "#f08a1d"], ["紅茶館", "#b4511d", "#7d1f2b", "#f7e3b5", "#c9a24a"], ["白桃水", "#f7dbe0", "#ee8fa3", "#ffffff", "#ffffff"], ["運動水", "#dfeaf2", "#1f57b0", "#ffffff", "#1f57b0"]];
const LATA = [["珈琲黒", "#1c1b1d", "#c9a24a"], ["微糖", "#b98a3c", "#2a1a0c"], ["牛乳珈琲", "#e7d5b2", "#6b3d1c"], ["汁粉", "#6a1f33", "#f6dfc0"], ["玉蜀黍", "#f1c629", "#2f6a2a"], ["カフェ", "#2c4a7a", "#ffffff"], ["抹茶", "#5b8233", "#f3f0d8"], ["赤珈琲", "#b3231e", "#ffffff"]];
const CW = 96, CH = 256; // cada desenho do rótulo na folha

export function criarVending(f) {
  const { por, bloco, matriz, tela, textura, aceso, impresso, liso, Q, FONTE } = f;

  // ---------- rótulos: em cima as garrafas, embaixo as latas; o claro e o escuro do cilindro já vêm pintados ----------
  const redondo = (g, x, w, y, h) => { const s = g.createLinearGradient(x, 0, x + w, 0); s.addColorStop(0, "rgba(0,0,0,.62)"); s.addColorStop(.18, "rgba(0,0,0,.16)"); s.addColorStop(.34, "rgba(255,255,255,.42)"); s.addColorStop(.46, "rgba(255,255,255,.04)"); s.addColorStop(.8, "rgba(0,0,0,.16)"); s.addColorStop(1, "rgba(0,0,0,.6)"); g.fillStyle = s; g.fillRect(x, y, w, h); };
  const emPe = (g, t, x, y, passo, cor) => { g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${passo * .98}px ${FONTE}`; [...t].forEach((l, i) => { g.save(); g.translate(x, y + i * passo); if (l === "ー") g.rotate(Math.PI / 2); g.fillText(l, 0, 0); g.restore(); }); };
  const rotulos = aceso(textura(tela(CW * 8, CH * 2, g => {
    PET.forEach(([nome, liquido, rotulo, letra, tampa], i) => { const x = i * CW;
      g.fillStyle = liquido; g.fillRect(x, 0, CW, CH); g.fillStyle = tampa; g.fillRect(x, 0, CW, 26); g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(x, 26, CW, 34);
      g.fillStyle = rotulo; g.fillRect(x, 84, CW, 124); g.fillStyle = letra; g.fillRect(x, 88, CW, 4); g.fillRect(x, 200, CW, 4); emPe(g, nome, x + CW / 2, 109, nome.length > 3 ? 26 : 32, letra);
      g.fillStyle = "rgba(0,0,0,.12)"; for (const y of [222, 236]) g.fillRect(x, y, CW, 4); redondo(g, x, CW, 0, CH); });
    LATA.forEach(([nome, cor, letra], i) => { const x = i * CW, y = CH;
      g.fillStyle = "#c9ccd0"; g.fillRect(x, y, CW, CH); g.fillStyle = cor; g.fillRect(x, y + 20, CW, CH - 40); g.fillStyle = letra; g.fillRect(x, y + 34, CW, 6); g.fillRect(x, y + CH - 44, CW, 6);
      g.globalAlpha = .22; g.beginPath(); g.arc(x + CW / 2, y + 128, 40, 0, 7); g.fill(); g.globalAlpha = 1; emPe(g, nome, x + CW / 2, y + (nome.length > 3 ? 76 : nome.length > 2 ? 92 : 104), nome.length > 3 ? 34 : 40, letra); redondo(g, x, CW, y, CH); });
  })), 1.12);
  // só a metade da frente de cada recipiente, que é a que se vê; o desenho dá a volta nela
  const meio = (perfil, coluna, linha) => { const g = new THREE.LatheGeometry(perfil.map(p => new THREE.Vector2(...p)), 6, -Math.PI / 2, Math.PI), uv = g.attributes.uv, y = g.attributes.position, h = perfil.at(-1)[1];
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (coluna + .02 + uv.getX(i) * .96) / 8, (linha ? 0 : .5) + (.004 + y.getY(i) / h * .992) * .5); return g; };
  const GARRAFA = [[.0285, 0], [.031, .012], [.031, .125], [.024, .158], [.0125, .178], [.0135, .2]], CURTA = [[.031, 0], [.033, .01], [.033, .09], [.026, .118], [.0145, .134], [.0155, .152]], ALUMINIO = [[.026, 0], [.0305, .008], [.0305, .112], [.026, .122]];
  const produtos = { pet: PET.map((_, i) => meio(GARRAFA, i, 0)), curta: PET.map((_, i) => meio(CURTA, i, 0)), lata: LATA.map((_, i) => meio(ALUMINIO, i, 1)) };

  const vidro = new THREE.MeshStandardMaterial({ color: 0xbfd4e2, roughness: .05, metalness: .1, transparent: true, opacity: .1, depthWrite: false }); vidro.userData.semSombra = true;
  const claro = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.02, 1.06, 1.08) }), prata = liso(0xc3c6c9, .34, .55), fresta = liso(0x0b0c0e, .7);

  // o: { x, z: fundo da máquina, y: chão, cor, base: cor do rodapé, marca, frase, arte(g, w, h), quentes: quantas colunas quentes na fila de baixo, sorteio: começo dos produtos }
  return function maquina({ x, y, z, cor, tinta = "#ffffff", marca, frase, arte, quentes = 10, sorteio = 0 }) {
    const zf = z + FUNDO, corpo = liso(cor, .3, .1), b = (x0, x1, y0, y1, z0, z1, m) => bloco(x + x0, x + x1, y + y0, y + y1, z0, z1, m);
    // caixa, pés e porta: a porta é uma moldura em volta da vitrine
    b(.01, L - .01, .07, ALTO - .01, z, zf - RECUO - .02, corpo); for (const a of [.05, L - .13]) b(a, a + .08, 0, .07, z + .06, zf - .08, Q.preto); b(.03, L - .03, .02, .07, z + .1, zf - .05, Q.preto);
    b(0, L, VID.y1, ALTO, zf - RECUO - .02, zf, corpo); b(0, L, .07, VID.y0, zf - RECUO - .02, zf, corpo); b(0, VID.x0, VID.y0, VID.y1, zf - RECUO - .02, zf, corpo); b(VID.x1, L, VID.y0, VID.y1, zf - RECUO - .02, zf, corpo);
    b(-.004, L + .004, ALTO - .004, ALTO + .012, z, zf + .006, prata); b(L - .006, L + .003, .55, .8, zf - .09, zf - .03, prata);    // tampo e dobradiça
    for (const [a, c, d, e] of [[VID.x0 - .014, VID.x1 + .014, VID.y1, VID.y1 + .014], [VID.x0 - .014, VID.x1 + .014, VID.y0 - .014, VID.y0], [VID.x0 - .014, VID.x0, VID.y0, VID.y1], [VID.x1, VID.x1 + .014, VID.y0, VID.y1]]) b(a, c, d, e, zf - .01, zf + .008, prata);

    // folha de arte da máquina: 0-128 letreiro; 128-512 etiquetas das três filas; 512-1024 a frente de baixo
    const QUENTE = (l, c) => l === 2 && c < quentes;
    const folha = textura(tela(1024, 1024, g => {
      g.fillStyle = "#fbfdff"; g.fillRect(0, 0, 1024, 128); g.fillStyle = tinta === "#ffffff" ? "#b3211c" : tinta; g.textBaseline = "middle"; g.textAlign = "left"; g.font = `900 78px ${FONTE}`; g.fillText(marca, 34, 68, 560); g.textAlign = "right"; g.font = `700 34px ${FONTE}`; g.fillText(frase, 990, 70, 380);
      for (let l = 0; l < 3; l++) for (let c = 0; c < COLUNAS; c++) { const w = 102.4, px = c * w, py = 128 + l * 128, q = QUENTE(l, c), preco = l === 2 ? [130, 140][(c + sorteio) % 2] : [160, 150, 180, 160][(c * 3 + l + sorteio) % 4];
        g.save(); g.translate(px, py); g.scale(1, 1.85); // a faixa é baixinha: desenha em 102 × 69 e estica
        g.fillStyle = "#eef1f3"; g.fillRect(0, 0, w, 70); g.fillStyle = q ? "#d8261e" : "#1767c4"; g.fillRect(6, 3, w - 12, 17); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = `800 13px ${FONTE}`; g.fillText(q ? "あったか〜い" : "つめた〜い", w / 2, 12, w - 18);
        g.fillStyle = "#fff"; g.fillRect(6, 21, w - 12, 23); g.fillStyle = "#17181a"; g.font = "800 22px sans-serif"; g.fillText(preco + "円", w / 2, 33.5);
        g.fillStyle = "#23262a"; g.beginPath(); g.roundRect(20, 47, w - 40, 19, 7); g.fill(); g.fillStyle = (c * 7 + l * 3 + sorteio) % 11 === 0 ? "#ff5a3c" : "#9fe3ff"; g.beginPath(); g.roundRect(25, 50.5, w - 50, 12, 5); g.fill(); g.restore(); }
      g.save(); g.translate(0, 512); g.beginPath(); g.rect(0, 0, 1024, 512); g.clip(); g.scale(1, 512 / 836); arte(g, 1024, 836); g.restore();
    }));
    const luz = aceso(folha, 1.08), papel = impresso(folha);
    const placa = (m, w, h, px, py, pz, [u0, v0, u1, v1], rx = 0) => { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, (u0 + uv.getX(i) * (u1 - u0)) / 1024, 1 - (v1 - uv.getY(i) * (v1 - v0)) / 1024); por(g, m, matriz(x + px, y + py, pz, rx)); };
    placa(luz, L - .1, .11, L / 2, 1.745, zf + .002, [0, 0, 1024, 128]);
    placa(papel, L - .008, .8, L / 2, .475, zf + .0015, [0, 512, 1024, 1024]);

    // vitrine: fundo aceso, tubo de luz em cima, prateleiras, produtos e a faixa de preço de cada fila
    const vw = VID.x1 - VID.x0, zv = zf - RECUO; b(VID.x0, VID.x1, VID.y0, VID.y1, zv - .02, zv + .001, claro); b(VID.x0 + .02, VID.x1 - .02, VID.y1 - .022, VID.y1 - .006, zf - .05, zf - .02, Q.luz);
    FILAS.forEach((py, l) => {
      b(VID.x0, VID.x1, py - .012, py, zv, zf - .025, prata); placa(luz, vw, .058, (VID.x0 + VID.x1) / 2, py - .026 + .004, zf - .02, [0, 128 + l * 128, 1024, 256 + l * 128], -.12);
      for (let c = 0; c < COLUNAS; c++) { const k = (c * 3 + l * 5 + sorteio + (c / 4 | 0)) % 8, tipo = l === 2 ? "lata" : (c + l * 2 + sorteio) % 10 < 7 ? "pet" : "curta"; por(produtos[tipo][l === 2 ? (c + (c / 3 | 0) + sorteio) % 8 : k], rotulos, matriz(x + VID.x0 + vw * (c + .5) / COLUNAS, y + py + .001, zf - .072)); }
    });
    por(new THREE.PlaneGeometry(vw, VID.y1 - VID.y0), vidro, matriz(x + (VID.x0 + VID.x1) / 2, y + (VID.y0 + VID.y1) / 2, zf - .003));

    // painel de pagamento, à direita: visor, nota, moeda, alavanca, cartão e troco
    const px = .735, pw = .185; b(px, px + pw, .43, .84, zf, zf + .012, prata); b(px + .02, px + .105, .775, .815, zf + .012, zf + .015, fresta);
    for (let i = 0; i < 3; i++) for (const [u, v, w, h] of [[0, .012, .012, .002], [0, 0, .012, .002], [0, -.012, .012, .002], [.005, .006, .002, .012], [-.005, .006, .002, .012], [-.005, -.006, .002, .012], [.005, -.006, .002, .012]]) if (i !== 0 || u > 0) b(px + .042 + i * .022 + u - w / 2, px + .042 + i * .022 + u + w / 2, .795 + v - h / 2, .795 + v + h / 2, zf + .015, zf + .0156, VISOR);
    b(px + .02, px + pw - .02, .715, .75, zf + .012, zf + .024, Q.preto); b(px + .035, px + pw - .035, .731, .735, zf + .024, zf + .0246, claro);          // entrada de notas
    b(px + .125, px + .168, .775, .815, zf + .012, zf + .02, Q.inox); b(px + .1455, px + .1485, .781, .809, zf + .02, zf + .0206, fresta);              // moeda
    b(px + .13, px + .165, .672, .69, zf + .012, zf + .034, Q.inox);                                                                                      // devolução
    b(px + .02, px + .115, .595, .69, zf + .012, zf + .022, Q.preto); b(px + .03, px + .105, .605, .68, zf + .022, zf + .0225, CARTAO);                   // cartão
    b(px + .045, px + pw - .045, .455, .53, zf + .012, zf + .014, fresta); b(px + .04, px + pw - .04, .447, .456, zf + .012, zf + .03, Q.inox);           // troco
    // gaveta de retirada, com a aba de plástico meio aberta
    b(.09, .66, .15, .345, zf, zf + .014, Q.preto); b(.105, .645, .165, .33, zf + .014, zf + .0145, fresta); b(.105, .645, .235, .33, zf + .0146, zf + .022, FUME); b(.3, .45, .238, .246, zf + .022, zf + .03, Q.inox);
    for (let i = 0; i < 5; i++) b(L - .009, L - .0085 + .002, .2 + i * .03, .212 + i * .03, z + .12, z + .42, fresta);                                    // grade do compressor
    return [x, x + L, z, zf];
  };
}
const VISOR = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, .35, .12) }), CARTAO = new THREE.MeshBasicMaterial({ color: new THREE.Color(.25, .75, 1.5) }), FUME = new THREE.MeshStandardMaterial({ color: 0x2a3036, roughness: .12, metalness: .3 });

// As duas da calçada. arte: a frente de baixo, desenhada em g (1024 × 836); a gaveta e o painel de moedas ficam por cima dela.
export const MAQUINAS = [
  { cor: 0xe6eaec, tinta: "#15569f", marca: "森の泉", frase: "MORI NO IZUMI", quentes: 6, sorteio: 0, arte(g, w, h) {
    g.fillStyle = "#e6eaec"; g.fillRect(0, 0, w, h); const c = g.createLinearGradient(0, 200, 0, h); c.addColorStop(0, "#38a3dc"); c.addColorStop(1, "#124a94"); g.fillStyle = c; g.beginPath(); g.moveTo(0, 360); g.bezierCurveTo(w * .25, 160, w * .45, 470, w, 200); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 9; for (const d of [44, 84]) { g.beginPath(); g.moveTo(0, 360 + d); g.bezierCurveTo(w * .25, 160 + d, w * .45, 470 + d, w, 200 + d); g.stroke(); }
    g.fillStyle = "#15569f"; g.textAlign = "left"; g.textBaseline = "middle"; g.font = `900 104px ${FONTE_JP}`; g.fillText("森の泉", 70, 104); g.font = `700 34px ${FONTE_JP}`; g.fillText("自然のめぐみ", 410, 128); } },
  { cor: 0xb3211c, tinta: "#b3211c", marca: "赤富士", frase: "AKAFUJI DRINK", quentes: 10, sorteio: 3, arte(g, w, h) {
    g.fillStyle = "#b3211c"; g.fillRect(0, 0, w, h); g.fillStyle = "#f2c14a"; g.beginPath(); g.arc(560, 210, 96, 0, 7); g.fill(); g.fillStyle = "#7d1412"; g.beginPath(); g.moveTo(-40, h); g.bezierCurveTo(230, 560, 290, 270, 366, 196); g.lineTo(452, 196); g.bezierCurveTo(530, 270, 610, 560, 900, h); g.fill();
    g.fillStyle = "#fbf3ea"; g.beginPath(); g.moveTo(366, 196); g.lineTo(452, 196); g.bezierCurveTo(486, 230, 510, 280, 532, 336); g.lineTo(484, 304); g.lineTo(450, 368); g.lineTo(412, 306); g.lineTo(372, 370); g.lineTo(340, 306); g.lineTo(290, 338); g.bezierCurveTo(316, 270, 340, 222, 366, 196); g.fill();
    g.textAlign = "left"; g.textBaseline = "middle"; g.font = `900 92px ${FONTE_JP}`; g.fillText("赤富士", 50, 96); } },
];
const FONTE_JP = `"Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif`;
