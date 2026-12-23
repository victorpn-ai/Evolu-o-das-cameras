// Os minijogos de mão da bancada (oficina.js) e do laboratório de filme (revelacao.js).
//
//   mira:        parar o ponteiro dentro da faixa.
//   firmeza:     segurar e soltar para manter a pressão na faixa, que se mexe.
//   ordem:       ver as peças acenderem e repetir a ordem.
//   sintonia:    juntar as duas metades da imagem, como no telêmetro, e segurar ali.
//   temperatura: a mesma coisa com água quente e fria, que demora a responder.
//   frascos:     decorar os rótulos antes de a luz apagar e despejar na ordem certa.
//
// Cada um tem a regra pura (REGRAS: andar(dt), entrada e resultado), que roda sem tela, e o desenho (TELAS).
// Resultado: "otimo", "bom" ou "erro". A dificuldade vai de 1 a 3,5, e o nível de prática (0 a 3) dá folga.
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const cur = (d, a, b, c) => d <= 2 ? a + (b - a) * (d - 1) : b + (c - b) * (d - 2); // valor para dificuldade 1, 2 e 3

export const REGRAS = {
  mira(dif, nivel, r = Math.random) {
    const larg = Math.max(.07, cur(dif, .21, .175, .145) + nivel * .02), volta = cur(dif, 2.1, 1.8, 1.5), ini = .05 + r() * (.9 - larg);
    let t = r() * volta;
    const g = { larg, ini, fim: null, get p() { const f = t / volta % 1; return f < .5 ? f * 2 : 2 - f * 2; },
      andar(dt) { if (!g.fim) t += dt; },
      apertar() { if (g.fim) return; const d = Math.abs(g.p - ini - larg / 2) / (larg / 2); g.fim = d > 1 ? "erro" : d < .45 ? "otimo" : "bom"; } };
    return g;
  },
  firmeza(dif, nivel, r = Math.random) {
    const larg = cur(dif, .36, .315, .275) + nivel * .02, dura = 5, vel = cur(dif, .75, 1.05, 1.35), fase = r() * 6, CARENCIA = 1;
    let v = 0, t = 0, dentro = 0;
    const g = { larg, p: .1, segura: false, fim: null, dentro: false,
      get centro() { return .48 + .16 * Math.sin(t * vel + fase) + .05 * Math.sin(t * vel * 2.3); }, get feito() { return Math.max(0, t - CARENCIA) / dura; }, get parte() { return t > CARENCIA ? dentro / (t - CARENCIA) : 1; },
      andar(dt) {
        if (g.fim) return; t += dt;
        v = (v + (g.segura ? 1.7 : -1.6) * dt) * Math.exp(-2.8 * dt); g.p += v * dt; if (g.p < 0) { g.p = 0; v = 0; }
        g.dentro = Math.abs(g.p - g.centro) <= larg / 2; if (t > CARENCIA && g.dentro) dentro += dt;
        if (g.p >= 1) { g.p = 1; g.fim = "erro"; g.porque = "Força demais: a ferramenta escapou."; return; }
        if (t >= dura + CARENCIA) g.fim = g.parte >= .85 ? "otimo" : g.parte >= .6 ? "bom" : "erro";
      } };
    return g;
  },
  ordem(dif, nivel, r = Math.random) {
    const n = Math.round(cur(dif, 4, 5, 6)), ordem = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [ordem[i], ordem[j]] = [ordem[j], ordem[i]]; }
    const cada = cur(dif, .62, .52, .45) + nivel * .05; let t = -.4;
    const g = { n, ordem, feitas: 0, fim: null, errada: null, get acesa() { const k = t / cada; return k >= 0 && k < n && k % 1 < .8 ? ordem[k | 0] : null; }, get vendo() { return t < n * cada; },
      andar(dt) { if (g.fim) return; t += dt; if (t > n * cada + 12) { g.fim = "erro"; g.porque = "Demorou, e você perdeu a conta."; } },
      escolher(i) {
        if (g.fim || g.vendo || i < 0 || i >= n || ordem.indexOf(i) < g.feitas) return;
        if (ordem[g.feitas] !== i) { g.fim = "erro"; g.errada = i; g.porque = "Fora de ordem."; return; }
        if (++g.feitas === n) g.fim = t - n * cada < n * .85 ? "otimo" : "bom";
      } };
    return g;
  },
  // resposta: quanto o que você pediu demora a chegar (0 = na hora)
  sintonia(dif, nivel, r = Math.random, resposta = .12) {
    const folga = cur(dif, .075, .058, .046) + nivel * .006, precisa = cur(dif, 1.8, 2.3, 2.7), total = 9, f1 = r() * 6, f2 = r() * 6, treme = cur(dif, .18, .31, .45);
    let v = 0, t = 0;
    const g = { x: (r() < .5 ? -1 : 1) * (.6 + r() * .3), lado: 0, folga, junto: 0, fim: null, get resta() { return 1 - t / total; }, get parte() { return Math.min(1, g.junto / precisa); }, get certo() { return Math.abs(g.x) <= folga; },
      andar(dt) {
        if (g.fim) return; t += dt; v += (g.lado * .62 - v) * Math.min(1, dt / resposta);
        g.x = lim(g.x + (v + treme * (.6 * Math.sin(t * 1.3 + f1) + .4 * Math.sin(t * 2.9 + f2))) * dt, -1, 1);
        if (g.certo) g.junto += dt;
        if (g.junto >= precisa) g.fim = t < total * .62 ? "otimo" : "bom"; else if (t >= total) { g.fim = "erro"; g.porque = "O tempo acabou antes de acertar."; }
      } };
    return g;
  },
  temperatura: (dif, nivel, r = Math.random) => REGRAS.sintonia(dif, nivel, r, .45),
  // n frascos: os da receita, na ordem, e os que sobram. ordem[i] = lugar na mesa do i-ésimo da receita.
  frascos(dif, nivel, r = Math.random, receita = 3) {
    const n = dif > 2 ? 5 : 4, lugar = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [lugar[i], lugar[j]] = [lugar[j], lugar[i]]; }
    const ver = cur(dif, 3, 2.6, 2.2) + nivel * .3, TROCA = 1.1; let t = 0;
    // depois que a luz apaga, dois frascos trocam de lugar à vista: dá para seguir só pelo vulto
    const a = r() * n | 0, b = (a + 1 + (r() * (n - 1) | 0)) % n, antes = lugar.slice(), depois = lugar.map(l => l === a ? b : l === b ? a : l);
    const g = { n, receita, a, b, feitas: 0, fim: null, errada: null, get luz() { return t < ver; }, get troca() { return lim((t - ver - .3) / TROCA, 0, 1); }, get vendo() { return t < ver + .3 + TROCA; }, get lugar() { return g.vendo ? antes : depois; },
      andar(dt) { if (g.fim) return; t += dt; if (t > ver + 16) { g.fim = "erro"; g.porque = "Demorou demais com o filme esperando."; } },
      escolher(i) { if (g.fim || g.vendo || i < 0 || i >= n || depois.indexOf(i) < g.feitas) return; if (depois[g.feitas] !== i) { g.fim = "erro"; g.errada = i; g.porque = "Frasco errado."; return; } if (++g.feitas === receita) g.fim = "otimo"; } };
    return g;
  },
};

