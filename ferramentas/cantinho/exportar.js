// Passa a forma do canto (feita em código) para o Blender: escreve luz/_canto-sem-luz.glb.
// Uso, na raiz do repositório: node ferramentas/cantinho/exportar.js  (precisa do playwright e do three instalado em B3, padrão /tmp/b3)
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const RAIZ = path.resolve(__dirname, "../.."), B3 = process.env.B3 || "/tmp/b3";
const PAGINA = `<script type="importmap">{"imports":{"three":"/jogo/vendor/three.module.min.js"}}</script><script type="module">
import * as THREE from "three"; import { GLTFExporter } from "/_exportador.js"; import { novoRenderizador, versao } from "/ferramentas/cantinho/versoes.js";
const s = await versao(2, novoRenderizador(document.createElement("canvas"))), saida = new THREE.Scene();
for (const o of [...s.children]) if (o.isGroup) saida.add(o);
// o Blender recebe só a forma, a cor média e o nome do material; as texturas ele abre de tex/
saida.traverse(o => { if (!o.isMesh) return; const m = o.material, n = new THREE.MeshStandardMaterial({ color: /foto/.test(m.name) ? 0x999999 : m.map ? 0xffffff : m.color, roughness: .6 }); n.name = m.name || "solto"; o.material = n; });
saida.traverse(o => { if (o.name === "movel") o.traverse(m => m.isMesh && m.material.color.set(0x333333)); });
const u = new Uint8Array(await new GLTFExporter().parseAsync(saida, { binary: true })); let t = ""; for (let i = 0; i < u.length; i += 32768) t += String.fromCharCode(...u.subarray(i, i + 32768)); window.glb = btoa(t);
</script>`;
const TIPO = { ".js": "text/javascript", ".json": "application/json", ".webp": "image/webp" };
(async () => {
  const s = http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split("?")[0]); if (u === "/") return r.setHeader("content-type", "text/html").end(PAGINA);
    const f = u === "/_exportador.js" ? path.join(B3, "node_modules/three/examples/jsm/exporters/GLTFExporter.js") : path.join(RAIZ, u);
    fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; return r.end(); } r.setHeader("content-type", TIPO[path.extname(f)] || "application/octet-stream"); r.end(d); });
  }).listen(0, "127.0.0.1", async () => {
    const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage(); p.on("pageerror", e => { console.error(e.message); process.exit(1); });
    await p.goto(`http://127.0.0.1:${s.address().port}/`); await p.waitForFunction("window.glb", null, { timeout: 90000 });
    const d = Buffer.from(await p.evaluate("glb"), "base64"); fs.writeFileSync(path.join(__dirname, "luz/_canto-sem-luz.glb"), d); console.log("ok", d.length >> 10, "KB"); await b.close(); s.close();
  });
})();
