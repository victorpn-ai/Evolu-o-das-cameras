// Álbum da coleção e conquistas.
//
// O álbum lista todas as câmeras e lentes do site (as mesmas do estoque), agrupadas por seção da loja,
// e marca o que você já viu na mão (vistas) e o que comprou. O progresso sai por nível de raridade.
// As conquistas são conferidas depois de cada compra, teste e avaliação; as novas aparecem num aviso.
// Tudo fica no mesmo save da carteira (carteira.js).
import { LUGARES, estacao } from "./passeios/calendario.js";
import { secao, MUSEU } from "./estoque.js";
import { serve, lenteFixa, NOTAS } from "./achados.js";
import { iene } from "./carteira.js";
import { FERRAMENTAS } from "./oficina.js";

const SECOES = [
  ["slr", "SLR de filme · 一眼レフ"], ["rf", "Telemétricas · レンジファインダー"], ["medio", "Médio formato · 中判"],
  ["dslr", "DSLR · デジタル一眼"], ["mirrorless", "Mirrorless · ミラーレス"], ["compacta", "Compactas e instantâneas · コンパクト"],
  ["outra", "Outras"], ["lentes", "Lentes · レンズ"],
];

// Conquistas: id, nome, como ganhar, e o teste em cima do save (s) e do contexto (x: FICHAS, LENTES).
const pecas = (s) => s.compras;
const cams = (s) => s.compras.filter(c => c.tipo === "camera");
const doPasseio = (s) => (s.fotos || []).filter(f => LUGARES[f.lugar]);
export const CONQUISTAS = [
  { id: "primeira", nome: "Primeira compra", txt: "Comprar a primeira peça.", ok: (s) => pecas(s).length >= 1 },
  { id: "junk", nome: "Garimpeiro", txt: "Comprar uma peça da caixa de junk.", ok: (s) => pecas(s).some(c => c.junk) },
  { id: "achado", nome: "Olho clínico", txt: "Ter uma peça avaliada em pelo menos 30% a mais do que você pagou.", ok: (s) => pecas(s).some(c => c.inspecionado && c.valor >= c.pago * 1.3) },
  { id: "cilada", nome: "Lição aprendida", txt: "Comprar sem nenhum teste uma peça que a avaliação mostra ter defeito.", ok: (s) => pecas(s).some(c => c.inspecionado && c.testes && !c.testes.length && c.defeitos?.length) },
  { id: "inspetor", nome: "Inspetor", txt: "Testar 20 peças.", ok: (s) => (s.inspecoes || 0) >= 20 },
  { id: "rara", nome: "Caçador de raras", txt: "Ter uma peça Rara ou mais.", ok: (s) => pecas(s).some(c => c.rr >= 3) },
  { id: "muitorara", nome: "Peça de colecionador", txt: "Ter uma peça Muito rara.", ok: (s) => pecas(s).some(c => c.rr >= 4) },
  { id: "lendaria", nome: "Lenda", txt: "Ter uma peça Lendária.", ok: (s) => pecas(s).some(c => c.rr >= 5) },
  { id: "kit", nome: "Kit completo", txt: "Ter uma câmera e uma lente que encaixa direto nela.", ok: (s, x) => {
    const cs = cams(s).map(c => x.FICHAS[c.id]).filter(c => c && !lenteFixa(c));
    const ls = s.compras.filter(c => c.tipo === "lente").map(c => x.LENTES[c.id]).filter(Boolean);
    return cs.some(c => ls.some(l => serve(l, c).k === "direto"));
  } },
  { id: "marca", nome: "Fiel à marca", txt: "Ter 5 câmeras diferentes da mesma marca.", ok: (s, x) => {
    const n = {}; for (const id of new Set(cams(s).map(c => c.id))) { const b = x.FICHAS[id]?.b; if (b) n[b] = (n[b] || 0) + 1; }
    return Object.values(n).some(v => v >= 5);
  } },
  { id: "decadas", nome: "Viagem no tempo", txt: "Ter câmeras de 5 décadas diferentes.", ok: (s, x) => new Set(cams(s).map(c => x.FICHAS[c.id]?.y).filter(Boolean).map(y => Math.floor(y / 10))).size >= 5 },
  { id: "dez", nome: "Prateleira cheia", txt: "Ter 10 peças diferentes.", ok: (s) => new Set(pecas(s).map(c => c.id)).size >= 10 },
  { id: "trinta", nome: "Colecionador", txt: "Ter 30 peças diferentes.", ok: (s) => new Set(pecas(s).map(c => c.id)).size >= 30 },
  { id: "venda", nome: "Primeira venda", txt: "Vender uma peça no balcão.", ok: (s) => (s.vendas || 0) >= 1 },
  { id: "troca", nome: "Negócio fechado", txt: "Dar uma peça na troca por outra.", ok: (s) => (s.trocas || 0) >= 1 },
  { id: "conserto", nome: "Nova em folha", txt: "Receber 5 peças consertadas da oficina.", ok: (s) => (s.consertadas || 0) >= 5 },
  { id: "lucro", nome: "Faro de negociante", txt: "Lucrar ¥30,000 numa peça só, já descontado o conserto.", ok: (s) => (s.melhorLucro || 0) >= 30000 },
  { id: "bancada", nome: "Mãos na massa", txt: "Consertar 5 peças na sua bancada.", ok: (s) => (s.consertosCasa || 0) >= 5 },
  { id: "oficina", nome: "Oficina completa", txt: "Ter todas as ferramentas da bancada.", ok: (s) => (s.ferramentas || []).length >= FERRAMENTAS.length - 1 },
  { id: "online", nome: "Vendedor de confiança", txt: "Vender 10 peças online.", ok: (s) => (s.online?.vendas || 0) >= 10 },
  { id: "pedidos", nome: "Caçador de encomenda", txt: "Entregar 5 pedidos de compradores da internet.", ok: (s) => (s.compradores?.feitos || 0) >= 5 },
  { id: "achadofilme", nome: "Cápsula do tempo", txt: "Revelar um filme esquecido dentro de uma câmera.", ok: (s) => (s.rolos || []).some(r => r.achado && r.estado === "revelado") },
  { id: "quartoescuro", nome: "Quarto escuro", txt: "Revelar 5 filmes.", ok: (s) => (s.rolos || []).filter(r => r.estado === "revelado").length >= 5 },
  { id: "mural", nome: "Parede cheia", txt: "Ter 15 fotos no mural de casa.", ok: (s) => (s.fotos || []).filter(f => Number.isInteger(f.mural)).length >= 15 },
  { id: "passeio", nome: "Fotógrafo de fim de semana", txt: "Fazer a primeira foto num passeio.", ok: (s) => doPasseio(s).length >= 1 },
  { id: "cincolugares", nome: "Mapa da linha", txt: "Fotografar os cinco lugares dos passeios.", ok: (s) => new Set(doPasseio(s).map(f => f.lugar)).size >= 5 },
  { id: "estacoes", nome: "Quatro estações", txt: "Fotografar na primavera, no verão, no outono e no inverno.", ok: (s) => new Set(doPasseio(s).map(f => estacao(f.dia))).size >= 4 },
  { id: "instante", nome: "Lugar certo, hora certa", txt: "Fotografar um acontecimento único.", ok: (s) => doPasseio(s).some(f => f.evento) },
  { id: "nota90", nome: "Foto de capa", txt: "Fazer uma foto com nota 90 ou mais.", ok: (s) => doPasseio(s).some(f => f.revelada && f.nota >= 90) },
  { id: "encomendas", nome: "Fotógrafo contratado", txt: "Entregar 5 encomendas de fotos.", ok: (s) => (s.pedidos?.entregues || 0) >= 5 },
  { id: "victor", nome: "Achou o culpado", txt: "Fazer um retrato de quem teve a ideia do jogo. Procure uma jaqueta caramelo e uma camisa xadrez.", ok: (s) => (s.fotos || []).some(f => f.assuntos?.includes("Retrato do Victor")) },
  { id: "tuanny", nome: "Só mais uma", txt: "Fazer um retrato da Tuanny, que espera na porta de toda loja de câmera. Ela anda sempre perto da jaqueta caramelo.", ok: (s) => (s.fotos || []).some(f => f.assuntos?.includes("Retrato da Tuanny")) },
  { id: "visto100", nome: "Rato de loja", txt: "Pegar na mão 100 peças diferentes.", ok: (s) => (s.vistas || []).length >= 100 },
];

