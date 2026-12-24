// Fotografa um lugar do jogo como o jogador o vê, para a revisão com jogo/CHECKLIST-NIVEIS.md.
// Escolhe sozinho a chegada e os pontos mais afastados aonde dá para andar, e em cada um olha para os quatro lados, na altura dos olhos.
// Sai uma folha por lugar (uma linha por ponto), e o terminal mostra a posição e os triângulos de cada vista.
// Uso: node ferramentas/rever-nivel.js <pasta de saída> [lugar[:hora[:dia]] ...] [--pontos=5] [--em=x,z,x,z]   (precisa do Playwright)
// Ex.: node ferramentas/rever-nivel.js /tmp/revisao shibuya:manha mar:tarde templo
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const RAIZ = path.join(__dirname, ".."), TIPO = { ".js": "text/javascript", ".json": "application/json", ".webp": "image/webp", ".wasm": "application/wasm" };
const op = (n, v) => (process.argv.find(a => a.startsWith(`--${n}=`)) || `=${v}`).split("=")[1];
const [saida, ...pedidos] = process.argv.slice(2).filter(a => !a.startsWith("--")), PONTOS = +op("pontos", 5), EM = op("em", "") ? op("em", "").split(",").map(Number) : null;
if (!saida) { console.log("Diga a pasta de saída. Ex.: node ferramentas/rever-nivel.js /tmp/revisao shibuya"); process.exit(1); }
const W = 480, H = 300;

(async () => {
  fs.mkdirSync(saida, { recursive: true });
  const srv = http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split("?")[0]);
    if (u === "/jogo/v.html") { r.setHeader("content-type", "text/html"); return r.end('<meta charset="utf-8"><script type="importmap">{"imports":{"three":"/jogo/vendor/three.module.min.js"}}</script><body>'); }
    const f = path.join(RAIZ, u); if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    r.setHeader("content-type", TIPO[path.extname(f)] || "application/octet-stream"); fs.createReadStream(f).pipe(r);
  });
  await new Promise(ok => srv.listen(0, "127.0.0.1", ok));
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  let ruim = 0;
  await Promise.all((pedidos.length ? pedidos : ["parque", "santuario", "shibuya", "rio", "mar", "templo"]).map(async pedido => {
    const [lugar, hora = "tarde", dia = 21] = pedido.split(":"), p = await b.newPage({ viewport: { width: W, height: H } });
    p.on("pageerror", e => { ruim++; console.log(`${lugar}: erro: ${e.message}`); });
    try {
      await p.goto(`http://127.0.0.1:${srv.address().port}/jogo/v.html`);
      const r = await p.evaluate(async ({ lugar, hora, dia, W, H, PONTOS, EM }) => {
        const T = await import("three"), C = await import("./passeios/calendario.js"), m = await import(`./passeios/${lugar}.js`);
        const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }), cena = new T.Scene(), cam = new T.PerspectiveCamera(66, W / H, .06, 2500);
        R.setSize(W, H); R.toneMapping = T.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false; // como em jogo.js
        const L = m.montar({ cena, renderer: R, sit: C.situacao(+dia, lugar, hora) }); await L.pronto; L.posicionar(4);
        const { x: x0, z: z0, giro } = L.inicio, P = .25, visto = new Map([["0,0", [x0, z0]]]), fila = [[0, 0]];
        for (let k = 0; k < fila.length && k < 60000; k++) for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const i = fila[k][0] + a, j = fila[k][1] + c, n = `${i},${j}`, x = x0 + i * P, z = z0 + j * P;
          if (!visto.has(n) && L.livre(x, z)) { visto.set(n, [x, z]); fila.push([i, j]); }
        }
        const todos = [...visto.values()], pts = EM ? [] : [[x0, z0]];
        if (EM) for (let i = 0; i < EM.length; i += 2) pts.push([EM[i], EM[i + 1]]);
        else while (pts.length < PONTOS && pts.length < todos.length) { // sempre o ponto mais longe dos que já estão
          let bom = null, d = -1; for (const q of todos) { const e = Math.min(...pts.map(o => Math.hypot(o[0] - q[0], o[1] - q[1]))); if (e > d) { d = e; bom = q; } } pts.push(bom);
        }
        const folha = document.createElement("canvas"), g = folha.getContext("2d"), notas = []; folha.width = W * 4; folha.height = H * pts.length;
        pts.forEach(([x, z], i) => { for (let k = 0; k < 4; k++) {
          cam.position.set(x, (L.chao ? L.chao(x, z) : 0) + 1.6, z); cam.rotation.set(0, giro + k * Math.PI / 2, 0, "YXZ"); cam.updateMatrixWorld();
          for (const e of L.espelhos || []) e.refletir(R, cam);
          if (!i && !k) { R.shadowMap.needsUpdate = true; R.render(cena, cam); } // as sombras ficam fora da conta
          R.info.autoReset = false; R.info.reset(); R.render(cena, cam);
          const n = `${i + 1}${"abcd"[k]}`, tri = R.info.render.triangles, ch = R.info.render.calls; g.drawImage(R.domElement, k * W, i * H, W, H);
          g.fillStyle = "#000b"; g.fillRect(k * W, i * H, 40, 22); g.fillStyle = "#fff"; g.font = "bold 16px sans-serif"; g.fillText(n, k * W + 7, i * H + 16);
          notas.push(`${n} (${x.toFixed(1)}, ${z.toFixed(1)}) ${(tri / 1e6).toFixed(2)} mi tri, ${ch} chamadas`);
        } });
        return { notas, area: Math.round(todos.length * P * P), img: folha.toDataURL("image/jpeg", .88).split(",")[1] };
      }, { lugar, hora, dia, W, H, PONTOS, EM });
      const f = path.join(saida, `${lugar}-${hora}.jpg`); fs.writeFileSync(f, Buffer.from(r.img, "base64"));
      console.log(`${lugar} (${hora}): ${r.area} m² para andar, folha em ${f}\n  ${r.notas.join("\n  ")}`);
    } catch (e) { ruim++; console.log(`${lugar}: ${e.message}`); }
    await p.close();
  }));
  await b.close(); srv.close(); process.exit(ruim ? 1 : 0);
})();
