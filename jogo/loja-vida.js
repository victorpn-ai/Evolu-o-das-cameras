// Cinquenta anos de uso na loja do Mori-san: o que se junta em volta dos móveis (pilhas, balcão, mala da família, cartazes, piso).
// PASSO 1 da ficha (estrutura): volumes simples, de cor lisa, no tamanho e no lugar certos. Material, desgaste e luz vêm no passo 2.
// A planta não muda: armários, balcão, porta e corredores continuam onde estavam. Usa sorteio próprio, para não mexer no estoque.
import * as THREE from "three";

export function montarVidaDaLoja({ pai, caixa, plano, solido, XE, XD, FUNDO, ALT }) {
  let s = 1974; const acaso = () => (s = (s * 16807) % 2147483647) / 2147483647, rnd = (a, b) => a + acaso() * (b - a);
  const mats = new Map(), cor = (h, r = .8) => { if (!mats.has(h)) mats.set(h, new THREE.MeshStandardMaterial({ color: h, roughness: r })); return mats.get(h); };
  // bloco apoiado em y, com o centro em (x, z)
  const bloco = (l, a, p, x, y, z, h, giro = 0) => { const m = caixa(l, a, p, x, y + a / 2, z, cor(h)); m.rotation.y = giro; return m; };
  const roda = (r, a, x, y, z, h, r2 = r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, a, 24), cor(h)); m.position.set(x, y + a / 2, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m; };
  const KRAFT = [0xb98d5a, 0xa87c4c, 0xc7a06e, 0x9c7a55], MARCA = [0xd9b23a, 0x3d5f94, 0xa8443a, 0x4d7a5b, 0xd8d4c8, 0x35383d], PLASTICO = 0xc4d0d4, METAL = 0x8d9197, ESCURO = 0x26282c;

  // ---------- piso: carpete cinza na frente, o piso claro de sempre no fundo ----------
  const CORTE = -2.55;
  plano(XD - XE, -CORTE, Object.assign(cor(0x5d6066, .97), { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }), 0, .0001, CORTE / 2, 0, -Math.PI / 2);
  caixa(XD - XE, .005, .035, 0, .0045, CORTE, cor(METAL, .4), false);

  // ---------- pilhas do lado direito, perto da porta ----------
  const fundo = XD - .24;
  for (let i = 0; i < 6; i++) { bloco(.44, .24, .42, fundo, .002 + i * .25, -.56, PLASTICO); bloco(.1, .03, .012, fundo - .16, .1 + i * .25, -.345, 0x6d7a80); } // gaveteiro de plástico
  for (const [z, lados, alto] of [[-1.03, [.46, .4], 1.85], [-1.5, [.42, .42], 1.7], [-1.98, [.45, .44], 1.9]])
    for (let y = .002, i = 0; ;) {
      const a = [.34, .2, .27, .14, .31][(i + Math.round(-z * 2)) % 5]; if (y + a > alto) break;
      bloco(lados[0] - rnd(0, .1), a, lados[1] - rnd(0, .08), fundo + rnd(-.02, .015), y, z, (i++ + Math.round(z)) % 3 ? KRAFT[Math.floor(acaso() * 4)] : MARCA[Math.floor(acaso() * 6)], rnd(-.05, .05)); y += a + .002;
    }
  solido(XD - .52, XD, -2.3, -.3, ALT - .3);
  // fila da frente, baixa: caixas transparentes com tampa, maletas de metal e bolsas de tripé encostadas
  for (const [y, a] of [[.002, .26], [.27, .26]]) { bloco(.36, a - .03, .5, 1.69, y, -.82, PLASTICO); bloco(.38, .025, .52, 1.69, y + a - .029, -.82, 0xe6ebec); }
  bloco(.34, .17, .44, 1.69, .002, -1.36, METAL); bloco(.3, .15, .4, 1.7, .174, -1.36, 0x74787e, .1); bloco(.26, .12, .3, 1.7, .326, -1.36, ESCURO, -.12);
  solido(1.49, 1.88, -1.6, -.55, .56);
  for (let i = 0; i < 4; i++) { const m = roda(.045, .72, 1.8 - i * .1, .02, -1.76, [ESCURO, 0x34435e, 0x3c3c40, 0x55452f][i], .055); m.rotation.x = -.1; }
  solido(1.42, 1.88, -1.86, -1.66, .78);

  // ---------- junk da direita: o banquinho de quem ficou remexendo ----------
  roda(.15, .035, .42, .4, -3.64, 0x9a6b3f); for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; roda(.012, .4, .42 + Math.cos(a) * .11, 0, -3.64 + Math.sin(a) * .11, 0x6f4c2c); }
  solido(.28, .56, -3.78, -3.5, .44);

  // ---------- corredor da direita: maletas e caixas baixas ao pé do armário, da altura da base fechada, para não tapar a vitrine ----------
  { let z = -2.72; for (const [p, l, a, c, b, h] of [[.42, .3, .2, METAL, .15, 0x74787e], [.34, .28, .33, KRAFT[0], 0, 0], [.4, .31, .17, ESCURO, .16, KRAFT[2]], [.3, .27, .36, PLASTICO, 0, 0]]) { bloco(l, a, p, 1.78, .002, z - p / 2, c, rnd(-.03, .03)); if (b) bloco(l - .05, b, p - .07, 1.78, a + .004, z - p / 2, h, rnd(-.06, .06)); z -= p + .035; } solido(1.62, 1.95, z, -2.7, .4); }

  // ---------- a mala do avô, aberta num cavalete ao lado do balcão ----------
  {
    const x = .6, z = -5.6, y = .5, L = .56, P = .38;
    for (const lx of [-1, 1]) for (const lz of [-1, 1]) bloco(.025, y, .025, x + lx * .22, 0, z + lz * .15, 0x7a5534);
    bloco(.52, .02, .36, x, y - .02, z, 0x7a5534);
    const COURO = 0x6b4027, FORRO = 0xb49a78;
    bloco(L, .012, P, x, y, z, FORRO);
    for (const l of [-1, 1]) { bloco(.014, .14, P, x + l * L / 2, y, z, COURO); bloco(L, .14, .014, x, y, z + l * P / 2, COURO); }
    const tampa = caixa(L, P, .06, x, y + .14 + P / 2 - .01, z - P / 2 - .07, cor(COURO)); tampa.rotation.x = -.22;
    const dentro = caixa(L - .04, P - .04, .01, x, y + .14 + P / 2 - .012, z - P / 2 - .032, cor(FORRO), false); dentro.rotation.x = -.22;
    const JORNAL = 0xcfcabb; // embrulhos de jornal; o último já está vazio, aberto na borda
    for (const [dx, dz, l, a, p, g] of [[-.19, -.08, .15, .1, .12, .2], [-.02, -.09, .14, .11, .11, -.15], [.16, -.07, .16, .09, .13, .1], [-.16, .09, .13, .1, .12, -.3]]) bloco(l, a, p, x + dx, y + .013, z + dz, JORNAL, g);
    bloco(.14, .085, .07, x + .03, y + .013, z + .09, ESCURO, .15); roda(.028, .05, x + .03, y + .03, z + .13, 0x3a3d42);
    bloco(.2, .006, .16, x + .17, y + .142, z + .12, JORNAL, .5);
    solido(x - .3, x + .3, z - .3, z + .21, .95);
  }

  // ---------- balcão: cheio dos dois lados, livre onde entram as suas peças ----------
  {
    const y = .982;
    let h = y; for (const [l, a, p, c, g] of [[.15, .07, .12, 0xd9b23a, .05], [.14, .06, .11, 0xd8d4c8, -.08], [.13, .08, .11, 0x3d5f94, .1], [.11, .05, .1, 0xa8443a, -.04]]) { bloco(l, a, p, 1.04, h, -5.72, c, g); h += a + .001; } // caixinhas
    roda(.028, .055, 1.2, y, -5.72, 0x7d8f86, .034);                                    // o chá
    roda(.045, .01, 1.3, y, -5.72, 0xe9e6dc, .055); roda(.03, .012, 1.3, y + .011, -5.72, 0xb87a3a); // o biscoito de arroz
    for (let i = 0; i < 5; i++) bloco(.05, .0012, .034, 1.2 + i * .055, .987, -5.6 + (i % 2) * .018, 0xf4f1e6, rnd(-.4, .4));  // etiquetas pela metade
    bloco(.13, .009, .009, 1.52, .987, -5.6, 0x1d2f63, .5);                             // a caneta sem tampa
    roda(.022, .03, 1.545, .987, -5.52, ESCURO);                                        // a lupa
    for (let i = 0; i < 6; i++) bloco(.2, .012, .15, 2.24, y + i * .0125, -5.36, i % 2 ? 0xeeeae0 : 0xd6d9dc, rnd(-.15, .15)); // blocos e notas
  }
  // tripés no canto entre o armário e o balcão
  for (let i = 0; i < 6; i++) { const m = roda(.028, .78 + (i % 3) * .1, 2.06 + (i % 3) * .11, .01, -4.96 - (i >> 1) * .08, [ESCURO, 0x4a4e55, 0x2f3a4a][i % 3], .034); m.rotation.z = -.04 + i * .015; }
  solido(1.99, XD, -5.2, -4.88, .98);

  // ---------- papéis: parede da porta e teto do balcão ----------
  const PAPEL = [0xe9e2cd, 0xc9573f, 0x3f6d9c, 0xe3c04a, 0xdedede, 0x5c8a68, 0x2e3138];
  const papel = (l, a, x, y, z, ry, rx, i) => plano(l, a, cor(PAPEL[i % 7]), x, y, z, ry, rx);
  for (let i = 0; i < 9; i++) papel(.2 + (i % 3) * .03, .27, .73 + (i % 3) * .27, .78 + Math.floor(i / 3) * .3 + (i % 2) * .02, -.034 - (i % 4) * .001, Math.PI, 0, i + 2).position.x += rnd(-.015, .015);
  for (let i = 0; i < 12; i++) papel(.44, .6, 1.02 + (i % 3) * .47, ALT - .004 - (i % 4) * .0012, -4.75 - Math.floor(i / 3) * .62, 0, Math.PI / 2, i * 3 + 1).rotation.z = rnd(-.06, .06);
  // o prego vazio e a marca clara do quadro, à espera da foto de 1974
  plano(.27, .33, cor(0xfbf8ef), XD - .018, 1.52, -5.22, -Math.PI / 2); plano(.31, .37, cor(0xb9b09a), XD - .0185, 1.52, -5.22, -Math.PI / 2);
  roda(.005, .02, XD - .02, 1.69, -5.22, 0x44464a).rotation.z = Math.PI / 2;
}
