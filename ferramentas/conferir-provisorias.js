// Confere os modelos em código da loja (jogo/provisorias.js): o desenho precisa caber nas caixas simples que
// a loja usa para medir o espaço. Mostra também quantos triângulos cada um tem. Pede o Playwright com Chromium.
// Uso, na raiz do repositório: python3 -m http.server 8123 &  e depois  node ferramentas/conferir-provisorias.js [foto.png]
// Com um nome de arquivo, salva uma folha com todos os modelos (frente em cima, costas embaixo).
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const p = await b.newPage({ viewport: { width: 1800, height: 1150 } }); let erros = 0;
  p.on("pageerror", e => { console.log("erro:", e.message); erros++; }); p.on("console", m => m.type() === "error" && console.log(m.text().slice(0, 600)));
  await p.addInitScript(() => { window.requestAnimationFrame = f => { window.__quadro = f; return 1; }; });
  await p.goto("http://localhost:8123/jogo/?semente=123"); await p.waitForFunction(() => window.loja, null, { polling: 300, timeout: 90000 });
  const r = await p.evaluate(async () => {
    const { THREE, inst, ITENS, cena } = loja, { TIPOS, triangulos, malhaSolta, PECAS_VISUAIS } = await import("./provisorias.js"), pior = {}, ex = {};
    const por = new Map(); for (const [k, l] of Object.entries(inst)) for (const e of l) if (e.id >= 0) { if (!por.has(e.id)) por.set(e.id, []); por.get(e.id).push([k, e]); }
    const un = { corpo: [.5, .5, .5], topo: [.5, .5, .5], lente: [1, 1, .5] };
    for (const [id, ps] of por) {
      const v = ps.filter(x => x[0].startsWith("v_")), s = ps.filter(x => un[x[0]]); if (!v.length) continue;
      const inv = v[0][1].m.clone().invert(), caixa = new THREE.Box3();
      for (const [k, e] of s) caixa.union(new THREE.Box3(new THREE.Vector3(...un[k]).negate(), new THREE.Vector3(...un[k])).applyMatrix4(inv.clone().multiply(e.m)));
      const k = v[0][0], cam = v[0][1], g = PECAS_VISUAIS[k].geo.boundingBox, esc = new THREE.Vector3().setFromMatrixScale(cam.m);
      const f = Math.max(...["x", "y", "z"].flatMap(a => [(caixa.min[a] - g.min[a]) * esc[a], (g.max[a] - caixa.max[a]) * esc[a]])) * 1000;
      if (!(pior[k] >= f)) pior[k] = f; ex[k] ||= v.map(x => ({ k: x[0], e: x[1], m: inv.clone().multiply(x[1].m) }));
    }
    const fora = {}; for (const [k, l] of Object.entries(inst)) if (k.startsWith("v_")) fora[k] = l.length;
    const tri = {}; for (const k of TIPOS) tri[k] = triangulos(k);
    // folha com todos
    const f = new THREE.Scene(); f.background = new THREE.Color(0x8d8a84); f.environment = cena.environment; f.environmentIntensity = .9; const L = new THREE.DirectionalLight(0xffffff, 2.2); L.position.set(.5, 1, 1); f.add(L);
    const cs = TIPOS.filter(k => ex[k]), col = 7; cs.forEach((k, i) => { for (const lado of [0, 1]) { const g = new THREE.Group(); for (const { k: q, e, m } of ex[k]) g.add(malhaSolta(q, { ...e, suj: 0, vid: 0 }, m)); const s = new THREE.Vector3().setFromMatrixScale(ex[k][0].e.m); if (s.x < .9) g.scale.copy(s); // lente: volta ao tamanho dela
      g.position.set((i % col - 3) * .19, (1 - (i / col | 0)) * .36 + (lado ? -.12 : .04), 0); g.rotation.set(.25, lado ? Math.PI + .45 : -.45, 0, "XYZ"); f.add(g); } });
    const c = new THREE.PerspectiveCamera(20, innerWidth / innerHeight, .1, 20); c.position.set(0, .03, 3.15); loja.renderer.setPixelRatio(1); loja.renderer.render(f, c);
    return { pior, tri, fora, faltou: TIPOS.filter(k => !ex[k]), foto: loja.renderer.domElement.toDataURL("image/png") };
  });
  for (const [k, n] of Object.entries(r.tri)) { const f = r.pior[k]; console.log(`${k.padEnd(15)} ${n.map(x => String(x).padStart(5)).join(" / ")} triângulos (longe / meio / perto)  ${String(r.fora[k] || 0).padStart(5)} na loja  ${f === undefined ? "sem exemplo neste sorteio" : f > .5 ? `SOBRA ${f.toFixed(1)} mm` : "cabe"}`); if (f > .5) erros++; }
  if (process.argv[2]) require("fs").writeFileSync(process.argv[2], Buffer.from(r.foto.split(",")[1], "base64"));
  await b.close(); process.exit(erros ? 1 : 0);
})();
