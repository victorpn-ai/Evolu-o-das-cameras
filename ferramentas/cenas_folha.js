// Folha de contato: as 5 cenas lado a lado com ajustes característicos. Uso: NODE_PATH=$(npm root -g) node ferramentas/cenas_folha.js [saida.jpg]
const {chromium}=require('playwright'),path=require('path');const R=path.resolve(__dirname,'..');
(async()=>{const b=await chromium.launch(),p=await b.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
 await p.goto('file://'+R+'/ferramentas/cenas_demo.html');
 const d=await p.evaluate(()=>{const S=[['paisagem',35,8,1/125,0,3],['urbana',24,8,1/125,0,9.5],['retrato',85,1.8,1/500,0,2.5],['movimento',60,5.6,1/60,.9,8,1.5],['noturna',24,2,2,0,24,0]];
  const sh=document.createElement('canvas');sh.width=1920;sh.height=874;const x=sh.getContext('2d'),out=[];
  S.forEach((a,i)=>{const c=CENAS.cena(a[0]),cv=document.createElement('canvas');cv.width=640;cv.height=427;const iso=Math.min(6400,100*a[2]*a[2]*Math.pow(2,0)/(a[3]*Math.pow(2,c.ev)));
   const t0=performance.now();const m=CENAS.render(cv,{cena:a[0],sensor:CENAS.sensor('Full frame'),focal:a[1],f:a[2],t:a[3],iso:iso,foco:a[5],pan:a[4],tempo:a[6]||0,tremor:a[0]=='noturna'?0:.5});
   out.push([a[0],Math.round(performance.now()-t0),+m.expo.toFixed(1),+m.alvo.desfoquePx.toFixed(1)]);x.drawImage(cv,(i%3)*640,Math.floor(i/3)*437)});
  window.__o=out;return sh.toDataURL('image/jpeg',.88)});
 require('fs').writeFileSync(process.argv[2]||'/tmp/cenas_folha5.jpg',Buffer.from(d.split(',')[1],'base64'));console.log(JSON.stringify(await p.evaluate(()=>window.__o)),er);await b.close()})();
