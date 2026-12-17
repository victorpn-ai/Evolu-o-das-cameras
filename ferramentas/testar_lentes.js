/* Confere as contas da aba Lentes com valores conhecidos e roda um teste rápido de abertura da aba.
   Uso (com o site gerado com a amostra, veja o README):  node ferramentas/testar_lentes.js [caminho/do/index.html]
   Precisa de Node e Playwright. Não altera nenhum arquivo. */
const {chromium}=require("playwright"),path=require("path");
const F=path.resolve(process.argv[2]||path.join(__dirname,"..","index.html"));
let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?"ok:     ":"FALHOU: ")+m)};
const perto=(a,b,t)=>Math.abs(a-b)<=t;
(async()=>{
 const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1280,height:800}}),erros=[];
 pg.on("pageerror",e=>erros.push(String(e)));
 await pg.route("**/*",r=>r.request().url().startsWith("file:")?r.continue():r.abort());
 await pg.goto("file://"+F+"#t=lens");await pg.waitForFunction(()=>window.LN&&document.querySelector("#ln-tabs"),null,{timeout:8000});
 const r=await pg.evaluate(()=>{const c=window.LN.calc,ff={w:36,h:24},ap={w:22.3,h:14.9};
  const f=c.fovOf(ff,50),d=c.dofOf(ap,50,1.8,3);
  return{h:f.h,v:f.v,d:f.d,crop:c.cropOf(ap),hyper:d.hyper,near:d.near,far:d.far,inf:c.dofOf(ap,50,1.8,80).inf,
   seg:c.safeShutter(80,0,false),seg3:c.safeShutter(80,3,false),pn:[c.parseNum("1,8"),c.parseNum("1.200,5"),c.parseNum("abc"),c.parseNum("")],cat:[window.LN.catsOf(50,50),window.LN.catsOf(24,70),window.LN.catsOf(150,600),window.LN.catsOf(8,8)],fmt:[c.fmtShutter(1/80),c.stdShutter(1/75)]}});
 ok(perto(r.h,39.6,.05)&&perto(r.v,27,.05)&&perto(r.d,46.8,.05),"50 mm no full frame: 39,6° / 27° / 46,8° ("+r.h.toFixed(2)+", "+r.v.toFixed(2)+", "+r.d.toFixed(2)+")");
 ok(perto(r.crop,1.6,.02),"fator de corte APS-C Canon ≈ 1,6 ("+r.crop.toFixed(3)+")");
 /* valores de referência calculados à parte, pelo círculo de desfoque: 50 mm f/1,8, foco a 3 m, APS-C Canon (c = diagonal/1500) */
 ok(perto(r.hyper,77.73,.05)&&perto(r.near,2.890,.005)&&perto(r.far,3.118,.005),"profundidade de campo: hiperfocal 77,73 m, de 2,89 m a 3,12 m ("+r.hyper.toFixed(2)+", "+r.near.toFixed(3)+", "+r.far.toFixed(3)+")");
 ok(r.inf===true,"foco além da hiperfocal: limite distante infinito");
 ok(perto(r.seg,1/80,1e-9)&&perto(r.seg3,8/80,1e-9),"velocidade segura: 80 mm equivalentes = 1/80 s; com 3 stops = 1/10 s");
 ok(r.pn[0]===1.8&&r.pn[1]===1200.5&&isNaN(r.pn[2])&&isNaN(r.pn[3]),"números em português: 1,8 / 1.200,5 / texto / vazio");
 ok(JSON.stringify(r.cat)==="[[2],[1,2],[3,4],[0]]","categorias de distância focal: "+JSON.stringify(r.cat));
 ok(r.fmt[0]==="1/80 s"&&r.fmt[1]==="1/80 s","formato de velocidades: "+r.fmt.join(" · "));
 const n=await pg.evaluate(()=>window.LN.count());
 ok(n>0?await pg.evaluate(()=>document.querySelectorAll("#ln-grid .ln-card").length)>0:true,"catálogo abre com "+n+" lentes");
 ok(erros.length===0,"sem erros na página"+(erros.length?": "+erros.join(" | "):""));
 await br.close();process.exit(bad?1:0)})();
