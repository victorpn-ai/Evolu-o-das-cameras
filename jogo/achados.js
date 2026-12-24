// Achados: estado de cada peça (a nota da etiqueta), defeitos escondidos, cada um com a sua pista,
// o valor de verdade e a compatibilidade de montagem entre lentes e câmeras.
//
// Tudo aqui é sorteado pelo estoque (estoque.js) com o mesmo gerador com semente, então ?semente=123
// repete também os defeitos.

// Nota da etiqueta, como nas lojas de usados do Japão. "mult" mexe no preço e no valor.
export const NOTAS = {
  A: { jp: "美品", pt: "Excelente", mult: 1.15 },
  B: { jp: "良品", pt: "Bom", mult: 1 },
  C: { jp: "並品", pt: "Com marcas de uso", mult: .82 },
  J: { jp: "ジャンク", pt: "Junk, no estado, sem garantia", mult: .8 },
};

// Defeitos. teste: qual teste mostra a pista (inspecao.js; null = dá para ver só de pegar na mão);
// txt: o nome do defeito, que só o técnico diz, na avaliação paga (assistencia.js); pista: o que o jogador vê no teste,
// sem o nome do defeito; mult: quanto sobra do valor; vis: marca desenhada no vidro da lente.
const D = (id, teste, txt, pista, mult, extra = {}) => ({ id, teste, txt, pista, mult, ...extra });
const FILME = [
  D("fungo", "luz", "Fungo na lente", "Fios brancos e finos se espalham como uma teia por dentro do vidro.", .5, { vis: "fungo", lente: 1 }),
  D("nevoa", "luz", "Névoa na lente", "O vidro inteiro fica leitoso, como se alguém tivesse respirado dentro dele.", .7, { vis: "nevoa", lente: 1 }),
  D("obturador", "disparo", "Obturador travado", "Você aperta o disparador, em 1 s e em 1/1000: silêncio. Nada se mexe lá dentro.", .3),
  D("fotometro", "visor", "Fotômetro morto", "Você aponta para a lâmpada e depois para a sombra: a leitura de luz não muda.", .75),
  D("vedacao", "abrir", "Espuma de vedação desfeita", "Um pó preto e grudento sai da beirada da porta e suja o seu dedo.", .88),
  D("prisma", "visor", "Prisma com manchas", "Uma faixa escura atravessa a imagem do visor.", .6, { so: "slr" }),
  D("pilha", "abrir", "Corrosão no compartimento da pilha", "Debaixo da tampa da pilha, os contatos têm uma crosta esverdeada.", .7),
  D("lentas", "disparo", "Velocidades lentas imprecisas", "Em 1/1000 soa normal. Em 1 s, demora quase 3 s para fechar.", .8),
  D("couro", null, "Couro descolando", "O revestimento está soltando nas bordas.", .93),
];
const DIGITAL = [
  D("sensor", "foto", "Manchas no sensor", "Na foto do teto branco há manchas escuras, sempre no mesmo lugar.", .85),
  D("disparos", "menu", "Muitos disparos", "Nas informações do sistema, o contador de fotos marca uns 180 mil.", .7),
  D("tela", "menu", "Tela riscada", "Com a imagem clara, aparecem riscos fundos na tela.", .9),
  D("liga", "foto", "Não liga", "Bateria carregada, botão em ON: nada acende.", .2),
  D("cartao", "foto", "Erro no cartão", "A foto não grava. Você troca o cartão, e ela pede para formatar esse também.", .6),
  D("borracha", null, "Borracha da empunhadura solta", "A borracha da empunhadura está esticada e solta.", .93),
];
const LENTE = [
  D("fungo", "luz", "Fungo", "Fios brancos e finos se espalham como uma teia por dentro do vidro.", .4, { vis: "fungo" }),
  D("nevoa", "luz", "Névoa (haze)", "O vidro inteiro fica leitoso, como se alguém tivesse respirado dentro dele.", .6, { vis: "nevoa" }),
  D("risco", "luz", "Risco no elemento frontal", "Uma linha brilha no vidro da frente e não sai com o pano.", .7, { vis: "risco" }),
  D("oleo", "aneis", "Óleo nas lâminas", "As lâminas do diafragma brilham, molhadas, e fecham devagar.", .6),
  D("foco", "aneis", "Anel de foco duro", "O anel de foco range e pesa na mão.", .8),
  D("balsamo", "luz", "Separação de bálsamo", "Manchas com cores de arco-íris avançam pela beirada do vidro.", .35, { vis: "nevoa" }),
  D("af", "encaixar", "Foco automático morto", "Você aperta o botão até a metade: o motor não faz nada, e a imagem continua borrada.", .4, { af: 1 }),
  D("poeira", "luz", "Poeira interna leve", "Alguns pontinhos soltos aparecem entre os vidros.", .96),
];

