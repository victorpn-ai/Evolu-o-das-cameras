// A melodia de partida: em cada estação do Japão, um sino eletrônico toca uma música curta quando o trem vai fechar as portas.
// Aqui ela toca na estação de onde você sai, por cima da tela da viagem, que espera a música acabar (carregamento.js).
//
// Os arquivos saem de ferramentas/melodias.py. As melodias de verdade da JR têm dono, então cada estação usa uma canção
// japonesa em domínio público, tocada pelo jogo, ou uma melodia original. A de Asakusa é a que toca lá de verdade.
import { audio } from "./sons.js";

export const MELODIAS = {
  asakusa: "Hana, de Rentarō Taki", santuario: "Fuji no Yama", mar: "Umi", parque: "Sakura Sakura", shibuya: "melodia original de Shibuya", rio: "melodia original de Kuramae",
};
const pasta = (n) => new URL(`./sons/ambiente/melodia-${n}.mp3`, import.meta.url), guardadas = new Map();
let agora = null; // { g, f, fim }

const abrir = (n) => { if (!guardadas.has(n)) guardadas.set(n, fetch(pasta(n)).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => audio().ctx.decodeAudioData(b)).catch(e => { console.warn("melodia não carregou:", n, e); guardadas.delete(n); return null; })); return guardadas.get(n); };
const muda = () => !audio() || document.hidden || !audio().saida.gain.value;

// Começa a melodia e devolve o que a tela da viagem precisa: o nome, a espera até o fim e como cortar.
export function partir(estacao) {
  if (!MELODIAS[estacao] || muda()) return null; parar(0);
  const eu = agora = { f: null, g: null, acabou: false }; let solta; const fim = new Promise(ok => { solta = ok; }); eu.fim = () => { eu.acabou = true; solta(); };
  setTimeout(eu.fim, 9500); // sem internet ou com a aba parada, a viagem não fica presa
  abrir(estacao).then(a => {
    if (!a || agora !== eu || eu.acabou) return eu.fim(); const { ctx, saida } = audio();
    eu.f = ctx.createBufferSource(); eu.g = ctx.createGain(); eu.g.gain.value = .7; eu.f.buffer = a; eu.f.connect(eu.g).connect(saida); eu.f.onended = eu.fim; eu.f.start();
    dispatchEvent(new CustomEvent("som-do-jogo", { detail: a.duration * 1000 })); // a música de fundo abaixa
  });
  return { nome: MELODIAS[estacao], fim, parar };
}
export function parar(s = .35) {
  const m = agora; agora = null; if (!m) return; m.fim();
  if (m.f) { const { ctx } = audio(); m.g.gain.setTargetAtTime(0, ctx.currentTime, s / 4 + .005); m.f.stop(ctx.currentTime + s + .05); }
}