// ---------- telas ----------
const COMO = {
  mira: ["Aperte <kbd>espaço</kbd> quando o ponteiro passar pela faixa clara. O miolo vale capricho.", "Agora"],
  firmeza: ["Segure <kbd>espaço</kbd> para fazer força e solte para aliviar. Fique na faixa verde e nunca encoste no vermelho.", "Segurar"],
  ordem: ["Olhe a ordem em que as peças acendem. Depois repita, clicando ou com os números.", ""],
  sintonia: ["Junte as duas metades com <kbd>←</kbd> <kbd>→</kbd> e segure ali até encher a barra.", ""],
  temperatura: ["Leve a água à temperatura com <kbd>←</kbd> fria e <kbd>→</kbd> quente. Ela demora a responder.", ""],
  frascos: ["Decore os rótulos. A luz apaga, dois frascos trocam de lugar, e você despeja na ordem com o clique ou os números.", ""],
};
const cena = (id) => `<g id="${id}"><rect x="-130" y="0" width="460" height="200" fill="#a9c3cf"/><path d="M-130 150 L-40 95 L10 125 L90 62 L165 122 L230 92 L330 150 V200 H-130Z" fill="#6d8894"/><path d="M58 200V92h84v108M46 92q54-10 108 0l-12-20q-42-8-84 0zM70 72V48h60v24M58 48q42-9 84 0l-14-18q-28-7-56 0zM100 28V6" fill="#8c2f22" stroke="#2a1a14" stroke-width="3"/><path d="M-130 172H330V200H-130Z" fill="#3f5a43"/></g>`;
const TELAS = {
  mira(raiz, g) {
    raiz.innerHTML = `<div class="mj-barra"><i class="alvo"><i></i></i><b></b></div>`;
    const [alvo, pt] = [raiz.querySelector(".alvo"), raiz.querySelector("b")]; alvo.style.left = g.ini * 100 + "%"; alvo.style.width = g.larg * 100 + "%";
    return () => { pt.style.left = g.p * 100 + "%"; };
  },
  firmeza(raiz, g) {
    raiz.innerHTML = `<div class="mj-barra mj-forca"><i class="alvo"></i><b></b></div><div class="mj-feito"><i></i></div>`;
    const alvo = raiz.querySelector(".alvo"), pt = raiz.querySelector("b"), feito = raiz.querySelector(".mj-feito i"), barra = raiz.firstChild;
    return () => { alvo.style.left = (g.centro - g.larg / 2) * 100 + "%"; alvo.style.width = g.larg * 100 + "%"; pt.style.left = g.p * 100 + "%"; feito.style.width = g.feito * 100 + "%"; feito.classList.toggle("ruim", g.parte < .6); barra.classList.toggle("fora", !g.dentro); };
  },
  ordem(raiz, g) {
    const pos = (i) => { const a = i / g.n * Math.PI * 2 - Math.PI / 2; return [130 + Math.cos(a) * 88, 130 + Math.sin(a) * 88]; };
    raiz.innerHTML = `<svg class="mj-anel" viewBox="0 0 260 260" role="group" aria-label="Peças para soltar na ordem"><circle cx="130" cy="130" r="122" fill="#22201d" stroke="#57504a" stroke-width="3"/><circle cx="130" cy="130" r="112" fill="none" stroke="#3a352f" stroke-width="2"/><circle cx="130" cy="130" r="56" fill="#0d1519" stroke="#6a625a" stroke-width="5"/><circle cx="130" cy="130" r="42" fill="#16303a"/><ellipse cx="116" cy="112" rx="17" ry="10" fill="#7fb4c4" opacity=".45" transform="rotate(-35 116 112)"/>${[...Array(g.n).keys()].map(i => { const [x, y] = pos(i); return `<g class="parafuso" data-i="${i}" role="button" aria-label="Parafuso ${i + 1}"><circle cx="${x}" cy="${y}" r="21"/><path d="M${x - 8} ${y}H${x + 8}M${x} ${y - 8}V${y + 8}" transform="rotate(${i * 37} ${x} ${y})"/><text x="${130 + (x - 130) * .62}" y="${135 + (y - 130) * .62}">${i + 1}</text></g>`; }).join("")}</svg>`;
    const ps = [...raiz.querySelectorAll(".parafuso")]; ps.forEach((p, i) => p.addEventListener("pointerdown", e => { e.preventDefault(); g.escolher(i); }));
    return () => ps.forEach((p, i) => p.setAttribute("class", "parafuso" + (g.acesa === i ? " acesa" : g.ordem.indexOf(i) < g.feitas ? " feita" : g.errada === i ? " errada" : "") + (g.vendo ? "" : " pode")));
  },
  sintonia(raiz, g) {
    raiz.innerHTML = `<svg class="mj-visor" viewBox="0 0 200 200" role="img" aria-label="Imagem partida ao meio"><defs>${cena("mj-cena")}<clipPath id="mj-c"><circle cx="100" cy="100" r="92"/></clipPath><clipPath id="mj-cima"><path d="M0 0H200V100H0Z"/></clipPath><clipPath id="mj-baixo"><path d="M0 100H200V200H0Z"/></clipPath></defs><g clip-path="url(#mj-c)"><g clip-path="url(#mj-cima)"><use href="#mj-cena" class="cima"/></g><g clip-path="url(#mj-baixo)"><use href="#mj-cena" class="baixo"/></g><path d="M0 100H200" stroke="#111" stroke-width="1"/></g><circle cx="100" cy="100" r="93" class="aro"/></svg><div class="mj-feito"><i></i></div>`;
    const cima = raiz.querySelector(".cima"), baixo = raiz.querySelector(".baixo"), aro = raiz.querySelector(".aro"), feito = raiz.querySelector(".mj-feito i");
    return () => { cima.setAttribute("x", g.x * 48); baixo.setAttribute("x", -g.x * 48); aro.classList.toggle("certo", g.certo); feito.style.width = g.parte * 100 + "%"; };
  },
  temperatura(raiz, g, op) {
    const alvo = op.graus || 20, gr = (x) => alvo + x * 12;
    raiz.innerHTML = `<div class="mj-termo"><svg viewBox="0 0 320 90" role="img" aria-label="Termômetro"><rect x="20" y="30" width="280" height="22" rx="11" class="tubo"/><rect x="${160 - g.folga * 140}" y="26" width="${g.folga * 280}" height="30" class="alvo"/><rect x="20" y="35" height="12" rx="6" class="liquido"/>${[-10, -5, 0, 5, 10].map(d => `<path d="M${160 + d / 12 * 140} 56v8"/><text x="${160 + d / 12 * 140}" y="80">${alvo + d}°</text>`).join("")}</svg><output></output></div><div class="mj-feito"><i></i></div>`;
    const liq = raiz.querySelector(".liquido"), o = raiz.querySelector("output"), feito = raiz.querySelector(".mj-feito i");
    return () => { liq.setAttribute("width", Math.max(6, 140 + g.x * 140)); liq.classList.toggle("certo", g.certo); o.textContent = gr(g.x).toFixed(1).replace(".", ",") + " °C"; feito.style.width = g.parte * 100 + "%"; };
  },
  frascos(raiz, g, op) {
    const nomes = [...op.receita, ...op.sobras].slice(0, g.n);
    raiz.innerHTML = `<div class="mj-mesa" style="--n:${g.n}">${nomes.map((nome) => `<button type="button" class="mj-frasco"><i></i><b>${nome}</b><span></span></button>`).join("")}</div>`;
    const fs = [...raiz.querySelectorAll(".mj-frasco")], mesa = raiz.firstChild;
    fs.forEach((f, i) => f.addEventListener("pointerdown", e => { e.preventDefault(); g.escolher(g.lugar[i]); }));
    return () => {
      mesa.classList.toggle("apagada", !g.luz && !g.fim); mesa.classList.toggle("pode", !g.vendo);
      fs.forEach((f, i) => {
        let x = g.lugar[i], y = 0; const k = g.troca, s = k * k * (3 - 2 * k);
        if (g.vendo && k > 0 && (x === g.a || x === g.b)) { const [de, para] = x === g.a ? [g.a, g.b] : [g.b, g.a]; y = Math.sin(s * Math.PI) * (x === g.a ? -1 : 1) * 26; x = de + (para - de) * s; }
        f.style.transform = `translate(${x * 100}%, ${y}px)`; f.lastChild.textContent = Math.round(x) + 1;
        f.classList.toggle("feita", i < g.feitas); f.classList.toggle("errada", g.errada !== null && g.lugar[i] === g.errada);
      });
    };
  },
};

