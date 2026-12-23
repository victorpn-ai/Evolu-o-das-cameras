// Trilha de fundo: liga e desliga na tecla M ou no botão do canto, com volume.
//
// Não depende do jogo.js. O navegador só deixa tocar som depois de um clique ou tecla do jogador, então a música
// (e o download dela) começa no primeiro. A escolha e o volume ficam salvos no navegador, fora do save do jogo.
const CHAVE = "kameraMori.musica";
const gosto = { ligada: true, volume: .55 };
try { Object.assign(gosto, JSON.parse(localStorage.getItem(CHAVE) || "{}")); } catch { }

const som = new Audio();
som.preload = "none"; som.loop = true; som.src = new URL("./musica/kamera-mori.mp3", import.meta.url).href;

const caixa = document.getElementById("musica");
caixa.innerHTML = `<button type="button" title="Ligar ou desligar a música (M)"><kbd>M</kbd> <span></span></button><input type="range" min="0" max="100" aria-label="Volume da música">`;
const botao = caixa.querySelector("button"), volume = caixa.querySelector("input");

let liberada = false; // o jogador já clicou ou apertou uma tecla?
let baixa = 1, relogio = 0; // a música abaixa enquanto toca uma voz ou um obturador (sons.js)
function aplicar() {
  som.volume = gosto.volume ** 2 * baixa; // o ouvido percebe o volume em curva: ao quadrado, o meio da barra soa como metade
  caixa.classList.toggle("muda", !gosto.ligada);
  botao.setAttribute("aria-pressed", gosto.ligada);
  botao.querySelector("span").textContent = gosto.ligada ? "Música" : "Música desligada";
  volume.value = Math.round(gosto.volume * 100);
  if (gosto.ligada && liberada && !document.hidden) som.play().catch(e => { if (e.name === "NotAllowedError") liberada = false; });
  else som.pause();
}
function mudar(novo) {
  Object.assign(gosto, novo);
  try { localStorage.setItem(CHAVE, JSON.stringify(gosto)); } catch { }
  aplicar();
}
const alternar = () => { liberada = true; mudar({ ligada: !gosto.ligada }); };

botao.addEventListener("click", () => { botao.blur(); alternar(); });
volume.addEventListener("input", () => mudar({ volume: volume.value / 100 }));
volume.addEventListener("change", () => volume.blur()); // devolve o teclado para o jogo
const primeiroGesto = (e) => {
  if (liberada || !gosto.ligada || caixa.contains(e.target) || e.code === "KeyM") return;
  liberada = true; aplicar();
};
addEventListener("click", primeiroGesto, true);
addEventListener("keydown", primeiroGesto, true);
addEventListener("keydown", e => { if (e.code === "KeyM" && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) alternar(); });
addEventListener("som-do-jogo", e => {
  baixa = .35; som.volume = gosto.volume ** 2 * baixa; clearTimeout(relogio);
  relogio = setTimeout(() => { baixa = 1; som.volume = gosto.volume ** 2; }, e.detail);
});
document.addEventListener("visibilitychange", aplicar); // para quando o jogador troca de aba
aplicar();
