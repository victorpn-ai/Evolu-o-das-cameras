// Tela de carregamento: uma tira de filme que avança um quadro, do lugar de onde você sai para o lugar aonde vai.
//
// Cobre a montagem dos ambientes, que ocupa o navegador por um instante. Por isso tudo que se mexe aqui usa só
// transform e opacity: o navegador anima isso fora da linha principal, e a tira não trava junto com a montagem.
// Este arquivo roda antes do jogo.js, para a tela já estar viva enquanto a loja é montada.
// As fotos (carga/*.webp) saem do próprio jogo: ferramentas/fotos-da-carga.js refaz todas.
import { salvo } from "./carteira.js";

const LUGARES = ["rua", "loja", "casa", "cama", "tecnica", "templo", "estacao", "parque", "santuario", "shibuya", "rio", "mar"], VIRGENS = 3; // quadros sem foto de cada lado, para a tira passar da borda da tela
const MINIMO = 1000, FADE = 260;                              // ms: tempo mínimo na tela, para não piscar, e a transição
const foto = (l) => new URL(`./carga/${l}.webp`, import.meta.url).href;
const espera = (ms) => new Promise(ok => setTimeout(ok, ms));

const caixa = document.getElementById("carga");
caixa.innerHTML = `<div class="cg-tira"></div><div class="cg-texto"><b></b><span></span><p class="cg-melodia"></p></div>`;
const tira = caixa.querySelector(".cg-tira"), titulo = caixa.querySelector("b"), sub = caixa.querySelector("span"), pauta = caixa.querySelector(".cg-melodia");
const quieto = matchMedia("(prefers-reduced-motion: reduce)");
for (const l of LUGARES) new Image().src = foto(l); // baixa todas já, para a próxima troca não esperar

let desde = 0, cobrindo = true, melodia = null; // melodia: a da estação de partida (melodias.js)
// de, para: { lugar, marca } (a marca é o número escrito na beirada do filme). Sem "para", a tira fica parada em "de".
function desenhar({ de, para, texto, detalhe = "" }) {
  const virgens = Array(VIRGENS).fill({}), quadros = [...virgens, de, para || {}, ...virgens];
  tira.replaceChildren(...quadros.map(q => {
    const f = document.createElement("div"), i = document.createElement("i"), m = document.createElement("small");
    f.className = "cg-quadro"; if (q.lugar) i.style.backgroundImage = `url("${foto(q.lugar)}")`;
    m.textContent = q.marca ? `▷ ${q.marca}` : ""; f.append(i, m); return f;
  }));
  titulo.textContent = texto; sub.textContent = detalhe;
  tira.getAnimations().forEach(a => a.cancel());
  if (para) tira.animate([{ transform: "translateX(0)" }, { transform: "translateX(calc(var(--quadro) * -1))" }],
    { duration: quieto.matches ? 0 : 850, delay: quieto.matches ? 0 : 180, easing: "cubic-bezier(.6,0,.2,1)", fill: "both" });
}

// Um clique ou uma tecla corta a melodia, e a viagem segue assim que o lugar estiver pronto
const cortar = () => melodia?.parar(); addEventListener("pointerdown", cortar, true); addEventListener("keydown", cortar, true);

// Cobre a tela. Só devolve quando ela está toda coberta: aí dá para trocar de ambiente.
export async function abrir(quadro) {
  desenhar(quadro); melodia = quadro.melodia || null; pauta.textContent = melodia ? `♪ ${melodia.nome}` : ""; caixa.classList.add("ver"); desde = performance.now();
  await espera(FADE + 40); cobrindo = true;
}
export async function fechar() {
  await espera(Math.max(0, MINIMO + FADE - (performance.now() - desde)));
  if (melodia) { await melodia.fim; melodia = null; }
  cobrindo = false; caixa.classList.remove("ver");
}
export const cobre = () => cobrindo; // a tela está toda coberta? (o jogo aproveita e não desenha)

// ---------- abertura da página: a chegada à loja ou, depois de dormir, o dia seguinte ----------
{
  const s = salvo(), dia = s?.dia ?? s?.visitas ?? 0;
  desde = performance.now();
  if (s?.foiEmbora) desenhar({ de: { lugar: "cama", marca: `DIA ${dia}` }, para: { lugar: "casa", marca: `DIA ${dia + 1}` }, texto: `Dia ${dia + 1}`, detalhe: "A loja recebeu estoque novo" });
  else desenhar({ de: { lugar: "rua" }, para: { lugar: "loja", marca: `DIA ${dia || 1}` }, texto: "Kamera Mori", detalhe: "Arrumando as prateleiras" });
}
// Se a montagem falhar, a tela diz isso em vez de ficar carregando para sempre.
const falhou = () => { if (window.loja) return; titulo.textContent = "A loja não abriu"; sub.textContent = "Recarregue a página para tentar de novo."; caixa.classList.add("parou"); };
addEventListener("error", falhou); addEventListener("unhandledrejection", falhou);