// Joga um minijogo dentro de raiz. Espera o jogador apertar "Pronto", joga e devolve { fim: Promise<{ r, porque }>, cancelar() }.
// op: { tipo, dif, nivel, graus?, receita?, sobras? }. Enquanto joga, as teclas dele não chegam ao resto do jogo (menos o Esc).
export function jogar(raiz, op) {
  const { tipo } = op, [como, rotulo] = COMO[tipo], g = REGRAS[tipo](op.dif, op.nivel || 0);
  raiz.innerHTML = `<p class="mj-como">${como}</p><div class="mj-area"></div><div class="mj-botoes"></div>`;
  const area = raiz.querySelector(".mj-area"), botoes = raiz.querySelector(".mj-botoes"), desenha = TELAS[tipo](area, g, op); area.classList.add("espera"); desenha();
  let rodando = false, ultimo = 0, vivo = true, acabou; const fim = new Promise(ok => { acabou = ok; });
  const botao = (txt, classe = "bn-agora") => { const b = document.createElement("button"); b.type = "button"; b.className = classe; b.textContent = txt; botoes.append(b); return b; };
  const lados = new Set(), lado = () => { g.lado = (lados.has(1) ? 1 : 0) - (lados.has(-1) ? 1 : 0); };
  const pressionar = (b, on, off) => { b.addEventListener("pointerdown", e => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); on(); }); for (const k of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(k, off); };
  function comecar() {
    if (rodando || !vivo) return; rodando = true; area.classList.remove("espera"); botoes.replaceChildren();
    if (tipo === "mira") botao(rotulo).addEventListener("pointerdown", e => { e.preventDefault(); g.apertar(); });
    else if (tipo === "firmeza") pressionar(botao(rotulo), () => { g.segura = true; }, () => { g.segura = false; });
    else if (tipo === "sintonia" || tipo === "temperatura") for (const [d, t] of tipo === "sintonia" ? [[-1, "◀"], [1, "▶"]] : [[-1, "◀ Fria"], [1, "Quente ▶"]]) pressionar(botao(t), () => { lados.add(d); lado(); }, () => { lados.delete(d); lado(); });
    ultimo = performance.now(); requestAnimationFrame(quadro);
  }
  function quadro() {
    if (!vivo) return;
    const agora = performance.now(); let dt = Math.min(.1, (agora - ultimo) / 1000); ultimo = agora; // aba escondida não anda o relógio
    for (; dt > 0; dt -= 1 / 120) g.andar(Math.min(dt, 1 / 120));
    desenha(); if (g.fim) { terminar(); return; } requestAnimationFrame(quadro);
  }
  function terminar() { soltarTudo(); vivo = false; area.classList.add(g.fim === "erro" ? "errou" : "acertou"); for (const b of botoes.children) b.disabled = true; acabou({ r: g.fim, porque: g.porque || "" }); }
  const DIR = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 };
  function desce(e) {
    const num = /^(?:Digit|Numpad)([1-9])$/.exec(e.code), espaco = e.code === "Space" || e.code === "Enter";
    if (!(espaco || num || DIR[e.code]) || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return;
    if (!rodando) { if (espaco) comecar(); return; }
    if (espaco && tipo === "mira") g.apertar(); else if (espaco && tipo === "firmeza") g.segura = true;
    else if (num && g.escolher) g.escolher(num[1] - 1); else if (DIR[e.code] && "lado" in g) { lados.add(DIR[e.code]); lado(); }
  }
  function sobe(e) { if (e.code === "Space" || e.code === "Enter") g.segura = false; if (DIR[e.code]) { lados.delete(DIR[e.code]); lado(); } }
  const perdeu = () => { g.segura = false; lados.clear(); lado(); };
  function soltarTudo() { removeEventListener("keydown", desce, true); removeEventListener("keyup", sobe, true); removeEventListener("blur", perdeu); }
  addEventListener("keydown", desce, true); addEventListener("keyup", sobe, true); addEventListener("blur", perdeu);
  document.activeElement?.blur?.(); // o espaço não pode clicar no botão que abriu o conserto
  botao("Pronto (espaço)").addEventListener("click", comecar);
  return { fim, comecar, regra: g, cancelar() { if (vivo) { vivo = false; soltarTudo(); } } };
}
