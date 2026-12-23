// Encomendas de fotos: revistas, lojas e vizinhos pagam por uma foto de um lugar, de um assunto ou de um jeito.
// Um pedido novo por dia, até três abertos, cinco dias de prazo. A foto precisa estar revelada para ser entregue.
import { gerador } from "./estoque.js";
import { LUGARES, HORAS, eventosDe } from "./passeios/calendario.js";

const PRAZO = 5, ABERTOS = 3;
const CAPRICHO = .3; // a mais por foto de filme revelada em casa sem nenhum erro (revelacao.js)
const CLIENTES = ["Revista Tabi", "Café Komorebi", "Sra. Ishikawa", "Editora Kaze", "Pousada Umi", "Sr. Nakamura", "Jornal do Bairro", "Galeria Hikari", "Tanaka-san"];
const SEMPRE = {
  parque: ["Ponte vermelha", "Castelo de Hirosaki", "Pavilhão", "Pessoa à beira do lago"], santuario: ["Portões vermelhos", "Pagode", "Cão-leão de pedra", "Salão do santuário"], shibuya: ["Cruzamento de Shibuya", "Pessoa na esquina", "Estátua do Hachikō", "Rua dos letreiros"],
  rio: ["Ponte de ferro", "Torre", "Pescador"], mar: ["Trem verde", "Passagem de nível", "Estudante na cancela"],
};
const um = (l, r) => l[r() * l.length | 0];
// Cria os pedidos que faltam até o dia de hoje e tira os vencidos.
export function atualizarPedidos(s) {
  s.pedidos ||= { ate: s.dia - 1, lista: [], entregues: 0 }; const P = s.pedidos;
  P.lista = P.lista.filter(p => s.dia <= p.ate); for (const p of P.lista) if (p.assunto === "Raposa de pedra") p.assunto = "Cão-leão de pedra"; // nome antigo, em saves de antes de 23/12
  for (let d = Math.max(P.ate + 1, s.dia - 2); d <= s.dia; d++) {
    if (P.lista.length >= ABERTOS) break;
    const r = gerador(9000 + d * 37), lugar = um(Object.keys(LUGARES), r), p = { id: d, dia: d, ate: d + PRAZO, cliente: um(CLIENTES, r), lugar, nota: 50 + (r() * 4 | 0) * 5 }; let paga = 2400;
    p.assunto = um(SEMPRE[lugar], r);
    const jeito = r(); if (jeito < .22) { p.cor = false; paga += 1600; } else if (jeito < .42) { p.hora = um(Object.keys(HORAS), r); paga += p.hora === "noite" ? 1500 : 700; } else if (jeito < .58) { p.tipo = "filme"; paga += 1400; } else if (jeito < .66) { p.tipo = "instantanea"; paga += 1800; }
    // se há um evento grande perto, o pedido pode ser dele
    if (r() < .5) for (let k = d; k <= d + PRAZO; k++) { const e = eventosDe(k)[0]; if (e && e.id !== "chuvas") { p.lugar = um(e.lugares, r); p.evento = e.nome; p.diaDoEvento = k; delete p.assunto; delete p.hora; paga += 2200; break; } }
    p.paga = Math.round((paga + p.nota * 25) / 100) * 100; P.lista.push(p);
  }
  P.ate = s.dia; return P.lista;
}
export function textoDo(p) {
  const l = [p.evento ? `${p.evento}, em ${LUGARES[p.lugar].nome}` : `${p.assunto}, em ${LUGARES[p.lugar].nome}`]; if (p.cor === false) l.push("em preto e branco"); if (p.hora) l.push({ manha: "de manhã", tarde: "no fim da tarde", noite: "à noite" }[p.hora]); if (p.tipo) l.push(p.tipo === "filme" ? "em filme" : "instantânea"); return `${l.join(", ")}. Nota ${p.nota} ou mais.`;
}
const serve = (f, p) => f.revelada && !f.pedido && f.dia >= p.dia && f.lugar === p.lugar && f.nota >= p.nota && (!p.assunto || f.assuntos?.includes(p.assunto)) && (!p.evento || (f.eventos || []).includes(p.evento) || f.evento === p.evento) && (p.cor !== false || f.cor === false) && (!p.hora || f.hora === p.hora) && (!p.tipo || f.tipo === p.tipo);
// Entrega as fotos que servem e paga. Pode ser chamada quantas vezes quiser; quem chama salva o save.
export function entregarPedidos(s) {
  if (!s.pedidos) return []; const feitos = [];
  for (const p of [...s.pedidos.lista]) { const f = (s.fotos || []).filter(f => serve(f, p)).sort((a, b) => b.nota - a.nota)[0]; if (!f) continue; f.pedido = p.id; if (f.mestre) p.paga = Math.round(p.paga * (1 + CAPRICHO) / 100) * 100; s.dinheiro += p.paga; s.pedidos.entregues = (s.pedidos.entregues || 0) + 1; s.pedidos.lista = s.pedidos.lista.filter(x => x !== p); feitos.push({ pedido: p, foto: f }); }
  if (feitos.length) globalThis.dispatchEvent?.(new CustomEvent("pedidos:pagos", { detail: { feitos } })); // o jogo avisa na tela
  return feitos;
}
