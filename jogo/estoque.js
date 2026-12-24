// Estoque da loja: as câmeras do site (dados/cameras.json) sorteadas a cada visita.
//
// Cada armário pede câmeras de uma "seção" (SLR, digitais, compactas...). O sorteio entrega uma por vez,
// sem repetir enquanto houver câmera nova na seção. Se a seção tiver mais lugares do que câmeras, repete
// (uma loja de usados tem várias unidades do mesmo modelo).
//
// A loja de usados tem mais câmera antiga que nova: o sorteio dá mais peso às mais velhas (pesoIdade).
// As lentes do site (dados/lentes/*.json) entram do mesmo jeito, com lugares próprios.
// Cada peça sai com nota de etiqueta e defeitos escondidos (achados.js).
//
// Raridade (dados/raridade.json, 1 = comum a 5 = lendária): quanto mais rara, menos aparece (pesoRaridade).
// O balcão só expõe as raras para cima; uma rara no junk é o grande achado.
//
// Os armários são divididos por marca (zonas): cada pedaço de prateleira pede peças de uma marca só.
//
// Para repetir um sorteio, abra o jogo com ?semente=123 no endereço.
import { sortearEstado, valorReal, lenteFixa } from "./achados.js";

// Seção da loja de cada tipo do site (campo "t" de cameras.json).
export function secao(c) {
  const t = c.t || "";
  if (/médio formato|TLR|Fole|Caixa|Clássica/.test(t)) return "medio";
  if (/^Mirrorless telemétrica|^Telemétrica/.test(t)) return "rf";
  if (/^SLR/.test(t)) return "slr";
  if (/^DSLR/.test(t)) return "dslr";
  if (/^Mirrorless/.test(t)) return "mirrorless";
  if (/^Compacta|^Instantânea/.test(t)) return "compacta";
  return "outra";
}

// Forma do modelo provisório (enquanto a câmera não tem .glb).
export function forma(c) {
  const t = c.t || "";
  if (/TLR/.test(t)) return "tlr";
  if (/médio formato|Fole|Caixa/.test(t)) return /^Mirrorless|^DSLR/.test(t) ? "dslr" : "medio";
  const s = secao(c);
  if (s === "rf" || s === "medio") return "rf";
  if (s === "compacta") return "compacta";
  return s; // slr, dslr, mirrorless
}