// Acha um defeito pelo id guardado no save (fungo e névoa pesam mais numa lente do que numa câmera).
export const defeitoDe = (tipo, id) => (tipo === "lente" ? LENTE : [...FILME, ...DIGITAL]).find(d => d.id === id);

const escolhe = (l, aleat) => l[aleat() * l.length | 0];

// Sorteia nota e defeitos de uma peça. tipo: "filme", "digital" ou "lente".
// lugar: "junk" (vários defeitos, preço de caixote), "raras" (cuidadas) ou normal.
export function sortearEstado({ tipo, junk = false, raras = false, slr = false, af = false, lenteFixa = false }, aleat) {
  const nota = junk ? "J" : (() => { const r = aleat(); return r < (raras ? .5 : .25) ? "A" : r < .72 ? "B" : "C"; })();
  let n;
  if (junk) { const r = aleat(); n = r < .2 ? 0 : r < .65 ? 1 : r < .9 ? 2 : 3; }
  else n = aleat() < (raras ? .06 : .16) ? 1 : 0; // o vendedor deixou passar
  const lista = (tipo === "lente" ? LENTE : tipo === "digital" ? DIGITAL : FILME)
    .filter(d => (!d.so || (d.so === "slr" && slr)) && (!d.af || af) && (!d.lente || lenteFixa || aleat() < .6));
  const defeitos = [];
  for (let i = 0; i < n * 3 && defeitos.length < n; i++) { const d = escolhe(lista, aleat); if (!defeitos.includes(d)) defeitos.push(d); }
  return { nota, defeitos };
}

// Valor de verdade (em ienes), que o jogador só descobre na avaliação depois da compra: valor de mercado × nota × defeitos.
export function valorReal(baseIene, estado) {
  return Math.round(estado.defeitos.reduce((v, d) => v * d.mult, baseIene * NOTAS[estado.nota].mult) / 100) * 100;
}
// Veredito de um negócio: compara o preço da etiqueta com o valor de verdade.
export function veredito(preco, valor) {
  if (valor >= preco * 1.6 && valor - preco >= 3000) return { k: "achado", txt: "Achado! Vale bem mais do que você pagou." };
  if (valor < preco * .8) return { k: "cilada", txt: "Cilada: caro para o estado em que está." };
  return { k: "justo", txt: "Preço justo." };
}

// ---------- compatibilidade de montagem (mesma tabela do site, src/js/02-v2a.js) ----------
// encaixe: [flange em mm, círculo de imagem coberto em mm]
const FL = {
  "Canon EF": [44, 43], "Canon EF-S": [44, 28], "Canon RF": [20, 43], "Canon RF-S": [20, 28], "Canon EF-M": [18, 28], "Canon FD": [42, 43], "Canon FL": [42, 43],
  "M39 (rosca)": [28.8, 43], "Nikon F": [46.5, 43], "Nikon Z": [16, 43], "Nikon 1 (CX)": [17, 16], "Sony E": [18, 43], "Sony A (Minolta)": [44.5, 43], "Minolta SR/MD": [43.5, 43],
  "Leica M": [27.8, 43], "Leica L": [20, 43], "Leica R": [47, 43], "Pentax K": [45.46, 43], "Pentax Q": [9.2, 8], "Micro Four Thirds": [19.25, 22], "Four Thirds": [38.67, 22],
  "Olympus OM": [46, 43], "M42 (rosca)": [45.5, 43], "Contax/Yashica C/Y": [45.5, 43], "Fujifilm X": [17.7, 28], "Fujifilm GF": [26.7, 55], "Hasselblad V": [74.9, 79],
  "Hasselblad H": [61.63, 67], "Hasselblad XCD": [18, 55], "Mamiya 645": [63.3, 70], "Mamiya RB": [111, 90], "Mamiya RZ": [105.7, 90], "Pentax 67": [84.95, 90], "Pentax 645": [70.87, 70],
  "Canon R": [42, 43], "Nikon S": [34.85, 43], "Olympus Pen F": [28.95, 30], "Contax G": [29, 43], "Contax N": [48, 43], "Contax 645": [64, 70], "Leica S": [53, 54], "Bronica ETR": [69, 70],
  "Bronica SQ": [85, 79], "Bronica GS": [85, 90], "Mamiya 6": [56.2, 79], "Mamiya 7": [59, 90], "Rollei 6000": [74, 79], "Pentacon Six (baioneta)": [74.1, 79], "Hasselblad 1600F": [82.1, 79],
};
const OFICIAL = { "Canon EF>Canon RF": "adaptador oficial EF-EOS R", "Canon EF-S>Canon RF": "adaptador oficial EF-EOS R", "Canon EF>Canon EF-M": "adaptador oficial EF-EOS M", "Canon EF-S>Canon EF-M": "adaptador oficial EF-EOS M", "Nikon F>Nikon Z": "adaptador oficial FTZ", "Sony A (Minolta)>Sony E": "adaptador oficial LA-EA", "Four Thirds>Micro Four Thirds": "adaptador oficial Four Thirds" };
const COBERTURA = { "full frame": 43, "APS-C": 28, "Micro 4/3": 22, "Four Thirds": 22, "médio formato 6x6": 79, "médio formato 44x33": 55, "médio formato 645": 70, "médio formato 6x7": 90, "meio-quadro": 30 };

