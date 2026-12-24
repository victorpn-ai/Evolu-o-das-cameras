// Quem encomendou um retrato e está esperando por você no passeio, e quem resolve pedir um ali na hora (pedidos.js).
//
// A pessoa acena e chama quando você chega perto, com o nome dela num balão. Conversando (E), ela diz o que quer, escolhe-se
// a pose e ela vira um assunto da foto ("Retrato de Aoi"). O lugar onde ela espera sai do próprio cenário (acharLugar):
// chão livre, fora do caminho dos outros e com o fundo que ela pediu atrás. Assim ele continua certo se o cenário mudar.
import * as THREE from "three";
import { gente } from "./gente.js";
import { PESSOAS, atualizarPedidos, propostaDaRua, aceitar, recusar, servem, textoDo } from "./pedidos.js";
import { iene } from "./carteira.js";

const VE = 40, CHAMA = 13;          // m: a que distância o balão aparece; e a que distância ela acena
const LONGE_DA_CHEGADA = [5, 34];   // m: quanto se anda até ela
const PASSO = .5, FOLGA = .55;      // m: a grade da busca e o espaço livre em volta da pessoa
const POSES = [["Fique natural, olhando para mim", "nada", "Assim? Certo. Não vou piscar."], ["Faça um sinal de paz", "paz", "Clássico! Avise quando for."], ["Acene para a câmera", "aceno", "Olá, câmera! Estou parecendo turista?"], ["Faça cara de quem está pensando", "pensa", "Hum… Estou pensando no almoço. Dá para notar?"]];

// Onde a pessoa espera. Procura a pé, a partir da chegada, e dá pontos a cada canto livre.
export function acharLugar(lugar, fundo, povo = [], usados = []) {
  const { inicio, assuntos } = lugar, chave = (i, j) => i * 4096 + j, visto = new Map([[chave(0, 0), 0]]), fila = [[0, 0]], pontos = [];
  const livre = (x, z, r) => lugar.livre(x, z, r) && !(lugar.recolher && [0, 9, 18, 27, 36, 45, 54, 63].some(t => lugar.recolher(x, z, t))); // nem na rua, nem nos trilhos
  for (let k = 0; k < fila.length; k++) {
    const [i, j] = fila[k], d = visto.get(chave(i, j)), x = inicio.x + i * PASSO, z = inicio.z + j * PASSO; if (d > LONGE_DA_CHEGADA[1]) continue;
    if (d >= LONGE_DA_CHEGADA[0]) pontos.push([x, z, d]);
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = chave(i + a, j + b); if (visto.has(c) || !lugar.livre(x + a * PASSO, z + b * PASSO)) continue; visto.set(c, d + PASSO); fila.push([i + a, j + b]); }
  }
  const trilhas = povo.flatMap(g => g.todos.flatMap(p => (p.segs || []).map(([, , a, b]) => [a, b, Math.abs(p.lado)]))), parados = povo.flatMap(g => g.todos.filter(p => !p.segs));
  const naTrilha = (x, z) => { let m = 9; for (const [a, b, lado] of trilhas) { const dx = b.x - a.x, dz = b.y - a.y, u = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.y) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, Math.abs(Math.hypot(x - a.x - dx * u, z - a.y - dz * u) - lado)); } return m; };
  const marcos = assuntos.filter(a => a.nome === fundo && !a.some); let melhor = null, nota = -Infinity;
  for (const [x, z, d] of pontos) {
    if (usados.some(u => Math.hypot(u.x - x, u.z - z) < 4) || !livre(x, z, FOLGA) || parados.some(p => Math.hypot(p.x - x, p.z - z) < 1.6)) continue;
    let n = -d * .035 + Math.min(1.1, naTrilha(x, z)) * 1.6, rumo = null;
    for (const a of marcos) { // de onde se fotografa: 3 m à frente dela, do lado oposto ao fundo
      const onde = a.passa || a.p, dx = onde[0] - x, dz = onde[2] - z, c = Math.hypot(dx, dz); // passa: por onde cruza o que se move, como o trem
      if (c < a.r + 2) continue; const fx = x - dx / c * 3, fz = z - dz / c * 3; if (!livre(fx, fz, .3) || !livre((x + fx) / 2, (z + fz) / 2, .25)) continue;
      const tam = a.r * 2 / (c + 3), q = 2.4 - Math.abs(Math.log(tam / .35)) * .9; if (rumo === null || q > rumo.q) rumo = { q, giro: Math.atan2(-dx, -dz) + .2 }; // um pouco de lado, para ela não tapar o fundo
    }
    if (rumo) n += 2 + rumo.q; if (n > nota) { nota = n; melhor = { x, z, giro: rumo ? rumo.giro : Math.atan2(inicio.x - x, inicio.z - z) }; }
  }
  return melhor;
}