// Câmeras que o site ainda não tem preço de usada (campo usd "—"). As atuais usam o preço de lançamento em dólar
// (msrp de dados/fichas.json) × 0,83, a razão típica das câmeras de 2023 para cá que têm os dois preços.
// Quando o site ganhar o preço de usada, é ele que vale.
const LANCAMENTO = { r6iii: 2799, nz5ii: 1699, hx2d2: 7399, om3: 1999, s1ii: 3199, xe5: 1699, gfx100rf: 4899, a7v: 2899, xhalf: 849, s1rii: 3299, om5ii: 1199, r50v: 649, nzr: 2199 };
// Peças de museu: sem preço de mercado que sirva para o jogo. Ficam no álbum, mas não aparecem na loja.
export const MUSEU = new Set(["urleica", "nik1"]);
// Faixa de preço em dólar do site ("200–400") → [200, 400].
export function faixaUsd(c) {
  const m = String(c.usd || "").replace(/\./g, "").match(/(\d+)\D+(\d+)/);
  if (m) return [+m[1], +m[2]];
  const l = LANCAMENTO[c.id]; return l ? [l * .83, l * .83] : null;
}
// Faixa de preço em dólar de uma lente (campo preco.usd = [min, max]).
export const faixaLente = (l) => Array.isArray(l.preco?.usd) ? l.preco.usd : null;
// A mesma faixa em iene (câmera ou lente), para a ficha: é com ela que o jogador compara a etiqueta.
export const DOLAR = 150;
export const faixaIene = (x) => (x.encaixe ? faixaLente(x) : faixaUsd(x))?.map(v => Math.round(v * DOLAR / 100) * 100) || null;
// Peso no sorteio pela idade: quanto mais antiga, mais chance de estar na loja.
export function pesoIdade(ano) {
  if (!ano) return 1;
  return ano < 1980 ? 6 : ano < 1995 ? 4 : ano < 2008 ? 1.5 : ano < 2016 ? .5 : .3;
}
// Peso no sorteio pela raridade: uma lendária aparece ~65× menos que uma comum.
export const PESO_RARIDADE = [1, 1, .55, .25, .08, .015];
export const pesoRaridade = (x) => PESO_RARIDADE[x.rr || 1] ?? 1;
// Encaixe com muitas lentes antigas no site tomaria as prateleiras dos outros: cada lente dele pesa menos no sorteio.
// As EF são recentes e pesam mais, porque são as que mais câmeras da loja usam.
export const PESO_ENCAIXE = {
  "Canon FD": .24, "Canon EF": 2, "Canon EF-S": 1.5, "Canon FL": .35, "Canon R": .25, "M39 (rosca)": .45, "Nikon S": .25,
  "Pentax 67": .5, "Leica R": .7, "Nikon 1 (CX)": .6,
};
// Tamanho do modelo provisório de uma lente: raio pelo filtro, comprimento pelo peso.
export function tamanhoLente(l) {
  const r = Math.min(.05, Math.max(.022, (l.filtro_mm ? l.filtro_mm / 2000 : .026) + .005));
  const c = Math.min(.185, Math.max(.03, .025 + (l.peso_g || 300) / 1000 * .1));
  return { r, c };
}
// Preço do junk: parte do valor de mercado da peça em bom estado (a etiqueta não conta os defeitos).
// Nem toda peça barata é bom negócio, então vale inspecionar.
export const PRECO_JUNK = [.2, .5];
// Rara no meio do junk (3 losangos ou mais). São umas 95 peças sorteadas por visita: aparece uma em cerca de metade dos dias.
//   CHANCE: por peça sorteada.  PRECO: parte do valor de mercado. A etiqueta já conta que ela é boa, mas não o que ela tem de errado.
//   ENGANO: de cada tantas raras, quantas saem por quase nada (PRECO_ENGANO), porque ninguém na loja reparou nela.
export const RARA_NO_JUNK = { CHANCE: .008, PRECO: [.15, .35], ENGANO: .15, PRECO_ENGANO: [.03, .08] };
// Surpresas dos armários de vidro (as do junk são à parte, logo abaixo):
//   ANTIGA: chance de a etiqueta ser de anos atrás, com o preço que valia então (PRECO_ANTIGO × mercado). O papel é amarelado.
//   JOIA:   chance de uma câmera do armário ser muito rara ou lendária, da mesma seção.
//   DO_DIA: chance de a vitrine do balcão abrir com a "peça do dia", muito rara ou lendária, com plaquinha.
export const SURPRESAS = { ANTIGA: .015, ANTIGA_LENTE: .0015, JOIA: .01, DO_DIA: .35 };
export const PRECO_ANTIGO = [.35, .55];
const iene = (v) => "¥" + Math.max(100, Math.round(v / 100) * 100).toLocaleString("en-US");

// O que cada lugar da loja vende. "secoes" vazias = qualquer câmera.
export const LUGARES = {
  slr: { secoes: ["slr"] },
  dslr: { secoes: ["dslr"] },
  mirrorless: { secoes: ["mirrorless"] },
  rf: { secoes: ["rf", "medio"] },
  compacta: { secoes: ["compacta"] },
  misto: { secoes: [] },
  // caixa de junk: as mais baratas (até US$ 150 na ponta de baixo) e comuns ou incomuns, de qualquer seção
  // De vez em quando uma rara cai no junk (RARA_NO_JUNK): é o achado.
  junk: { secoes: [], filtro: (c) => { const f = faixaUsd(c); return (!f || f[0] <= 150) && (c.rr || 1) <= 2; }, junk: true, surpresa: "junkRara" },
  junkRara: { secoes: [], filtro: (c) => (c.rr || 1) >= 3, junk: true, engano: true },
  // vitrine do balcão: raras, muito raras e lendárias
  raras: { secoes: [], filtro: (c) => (c.rr || 1) >= 3, raras: true },
  // peça do dia: muito rara ou lendária (a lendária sai em ~1 de cada 4)
  doDia: { secoes: [], filtro: (c) => c.rr >= 4, raras: true, peso: (c) => c.rr === 5 ? 1 : .9 },
  // lentes do site
  lentes: { lentes: true },
  lentesJunk: { lentes: true, filtro: (l) => { const f = faixaLente(l); return !f || f[0] <= 120; }, junk: true, surpresa: "lentesJunkRara" },
  lentesJunkRara: { lentes: true, filtro: (l) => { const f = faixaLente(l); return f && f[0] >= 400; }, junk: true, engano: true },
  lentesRaras: { lentes: true, filtro: (l) => { const f = faixaLente(l); return f && f[0] >= 600; }, raras: true },
};

// Marca de uma peça para as áreas das estantes. As lentes têm grafias próprias, que aqui viram a marca da câmera.
const MARCA_LENTE = { "Pentax (Asahi)": "Pentax", KMZ: "URSS", Helios: "URSS", "Carl Zeiss": "Zeiss", "Carl Zeiss Jena": "Zeiss" };
export const marcaDe = (x) => x.encaixe ? MARCA_LENTE[x.marca] || x.marca : x.b;
export const OUTRAS = "Outras marcas";

