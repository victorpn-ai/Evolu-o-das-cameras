// Achados: estado de cada peça (a nota da etiqueta), defeitos escondidos que só a inspeção revela,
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

// Defeitos. txt: o que é; achado: o que a inspeção mostra; mult: quanto sobra do valor;
// vis: marca desenhada no vidro da lente quando a inspeção encontra (fungo, névoa, risco).
const D = (id, txt, achado, mult, extra = {}) => ({ id, txt, achado, mult, ...extra });
const FILME = [
  D("fungo", "Fungo na lente", "Contra a luz aparece uma teia branca de fungo entre os elementos.", .5, { vis: "fungo", lente: 1 }),
  D("nevoa", "Névoa na lente", "Contra a luz o vidro fica leitoso: névoa (haze) nos elementos internos.", .7, { vis: "nevoa", lente: 1 }),
  D("obturador", "Obturador travado", "Você arma a alavanca e aperta o disparador: nada. O obturador está travado.", .3),
  D("fotometro", "Fotômetro morto", "Com pilha nova, a agulha do fotômetro não se mexe.", .75),
  D("vedacao", "Espuma de vedação desfeita", "A espuma da porta virou pó grudento: vai vazar luz no filme (conserto barato).", .88),
  D("prisma", "Prisma com manchas", "No visor aparece uma faixa escura: o prisma está perdendo o espelhamento.", .6, { so: "slr" }),
  D("pilha", "Corrosão no compartimento da pilha", "Ao abrir a tampa da pilha, os contatos estão verdes de corrosão.", .7),
  D("lentas", "Velocidades lentas imprecisas", "Em 1 s o obturador fica aberto quase 3 s: as velocidades lentas estão gomadas.", .8),
  D("couro", "Couro descolando", "O revestimento está soltando nas bordas (só aparência).", .93),
];
const DIGITAL = [
  D("sensor", "Manchas no sensor", "Uma foto do teto mostra manchas escuras: sujeira grudada no sensor.", .85),
  D("disparos", "Muitos disparos", "O contador interno marca uns 180 mil disparos: o obturador está perto do fim.", .7),
  D("tela", "Tela riscada", "A tela traseira tem riscos fundos que aparecem com a imagem clara.", .9),
  D("liga", "Não liga", "Com bateria carregada, nada acende.", .2),
  D("cartao", "Erro no cartão", "Pede para formatar qualquer cartão: o leitor de cartão está com defeito.", .6),
  D("borracha", "Borracha da empunhadura solta", "A borracha da empunhadura está esticada e solta (só aparência).", .93),
];
const LENTE = [
  D("fungo", "Fungo", "Contra a luz aparece uma teia branca de fungo entre os elementos.", .4, { vis: "fungo" }),
  D("nevoa", "Névoa (haze)", "Contra a luz o vidro fica leitoso: névoa nos elementos internos.", .6, { vis: "nevoa" }),
  D("risco", "Risco no elemento frontal", "Com a luz batendo de lado aparece um risco no vidro da frente.", .7, { vis: "risco" }),
  D("oleo", "Óleo nas lâminas", "O diafragma brilha de óleo e fecha devagar.", .6),
  D("foco", "Anel de foco duro", "O anel de foco range e pesa: a graxa ressecou.", .8),
  D("balsamo", "Separação de bálsamo", "Contra a luz aparecem manchas coloridas nas bordas: o bálsamo entre os elementos está se soltando.", .35, { vis: "nevoa" }),
  D("af", "Foco automático morto", "Na câmera, o motor de foco não responde.", .4, { af: 1 }),
  D("poeira", "Poeira interna leve", "Alguns pontinhos de poeira por dentro (não aparece na foto).", .96),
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
  return { nota, defeitos, inspecionado: false };
}

// Valor de verdade (em ienes) depois da inspeção: valor de mercado × nota × defeitos.
export function valorReal(baseIene, estado) {
  return Math.round(estado.defeitos.reduce((v, d) => v * d.mult, baseIene * NOTAS[estado.nota].mult) / 100) * 100;
}
// Veredito de um negócio: compara o preço da etiqueta com o valor de verdade.
export function veredito(preco, valor) {
  if (valor >= preco * 1.6 && valor - preco >= 3000) return { k: "achado", txt: "Achado! Vale bem mais do que custa." };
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
};
const OFICIAL = { "Canon EF>Canon RF": "adaptador oficial EF-EOS R", "Canon EF-S>Canon RF": "adaptador oficial EF-EOS R", "Canon EF>Canon EF-M": "adaptador oficial EF-EOS M", "Canon EF-S>Canon EF-M": "adaptador oficial EF-EOS M", "Nikon F>Nikon Z": "adaptador oficial FTZ", "Sony A (Minolta)>Sony E": "adaptador oficial LA-EA", "Four Thirds>Micro Four Thirds": "adaptador oficial Four Thirds" };
const COBERTURA = { "full frame": 43, "APS-C": 28, "Micro 4/3": 22, "Four Thirds": 22, "médio formato 6x6": 79, "médio formato 44x33": 55, "médio formato 645": 70, "médio formato 6x7": 90 };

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
  if (m === "Canon EF-S" && encs.includes("Canon EF")) return { k: "nao", txt: `Lente EF-S não entra na ${nomeC}: bate no espelho das EF full frame.` };
  const fl = FL[m], cams = encs.filter(e => FL[e]);
  if (!fl || !cams.length) return { k: "nao", txt: `Não há adaptador conhecido de ${m} para a ${nomeC}.` };
  const e = cams[0], dif = fl[0] - FL[e][0];
  if (dif <= .4) return { k: "nao", txt: `Não serve na ${nomeC}: o encaixe ${m} fica perto demais do sensor para caber um adaptador.` };
  const of = OFICIAL[`${m}>${e}`];
  const como = of ? `com ${of}` : "com adaptador simples (foco manual)";
  return cobre ? { k: "adaptador", txt: `Serve na ${nomeC} ${como}.` } : { k: "recorte", txt: `Serve na ${nomeC} ${como}, com a imagem recortada.` };
}
