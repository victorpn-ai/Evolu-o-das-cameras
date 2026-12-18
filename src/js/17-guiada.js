/* ===== Busca guiada em 3 passos (orçamento, uso, marca) no topo da aba Busca ideal =====
   - Preenche o mesmo estado Q da Busca ideal (08-busca.js) e mostra as sugestões logo abaixo.
   - Modo "nova": usa o preço de nova estimado da ficha técnica (16-ficha.js) e só considera câmeras com ficha.
   - Com ficha técnica, a nota usa números de verdade: vídeo (resolução máxima), rajada, peso e resolução. */
(function(){
const FT=window.FICHA||{};
Q.novo=false;
const GB=[[3000,"Até R$ 3 mil"],[6000,"Até R$ 6 mil"],[12000,"Até R$ 12 mil"],[25000,"Até R$ 25 mil"],[1e9,"Sem limite"]];
const GM=["Canon","Nikon","Sony","Fujifilm","Panasonic","Olympus","Leica","Pentax","Hasselblad"].filter(b=>BR[b]);
const G={bud:6000,novo:true,use:new Set(["viagem"]),marcas:new Set(),open:true};
const chips=(k,list,on)=>list.map(([v,t])=>`<button class="qc" type="button" data-gd="${k}" data-v="${esc(String(v))}" aria-pressed="${on(v)}">${esc(t)}</button>`).join("");
function gdHtml(){return`<section class="gd" aria-labelledby="gd-h"><div class="gd-hd"><h3 id="gd-h">Busca guiada em 3 passos</h3><button class="btn" type="button" id="gd-tg" aria-expanded="${G.open}" aria-controls="gd-cp">${G.open?"Esconder":"Mostrar"}</button></div>
<div id="gd-cp"${G.open?"":" hidden"}><ol class="gd-st">
<li><b>Quanto quer gastar?</b><div class="grp" role="group" aria-label="Nova ou usada">${chips("novo",[["1","Câmera nova"],["0","Câmera usada"]],v=>String(+G.novo)==v)}</div><div class="grp" role="group" aria-label="Orçamento">${chips("bud",GB,v=>G.bud==v)}</div></li>
<li><b>Para que vai usar?</b> <span class="sub">Pode marcar mais de um.</span><div class="grp" role="group" aria-label="Uso">${chips("use",QUSE.map(u=>[u[0],u[1]]),v=>G.use.has(v))}</div></li>
<li><b>Tem marca preferida?</b> <span class="sub">Nenhuma marcada = todas.</span><div class="grp" role="group" aria-label="Marcas">${chips("marca",GM.map(b=>[b,b]),v=>G.marcas.has(v))}</div></li>
</ol><div class="tch"><button class="btn p" type="button" id="gd-go">Ver sugestões</button><span class="sub" id="gd-st" role="status"></span></div>
<p class="sub">${G.novo?"Câmera nova: preço estimado a partir do preço de lançamento (só modelos com ficha técnica, quase todos de 2014 em diante). Promoções e modelos antigos costumam sair mais baratos.":"Câmera usada: preço de usado no Brasil, visto em anúncios ou estimado."} Os filtros detalhados abaixo continuam valendo.</p></div></section>`}
function gdPaint(){const s=$("#gd");if(s)s.innerHTML=gdHtml()}
function gdApply(){Object.assign(Q,{mk:"br",novo:G.novo,bud:G.bud>=1e8?(G.novo?1e7:1e9):G.bud,wm:false,w:{}});
 Q.use=new Set(G.use);Q.marcas=new Set(G.marcas);Q.tipo.clear();if(G.novo){Q.tipo.add("dig")}
 qFill();buyRes();const n=$("#q-n");$("#gd-st").textContent=n?n.textContent:"";
 const t=$("#q-t");if(t){t.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});t.setAttribute("tabindex","-1");t.focus({preventScroll:true})}}

/* preço: nova (estimado pela ficha) ou o de sempre */
const qp0=qPrice;
window.qPrice=function(c){if(!Q.novo)return qp0(c);const v=window.ftNovaBR?ftNovaBR(c):null;if(!v)return null;
 return{r:{lo:v*.9,hi:v*1.1,conf:"e",nova:1},lo:v*.9,hi:v*1.1,mid:v,f:1}};
/* nota: usa a ficha técnica quando existe */
const qs0=qSub;
window.qSub=function(c,p){const s=qs0(c,p),f=FT[c.id];
 if(!f){if(s.video>0)s.video=Math.min(s.video,c.y>=2016?.6:c.y>=2012?.4:.25);return s}   /* sem ficha: sem 4K comprovado */
 const k=String(f.vid||"").match(/(\d+(?:,\d+)?)K/g),vr=k?Math.max(...k.map(x=>+x.replace("K","").replace(",","."))):/Full HD/.test(f.vid)?2:0;
 s.video=Math.min(1,vr/6+(/RAW|ProRes/.test(f.vid)?.1:0));
 const fp=parseFloat(String(f.fps).replace(",","."));if(fp>0)s.vel=Math.min(1,.25+fp/30);
 if(f.g>0)s.port=Math.max(.05,Math.min(1,1-(f.g-250)/1100));
 if(f.mp>0)s.img=Math.min(1,s.img*.85+Math.min(.15,f.mp/400)+(f.ibis>0?.03:0));
 return s};
const qr0=qReset;window.qReset=function(){Q.novo=false;G.novo=false;gdPaint();qr0()};
/* nos cartões de resultado, troca o preço de usado pelo de nova quando o modo é "nova" */
const br0=buyRes;
window.buyRes=function(){br0();if(!Q.novo)return;
 document.querySelectorAll("#q-res .rc").forEach(a=>{const id=(a.querySelector("[data-rph]")||{}).dataset;const c=id&&B[id.rph],pr=a.querySelector(".pr1");if(!c)return;
  const v=window.ftNovaBR&&ftNovaBR(c);const h=v?`<b>Nova no Brasil:</b> ≈ R$ ${Math.round(v).toLocaleString("pt-BR")} <span class="vb es" title="Preço de lançamento nos EUA × câmbio × 1,45">≈ estimado</span>`:"";
  if(pr)pr.innerHTML=h;else if(h){const d=document.createElement("div");d.className="pr1";d.innerHTML=h;a.querySelector("h3").nextElementSibling.after(d)}})};
const bf0=buyForm;
window.buyForm=function(){bf0();const g=$("#buy .gw");if(!g||$("#gd"))return;const s=document.createElement("div");s.id="gd";g.querySelector(".sub").after(s);gdPaint()};

document.addEventListener("click",e=>{const t=e.target;if(!t.closest||!t.closest("#gd"))return;
 if(t.id=="gd-tg"){G.open=!G.open;gdPaint();$("#gd-tg").focus();return}
 if(t.id=="gd-go"){gdApply();return}
 const b=t.closest("[data-gd]");if(!b)return;const k=b.dataset.gd,v=b.dataset.v;
 if(k=="bud")G.bud=+v;else if(k=="novo")G.novo=v=="1";else if(k=="use"){G.use.has(v)?G.use.delete(v):G.use.add(v)}else if(k=="marca"){G.marcas.has(v)?G.marcas.delete(v):G.marcas.add(v)}
 gdPaint();const x=$(`#gd [data-gd="${k}"][data-v="${CSS.escape(v)}"]`);if(x)x.focus()});
})();
