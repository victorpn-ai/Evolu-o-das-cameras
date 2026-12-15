// Calcula os fatores de preço por tipo de câmera e mercado a partir de dados/ancoras.json.
// Uso:  NODE_PATH=$(npm root -g) node ferramentas/calibrar.js   (precisa do playwright e do index.html já montado)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const R=path.resolve(__dirname,'..');
(async()=>{
 const anc=JSON.parse(fs.readFileSync(R+'/dados/ancoras.json','utf8'));
 const cam=JSON.parse(fs.readFileSync(R+'/dados/cameras.json','utf8'));
 const base=JSON.parse(fs.readFileSync(R+'/dados/precos_base.json','utf8'));   // câmbio e premissas
 const b=await chromium.launch(),p=await (await b.newContext()).newPage();
 await p.goto('file://'+R+'/index.html');await p.waitForTimeout(800);
 const info=await p.evaluate(ids=>{const o={};ids.forEach(i=>{const c=B[i],r=prr(c);o[i]={seg:seg(c),mid:(r[0]+r[1])/2}});return o},[...new Set(anc.map(a=>a.id))]);
 const fx={us:1,br:base.cambio.BRL,jp:base.cambio.JPY};
 const logs={};   // seg|m -> [ln ratio]
 const global={br:[],jp:[],us:[]};
 anc.forEach(a=>{if(a.calibra===false)return;const i=info[a.id],ratio=((a.min+a.max)/2/fx[a.m])/i.mid;
  (logs[i.seg+'|'+a.m]=logs[i.seg+'|'+a.m]||[]).push(Math.log(ratio));global[a.m].push(Math.log(ratio))});
 const mean=x=>x.reduce((s,v)=>s+v,0)/x.length;
 // Tipos digitais e de filme têm mercados bem diferentes: cada grupo tem seu próprio fator-base, usado onde não há preço visto
 const DIG=['dslr1','dslr2','mir1','mir2','cd1','cd2'],grp=s=>DIG.includes(s)?'dig':'fil';
 const gl={dig:{br:[],jp:[],us:[]},fil:{br:[],jp:[],us:[]}};
 Object.entries(logs).forEach(([k,l])=>{const [s,m]=k.split('|');gl[grp(s)][m].push(...l)});
 const prior={};['dig','fil'].forEach(g=>{prior[g]={us:1,br:1,jp:1};['br','jp','us'].forEach(m=>{if(gl[g][m].length)prior[g][m]=Math.exp(mean(gl[g][m]))})});
 const segs=['mf','inst','cl','leica','tele','cf','slr','dslr1','dslr2','mir1','mir2','cd1','cd2'];
 const out={},K=1,rnd=v=>Math.round(v*100)/100;
 segs.forEach(s=>{out[s]={n:{}};['br','jp','us'].forEach(m=>{const l=logs[s+'|'+m]||[],n=l.length,pr=Math.log(prior[grp(s)][m]);
   out[s][m]=rnd(Math.exp((l.reduce((x,y)=>x+y,0)+K*pr)/(n+K)));out[s].n[m]=n})});
 // Ajustes manuais (dados/ajustes.json): só para tipos em que a média do grupo claramente não vale, sempre com o motivo escrito
 const aj=fs.existsSync(R+'/dados/ajustes.json')?JSON.parse(fs.readFileSync(R+'/dados/ajustes.json','utf8')):{};
 Object.entries(aj).forEach(([s,v])=>Object.entries(v).forEach(([m,x])=>{if(m!=='motivo'&&out[s]&&out[s].n[m]===0)out[s][m]=x}));
 const res={prior:{dig:{br:rnd(prior.dig.br),jp:rnd(prior.dig.jp),us:rnd(prior.dig.us)},fil:{br:rnd(prior.fil.br),jp:rnd(prior.fil.jp),us:rnd(prior.fil.us)}},fatores:out};
 fs.writeFileSync(R+'/dados/fatores.json',JSON.stringify(res,null,1));
 console.log(JSON.stringify(res.prior),Object.entries(out).map(([s,v])=>s+': br '+v.br+' jp '+v.jp+' us '+v.us+' (n '+v.n.br+'/'+v.n.jp+'/'+v.n.us+')').join('\n'));
 await b.close()})();
