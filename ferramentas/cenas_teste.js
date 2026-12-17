// Verifica que cada cena renderiza sem erro e cria uma folha de contato. Uso: NODE_PATH=$(npm root -g) node ferramentas/cenas_teste.js
const {chromium}=require('playwright'),path=require('path');const R=path.resolve(__dirname,'..');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1300,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
 await p.goto('file://'+R+'/ferramentas/cenas_demo.html');
 const r=await p.evaluate(()=>{const out=[];const sheet=document.createElement('canvas');sheet.width=1920;sheet.height=427*2+20;const sx=sheet.getContext('2d');let n=0;
  CENAS.lista.forEach(c=>{[[50,2.8],[24,11]].forEach(([F,N],j)=>{const cv=document.createElement('canvas');cv.width=640;cv.height=427;const t0=performance.now();
   const m=CENAS.render(cv,{cena:c.id,sensor:CENAS.sensor('Full frame'),focal:F,f:N,t:N*N/Math.pow(2,c.ev),iso:100,tremor:0,qualidade:'foto'});out.push([c.id,F,N,Math.round(performance.now()-t0),+m.expo.toFixed(1)]);
   sx.drawImage(cv,(n%3)*640,Math.floor(n/3)*437);n++})});
  window.__sheet=sheet.toDataURL('image/jpeg',.85);return out});
 console.log(JSON.stringify(r));console.log('erros:',er);
 const d=await p.evaluate(()=>window.__sheet);require('fs').writeFileSync('/tmp/cenas_folha.jpg',Buffer.from(d.split(',')[1],'base64'));await b.close()})();