export const lenteFixa = (c) => /^(Zoom|Lente)/.test(c.m || "");
export function encaixesDa(c) {
  const m = c.m || "";
  if (lenteFixa(c)) return [];
  if (m === "Canon EF / EF-S") return ["Canon EF", "Canon EF-S"];
  if (m === "Canon RF-S / RF") return ["Canon RF", "Canon RF-S"];
  return [m === "Rosca M39" ? "M39 (rosca)" : m];
}
// diagonal do sensor ou do quadro de filme, em mm (null se não der para saber)
function diagonal(c, enc) {
  const s = c.s || "";
  if (/médio formato/.test(s)) return /CMOS|CCD/.test(s) ? 55 : FL[enc]?.[1] || 79;
  if (/meio-quadro/.test(s)) return 30;
  if (/APS-H/.test(s)) return 34;
  if (/APS-C|DX/.test(s)) return 28;
  if (/full frame|Filme 35mm/.test(s)) return 43;
  if (/4\/3/.test(s)) return 22;
  if (/1″/.test(s)) return 16;
  return null;
}
// A lente serve na câmera? k: "direto", "recorte", "adaptador", "nao". txt explica em uma frase.
export function serve(l, c) {
  const nomeC = c.n || "câmera";
  if (lenteFixa(c)) return { k: "nao", txt: `A ${nomeC} tem a lente embutida.` };
  const encs = encaixesDa(c), m = l.encaixe, circ = COBERTURA[l.cobertura];
  const dg = diagonal(c, encs[0]), cobre = !circ || !dg || circ >= dg * .97;
  if (encs.includes(m) || (m === "Canon RF-S" && encs.includes("Canon RF"))) {
    return cobre ? { k: "direto", txt: `Encaixa direto na ${nomeC}.` } : { k: "recorte", txt: `Encaixa direto na ${nomeC}, mas a imagem fica recortada (a lente é para sensor menor).` };
  }
  // FL e FD têm a mesma trava; só a medição de luz muda
  if ((m === "Canon FL" && encs.includes("Canon FD")) || (m === "Canon FD" && encs.includes("Canon FL"))) return { k: "direto", txt: `Encaixa direto na ${nomeC}, com a luz medida na abertura de trabalho.` };
  if (m === "Canon EF-S" && encs.includes("Canon EF")) return { k: "nao", txt: `Lente EF-S não entra na ${nomeC}: bate no espelho das EF full frame.` };
  const fl = FL[m], cams = encs.filter(e => FL[e]);
  if (!fl || !cams.length) return { k: "nao", txt: `Não há adaptador conhecido de ${m} para a ${nomeC}.` };
  const e = cams[0], dif = fl[0] - FL[e][0];
  if (dif <= .4) return { k: "nao", txt: `Não serve na ${nomeC}: o encaixe ${m} fica perto demais do sensor para caber um adaptador.` };
  const of = OFICIAL[`${m}>${e}`];
  const como = of ? `com ${of}` : "com adaptador simples (foco manual)";
  return cobre ? { k: "adaptador", txt: `Serve na ${nomeC} ${como}.` } : { k: "recorte", txt: `Serve na ${nomeC} ${como}, com a imagem recortada.` };
}