// Confere as conquistas e devolve as novas (já marcadas no save, com a data).
export function conferirConquistas(s, x) {
  s.conquistas ||= {};
  const novas = [];
  for (const c of CONQUISTAS) if (!s.conquistas[c.id]) { let ok = false; try { ok = c.ok(s, x); } catch { } if (ok) { s.conquistas[c.id] = new Date().toISOString().slice(0, 10); novas.push(c); } }
  return novas;
}

function el(tag, txt, classe) { const e = document.createElement(tag); if (txt) e.textContent = txt; if (classe) e.className = classe; return e; }

// Monta o álbum dentro de "raiz". x: { CATALOGO, LENTES, NIVEL_RR, nomeCamera }. filtro: "tudo" | "tenho" | "falta".
export function desenharAlbum(raiz, s, x, filtro = "tudo") {
  const tenho = {}; for (const c of s.compras) (tenho[c.id] ||= []).push(c);
  const vistas = new Set(s.vistas || []), tive = new Set(s.tive || []);
  const todas = [
    ...x.CATALOGO.map(c => ({ id: c.id, sec: secao(c), nome: x.nomeCamera(c), ano: c.y, rr: c.rr || 1 })),
    ...Object.values(x.LENTES).map(l => ({ id: l.id, sec: "lentes", nome: l.nome, ano: l.ano, rr: l.rr || 1 })),
  ];
  const total = todas.length, n = todas.filter(p => tenho[p.id]).length;
  raiz.replaceChildren();
  const topo = el("div", "", "al-topo");
  topo.append(el("h2", "Álbum da coleção"), el("div", `${n} de ${total} peças · ${vistas.size} vistas na mão · gasto ${iene(s.gasto || 0)}${s.ganho ? ` · recebido ${iene(s.ganho)}` : ""} · dia ${s.dia}`, "al-resumo"));
  // progresso por raridade
  const barras = el("div", "", "al-barras");
  for (let r = 1; r <= 5; r++) {
    const nv = x.NIVEL_RR(r), doNivel = todas.filter(p => p.rr === r), t = doNivel.filter(p => tenho[p.id]).length;
    const b = el("div", "", "al-barra"); b.style.setProperty("--c", nv?.cor || "#888");
    const enche = el("i"); enche.style.width = (doNivel.length ? t / doNivel.length * 100 : 0) + "%";
    b.append(el("span", `${"◆".repeat(r)} ${nv?.nome || r}`), el("b", `${t}/${doNivel.length}`), el("div", "", "al-trilho"));
    b.lastChild.append(enche); barras.append(b);
  }
  topo.append(barras);
  const abas = el("div", "", "al-abas");
  for (const [k, rot] of [["tudo", "Tudo"], ["tenho", "Só as minhas"], ["falta", "Faltam"]]) {
    const a = el("button", rot, k === filtro ? "ativa" : ""); a.dataset.filtro = k; abas.append(a);
  }
  topo.append(abas);
  raiz.append(topo);
  // conquistas
  const cq = el("details", "", "al-conq"); cq.open = filtro === "tudo";
  const feitas = CONQUISTAS.filter(c => s.conquistas?.[c.id]).length;
  cq.append(el("summary", `Conquistas ${feitas}/${CONQUISTAS.length}`));
  const lc = el("div", "", "al-conq-lista");
  for (const c of CONQUISTAS) { const d = s.conquistas?.[c.id]; const it = el("div", "", "al-cq" + (d ? " feita" : "")); it.append(el("b", (d ? "★ " : "☆ ") + c.nome), el("span", c.txt + (d ? ` (${d.split("-").reverse().join("/")})` : ""))); lc.append(it); }
  cq.append(lc); raiz.append(cq);
  // peças por seção, das mais raras para as comuns
  for (const [sec, titulo] of SECOES) {
    let lista = todas.filter(p => p.sec === sec);
    if (!lista.length) continue;
    const t = lista.filter(p => tenho[p.id]).length;
    if (filtro === "tenho") lista = lista.filter(p => tenho[p.id]);
    if (filtro === "falta") lista = lista.filter(p => !tenho[p.id]);
    if (!lista.length) continue;
    lista.sort((a, b) => b.rr - a.rr || (a.ano || 0) - (b.ano || 0));
    raiz.append(el("h3", `${titulo} · ${t}/${todas.filter(p => p.sec === sec).length}`));
    const grade = el("div", "", "al-grade");
    for (const p of lista) {
      const minhas = tenho[p.id], nv = x.NIVEL_RR(p.rr);
      const card = el("div", "", "al-card" + (minhas ? " tenho" : vistas.has(p.id) ? " vista" : ""));
      card.style.setProperty("--c", nv?.cor || "#888");
      card.append(el("span", "◆".repeat(p.rr), "al-rr"), el("b", p.nome), el("span", p.ano ? String(p.ano) : "", "al-ano"));
      if (minhas) {
        const m = minhas[minhas.length - 1], nota = NOTAS[m.nota];
        card.append(el("span", (minhas.length > 1 ? `×${minhas.length} · ` : "") + (nota ? nota.jp + " · " : "") + "pagou " + iene(m.pago), "al-info"));
      } else if (tive.has(p.id)) card.append(el("span", "já foi sua", "al-info"));
      else if (MUSEU.has(p.id)) card.append(el("span", "peça de museu, não aparece à venda", "al-info"));
      else if (vistas.has(p.id)) card.append(el("span", "vista na loja", "al-info"));
      card.title = nv ? `${nv.nome}: ${nv.desc}` : "";
      grade.append(card);
    }
    raiz.append(grade);
  }
}
