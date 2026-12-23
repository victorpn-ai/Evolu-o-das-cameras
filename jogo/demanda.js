// Demanda na internet: quanto cada modelo está sendo procurado hoje. Só as regras (a tela fica em bancada.js).
//
// - Cada câmera ou lente tem a sua curva: oscila um pouco todo dia e, de vez em quando, entra em alta ou em baixa
//   por alguns dias. A demanda multiplica o preço online e mexe na chance de vender. A loja do Mori-san não muda.
// - Nada disso fica guardado dia a dia: a curva sai do modelo, do dia e de um número do save (mundo),
//   então recarregar a página dá sempre o mesmo resultado.
import { gerador } from "./estoque.js";
import { valendo, ajuda } from "./sorte.js";

const OSCILA = .07;            // oscilação normal, para mais ou para menos
const CICLO = 12;              // a cada tantos dias, cada modelo pode ter uma onda
const ONDAS = { alta: .3, baixa: .22 };              // chance de a onda do ciclo ser de alta ou de baixa
const TAMANHO = { alta: [.2, .4], baixa: [.15, .3] }; // força da onda no auge
const DURA = [5, 9];           // dias de onda
export const EM_ALTA = 1.12, EM_BAIXA = .88; // a partir daqui a tela avisa

const MOTIVOS = {
  alta: ["Apareceu num vídeo que viralizou.", "Virou assunto nos fóruns de fotografia.", "Tem mais gente procurando do que vendendo.", "Um clube de fotografia está atrás deste modelo.", "As fotos feitas com ela estão por toda parte."],
  baixa: ["Muita gente anunciou a mesma peça nesta semana.", "A moda passou, por enquanto.", "Os compradores estão de olho em outros modelos.", "Um lote grande entrou à venda de uma vez."],
};

// o dia do jogo; save sem contador de dias usa o número da visita
export const diaDe = (s) => s.dia ?? s.visitas;
// número que faz a internet de cada save ser diferente. Vem da visita em que apareceu pela primeira vez.
const mundoDe = (s) => s.mundo ??= s.semente;

function mistura(txt) { let h = 2166136261; for (let i = 0; i < txt.length; i++) h = Math.imul(h ^ txt.charCodeAt(i), 16777619); return h >>> 0; }
const entre = ([a, b], r) => a + (b - a) * r;

// A onda do modelo neste dia: { tipo, forca (0 a 1 da subida até o auge), motivo } ou null.
function onda(chave, dia) {
  const d = dia + mistura(chave) % CICLO, ciclo = Math.floor(d / CICLO), r = gerador(mistura(`${chave}:onda:${ciclo}`));
  const sorte = r(), tipo = sorte < ONDAS.alta ? "alta" : sorte < ONDAS.alta + ONDAS.baixa ? "baixa" : null;
  if (!tipo) return null;
  const dura = Math.round(entre(DURA, r())), comeca = Math.floor(r() * (CICLO - dura + 1)), t = d - ciclo * CICLO - comeca;
  if (t < 0 || t >= dura) return null;
  const auge = entre(TAMANHO[tipo], r());
  return { tipo, tamanho: auge * Math.sin(Math.PI * (t + 1) / (dura + 1)), motivo: MOTIVOS[tipo][r() * MOTIVOS[tipo].length | 0] };
}

// A oração no templo (sorte.js) por uma peça sua: mais gente procura por ela.
const pedida = (s, id, dia) => valendo(s, dia)?.alvo === id ? ajuda(s, "procura", dia) : 0;
// Demanda de um modelo (id da câmera ou lente): 1 = normal, 1.3 = paga 30% a mais.
export function demanda(s, id, dia = diaDe(s)) {
  const chave = `${mundoDe(s)}:${id}`, o = onda(chave, dia);
  const v = 1 + (gerador(mistura(`${chave}:dia:${dia}`))() * 2 - 1) * OSCILA + (o ? (o.tipo === "alta" ? 1 : -1) * o.tamanho : 0) + pedida(s, id, dia);
  return Math.round(v * 100) / 100;
}
// Para a tela: a demanda de hoje, os últimos dias e o motivo, se estiver em alta ou em baixa.
export const DIAS_NO_GRAFICO = 8;
export function situacao(s, id) {
  const hoje = diaDe(s), dias = Array.from({ length: DIAS_NO_GRAFICO }, (_, i) => demanda(s, id, hoje - DIAS_NO_GRAFICO + 1 + i));
  const v = dias.at(-1), tipo = v >= EM_ALTA ? "alta" : v <= EM_BAIXA ? "baixa" : "normal", o = onda(`${mundoDe(s)}:${id}`, hoje);
  return { v, dias, tipo, motivo: tipo !== "normal" && o?.tipo === tipo ? o.motivo : tipo !== "baixa" && pedida(s, id, hoje) ? "Você rezou por ela." : "" };
}
// O que mais subiu e o que mais caiu hoje. lista: [{ id, nome }].
export function mercado(s, lista, n = 5) {
  const l = lista.map(x => ({ ...x, v: demanda(s, x.id) })).sort((a, b) => b.v - a.v);
  return { alta: l.filter(x => x.v >= EM_ALTA).slice(0, n), baixa: l.filter(x => x.v <= EM_BAIXA).slice(-n).reverse() };
}
// Quanto a demanda mexe na chance de vender. noAnuncio: a demanda no dia em que o preço foi escolhido.
// Se ela subiu depois, o preço ficou barato e vende mais fácil; se caiu, o anúncio encalha.
export const pesoNaChance = (agora, noAnuncio = agora) => Math.sqrt(agora) * agora / noAnuncio;
