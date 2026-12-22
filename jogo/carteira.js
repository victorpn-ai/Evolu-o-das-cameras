// Carteira, sacola e compras do jogador, salvas no navegador (localStorage).
//
// O que fica salvo: dinheiro, número de visitas, total gasto e a lista do que você comprou e
// que ainda é seu (com a nota, os defeitos, se inspecionou, quanto pagou e quanto vale). A sacola não fica salva:
// o que não foi pago volta para a prateleira quando você sai da loja.
//
// Para começar do zero: abra o jogo com ?zerar=1 no endereço.

const CHAVE = "kameraMori.v1";
export const DINHEIRO_INICIAL = 80000;

function vazio() { return { versao: 1, dinheiro: DINHEIRO_INICIAL, visitas: 0, gasto: 0, compras: [] }; }

export function carregar() {
  const url = new URL(location.href);
  if (url.searchParams.has("zerar")) {
    try { localStorage.removeItem(CHAVE); } catch { }
    // tira o ?zerar do endereço, para a próxima visita não apagar tudo de novo
    url.searchParams.delete("zerar"); try { history.replaceState(null, "", url); } catch { }
  }
  let d = null;
  try { d = JSON.parse(localStorage.getItem(CHAVE) || "null"); } catch { }
  if (!d || d.versao !== 1) d = vazio();
  d.visitas++;
  d.negociadas = 0; // quantas peças a loja já comprou de você nesta visita (balcao.js)
  salvar(d);
  return d;
}

export function salvar(d) {
  try { localStorage.setItem(CHAVE, JSON.stringify(d)); return true; } catch { return false; }
}

// Registro de uma peça comprada (só dados simples, para caber no localStorage e servir à coleção da etapa 7).
export function registro(est, visita) {
  const e = est.estado || {};
  return {
    tipo: est.lente ? "lente" : "camera",
    id: est.lente ? est.lente.id : est.camera?.id,
    nome: est.lente ? est.lente.nome : est.nome,
    rr: (est.lente || est.camera)?.rr || 1,
    pago: est.precoNum, valor: Math.round(est.valor || 0),
    nota: e.nota, defeitos: (e.defeitos || []).map(d => d.id), inspecionado: !!e.inspecionado,
    junk: !!est.junk, visita, data: new Date().toISOString().slice(0, 10),
  };
}

export const iene = (v) => "¥" + Math.round(v).toLocaleString("en-US");
