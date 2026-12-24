// As miudezas da calçada: o que cada loja deixa na porta (engradados, caixas, banquetas, vassoura) e o que cada casa guarda
// no quintal da frente (regador, balde, vasos, bicicleta). Modelos prontos de modelos/rua (origem em CREDITOS.md), desenhados
// por instância: muitos iguais custam uma chamada só.
import { gerador } from "../estoque.js";

export const AMARELO = 0xffffff, VERMELHO = 0xff5a48, VERDE = 0x7fb070; // tinge o engradado, que é amarelo
const { PI } = Math;

// Junta tudo por modelo. por(nome, x, y, z, giro, { cor, tomba: inclinação para trás }); fechar() entrega ao desenho.
export function criarMiudezas(prontos, semente = 5) {
  let cheios = []; const listas = new Map(), r = gerador(semente), rnd = (a, b) => a + r() * (b - a);
  const por = (nome, x, y, z, giro = 0, { cor = null, tomba = 0 } = {}) => { if (cheios.some(([a, m]) => Math.abs(a - x) < m + (nome === "bicicleta-classica" ? .7 : 0))) return; if (!listas.has(nome)) listas.set(nome, []); listas.get(nome).push([x, y, z, giro, cor, tomba]); };
  // pilhas: n peças, cada uma um pouco torta em relação à de baixo
  const engradados = (x, y, z, giro, n, cor = AMARELO) => { for (let i = 0; i < n; i++) por("engradado", x + rnd(-.012, .012), y + i * .245, z + rnd(-.012, .012), giro + rnd(-.05, .05), { cor }); };
  const caixas = (x, y, z, giro, n) => { for (let i = 0; i < n; i++) por("caixa-de-papelao", x + rnd(-.03, .03), y + i * .335, z + rnd(-.03, .03), giro + rnd(-.16, .16)); };

  // A porta de uma loja virada para -z, com a frente em z. k: qual loja de NOMES (chegada.js). A ponta de +x já tem um vaso.
  // ocupado: [[x, meia largura], ...] do que já está na calçada; ali não se põe nada
  function loja({ x, z, w, k }, y, ocupado = []) {
    cheios = ocupado;
    const e = x - w * .4, f = z - .32; // ponta esquerda da vitrine, encostado nela
    if (k === 0) { por("mesa-de-cafe", e + .9, y, z - .45, PI / 2); por("vaso-alto", e - .15, y, f, rnd(0, 6)); }
    else if (k === 1 || k === 5) { engradados(e, y, f, 0, 3, k === 1 ? AMARELO : VERMELHO); engradados(e + .56, y, f, .06, 2, k === 1 ? VERMELHO : AMARELO); por("vassoura", e + 1.05, y, z - .3, 0, { tomba: .15 }); por("banqueta", x + w * .22, y, f, rnd(0, 6)); }
    else if (k === 2) { engradados(e, y, f, 0, 4, VERMELHO); engradados(e + .56, y, f, 0, 4, AMARELO); engradados(e + 1.12, y, f, .08, 2, VERDE); }
    else if (k === 3) { por("vaso-alto", e, y, f, rnd(0, 6)); por("banqueta", e + .65, y, f); por("vaso-branco", e + 1.1, y, f, 1); }
    else if (k === 6 || k === 9) { caixas(e, y, f, PI / 2, 3); caixas(e + .6, y, f, PI / 2, 2); por("vaso-branco", x + w * .27, y, f, 2); }
    else if (k === 7) { for (let i = 0; i < 4; i++) engradados(e + i * .56, y, f, 0, i % 2 ? 2 : 3, [VERDE, AMARELO, VERMELHO, VERDE][i]); caixas(e + 2.3, y, f, PI / 2, 2); }
    else if (k === 8) { por("bicicleta-classica", e + .7, y, z - .36, PI / 2); por("bicicleta-classica", x + w * .16, y, z - .36, -PI / 2, { cor: 0xd8c0a8 }); }
    else { por("vaso-folhas", e, y, f, rnd(0, 6)); por("vassoura", e + .55, y, z - .3, 0, { tomba: .15 }); }
    cheios = [];
  }
  // O quintal da frente de uma casa: z é a parede, px a porta; o muro fica 1,6 m à frente.
  function casa({ x, z, w, px }, y, i) {
    const lado = px < x ? 1 : -1, longe = x + lado * (w / 2 - .5); // a ponta mais afastada da porta
    por("vaso-folhas", longe, y, z - .4, rnd(0, 6)); por("vaso-alto", longe - lado * .62, y, z - .32, rnd(0, 6));
    if (i % 2) { por("balde-de-madeira", px - .85, y, z - .42, rnd(0, 6)); por("vassoura", px - 1.2, y, z - .3, 0, { tomba: .15 }); por("regador", longe - lado * 1.25, y, z - .5, rnd(0, 6)); }
    else if (w > 6.6) por("bicicleta-classica", longe - lado * 1.9, y, z - .55, PI / 2);
  }
  return { por, engradados, caixas, loja, casa, fechar() { for (const [nome, l] of listas) prontos.varios(nome, l); listas.clear(); } };
}
