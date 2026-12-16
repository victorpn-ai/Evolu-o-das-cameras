/* ===== Busca ideal: filtros detalhados + nota ajustável ===== */
const fpsOf=c=>{const m=String(c.f).match(/(\d+(?:[.,]\d+)?)\s*fps/);return m?+m[1].replace(",","."):0};
const szIdx=c=>c.fm=="Médio formato"?.05:[.4,1,1,.35,.25,c.fm=="Full frame"?.55:.8,1,.6][c.l];
const tipoC=c=>c.l==7?"inst":[4,5,6].includes(c.l)?"dig":"film";
const fmgC=c=>c.fm=="Médio formato"?"mf":c.fm=="Full frame"?"ff":c.fm=="35mm"?"35":(c.fm=="APS-C"||c.fm=="APS-H")?"aps":c.fm=="Micro 4/3"?"m43":["Instantâneo","Outros filmes"].includes(c.fm)?"out":"peq";
const QTIPO=[["dig","Digital"],["film","Filme"],["inst","Instantânea"]];
const QFMT=[["mf","Médio formato"],["ff","Full frame"],["35","Filme 35mm"],["aps","APS-C ou APS-H"],["m43","Micro 4/3"],["peq","Sensor pequeno (1″ ou menos)"],["out","Instantâneo e outros filmes"]];
const QBUD=[[500,"Até R$ 500"],[1500,"Até R$ 1.500"],[3000,"Até R$ 3.000"],[6000,"Até R$ 6.000"],[12000,"Até R$ 12.000"],[1e9,"Sem limite"]];
const QW=[["eco","Preço baixo"],["img","Qualidade de imagem"],["port","Leve e compacta"],["vel","Velocidade e rajada"],["lente","Lentes e adaptadores"],["fac","Fácil de usar"],["video","Gravar vídeo"],["charme","Charme clássico"]];
const QUSE=[["viagem","Viagem",{port:3,img:2,eco:1,lente:1,fac:2,vel:.5}],["retrato","Retratos",{img:3,lente:2,eco:1,port:1}],["esporte","Esporte e vida selvagem",{vel:3,lente:2,img:2,port:.5}],["paisagem","Paisagem",{img:3,lente:1.5,eco:1}],["rua","Rua e dia a dia",{port:3,charme:1.5,fac:1.5,img:1.5}],["video","Vídeo",{video:3,img:2,vel:1,lente:1}],["aprender","Aprender fotografia",{fac:3,eco:2,lente:1,img:1}],["retro","Coleção e charme retrô",{charme:3,img:1,eco:1}]];
const QTR=[["E","Entrada"],["I","Intermediária"],["P","Profissional"]];
const IMPF=1.7;   // imposto e frete de importação (estimativa) sobre o preço no exterior
const Q={mk:"br",imp:true,bud:3000,tipo:new Set(),fmt:new Set(),lens:"any",marcas:new Set(),mount:"",adp:true,reqm:false,a:YMIN,z:YMAX,tr:new Set(),fps:0,va:false,vp:false,use:new Set(["viagem"]),w:{},wm:false,n:10};
function qWeights(){if(Q.wm)return Q.w;const w={};QW.forEach(x=>w[x[0]]=0);if(!Q.use.size){QW.forEach(x=>w[x[0]]=1);return w}QUSE.filter(u=>Q.use.has(u[0])).forEach(u=>Object.entries(u[2]).forEach(([k,v])=>w[k]=Math.max(w[k],v)));return w}
const wLab=v=>v<=0?"Não importa":v<1.5?"Pouco":v<2.5?"Importa":"Muito";
function qPrice(c){const r=pm(c,Q.mk);if(!r)return null;const f=Q.mk!="br"&&Q.imp?IMPF:1;return{r,lo:toBRL(r.lo,Q.mk)*f,hi:toBRL(r.hi,Q.mk)*f,mid:toBRL(mid(r),Q.mk)*f,f}}
function qCompat(c){if(!Q.mount)return null;if(c.fixed)return 0;if(c.mts.includes(Q.mount))return 1;if(Q.adp){const a=adaptable(c)||[];if(a.some(x=>x[0]==Q.mount))return .6}return 0}
function qSub(c,p){const dig=tipoC(c)=="dig",fps=fpsOf(c),s={};
const bud=Q.bud<1e8?Q.bud:null;
s.eco=p?(bud?Math.max(.12,1-.88*p.mid/bud):Math.max(0,1-Math.log10(Math.max(p.mid,100)/100)/Math.log10(150))):0;
const fb={mf:1,ff:.85,"35":.72,aps:.62,m43:.5,peq:.25,out:.25}[fmgC(c)];s.img=Math.min(1,fb+(dig?.12*Math.min(1,Math.max(0,(c.y-2003)/17)):0)-(dig&&c.y<2006?.05:0));
s.port=szIdx(c);
s.vel=Math.min(1,fps?fps/10:(c.l==2||c.l==6)?.25:.1)+(dig&&c.y>=2010&&c.l!=6?.1:0);s.vel=Math.min(1,s.vel);
const ad=c.fixed?[]:(adaptable(c)||[]);s.lente=c.fixed?.1:Math.min(1,.4+Math.min(.35,(MC[c.mts[0]]||0)/80)+Math.min(.25,ad.length/16));
s.fac=({E:1,I:.65,P:.4})[c.tr]-((c.l==0||c.l==1||(c.l==3&&c.y<1980))?.2:0)+(c.l==2||c.l==7||c.l==6?.15:0);s.fac=Math.max(0,Math.min(1,s.fac));
s.video=dig?(c.l==5&&c.y>=2010?1:c.l==4&&c.y>=2008?.6:c.l==6&&c.y>=2012?.5:.15):0;
s.charme=tipoC(c)=="dig"?(c.y<2010?.35:.1):(c.l==7?.8:c.y<1985?1:.7);
return s}
function qWhy(k,c,p,v){const fps=fpsOf(c);return({eco:()=>p?`Preço dentro do orçamento (${pfmt(p.lo,"br")} a ${Math.round(p.hi).toLocaleString("pt-BR")})`:"",img:()=>`Sensor ou filme ${c.fm}${c.fm=="Médio formato"||c.fm=="Full frame"?": muito detalhe e fundo desfocado":""}`,port:()=>"Leve e fácil de carregar",vel:()=>fps?`Rajada de ${String(fps).replace(".",",")} fps`:"Boa resposta para ação",lente:()=>c.fixed?"":`Encaixe ${sh(c.mts[0])}: ${MC[c.mts[0]]||0} câmeras no mapa e muitas lentes`,fac:()=>`Nível ${TN[c.tr].toLowerCase()}, mais simples de usar`,video:()=>"Grava vídeo com boa qualidade",charme:()=>c.l==7?"Foto instantânea na hora":"Câmera clássica, cheia de personalidade"})[k]()}
function qRec(){const W=qWeights(),tw=Object.values(W).reduce((a,b)=>a+b,0),out=[];let pass=0;
C.forEach(c=>{if(Q.tipo.size&&!Q.tipo.has(tipoC(c)))return;if(Q.fmt.size&&!Q.fmt.has(fmgC(c)))return;if(Q.lens=="fix"&&!c.fixed)return;if(Q.lens=="int"&&c.fixed)return;
if(Q.marcas.size&&!Q.marcas.has(c.b))return;if(c.y<Q.a||c.y>Q.z)return;if(Q.tr.size&&!Q.tr.has(c.tr))return;if(Q.fps&&fpsOf(c)<Q.fps)return;if(Q.va&&!VER[c.id])return;
const p=qPrice(c);if(Q.vp&&!(p&&p.r.conf=="v"))return;if(Q.bud<1e8&&(!p||p.lo>Q.bud))return;
const cp=qCompat(c);if(Q.reqm&&!cp)return;pass++;
const sub=qSub(c,p);let S=0;QW.forEach(([k])=>S+=W[k]*sub[k]);const base=tw?S/tw:.5;
const sc=Math.min(100,base*100+(cp==1?12:cp?6:0));
const ct=QW.map(([k])=>[k,W[k]*sub[k]/(tw||1),sub[k]]).filter(x=>W[x[0]]>0);
out.push({c,p,sc,sub,cp,ct})});
out.sort((a,b)=>b.sc-a.sc||b.c.y-a.c.y);const n={},k={},r=[];
for(const o of out){if(r.length>=Q.n)break;if((n[o.c.b]||0)>=3||(k[o.c.l]||0)>=4)continue;n[o.c.b]=(n[o.c.b]||0)+1;k[o.c.l]=(k[o.c.l]||0)+1;r.push(o)}
return{r,pass,W}}
function qChips(key,list,set,single){return list.map(([v,t])=>{const on=single?Q[key]==v:set.has(v);return`<button class="qc" type="button" data-qb="${key}" data-v="${esc(String(v))}" aria-pressed="${on}">${esc(t)}</button>`}).join("")}
function buyForm(){const ms=["",...mountsFor()],bc=BRK.map(b=>[b,b+" "+C.filter(c=>c.b==b).length]);
$("#buy").innerHTML=`<div class="gw"><h2>Busca ideal</h2><p class="sub">Conte o que você procura e eu ordeno as câmeras do mapa por uma nota. Quanto mais você preencher, mais certeira a lista. Tudo é opcional, e a nota depende dos pesos que você define na parte "O que pesa mais".</p>
<div class="fm2"><div class="fl"><b>Onde vai comprar</b><div class="grp" id="q-mk"></div><label class="ck"><input type="checkbox" id="q-imp"> Somar imposto e frete de importação (estimativa de +70%)</label></div>
<div class="fl"><b>Orçamento máximo</b><div class="grp" id="q-bud"></div><input class="in" id="q-bc" type="number" inputmode="numeric" min="0" step="100" placeholder="Ou digite um valor em R$" aria-label="Orçamento máximo em reais"></div>
<div class="fl"><b>Tipo</b><div class="grp" id="q-tipo"></div></div>
<div class="fl"><b>Formato do sensor ou filme</b><div class="grp" id="q-fmt"></div></div>
<div class="fl"><b>Lente</b><div class="grp" id="q-lens"></div></div>
<div class="fl"><b>Nível da câmera</b><div class="grp" id="q-tr"></div></div>
<div class="fl"><b>Marcas (nenhuma marcada = todas)</b><div class="grp" id="q-marcas"></div></div>
<div class="fl"><b>Lançada entre</b><div class="yr"><input class="in" id="q-a" type="number" inputmode="numeric" min="${YMIN}" max="${YMAX}" aria-label="Ano inicial"> <span>e</span> <input class="in" id="q-z" type="number" inputmode="numeric" min="${YMIN}" max="${YMAX}" aria-label="Ano final"></div></div>
<div class="fl"><b>Rajada mínima</b><select class="sl" id="q-fps" aria-label="Rajada mínima em fotos por segundo">${[[0,"Qualquer"],[3,"3 fps ou mais"],[5,"5 fps ou mais"],[8,"8 fps ou mais"],[10,"10 fps ou mais"]].map(([v,t])=>`<option value="${v}">${t}</option>`).join("")}</select></div>
<div class="fl"><b>Lentes que você já tem</b><select class="sl" id="q-mount" aria-label="Encaixe das lentes que você já tem">${ms.map(m=>`<option value="${esc(m)}">${m?esc(m):"Nenhuma ou não sei"}</option>`).join("")}</select><label class="ck"><input type="checkbox" id="q-adp"> Aceitar adaptador simples (sem vidro)</label><label class="ck"><input type="checkbox" id="q-reqm"> Mostrar só câmeras que aceitam essas lentes</label></div>
<div class="fl"><b>Confiança dos dados</b><label class="ck"><input type="checkbox" id="q-va"> Só modelos com ano conferido em fonte</label><label class="ck"><input type="checkbox" id="q-vp"> Só modelos com preço visto em anúncio</label></div></div>
<h3 class="h3">Para que vai usar</h3><p class="sub">Escolher um uso já ajusta os pesos abaixo. Pode marcar vários.</p><div class="grp" id="q-use"></div>
<h3 class="h3">O que pesa mais</h3><p class="sub">Mexa nos controles para dar mais ou menos importância a cada critério. Se mexer, os usos deixam de mudar os pesos. <button class="lk" id="q-wr" type="button">Voltar aos pesos do uso</button></p><div class="wg" id="q-w"></div>
<div class="tch"><button class="btn" id="q-clr" type="button">Limpar tudo</button></div>
<h2 id="q-t">Sugestões</h2><p class="sub" id="q-n" role="status"></p><div class="rs" id="q-res"></div>
<details class="how"><summary>Como a nota é calculada</summary><p>Cada câmera ganha de 0 a 100% em oito critérios: preço (quanto mais barato dentro do orçamento, melhor), qualidade de imagem (pelo tamanho do sensor ou filme e pela idade da tecnologia), leveza, velocidade de rajada, lentes e adaptadores disponíveis, facilidade de uso, vídeo e charme clássico. A nota final é a média desses critérios, ponderada pelos pesos que você define. Se você informar as lentes que já tem, quem aceita direto ganha 12 pontos e quem aceita com adaptador simples ganha 6. A lista mostra no máximo 3 câmeras da mesma marca e 4 da mesma categoria, para dar variedade. É uma regra simples, não um veredito: confira sempre o exemplar antes de comprar.</p></details></div>`;
qFill();buyRes()}
function qFill(){$("#q-mk").innerHTML=qChips("mk",MKT.map(m=>[m.k,m.n]),null,true);$("#q-bud").innerHTML=qChips("bud",QBUD,null,true);$("#q-tipo").innerHTML=qChips("tipo",QTIPO,Q.tipo);$("#q-fmt").innerHTML=qChips("fmt",QFMT,Q.fmt);$("#q-lens").innerHTML=qChips("lens",[["any","Tanto faz"],["int","Troca de lentes"],["fix","Lente fixa"]],null,true);$("#q-tr").innerHTML=qChips("tr",QTR,Q.tr);$("#q-marcas").innerHTML=qChips("marcas",BRK.map(b=>[b,b+" "+C.filter(c=>c.b==b).length]),Q.marcas);$("#q-use").innerHTML=qChips("use",QUSE.map(u=>[u[0],u[1]]),Q.use);
$("#q-imp").checked=Q.imp;$("#q-imp").parentElement.hidden=Q.mk=="br";$("#q-adp").checked=Q.adp;$("#q-reqm").checked=Q.reqm;$("#q-va").checked=Q.va;$("#q-vp").checked=Q.vp;$("#q-mount").value=Q.mount;$("#q-fps").value=Q.fps;$("#q-a").value=Q.a;$("#q-z").value=Q.z;$("#q-bc").value=QBUD.some(b=>b[0]==Q.bud)?"":Q.bud;qSlid()}
function qSlid(){const W=qWeights();$("#q-w").innerHTML=QW.map(([k,t])=>`<div class="wr"><label for="qw-${k}">${t}</label><input type="range" id="qw-${k}" data-qw="${k}" min="0" max="3" step=".5" value="${W[k]}"><output id="qo-${k}" for="qw-${k}">${wLab(W[k])}</output></div>`).join("")}
function qBar(v){return`<span class="b2" aria-hidden="true"><i style="width:${Math.round(v*100)}%"></i></span>`}
function buyRes(){const R=qRec(),r=R.r,W=R.W;$("#q-t").textContent=r.length?"Sugestões para você":"Nada coube nesses critérios";
$("#q-n").textContent=R.pass?`${R.pass} ${R.pass==1?"câmera atende":"câmeras atendem"} aos filtros. Mostrando ${r.length==1?"a melhor":"as "+r.length+" melhores"}.`:"Nenhuma câmera atende a todos os filtros. Tente aumentar o orçamento ou tirar algum filtro.";
$("#q-res").innerHTML=r.map((o,i)=>{const c=o.c,p=o.p,top=o.ct.filter(x=>x[2]>=.55).sort((a,b)=>b[1]-a[1]).slice(0,3),weak=o.ct.filter(x=>W[x[0]]>=2&&x[2]<.35).sort((a,b)=>a[2]-b[2]).slice(0,1),m=MKB[Q.mk];
const why=top.map(x=>qWhy(x[0],c,p,x[2])).filter(Boolean);if(o.cp==1)why.unshift(`Usa o seu encaixe ${sh(Q.mount)}, direto`);else if(o.cp)why.unshift(`Aceita lentes ${sh(Q.mount)} com adaptador simples`);
const bars=o.ct.sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>`<div class="br2"><span>${esc(QW.find(q=>q[0]==x[0])[1])}</span>${qBar(x[2])}</div>`).join("");
const pr=p?`<div class="pr1"><b>${m.n}:</b> ${prange(c,Q.mk)} ${pbadge(p.r)}${Q.mk!="br"?`<br><small class="sub">≈ R$ ${rbrl(p.mid/p.f).toLocaleString("pt-BR")}${p.f>1?`, com imposto e frete ≈ R$ ${rbrl(p.mid).toLocaleString("pt-BR")}`:""}</small>`:""}</div>`:"";
return`<article class="rc" style="--b:${BR[c.b]};animation-delay:${i*40}ms"><div class="rph" data-rph="${c.id}"></div><span class="nb">${i+1}º · ${esc(c.b)} · ${c.y}</span><span class="sc" title="Nota de 0 a 100 segundo os seus pesos">Nota ${Math.round(o.sc)}</span><h3>${esc(c.n)}</h3><span class="sub">${esc(CAT[c.l][0])} · ${esc(c.fm)} · ${esc(TN[c.tr])} · ${esc(c.mts.join(" + "))}</span>${pr}<div class="bars">${bars}</div><ul>${why.map(x=>`<li>${esc(x)}</li>`).join("")}${weak.length?`<li class="wk">Ponto fraco: ${esc(QW.find(q=>q[0]==weak[0][0])[1].toLowerCase())}</li>`:""}</ul><div class="ac"><button class="btn p" data-tg="${c.id}">Ver no mapa</button><button class="btn" data-bc="${c.id}" aria-pressed="${cmp.includes(c.id)}">${cmp.includes(c.id)?"Remover da comparação":"Comparar"}</button>${wishBtn(c.id,"btn")}</div>${srch(c)}</article>`}).join("");phLazy($("#q-res"))}
function qReset(){Object.assign(Q,{mk:"br",imp:true,bud:3000,lens:"any",mount:"",adp:true,reqm:false,a:YMIN,z:YMAX,fps:0,va:false,vp:false,wm:false,w:{}});["tipo","fmt","marcas","tr"].forEach(k=>Q[k].clear());Q.use=new Set(["viagem"]);qFill();buyRes()}
document.addEventListener("click",e=>{const t=e.target;if(!$("#buy")||!$("#buy").contains(t))return;
const q=t.closest("[data-qb]");if(q){const k=q.dataset.qb,v=q.dataset.v;if(k=="mk"){Q.mk=v;$("#q-imp").parentElement.hidden=v=="br";$("#q-mk").innerHTML=qChips("mk",MKT.map(m=>[m.k,m.n]),null,true)}
else if(k=="bud"){Q.bud=+v;$("#q-bc").value="";$("#q-bud").innerHTML=qChips("bud",QBUD,null,true)}
else if(k=="lens"){Q.lens=v;$("#q-lens").innerHTML=qChips("lens",[["any","Tanto faz"],["int","Troca de lentes"],["fix","Lente fixa"]],null,true)}
else{const s=Q[k];s.has(v)?s.delete(v):s.add(v);q.setAttribute("aria-pressed",s.has(v));if(k=="use"&&!Q.wm)qSlid()}buyRes();return}
if(t.id=="q-wr"){Q.wm=false;Q.w={};qSlid();buyRes();return}
if(t.id=="q-clr"){qReset();return}
const b=t.closest("[data-bc]");if(b){tog(b.dataset.bc);buyRes();return}});
document.addEventListener("input",e=>{const t=e.target;if(!$("#buy")||!$("#buy").contains(t))return;
if(t.dataset.qw){if(!Q.wm){Q.w=Object.assign({},qWeights());Q.wm=true}Q.w[t.dataset.qw]=+t.value;$("#qo-"+t.dataset.qw).textContent=wLab(+t.value);buyRes();return}
if(t.id=="q-bc"){const v=parseFloat(t.value);Q.bud=isNaN(v)||v<=0?3000:v;if(!isNaN(v)&&v>0)$("#q-bud").querySelectorAll(".qc").forEach(x=>x.setAttribute("aria-pressed","false"));buyRes();return}
if(t.id=="q-a"||t.id=="q-z"){const v=parseInt(t.value,10);if(isNaN(v))return;if(t.id=="q-a")Q.a=Math.max(YMIN,Math.min(v,YMAX));else Q.z=Math.max(YMIN,Math.min(v,YMAX));buyRes()}});
document.addEventListener("change",e=>{const t=e.target;if(!$("#buy")||!$("#buy").contains(t))return;const m={"q-imp":"imp","q-adp":"adp","q-reqm":"reqm","q-va":"va","q-vp":"vp"}[t.id];
if(m){Q[m]=t.checked;buyRes();return}if(t.id=="q-mount"){Q.mount=t.value;buyRes()}else if(t.id=="q-fps"){Q.fps=+t.value;buyRes()}});
