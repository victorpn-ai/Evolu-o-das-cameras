// Estoque da loja: as câmeras do site (dados/cameras.json) sorteadas a cada visita.
//
// Cada armário pede câmeras de uma "seção" (SLR, digitais, compactas...). O sorteio embaralha as câmeras de
// cada seção e entrega uma por vez, sem repetir enquanto houver câmera nova. Se a seção tiver mais lugares
// do que câmeras, ela volta ao começo (uma loja de usados tem várias unidades do mesmo modelo).
//
// Para repetir um sorteio, abra o jogo com ?semente=123 no endereço.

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

// Faixa de preço em dólar do site ("200–400") → [200, 400].
export function faixaUsd(c) {
  const m = String(c.usd || "").replace(/\./g, "").match(/(\d+)\D+(\d+)/);
  return m ? [+m[1], +m[2]] : null;
}
const iene = (v) => "¥" + Math.max(100, Math.round(v / 100) * 100).toLocaleString("en-US");

// O que cada lugar da loja vende. "secoes" vazias = qualquer câmera.
export const LUGARES = {
  slr: { secoes: ["slr"] },
  dslr: { secoes: ["dslr"] },
  mirrorless: { secoes: ["mirrorless"] },
  rf: { secoes: ["rf", "medio"] },
  compacta: { secoes: ["compacta"] },
  misto: { secoes: [] },
  // caixa de junk: as mais baratas (até US$ 150 na ponta de baixo), de qualquer seção
  junk: { secoes: [], filtro: (c) => { const f = faixaUsd(c); return !f || f[0] <= 150; }, junk: true },
  // vitrine do balcão: as caras (a partir de US$ 800 na ponta de baixo)
  raras: { secoes: [], filtro: (c) => { const f = faixaUsd(c); return f && f[0] >= 800; } },
};

// Gerador de números com semente (mulberry32), para o sorteio poder ser repetido.
export function gerador(semente) {
  let a = semente >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

export function criarEstoque(cameras, semente = Math.random() * 2 ** 32 | 0) {
  const aleat = gerador(semente);
  const embaralha = (l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = aleat() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const usadas = new Set();
  const filas = {};
  function fila(lugar) {
    if (filas[lugar]) return filas[lugar];
    const regra = LUGARES[lugar] || LUGARES.misto;
    const lista = cameras.filter(c => (!regra.secoes.length || regra.secoes.includes(secao(c))) && (!regra.filtro || regra.filtro(c)));
    return (filas[lugar] = { regra, lista, ordem: embaralha(lista), i: 0 });
  }
  // Próxima câmera para um lugar. Prefere uma que ainda não está na loja.
  function tirar(lugar) {
    const f = fila(lugar);
    if (!f.lista.length) return null;
    for (let tentativas = 0; tentativas < f.lista.length; tentativas++) {
      if (f.i >= f.ordem.length) { f.ordem = embaralha(f.lista); f.i = 0; }
      const c = f.ordem[f.i++];
      if (!usadas.has(c.id) || usadas.size >= cameras.length) return entregar(c, f.regra);
    }
    return entregar(f.ordem[(f.i++) % f.ordem.length], f.regra);
  }
  function entregar(c, regra) {
    usadas.add(c.id);
    let preco;
    if (regra.junk) preco = iene([500, 800, 1000, 1000, 1500, 2000, 3000][aleat() * 7 | 0]);
    else { const f = faixaUsd(c); preco = iene(f ? (f[0] + (f[1] - f[0]) * aleat()) * 150 : 9800); }
    return { camera: c, preco, junk: !!regra.junk, forma: forma(c) };
  }
  // Escolhe uma câmera específica (por exemplo, uma que já tem modelo 3D) e marca como usada.
  function reservar(id, lugar = "misto") {
    const c = cameras.find(x => x.id === id); if (!c) return null;
    return entregar(c, fila(lugar).regra);
  }
  return { tirar, reservar, semente, aleat, embaralha };
}
