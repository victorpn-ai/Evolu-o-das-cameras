// Refaz as fotos da tela de carregamento (jogo/carga/*.webp) a partir do próprio jogo.
// Uso, na raiz do repositório: python3 -m http.server 8123 &  e depois  node ferramentas/fotos-da-carga.js
// Precisa do Playwright com Chromium.
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const PASTA = path.join(__dirname, "../jogo/carga/"), W = 960, H = 640;

(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const p = await b.newPage({ viewport: { width: W, height: H } });
  p.on("pageerror", e => console.log("erro:", e.message));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 1; }); // desenha só quando pedimos
  await p.goto("http://localhost:8123/jogo/?semente=123");
  await p.waitForFunction(() => window.loja, null, { polling: 300, timeout: 60000 });
  await p.evaluate(() => loja.aquecer());
  const foto = async (nome, de, para, exposicao = 1) => {
    const url = await p.evaluate(([de, para, exposicao]) => {
      const l = loja, c = l.casa(), cam = c ? c.camera : l.camera, r = l.renderer;
      cam.position.set(...de); cam.lookAt(...para); r.setPixelRatio(1); r.toneMappingExposure = exposicao; r.shadowMap.needsUpdate = true;
      if (c) r.render(c.cena, cam); else l.lotes.atualizar(cam, true), l.escada.desenhar(cam);
      const url = r.domElement.toDataURL("image/webp", .8); r.toneMappingExposure = 1; return url;
    }, [de, para, exposicao]);
    fs.writeFileSync(PASTA + nome + ".webp", Buffer.from(url.split(",")[1], "base64")); console.log(nome);
  };
  await foto("loja", [.05, 1.6, -.4], [0, 1.3, -5]);
  const y = await p.evaluate(() => loja.escada.chao(6.3));
  await foto("rua", [.08, 1.6 + y, 6.3], [.0, 1.75 + y, 0]);
  await p.evaluate(async () => { loja.irParaCasa(); await loja.aquecer(); });
  await foto("casa", [2.3, 1.6, 2.7], [-.9, 1.0, .5]);
  await foto("cama", [-.15, 1.55, 1.15], [-1.95, .3, 2.85], .4); // luz baixa: hora de dormir
  await p.evaluate(async () => { loja.voltarDaCasa(); await loja.aquecer(); loja.viajarParaTecnica(); });
  await p.waitForFunction(() => loja.casa()?.tecnica && !document.getElementById("carga").classList.contains("ver"), null, { polling: 200, timeout: 60000 });
  await foto("tecnica", [.95, 1.6, -.5], [0, 1.25, -3]);
  await b.close();
})();
