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
// Tamanho do modelo provisório de uma lente: raio pelo filtro, comprimento pelo peso.
export function tamanhoLente(l) {
  const r = Math.min(.05, Math.max(.022, (l.filtro_mm ? l.filtro_mm / 2000 : .026) + .005));
  const c = Math.min(.185, Math.max(.03, .025 + (l.peso_g || 300) / 1000 * .1));
  return { r, c };
}
// Preço do junk: parte do valor de mercado da peça em bom estado (a etiqueta não conta os defeitos).
// Nem toda peça barata é bom negócio, então vale inspecionar. A rara que caiu ali por engano sai por ninharia.
export const PRECO_JUNK = [.2, .5];
const PRECO_ENGANO = [500, 800, 1000, 1500, 2000, 3000];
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
  // De vez em quando (5%) uma rara cai no junk por engano: é o achado.
  junk: { secoes: [], filtro: (c) => { const f = faixaUsd(c); return (!f || f[0] <= 150) && (c.rr || 1) <= 2; }, junk: true, surpresa: "junkRara" },
  junkRara: { secoes: [], filtro: (c) => (c.rr || 1) >= 3, junk: true, engano: true },
  // vitrine do balcão: raras, muito raras e lendárias
  raras: { secoes: [], filtro: (c) => (c.rr || 1) >= 3, raras: true },
  // lentes do site
  lentes: { lentes: true },
  lentesJunk: { lentes: true, filtro: (l) => { const f = faixaLente(l); return !f || f[0] <= 120; }, junk: true, surpresa: "lentesJunkRara" },
  lentesJunkRara: { lentes: true, filtro: (l) => { const f = faixaLente(l); return f && f[0] >= 400; }, junk: true, engano: true },
  lentesRaras: { lentes: true, filtro: (l) => { const f = faixaLente(l); return f && f[0] >= 600; }, raras: true },
};

// Gerador de números com semente (mulberry32), para o sorteio poder ser repetido.
export function gerador(semente) {
  let a = semente >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

export function criarEstoque(cameras, semente = Math.random() * 2 ** 32 | 0, lentes = []) {
  const aleat = gerador(semente);
  const embaralha = (l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = aleat() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
  // peça que ainda não está na loja vale 4×: evita repetir, sem deixar de puxar para as antigas
  const peso = (x) => pesoIdade(x.y ?? x.ano) * pesoRaridade(x) * (usadas.has(x.id) ? 1 : 4);
  // sorteio ponderado pela idade e pela raridade: as antigas aparecem mais, as raras menos
  function ponderado(lista) {
    let total = 0; for (const x of lista) total += peso(x);
    let r = aleat() * total;
    for (const x of lista) { r -= peso(x); if (r <= 0) return x; }
    return lista[lista.length - 1];
  }
  const usadas = new Set();
  let numero = 0; // número da peça no sorteio: com a mesma semente, a mesma peça tem o mesmo número
  const filas = {};
  function fila(lugar) {
    if (filas[lugar]) return filas[lugar];
    const regra = LUGARES[lugar] || LUGARES.misto;
    const lista = regra.lentes ? lentes.filter(l => !regra.filtro || regra.filtro(l))
      : cameras.filter(c => !MUSEU.has(c.id) && (!regra.secoes.length || regra.secoes.includes(secao(c))) && (!regra.filtro || regra.filtro(c)));
    return (filas[lugar] = { regra, lista });
  }
  // Próxima peça para um lugar. Prefere uma que ainda não está na loja, mas repete às vezes
  // (uma loja de usados tem várias unidades do mesmo modelo), sempre puxando para as antigas.
  function tirar(lugar) {
    const r0 = LUGARES[lugar];
    if (r0?.surpresa && aleat() < .05) { const s = tirar(r0.surpresa); if (s) { s.surpresa = true; return s; } }
    const f = fila(lugar);
    if (!f.lista.length) return null;
    return entregar(ponderado(f.lista), f.regra);
  }
  function entregar(c, regra) {
    usadas.add(c.id);
    const lente = !!regra.lentes;
    const f = lente ? faixaLente(c) : faixaUsd(c);
    const base = f ? (f[0] + f[1]) / 2 * DOLAR : 9800; // valor de mercado em iene
    const digital = !lente && !(/^Filme/.test(c.s || "") || /Instantâneo|Polaroid|Instax/.test(c.s || ""));
    const estado = lente
      ? sortearEstado({ tipo: "lente", junk: regra.junk, raras: regra.raras, af: c.foco && c.foco !== "manual" }, aleat)
      : sortearEstado({ tipo: digital ? "digital" : "filme", junk: regra.junk, raras: regra.raras, slr: secao(c) === "slr", lenteFixa: lenteFixa(c) }, aleat);
    let preco;
    // o preço varia: a loja erra para mais ou para menos (entre -15% e +20%)
    if (regra.engano) preco = iene(PRECO_ENGANO[aleat() * PRECO_ENGANO.length | 0]);
    else if (regra.junk) preco = iene(Math.max(300, base * (PRECO_JUNK[0] + aleat() * (PRECO_JUNK[1] - PRECO_JUNK[0]))));
    else preco = iene(base * { A: 1.15, B: 1, C: .82 }[estado.nota] * (.85 + aleat() * .35));
    const valor = valorReal(base, estado);
    const peca = { n: numero++, preco, precoNum: +preco.replace(/\D/g, ""), valor, estado, junk: !!regra.junk, vitrine: !!regra.raras };
    if (lente) return { ...peca, lente: c, tam: tamanhoLente(c) };
    return { ...peca, camera: c, digital, forma: forma(c) };
  }
  // Escolhe uma câmera específica (por exemplo, uma que já tem modelo 3D) e marca como usada.
  function reservar(id, lugar = "misto") {
    const c = cameras.find(x => x.id === id); if (!c) return null;
    return entregar(c, fila(lugar).regra);
  }
  return { tirar, reservar, semente, aleat, embaralha };
}
