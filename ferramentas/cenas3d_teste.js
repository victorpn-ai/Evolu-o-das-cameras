// Teste das cenas 3D. Uso: NODE_PATH=$(npm root -g) node ferramentas/cenas3d_teste.js [folha.jpg]
// Confere: ausência de pageerror, scrollWidth<=innerWidth (375/768/1440), arrastar o visor só gira a câmera (objetos do cenário imóveis),
// desempenho (foto 640x427, visor 480x320) e gera uma folha de contato (2 cenas x f/1.8 e f/11 + pôr do sol + foto com pan) e, em arquivo à parte (2º argumento, padrão /tmp/folha3d_mov.jpg), a folha da cena de movimento (1/1000, 1/60 parado, 1/60 pan, 1/15 pan).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const R=path.resolve(__dirname,'..');
const ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
let falhas=0;const ok=(c,m)=>{console.log((c?'ok   ':'FALHA ')+m);if(!c)falhas++};
(async()=>{const b=await chromium.launch({args:ARGS});const erros=[];
 const nova=async(w,h)=>{const pg=await b.newPage({viewport:{width:w,height:h}});pg.on('pageerror',e=>erros.push('pageerror: '+e.message));pg.on('console',m=>{if(m.type()==='error'&&!/ERR_TUNNEL|ERR_NAME|ERR_INTERNET|Failed to load resource/.test(m.text()))erros.push('console: '+m.text())});
  await pg.goto('file://'+R+'/index.html#t=jogo');await pg.waitForTimeout(900);return pg};
 /* 1) largura da página */
 for(const w of [375,768,1440]){const pg=await nova(w,900);const r=await pg.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,motor:(CENAS.cena('paisagem')||{}).motor}));ok(r.sw<=r.iw,'scrollWidth '+r.sw+' <= innerWidth '+r.iw+' ('+w+' px)');ok(r.motor==='3d','CENAS.cena("paisagem") usa o motor 3d');await pg.close()}
 /* 2) arrastar o visor no jogo: o cenário não se move, a câmera gira */
 const pg=await nova(1440,900);
 for(const cena of ['paisagem','retrato','urbana','noturna','movimento']){
  await pg.selectOption('#jg-cena',cena);await pg.waitForTimeout(700);
  const sig=()=>pg.evaluate(()=>{const E=CENAS3D._entradas();let s=0,n=0;for(const k in E){E[k].scene.traverse(o=>{let a=o,mv=false;while(a){if(a.userData&&a.userData.movel){mv=true;break}a=a.parent}if(mv)return;if(o.isLight||o.isMesh){o.updateMatrixWorld();const e=o.matrixWorld.elements;for(let i=0;i<16;i++)s+=e[i]*(i+1)*(1+n%7);n++}})}const c=CENAS3D._camera();return {s:+s.toFixed(5),n,cam:[c.position.x,c.position.y,c.position.z].map(v=>+v.toFixed(5)),rot:[c.rotation.x,c.rotation.y].map(v=>+v.toFixed(4))}});
  const img=()=>pg.evaluate(()=>{const cv=document.querySelector('#jg-cv'),x=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let h=0;for(let i=0;i<x.length;i+=97)h=(h*31+x[i])>>>0;return h});
  const a=await sig(),ia=await img(),box=await pg.locator('#jg-vf').boundingBox();
  await pg.mouse.move(box.x+box.width/2,box.y+box.height/2);await pg.mouse.down();for(let i=1;i<=8;i++)await pg.mouse.move(box.x+box.width/2-i*20,box.y+box.height/2+i*8);await pg.mouse.up();await pg.waitForTimeout(700);
  const c=await sig(),ic=await img();
  ok(a.s===c.s&&a.n===c.n,cena+': objetos do cenário imóveis ao arrastar o visor (assinatura '+a.s+' = '+c.s+', '+c.n+' objetos)');
  ok(JSON.stringify(a.cam)===JSON.stringify(c.cam),cena+': posição da câmera fixa '+JSON.stringify(c.cam));
  ok(JSON.stringify(a.rot)!==JSON.stringify(c.rot),cena+': a câmera girou (pitch,yaw '+JSON.stringify(a.rot)+' -> '+JSON.stringify(c.rot)+')');ok(ia!==ic,cena+': a imagem do visor mudou');
  await pg.focus('#jg-vf');await pg.keyboard.press('Space');await pg.waitForTimeout(900);}
 ok(erros.length===0,'sem pageerror/erros de console'+(erros.length?': '+erros.slice(0,4).join(' | '):''));
 /* 3) folha de contato + desempenho */
 const exemplo=fs.readFileSync(R+'/ferramentas/cenas3d_exemplo.js','utf8');await pg.evaluate(exemplo);
 const r=await pg.evaluate(()=>{const FF=CENAS.sensor('Full frame'),out=[],perf=[];
  const t_=(N,ev,iso)=>N*N*100/(iso*Math.pow(2,ev));
  const casos=[['paisagem','dia',35,1.8,15,3,'paisagem f/1.8'],['paisagem','dia',35,11,15,3,'paisagem f/11'],['paisagem','pordosol',50,5.6,11,3,'pôr do sol f/5,6'],
   ['retrato','',85,1.8,12,2.5,'retrato f/1.8 85 mm'],['retrato','',35,11,12,3,'retrato f/11 35 mm'],['urbana','',85,1.8,13,9.5,'urbana f/1.8 85 mm'],['urbana','',35,11,13,9.5,'urbana f/11 35 mm'],['noturna','',85,1.8,4,24,'noturna f/1.8 85 mm',1600],['noturna','',35,8,4,24,'noturna f/8 35 mm',1600],['exemplo','',85,16,14,8,'pan (cena exemplo)']];
  const sh=document.createElement('canvas');sh.width=1920;sh.height=Math.ceil(casos.length/3)*450;const x=sh.getContext('2d');x.fillStyle='#111';x.fillRect(0,0,1920,sh.height);x.font='20px sans-serif';
  casos.forEach((c,i)=>{const cv=document.createElement('canvas');cv.width=640;cv.height=427;const tg=CENAS.posicaoAlvo(c[0],c[0]==='exemplo'?3:0,c[1]||undefined);
   const o={cena:c[0],variante:c[1]||undefined,sensor:FF,focal:c[2],f:c[3],t:c[0]==='exemplo'?1/30:t_(c[3],c[4],c[7]||100),iso:c[7]||100,foco:c[5],tremor:0,qualidade:'foto',semente:11,tempo:c[0]==='exemplo'?3:0,pan:c[0]==='exemplo'?1:0,mira:{x:['exemplo','urbana','noturna'].includes(c[0])?tg.x:0,y:['exemplo','urbana','noturna'].includes(c[0])?tg.y:0}};
   if(c[0]==='exemplo')o.f=Math.sqrt(Math.pow(2,14)*o.t);
   CENAS.render(cv,o);const ts=[];let m;for(let k=0;k<3;k++){const t0=performance.now();m=CENAS.render(cv,o);ts.push(performance.now()-t0)}ts.sort((a,b)=>a-b);
   x.drawImage(cv,(i%3)*640,Math.floor(i/3)*450+23);x.fillStyle='#fff';x.fillText(c[6]+'  expo '+m.expo.toFixed(2)+'  '+Math.round(ts[1])+' ms  motor '+m.motor,(i%3)*640+8,Math.floor(i/3)*450+18);
   if(c[0]!=='exemplo'){const cv2=document.createElement('canvas');cv2.width=480;cv2.height=320;const o2=Object.assign({},o,{qualidade:'visor'});CENAS.render(cv2,o2);const t0=performance.now();for(let k=0;k<8;k++)CENAS.render(cv2,o2);perf.push([c[6],Math.round(ts[1]),+(8000/(performance.now()-t0)).toFixed(1)])}
   else perf.push([c[6],Math.round(ts[1]),'(8 subquadros)'])});
  return {img:sh.toDataURL('image/jpeg',.9),perf}});
 fs.writeFileSync(process.argv[2]||'/tmp/folha3d.jpg',Buffer.from(r.img.split(',')[1],'base64'));
 r.perf.forEach(p=>{console.log('  desempenho',p[0],'foto 640x427:',p[1],'ms; visor 480x320:',p[2],'fps')});
 ok(r.perf.filter(p=>typeof p[2]==='number').every(p=>p[1]<=250),'foto 640x427 <= 250 ms em todas as cenas');ok(r.perf.filter(p=>typeof p[2]==='number').every(p=>p[2]>=8),'visor >= 8 fps em todas as cenas');
 /* 4) cena de movimento: folha (1/1000, 1/60 parado, 1/60 com pan, 1/15 com pan) + desempenho (foto e visor) */
 const rm=await pg.evaluate(()=>{const FF=CENAS.sensor('Full frame'),perf=[],ev=14;
  const casos=[['1/1000 s',1/1000,50,0],['1/60 s parado',1/60,50,0],['1/60 s com pan',1/60,70,1],['1/15 s com pan',1/15,70,1]];
  const sh=document.createElement('canvas');sh.width=1280;sh.height=900;const x=sh.getContext('2d');x.fillStyle='#111';x.fillRect(0,0,1280,900);x.font='20px sans-serif';
  casos.forEach((c,i)=>{const cv=document.createElement('canvas');cv.width=640;cv.height=427;const tg=CENAS.posicaoAlvo('movimento',1.5),t=c[1];
   const o={cena:'movimento',sensor:FF,focal:c[2],f:Math.sqrt(Math.pow(2,ev)*t),t:t,iso:100,foco:8,tremor:0,qualidade:'foto',semente:11,tempo:1.5,pan:c[3],mira:{x:tg.x,y:tg.y}};
   CENAS.render(cv,o);const ts=[];let m;for(let k=0;k<3;k++){const t0=performance.now();m=CENAS.render(cv,o);ts.push(performance.now()-t0)}ts.sort((a,b)=>a-b);
   x.drawImage(cv,(i%2)*640,Math.floor(i/2)*450+23);x.fillStyle='#fff';x.fillText(c[0]+'  '+c[2]+' mm  expo '+m.expo.toFixed(2)+'  '+Math.round(ts[1])+' ms  '+m._ms.sub+' subquadros',(i%2)*640+8,Math.floor(i/2)*450+18);
   const cv2=document.createElement('canvas');cv2.width=480;cv2.height=320;const o2=Object.assign({},o,{qualidade:'visor'});CENAS.render(cv2,o2);const t0=performance.now();for(let k=0;k<8;k++)CENAS.render(cv2,o2);
   perf.push([c[0],Math.round(ts[1]),m._ms.sub,+(8000/(performance.now()-t0)).toFixed(1)])});
  /* alvoPos coerente: a posição medida no quadro bate com a projeção pedida (mira centralizada no alvo => pos ~ 0) */
  const tg2=CENAS.posicaoAlvo('movimento',1.3),cv3=document.createElement('canvas');cv3.width=320;cv3.height=213;const m3=CENAS.render(cv3,{cena:'movimento',sensor:FF,focal:50,f:8,t:1/500,iso:100,foco:8,qualidade:'visor',semente:3,tempo:1.3,mira:{x:tg2.x,y:tg2.y}});
  return {img:sh.toDataURL('image/jpeg',.9),perf,pos:m3.alvo.pos}});
 fs.writeFileSync(process.argv[3]||'/tmp/folha3d_mov.jpg',Buffer.from(rm.img.split(',')[1],'base64'));
 rm.perf.forEach(p=>{console.log('  movimento',p[0],'foto 640x427:',p[1],'ms ('+p[2]+' subquadros); visor 480x320:',p[3],'fps')});
 ok(rm.perf.every(p=>p[1]<=(p[2]>1?300:250)),'movimento: foto 640x427 <= 250 ms (<= 300 ms com subquadros)');ok(rm.perf.every(p=>p[3]>=8),'movimento: visor >= 8 fps');
 ok(Math.abs(rm.pos.x)<.02&&Math.abs(rm.pos.y)<.02,'movimento: alvoPos coerente com a mira (alvo no centro: '+rm.pos.x.toFixed(3)+', '+rm.pos.y.toFixed(3)+')');
 ok(erros.length===0,'sem erros após a folha');
 await b.close();console.log(falhas?('\n'+falhas+' falha(s)'):'\ntudo certo');process.exit(falhas?1:0)})();