// Gerador de números com semente (mulberry32), para o sorteio poder ser repetido.
export function gerador(semente) {
  let a = semente >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// sorte: quantas vezes mais as raras aparecem hoje (a oração no templo, sorte.js; 1 = dia comum).
export function criarEstoque(cameras, semente = Math.random() * 2 ** 32 | 0, lentes = [], sorte = 1) {
  const aleat = gerador(semente);
  const embaralha = (l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = aleat() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
  // cada unidade que já está na loja diminui a chance de sair outra igual (1, 1/4, 1/7...): evita repetir, sem deixar
  // de puxar para as antigas. Muito rara e lendária quase nunca têm duas.
  const repetida = (x) => { const n = usadas.get(x.id) || 0; return n && x.rr >= 4 ? .01 : 1 / (1 + 3 * n); };
  const pesoBase = (x) => pesoIdade(x.y ?? x.ano) * pesoRaridade(x) * (PESO_ENCAIXE[x.encaixe] || 1);
  const peso = (x) => pesoBase(x) * repetida(x);
  // sorteio ponderado pela idade e pela raridade: as antigas aparecem mais, as raras menos
  function ponderado(lista, peso) {
    let total = 0; for (const x of lista) total += peso(x);
    let r = aleat() * total;
    for (const x of lista) { r -= peso(x); if (r <= 0) return x; }
    return lista[lista.length - 1];
  }
  const usadas = new Map(); // id → quantas já estão na loja
  let numero = 0; // número da peça no sorteio: com a mesma semente, a mesma peça tem o mesmo número
  const filas = {};
  function fila(lugar) {
    if (filas[lugar]) return filas[lugar];
    const regra = LUGARES[lugar] || LUGARES.misto;
    const lista = regra.lentes ? lentes.filter(l => !regra.filtro || regra.filtro(l))
      : cameras.filter(c => !MUSEU.has(c.id) && (!regra.secoes.length || regra.secoes.includes(secao(c))) && (!regra.filtro || regra.filtro(c)));
    return (filas[lugar] = { regra, lista });
  }
  // Divide n pedaços de prateleira de um lugar entre as marcas, na ordem em que ficam lado a lado (as maiores primeiro).
  // Metade da conta é quanto a marca aparece no sorteio e metade é quantos modelos ela tem, para não repetir demais.
  // Marca pequena (um modelo só, ou menos de meio pedaço) vai para "Outras marcas". Lugar com duas seções (telemétricas
  // e médio formato) dá metade dos pedaços a cada uma, para os tipos também ficarem juntos.
  function zonas(lugar, n) {
    const { regra, lista } = fila(lugar), partes = regra.secoes?.length > 1 ? (regra.secoes.map(s => lista.filter(c => secao(c) === s))) : [lista];
    return partes.flatMap((l, i) => dividir(l, Math.floor(n * (i + 1) / partes.length) - Math.floor(n * i / partes.length)));
  }
  function dividir(lista, n) {
    if (!n || !lista.length) return [];
    const total = lista.reduce((t, x) => t + pesoBase(x), 0), marcas = new Map();
    for (const x of lista) { const m = marcaDe(x), v = marcas.get(m) || { nome: m, q: 0, parte: 0 }; v.q++; v.parte += (pesoBase(x) / total + 1 / lista.length) / 2; marcas.set(m, v); }
    const grandes = [...marcas.values()].filter(v => v.q > 1 && v.parte * n >= .5).sort((a, b) => b.parte - a.parte).slice(0, Math.max(1, n - 1));
    const nomes = new Set(grandes.map(v => v.nome)), resto = [...marcas.values()].filter(v => !nomes.has(v.nome)).reduce((t, v) => t + v.parte, 0);
    const blocos = resto && n > 1 ? [...grandes, { nome: OUTRAS, parte: resto }] : grandes;
    // um pedaço para cada bloco; os que sobram vão, um a um, para quem está mais apertado
    for (const b of blocos) b.n = 1;
    for (let k = blocos.length; k < n; k++) blocos.reduce((a, b) => b.parte / b.n > a.parte / a.n ? b : a).n++;
    return blocos.flatMap(b => {
      const aceita = b.nome === OUTRAS ? (x) => !nomes.has(marcaDe(x)) : (x) => marcaDe(x) === b.nome;
      return Array(b.n).fill({ marca: b.nome, aceita, cameras: lista[0].encaixe ? null : lista.filter(aceita), filas: {} });
    });
  }
  // área de uma marca escolhida à mão (a prateleira dos destaques do dono)
  const zonaDaMarca = (marca) => ({ marca, aceita: (x) => marcaDe(x) === marca, cameras: null, filas: {} });
  // As peças de um lugar que servem numa zona. Marca sem lentes fica com as de fabricantes que não têm câmera no site.
  function daZona(lugar, zona) {
    if (!zona) return fila(lugar).lista;
    if (zona.filas[lugar]) return zona.filas[lugar];
    const { regra, lista } = fila(lugar);
    let l = !regra.lentes && zona.cameras || lista.filter(zona.aceita);
    if (!l.length) l = regra.lentes ? lista.filter(x => !cameras.some(c => c.b === marcaDe(x))) : lista;
    return (zona.filas[lugar] = l);
  }
  const temLente = (zona) => lentes.some(zona.aceita);
  // Próxima peça para um lugar. Prefere uma que ainda não está na loja, mas repete às vezes
  // (uma loja de usados tem várias unidades do mesmo modelo), sempre puxando para as antigas.
  // Com uma zona (zonas()), só saem peças da marca dela.
  function tirar(lugar, zona = null) {
    const r0 = LUGARES[lugar];
    if (r0?.surpresa && aleat() < RARA_NO_JUNK.CHANCE * sorte) { const s = tirar(r0.surpresa); if (s) { s.surpresa = true; return s; } }
    const f = fila(lugar);
    if (!f.lista.length) return null;
    const armario = !f.regra.junk && !f.regra.raras, lista = daZona(lugar, zona);
    // joia: da marca da zona se ela tiver uma, senão a surpresa não acontece
    const joias = armario && !f.regra.lentes && aleat() < SURPRESAS.JOIA * sorte ? lista.filter(c => c.rr >= 4) : [];
    const c = ponderado(joias.length ? joias : lista, f.regra.peso || peso);
    return entregar(c, f.regra, armario && aleat() < (f.regra.lentes ? SURPRESAS.ANTIGA_LENTE : SURPRESAS.ANTIGA));
  }
  // antiga: a etiqueta é de anos atrás e ninguém atualizou o preço
  function entregar(c, regra, antiga = false) {
    usadas.set(c.id, (usadas.get(c.id) || 0) + 1);
    const lente = !!regra.lentes;
    const f = lente ? faixaLente(c) : faixaUsd(c);
    const base = f ? (f[0] + f[1]) / 2 * DOLAR : 9800; // valor de mercado em iene
    const digital = !lente && !(/^Filme/.test(c.s || "") || /Instantâneo|Polaroid|Instax/.test(c.s || ""));
    const estado = lente
      ? sortearEstado({ tipo: "lente", junk: regra.junk, raras: regra.raras, af: c.foco && c.foco !== "manual" }, aleat)
      : sortearEstado({ tipo: digital ? "digital" : "filme", junk: regra.junk, raras: regra.raras, slr: secao(c) === "slr", lenteFixa: lenteFixa(c) }, aleat);
    let preco;
    // o preço varia: a loja erra para mais ou para menos (entre -15% e +20%)
    if (regra.engano) { const [a, b] = aleat() < RARA_NO_JUNK.ENGANO ? RARA_NO_JUNK.PRECO_ENGANO : RARA_NO_JUNK.PRECO; preco = iene(Math.max(500, base * (a + aleat() * (b - a)))); }
    else if (regra.junk) preco = iene(Math.max(300, base * (PRECO_JUNK[0] + aleat() * (PRECO_JUNK[1] - PRECO_JUNK[0]))));
    else if (antiga) preco = iene(base * (PRECO_ANTIGO[0] + aleat() * (PRECO_ANTIGO[1] - PRECO_ANTIGO[0])));
    else preco = iene(base * { A: 1.15, B: 1, C: .82 }[estado.nota] * (.85 + aleat() * .35));
    const valor = valorReal(base, estado);
    const peca = { n: numero++, preco, precoNum: +preco.replace(/\D/g, ""), valor, estado, junk: !!regra.junk, vitrine: !!regra.raras, antiga };
    if (lente) return { ...peca, lente: c, tam: tamanhoLente(c) };
    return { ...peca, camera: c, digital, forma: forma(c) };
  }
  // Escolhe uma câmera específica (por exemplo, uma que já tem modelo 3D) e marca como usada.
  function reservar(id, lugar = "misto") {
    const c = cameras.find(x => x.id === id); if (!c) return null;
    return entregar(c, fila(lugar).regra);
  }
  // peça do dia da vitrine do balcão, ou null nas visitas sem ela
  const pecaDoDia = () => aleat() < Math.min(.9, SURPRESAS.DO_DIA * sorte) ? tirar("doDia") : null;
  return { tirar, reservar, zonas, zonaDaMarca, temLente, pecaDoDia, semente, aleat, embaralha };
}
