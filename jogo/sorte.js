// A oração no Sensō-ji e no santuário Arakurayama: só as regras (a tela fica em oracao.js, os lugares em passeios/templo.js e santuario.js).
//
// - Um pedido por dia, entre quatro. Vale DURA dias e é uma ajuda pequena, sem garantia. Um pedido novo toma o lugar do anterior.
// - A moeda é oferta, não preço: qualquer valor vale o mesmo, e o jogo diz isso.
// - Omikuji: no santuário, um papel depois de rezar. No Sensō-ji, nos balcões (omikuji.js): o tubo solta um palito numerado, o
//   número diz a gaveta e a gaveta tem o papel; quem tira azar pode amarrar o papel no varal e deixá-lo lá. Um por dia, antes ou
//   depois de rezar. Papel bom reforça um pouco o pedido; nenhum papel tira nada, nem o de azar.
// - Nenhum texto mostra ou dá voz a uma divindade. O gesto muda com o lugar (RITOS): no Sensō-ji, budista, mãos juntas em
//   silêncio, sem palmas; no santuário Arakurayama, xintoísta, duas reverências, duas palmas e mais uma reverência.
// SAVE.sorteio = { dia, n: número do palito, papel: id, onde: "mao" (falta decidir), "bolso" ou "varal" }; SAVE.nos = [[varal, vaga]]: papéis amarrados
// SAVE.prece = { pedido, dia, desde, ate, forca, lugar, alvo?: id da peça, nome?: dela, papel?: id do omikuji }
import { gerador } from "./estoque.js";

export const DURA = 3, OMIKUJI = 100;
export const MOEDAS = [5, 10, 50, 100, 500];
// ajuda: o que o pedido faz com força 1. O estoque da loja é sorteado quando o dia começa, então "achado" só conta a partir de amanhã.
export const PEDIDOS = {
  achado: { nome: "Encontrar uma rara", jp: "開運", ajuda: .8, amanha: true, txt: "Câmeras raras aparecem mais na loja." },
  maos: { nome: "Mãos firmes no conserto", jp: "技芸上達", ajuda: .3, txt: "Um erro na bancada às vezes não deixa estrago." },
  filme: { nome: "Boa revelação", jp: "心願成就", ajuda: .3, txt: "Um erro no tanque às vezes não perde fotos." },
  procura: { nome: "Procura por uma câmera sua", jp: "商売繁昌", ajuda: .15, txt: "Mais gente procura na internet uma peça que você tem." },
};
// Papéis da sorte. n: quantos em cem no Sensō-ji, a proporção verdadeira de lá, com 30 de azar. s: em cem no santuário (invenção do jogo).
export const PAPEIS = {
  daikichi: { nome: "Grande sorte", jp: "大吉", n: 17, s: 20, forca: 1.5, txt: "O melhor papel. A tradição pede humildade: sorte grande também passa." },
  kichi: { nome: "Boa sorte", jp: "吉", n: 35, s: 30, forca: 1.25, txt: "O caminho está aberto. Siga com calma." },
  hankichi: { nome: "Meia sorte", jp: "半吉", n: 5, s: 0, forca: 1.1, txt: "Metade depende do dia, metade de você." },
  shokichi: { nome: "Pequena sorte", jp: "小吉", n: 4, s: 25, forca: 1.1, txt: "Coisas pequenas dão certo primeiro." },
  suesho: { nome: "Pequena sorte adiante", jp: "末小吉", n: 3, s: 0, forca: 1, txt: "Demora um pouco, mas melhora." },
  suekichi: { nome: "Sorte adiante", jp: "末吉", n: 6, s: 17, forca: 1, txt: "Ainda não é hora de pressa." },
  kyo: { nome: "Azar", jp: "凶", n: 30, s: 8, forca: 1, txt: "Pede paciência, e daqui só melhora. O costume é amarrar o papel no varal do templo e deixar o azar lá. O seu pedido continua valendo." },
};

// Os passos do gesto em cada lugar: "reverencia" e "palma" são um toque; "maos" é ficar um tempo de mãos juntas, em silêncio.
export const RITOS = {
  templo: { nome: "Sensō-ji", jp: "浅草寺", passos: ["maos", "reverencia"], como: "Num templo budista se junta as mãos em silêncio, sem bater palmas." },
  santuario: { nome: "Santuário Arakurayama", jp: "新倉富士浅間神社", passos: ["reverencia", "reverencia", "palma", "palma", "maos", "reverencia"], como: "Num santuário xintoísta são duas reverências, duas palmas, o pedido e mais uma reverência." },
};

export const rezouHoje = (s) => s.prece?.dia === s.dia;
export const precisaDePeca = (id) => id === "procura";
// O pedido que está valendo num dia, ou null.
export const valendo = (s, dia = s.dia) => { const p = s.prece; return p && PEDIDOS[p.pedido] && dia >= p.desde && dia <= p.ate ? p : null; };
// Quanto ele ajuda (0 = nada), para quem aplica: estoque, bancada, revelação e demanda.
export const ajuda = (s, pedido, dia = s.dia) => { const p = valendo(s, dia); return p?.pedido === pedido ? PEDIDOS[pedido].ajuda * p.forca : 0; };
// Um erro que não deixou estrago? r: número sorteado de 0 a 1.
export const escapou = (s, pedido, r = Math.random()) => r < ajuda(s, pedido);

