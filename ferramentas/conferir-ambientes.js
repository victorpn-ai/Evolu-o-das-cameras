// Confere no jogo de verdade a música e os sons de cada lugar: o que toca, o volume que sai e se algum arquivo falhou.
// Uso, na raiz do repositório: python3 -m http.server 8123 &  e depois  node ferramentas/conferir-ambientes.js
// Precisa do Playwright com Chromium.
const { chromium } = require("playwright");

(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const p = await b.newPage({ viewport: { width: 640, height: 400 } }), falhas = [];
  p.on("pageerror", e => falhas.push("erro: " + e.message));
  p.on("console", m => { if (/som não carregou/.test(m.text())) falhas.push(m.text()); });
  p.on("response", r => { if (r.status() >= 400 && /\.mp3/.test(r.url())) falhas.push(r.status() + " " + r.url()); });
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 1; // sem desenhar: só a lógica de cada quadro, chamada aqui embaixo
    window.saidas = []; const ligar = AudioNode.prototype.connect; // um medidor em cada saída: a música e o resto
    AudioNode.prototype.connect = function (alvo, ...r) {
      if (alvo === this.context.destination) { const m = this.context.createAnalyser(); m.fftSize = 32768; ligar.call(this, m); saidas.push(m); }
      return ligar.call(this, alvo, ...r);
    };
    window.medir = async (s) => { const som = saidas.map(() => 0), pico = saidas.map(() => 0); let n = 0;
      for (const fim = performance.now() + s * 1000; performance.now() < fim; n++) { await new Promise(ok => setTimeout(ok, 700)); saidas.forEach((m, i) => { const x = new Float32Array(m.fftSize); m.getFloatTimeDomainData(x); som[i] += x.reduce((a, v) => a + v * v, 0) / x.length; pico[i] = Math.max(pico[i], ...x.filter((_, k) => k % 4 === 0).map(Math.abs)); }); }
      return som.map((v, i) => `${(10 * Math.log10(v / n + 1e-12)).toFixed(0)} dB (pico ${pico[i].toFixed(2)})`); };
  });
  await p.goto("http://localhost:8123/jogo/?semente=123");
  await p.waitForFunction(() => window.loja && window.sonsDoLugar, null, { polling: 300, timeout: 60000 });
  await p.evaluate(() => { loja.renderer.render = () => {}; setInterval(() => loja.frame(), 33); });
  await p.mouse.click(5, 200); await p.keyboard.press("Shift");
  const ver = async (nome, faz, dados) => {
    await p.evaluate(faz, dados); await p.waitForTimeout(3200);
    const e = await p.evaluate(async () => ({ ...sonsDoLugar.estado(), db: await medir(3) }));
    console.log(`${nome.padEnd(26)} ${e.lugar} · ${e.musica.nome} ${e.musica.corte}Hz ×${e.musica.vol.toFixed(2)} · ${e.fundos.map(([n, v, ok]) => n + " " + v.toFixed(2) + (ok ? "" : " (SEM SOM)")).join(", ")} · saídas ${e.db.join(" | ")}`);
    if (e.fundos.some(f => !f[2])) falhas.push(nome + ": fundo sem som");
  };
  await ver("loja", () => loja.camera.position.set(.05, 1.6, -.55));
  await ver("meio da escada", () => loja.camera.position.set(.08, 2.9, 3));
  await ver("rua", () => loja.camera.position.set(.08, 4.4, 6.3));
  await ver("rua, andando", () => { let i = 0; window.anda = setInterval(() => { loja.camera.position.x = Math.sin(i++ / 20) * .8; }, 33); });
  // o aviso sonoro do semáforo tem de acompanhar o boneco verde da rua, num ciclo inteiro
  const sinal = await p.evaluate(async () => { clearInterval(anda); loja.camera.position.set(4, 4.4, 6.6); const erros = []; let abertos = 0; await new Promise(ok => setTimeout(ok, 1500));
    for (let i = 0; i < 70; i++) { loja.escada.andar(.5, loja.camera.position); await new Promise(ok => setTimeout(ok, 130)); const luz = loja.escada.sinal().aberto, som = !!sonsDoLugar.estado().aviso; abertos += luz; if (luz !== som) erros.push(`${i}: luz ${luz ? "verde" : "fechada"}, aviso ${som ? "tocando" : "calado"}`); }
    return { abertos, erros }; });
  console.log(`semáforo da rua            verde em ${sinal.abertos} de 70 amostras, ${sinal.erros.length} fora de hora`); if (sinal.erros.length || !sinal.abertos) falhas.push("semáforo: " + (sinal.erros.join("; ") || "nunca abriu"));
  await ver("casa", () => loja.irParaCasa());
  await ver("varanda", () => loja.casa().camera.position.set(-3.4, 1.6, 1.5));
  await ver("oficina", async () => { loja.voltarDaCasa(); loja.viajarParaTecnica(); for (let i = 0; i < 100 && !loja.casa(); i++) await new Promise(r => setTimeout(r, 100)); });
  const passear = (d) => dispatchEvent(new CustomEvent("som:lugar", { detail: d }));
  for (const d of [
    { lugar: "parque", hora: "manha", tempo: "sol", evento: "sakura", estacao: 0 }, { lugar: "parque", hora: "noite", tempo: "sol", acontecimento: "vagalumes", estacao: 1 },
    { lugar: "santuario", hora: "tarde", tempo: "sol", acontecimento: "noiva", estacao: 2 }, { lugar: "santuario", hora: "noite", tempo: "sol", evento: "tori", estacao: 2 },
    { lugar: "shibuya", hora: "tarde", tempo: "chuva", acontecimento: "musico", estacao: 1 }, { lugar: "rio", hora: "noite", tempo: "sol", evento: "fogos", estacao: 1 },
    { lugar: "mar", hora: "manha", tempo: "neve", estacao: 3 }, { lugar: "outro", hora: "manha", tempo: "sol" }]) await ver(`${d.lugar} ${d.hora} ${d.evento || d.acontecimento || d.tempo}`, passear, d);
  await ver("efeitos no mar", (d) => { dispatchEvent(new CustomEvent("som:lugar", { detail: d })); for (const nome of ["trem", "fogo", "correio"]) dispatchEvent(new CustomEvent("som:efeito", { detail: { nome } })); dispatchEvent(new CustomEvent("som:efeito", { detail: { nome: "cancela", ligado: true } })); }, { lugar: "mar", hora: "tarde", tempo: "sol", acontecimento: "tremantigo", estacao: 1 });
  await ver("volta à loja", () => { dispatchEvent(new CustomEvent("som:lugar", { detail: { lugar: null } })); loja.voltarDaCasa(); loja.camera.position.set(.05, 1.6, -.55); });
  await ver("tudo desligado", () => { document.getElementById("sons").click(); document.querySelector("#musica button").click(); });
  console.log(falhas.length ? falhas.join("\n") : "nenhuma falha"); await b.close(); process.exitCode = falhas.length ? 1 : 0;
})();