// x: { cena, lugar, SAVE, idLugar, hora, salvar, camera(): { flash } | null }
export function criarEncontros({ cena, lugar, SAVE, idLugar, hora, chuva = false, salvar, equipamento = () => null }) {
  const combinados = atualizarPedidos(SAVE).filter(p => p.retrato && p.lugar === idLugar && (!p.hora || p.hora === hora) && !servem(SAVE, p).length), proposta = propostaDaRua(SAVE, idLugar);
  const usados = [], lista = []; for (const pedido of [...combinados, ...(proposta ? [proposta] : [])]) { const e = nova(pedido, pedido === proposta); if (e) lista.push(e); }

  function nova(pedido, rua) {
    const onde = acharLugar(lugar, pedido.fundo, cena.userData.povo || [], usados); if (!onde) return null; usados.push(onde);
    const Q = PESSOAS[pedido.retrato], onde3 = { x: onde.x, z: onde.z, giro: onde.giro, d: 0, anda: 0 };
    const povo = gente(cena, [{ n: 1, parado: true, pose: () => onde3, tipo: () => Q.tipo }], { chao: lugar.chao, semente: 40 + Object.keys(PESSOAS).indexOf(pedido.retrato), chuva }), p = povo.todos[0];
    Object.assign(p, Q.cores, { timido: false, fixo: true, encomenda: true });
    const e = { pedido, rua, p, povo, onde: onde3, giro: onde.giro, falou: false, topou: false, recusou: false, pose: "nada", fala: "", ate: 0, assunto: { nome: pedido.assunto, p: [p.x, p.y + 1.3 * p.alt, p.z], r: .7 * p.alt, retrato: true, some: true } };
    lugar.assuntos.push(e.assunto); return e;
  }

  // ---------- a conversa (conversa.js) ----------
  const doDe = (p) => lista.find(e => e.p === p);
  function posar(e) { e.topou = true; e.assunto.some = false; e.p.posa = Infinity; }
  function poses(e, txt) { return { txt, opcoes: [...POSES.map(([t, gesto, resposta]) => [t, () => { posar(e); e.pose = gesto; return { txt: resposta, opcoes: [["Perfeito, fique assim!", null], ["Outra pose", () => poses(e, "Diga como.")]] }; }]), ["Já volto", null]] }; }
  function oQueQuer(e) {
    const { pedido: p } = e, eq = equipamento(), escuro = hora === "noite" ? eq?.flash ? " Está escuro: se tiver flash, use." : " Está escuro, então abra bem a lente ou use tripé." : "";
    return { txt: `Quero aparecer bem nítido, e a foto tem de ter nota ${p.nota} ou mais. Se ${p.fundo} aparecer atrás, eu pago ${iene(p.extra)} a mais.${escuro} Depois é só pôr na caixa de correio, até o dia ${p.ate}. Pago ${iene(p.paga)}.`, opcoes: menu(e) };
  }
  const menu = (e) => [[e.topou ? "Vamos tentar outra pose" : "Vamos fazer o retrato", () => poses(e, "Como eu fico?")], ["Como você quer a foto?", () => oQueQuer(e)], ["Para que é a foto?", () => ({ txt: PESSOAS[e.pedido.retrato].motivo, opcoes: menu(e) })], ["Até já", null]];
  const papo = {
    nome: (p) => doDe(p).pedido.cliente,
    comecar(p) {
      const e = doDe(p), n = e.pedido.cliente, primeira = !e.falou; e.falou = true; e.fala = "";
      if (e.recusou) return { txt: "Sem problema. Bom passeio para você!", opcoes: [["Obrigado", null]] };
      if (e.rua) return { txt: `Com licença! Essa câmera é de verdade? ${PESSOAS[e.pedido.retrato].motivo} Você faria um retrato meu? Pago ${iene(e.pedido.paga)} quando a foto chegar pelo correio.`, opcoes: [
        ["Claro, eu faço", () => { e.rua = false; aceitar(SAVE, e.pedido); salvar(); return { txt: `Que bom! Eu me chamo ${n}. O endereço fica anotado na encomenda. Como eu fico?`, opcoes: poses(e, "").opcoes }; }],
        ["Como você quer a foto?", () => ({ ...oQueQuer(e), opcoes: this.comecar(p).opcoes })],
        ["Desculpe, hoje não", () => { e.recusou = true; recusar(SAVE, e.pedido); salvar(); return { txt: "Tudo bem, eu entendo. Obrigado mesmo assim.", opcoes: [["Até mais", null]] }; }]] };
      if (!equipamento()) return { txt: `Você é o fotógrafo da internet, não é? Eu sou ${n}. Mas… cadê a câmera?`, opcoes: [["Vou pegar uma", null]] };
      if (primeira && !e.topou) return { txt: `Você veio! Eu sou ${n}, da encomenda na internet. Reconheceu pela roupa? ${PESSOAS[e.pedido.retrato].motivo}`, opcoes: menu(e) };
      return { txt: e.pronta ? "E aí, ficou boa? Se quiser, fazemos mais uma." : "Pronto quando você estiver.", opcoes: menu(e) };
    },
  };

  // ---------- a cada quadro ----------
  const dizer = (e, txt, t, s = 5) => { e.fala = txt; e.ate = t + s; };
  function andar(t, dt, j) {
    for (const e of lista) {
      const { p, onde } = e, d = Math.hypot(j.x - p.x, j.z - p.z), k = 1 - Math.exp(-dt * 3); e.d = d;
      const alvo = d < CHAMA && !p.conversa && !e.topou ? Math.atan2(j.x - p.x, j.z - p.z) : p.conversa || e.topou ? onde.giro : e.giro, dif = Math.atan2(Math.sin(alvo - onde.giro), Math.cos(alvo - onde.giro)); onde.giro += dif * k;
      if (p.conversa) e.povo.gesto(p, p.falando ? "fala" : "nada", t);
      else if (e.topou) { if (p.gesto !== e.pose) e.povo.gesto(p, e.pose, t); }
      else if (!e.falou && d < CHAMA && t > (e.acena || 0)) { e.povo.gesto(p, "aceno", t); e.acena = t + 5; dizer(e, e.rua ? ["Com licença! Você tem câmera?", "Ei, você da câmera!"][Math.floor(t) % 2] : ["Aqui! É você o fotógrafo?", `Oi! Sou ${e.pedido.cliente}, da encomenda!`][Math.floor(t) % 2], t, 3.6); }
      else if (!(p.gesto === "aceno")) e.povo.gesto(p, d > CHAMA ? "celular" : "nada", t);
      e.povo.reagir(t, j); e.assunto.p = [p.x, p.y + 1.3 * p.alt, p.z]; if (t > e.ate) e.fala = "";
    }
  }
  const posicionar = (t) => { for (const e of lista) e.povo.posicionar(t); };
  // Depois do clique: ela diz se gostou, sem dar a nota de uma foto em filme que ninguém viu
  function fotografada(foto, t) {
    for (const e of lista) if (e.topou && foto.assuntos.includes(e.pedido.assunto)) {
      const boa = servem({ fotos: [foto] }, e.pedido).length; e.pronta = true;
      dizer(e, foto.revelada ? boa ? "Adorei! Pode pôr no correio." : "Hum… dá para fazer mais uma?" : "Foi? Agora é torcer na revelação!", t, 6);
    }
  }

  // ---------- o balão: quem é e onde está ----------
  const caixa = document.createElement("div"); caixa.id = "chamados"; caixa.setAttribute("aria-hidden", "true"); document.body.append(caixa);
  const baloes = lista.map(() => { const b = document.createElement("div"); b.innerHTML = "<b></b><span></span>"; caixa.append(b); return b; }), v = new THREE.Vector3();
  function rotular(camera, esconde) {
    lista.forEach((e, i) => {
      const b = baloes[i], fora = esconde || e.recusou || e.p.conversa || e.d > VE || (e.rua && e.d > CHAMA); b.classList.toggle("ver", !fora); if (fora) return;
      v.set(e.p.x, e.p.y + 1.95 * e.p.alt, e.p.z).applyMatrix4(camera.matrixWorldInverse); const atras = v.z > -.1, lado = v.x < 0 ? -1 : 1; v.applyMatrix4(camera.projectionMatrix);
      const borda = atras || Math.abs(v.x) > .92, x = borda ? lado * .92 : v.x, y = borda ? .1 : Math.max(-.7, Math.min(.86, v.y));
      b.style.transform = `translate(-50%, -100%) translate(${((x + 1) / 2 * innerWidth).toFixed(1)}px, ${((1 - y) / 2 * innerHeight).toFixed(1)}px)`; b.classList.toggle("borda", borda); b.classList.toggle("fala", !!e.fala && !borda);
      const nome = `${borda && lado < 0 ? "← " : ""}${e.rua ? "Alguém chama você" : e.pedido.cliente}${borda && lado > 0 ? " →" : ""}`, txt = borda ? "" : e.fala || (e.topou ? "posando para você" : e.rua ? "" : `encomenda de ${iene(e.pedido.paga)}`);
      if (b._t !== nome + txt) { b._t = nome + txt; b.firstChild.textContent = nome; b.lastChild.textContent = txt; }
    });
  }
  const encerrar = () => caixa.remove();
  // Quem está à sua espera hoje aqui, para o aviso da chegada
  const aviso = () => { const l = lista.filter(e => !e.rua); return l.length ? l.map(e => `${e.pedido.cliente} espera por você aqui: ${PESSOAS[e.pedido.retrato].jeito}.`).join(" ") : ""; };
  return { lista, papo, dela: (p) => !!doDe(p), andar, posicionar, fotografada, rotular, encerrar, aviso, texto: (e) => textoDo(e.pedido) };
}