export function ofertar(s, valor) { if (!MOEDAS.includes(valor) || s.dinheiro < valor) return false; s.dinheiro -= valor; return true; }
export function rezar(s, pedido, peca = null, lugar = "templo") {
  const P = PEDIDOS[pedido]; if (!P || rezouHoje(s) || (precisaDePeca(pedido) && !peca)) return null;
  const desde = s.dia + (P.amanha ? 1 : 0);
  s.prece = { pedido, dia: s.dia, desde, ate: desde + DURA - 1, forca: 1, lugar, ...(precisaDePeca(pedido) ? { alvo: peca.id, nome: peca.nome } : {}) };
  s.preces = (s.preces || 0) + 1; juntarPapel(s);
  return s.prece;
}
export const podeTirar = (s) => rezouHoje(s) && !s.prece.papel && s.dinheiro >= OMIKUJI;
// O papel sai do número do save e do dia: recarregar a página não troca nada.
export function tirarPapel(s) {
  if (!podeTirar(s)) return null;
  s.dinheiro -= OMIKUJI; let n = gerador(((s.mundo ??= s.semente) ^ Math.imul(s.dia + 71, 0x9e3779b1)) >>> 0)() * 100;
  const conta = s.prece.lugar === "santuario" ? "s" : "n", id = Object.keys(PAPEIS).find(k => (n -= PAPEIS[k][conta]) < 0) || "kichi";
  s.prece.papel = id; s.prece.forca = PAPEIS[id].forca;
  return PAPEIS[id];
}

// ---------- o palito e o varal, no Sensō-ji ----------
// Cada número tem sempre o mesmo papel, como lá: a tabela é fixa e guarda as proporções de PAPEIS.
const TABELA = (() => { const l = Object.entries(PAPEIS).flatMap(([id, p]) => Array(p.n).fill(id)), r = gerador(100); for (let i = l.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; })();
export const papelDo = (n) => TABELA[n - 1];
export const VARAL = 1.1, NOS = 40; // força do pedido de quem deixou o azar no varal; quantos papéis seus o jogo lembra
export const tirouHoje = (s) => s.sorteio?.dia === s.dia;
export const naMao = (s) => tirouHoje(s) && s.sorteio.onde === "mao";
// Paga e sorteia o palito. O número sai do save e do dia: recarregar a página não troca nada.
export function tirarPalito(s) {
  if (tirouHoje(s) || s.dinheiro < OMIKUJI) return null; s.dinheiro -= OMIKUJI;
  const n = 1 + (gerador(((s.mundo ??= s.semente) ^ Math.imul(s.dia + 171, 0x85ebca6b)) >>> 0)() * 100 | 0); s.sorteio = { dia: s.dia, n, papel: papelDo(n), onde: "mao" }; juntarPapel(s); return s.sorteio;
}
export function guardarPapel(s) { if (naMao(s)) s.sorteio.onde = "bolso"; }
export function amarrarPapel(s, varal, vagas) {
  if (!naMao(s)) return null; s.sorteio.onde = "varal"; const k = (s.nos ||= []).filter(([v]) => v === varal).length % vagas; s.nos.push([varal, k]); if (s.nos.length > NOS) s.nos.shift(); juntarPapel(s); return k;
}
// O papel do dia conta para o pedido do mesmo dia, em qualquer ordem.
function juntarPapel(s) {
  const p = s.prece; if (!p || p.dia !== s.dia || !tirouHoje(s) || p.papel && p.lugar === "santuario") return; const f = PAPEIS[s.sorteio.papel].forca; p.papel = s.sorteio.papel; p.forca = s.sorteio.papel === "kyo" && s.sorteio.onde === "varal" ? VARAL : f;
}
const ALGARISMOS = "〇一二三四五六七八九"; // 73 = 七十三
export const emKanji = (n) => n === 100 ? "百" : (n >= 20 ? ALGARISMOS[n / 10 | 0] : "") + (n >= 10 ? "十" : "") + (n % 10 ? ALGARISMOS[n % 10] : "");
const pc = (v) => Math.round(v * 100) + "%";
// O que o pedido faz, com o número de verdade.
export function efeitoDe(p) {
  const v = PEDIDOS[p.pedido].ajuda * p.forca;
  return { achado: `Raras aparecem cerca de ${(1 + v).toFixed(1).replace(".", ",")} vezes mais na caixa de junk e na peça do dia, e um pouco mais nas vitrines`, maos: `${pc(v)} de chance de um erro no conserto não deixar estrago`, filme: `${pc(v)} de chance de um erro na revelação não estragar as fotos`, procura: `A procura por ${p.nome} sobe ${pc(v)}` }[p.pedido];
}
export function prazoDe(s, p = s.prece) {
  const n = p.ate - s.dia + 1; if (p.desde > s.dia) return `Vale por ${DURA} dias, a partir de amanhã, quando a loja abre com estoque novo.`;
  return n > 1 ? `Vale hoje e por mais ${n - 1} ${n === 2 ? "dia" : "dias"}.` : "Hoje é o último dia.";
}
