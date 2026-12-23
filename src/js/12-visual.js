/* ===== Visual 2026: tela inicial, navegação, ícones, ficha, lista, primeira vista do mapa =====
   Este arquivo só ENVOLVE funções que já existem (info, build, upd, mini, ltR, tab) e mexe no DOM depois que elas rodam.
   Assim ele quase não conflita com os outros módulos. Estilos: src/css/hero.css e src/css/visual.css.

   COMO REGISTRAR UMA ABA NOVA (hoje são 9; a "Fotografar", id "jogo", é a 9ª). Seis lugares:
     1. src/base.html: botão em <nav class="tabs"> (copie um existente: data-tab="x", svg.ti, span.tx e span.sx)
        e a <section id="x" class="hide"> no fim do #app.
     2. src/js/01-base1.js: TABS (a chave da aba -> lista de seletores que aparecem junto).
     3. src/js/05-v3.js: TT (título da página) e MAIN (seletor do marco principal).
     4. src/js/03-v2b.js: tabHook(k) se a aba precisa montar o conteúdo ao abrir.
     5. Aqui, NAV_PRIMARY (logo abaixo): no celular a barra inferior mostra só estas abas e as demais vão para "Mais".
        A aba nova aparece em "Mais" sozinha; se quiser que ela ocupe um lugar fixo na barra, acrescente a chave em NAV_PRIMARY
        (no máximo 4, para a barra ficar com 5 itens de pelo menos 44 px).
     6. construir.py: PAGINAS (pasta da página da aba, título e descrição para o Google). */
(function(){
"use strict";
const qa=(s,r)=>[...(r||document).querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion: reduce)");
const NAV_PRIMARY=["tree","lst","buy","col"];
const NS="http://www.w3.org/2000/svg";

/* ============ ícones (SVG linear, traço 1.8, o mesmo dos ícones das abas) ============ */
const IC={
 download:'<path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>',
 upload:'<path d="M12 15V4"/><path d="M7.5 8.5L12 4l4.5 4.5"/><path d="M5 19h14"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 starf:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor"/>',
 left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',
 down:'<path d="M6 9l6 6 6-6"/>',up:'<path d="M6 15l6-6 6 6"/>',
 arl:'<path d="M19 12H5M11 6l-6 6 6 6"/>',arr:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 vs:'<path d="M4 8h13M13.5 4.5L17 8l-3.5 3.5"/><path d="M20 16H7M10.5 12.5L7 16l3.5 3.5"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 swap:'<path d="M4 8h14M14.5 4.5L18 8l-3.5 3.5"/><path d="M20 16H6M9.5 12.5L6 16l3.5 3.5"/>',
 sortu:'<path d="M12 19V6M7 11l5-5 5 5"/>',sortd:'<path d="M12 5v13M7 13l5 5 5-5"/>',sort:'<path d="M8 9l4-4 4 4M8 15l4 4 4-4"/>',
 more:'<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',
 link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1"/>',
 eraser:'<path d="M20 20H9L4 15a1.5 1.5 0 010-2.1l8.4-8.4a1.5 1.5 0 012.1 0l5 5a1.5 1.5 0 010 2.1L12 19"/><path d="M8 11l5 5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 fit:'<path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/>',
 legend:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".6" fill="currentColor"/>',
 jump:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 mini:'<rect x="4" y="4" width="16" height="16" rx="2.5"/><rect x="8" y="8" width="6" height="5" rx="1"/>',
 filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
 chevl:'<path d="M14 7l-5 5 5 5"/>'
};
const svg=(k,cls)=>'<svg class="ic'+(cls?" "+cls:"")+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+IC[k]+'</svg>';
window.__icon=svg;
/* glifo de texto -> ícone */
const GL={"⬇":"download","⬆":"upload","★":"starf","☆":"star","⚔":"vs","✕":"x","✓":"check","←":"arl","→":"arr","▾":"down","▴":"up","⇄":"swap","▲":"sortu","▼":"sortd","↕":"sort","↑":"sortu","↓":"sortd","◂":"chevl"};
const GRE=/[⬇⬆★☆⚔✕✓←→▾▴⇄▲▼↕↑↓◂▰▱]/;
const SKIP=/^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT|SVG|TITLE|NOSCRIPT)$/i;
function iconize(root){
 if(!root||root.nodeType===8)return;
 if(root.nodeType===3){fixText(root);return}
 if(root.nodeType!==1||SKIP.test(root.tagName)||root.closest&&root.closest("#tree,svg,#hero"))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){const p=n.parentNode;if(!p||SKIP.test(p.nodeName)||(p.closest&&p.closest("svg")))return NodeFilter.FILTER_REJECT;return GRE.test(n.nodeValue)||n.nodeValue.trim()==="×"?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(fixText)}
function fixText(n){
 const t=n.nodeValue;if(!n.parentNode)return;
 if(t.trim()==="×"){const s=document.createElement("span");s.innerHTML=svg("x");n.replaceWith(s.firstChild);return}
 if(!GRE.test(t))return;
 const f=document.createDocumentFragment();let buf="";
 const flush=()=>{if(buf){f.append(document.createTextNode(buf));buf=""}};
 for(const ch of t){
  if(GL[ch]){flush();const s=document.createElement("span");s.innerHTML=svg(GL[ch]);f.append(s.firstChild)}
  else if(ch==="▰"||ch==="▱"){flush();const i=document.createElement("i");i.className="pip"+(ch==="▰"?" on":"");i.setAttribute("aria-hidden","true");f.append(i)}
  else buf+=ch}
 flush();n.replaceWith(f)}
let pend=new Set(),sched=false;
const mo=new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)pend.add(n)});
 if(!sched&&pend.size){sched=true;requestAnimationFrame(()=>{sched=false;const a=[...pend];pend=new Set();a.forEach(n=>{if(n.isConnected)iconize(n)})})}});
mo.observe($("#app"),{childList:true,subtree:true});
iconize($("#app"));
window.iconize=iconize;

/* ============ tela inicial ============ */
const H=$("#hero");
(function hero(){
 const ring=H.querySelector(".hr-ring");
 /* anel de abertura: marcas a cada 3°, números f e escala de distância */
 let g="";
 g+='<circle r="196"/><circle r="188" class="lt"/><circle r="150"/><circle r="124"/><circle r="104" stroke-dasharray="1 6"/>';
 for(let i=0;i<120;i++){const a=i*3,long=i%5===0,r1=188,r2=long?176:182;g+='<path d="M0 -'+r1+'V-'+r2+'" transform="rotate('+a+')"'+(long?' class="lt"':'')+'/>'}
 ["1.4","2","2.8","4","5.6","8","11","16","22"].forEach((t,i)=>{const a=-108+i*27;g+='<text transform="rotate('+a+') translate(0 -161)" y="4">'+t+'</text>'});
 ["∞","10","5","3","2","1,2","0,9"].forEach((t,i)=>{const a=-84+i*28;g+='<text transform="rotate('+a+') translate(0 -134)" y="4" style="font-size:10px">'+t+'</text>'});
 ring.innerHTML=g;
 /* linha do tempo: uma câmera de cada geração, com dados reais do acervo */
 const RAIL=[["brownie2","cm-box","Caixa"],["vpk","cm-fold","Fole",1],["rfx0","cm-tlr","TLR"],["leicam3","cm-rf","Telemétrica"],["ae1","cm-slr","SLR"],["ss80","cm-cmp","Compacta"],["40d","cm-dslr","DSLR",1],["r5","cm-mir","Mirrorless"]];
 const rail=$("#hrail"),pos=y=>((y-YMIN)/(YMAX-YMIN)*100).toFixed(2);
 let h='<p class="hr-cap">Uma câmera de cada geração. Toque numa delas para vê-la no mapa.</p><div class="rl-tr"><i class="rl-line"></i>';
 for(let y=1910;y<=2020;y+=10)h+='<i class="rl-tk'+(y%50===0?" m":"")+'" style="--p:'+pos(y)+'"></i>';
 RAIL.forEach(([id,sym,era,m],i)=>{const c=B[id];if(!c)return;
  h+='<button type="button" class="rl-it" data-id="'+id+'"'+(m?' data-m="1"':"")+' style="--p:'+pos(c.y)+';--n:'+i+'" aria-label="'+esc(c.n)+', '+c.y+', '+era.toLowerCase()+'. Ver no mapa" title="'+esc(c.n)+'"><svg class="rl-cm" viewBox="0 0 96 64" aria-hidden="true"><use href="#'+sym+'"/></svg><i class="rl-st"></i><i class="rl-dot"></i><span class="rl-y">'+c.y+'</span><span class="rl-e">'+era+'</span></button>'});
 rail.innerHTML=h+"</div>";
 /* tema: espelha o botão do aplicativo */
 const t0=$("#thb"),t1=$("#hthb");
 const sync=()=>{t1.innerHTML=t0.innerHTML;t1.setAttribute("aria-label",t0.getAttribute("aria-label")||"Alternar tema");t1.title=t0.title||""};
 new MutationObserver(sync).observe(t0,{childList:true,attributes:true,attributeFilter:["aria-label"]});sync();
 t1.onclick=()=>t0.click();
})();
function countTo(el,n,delay){
 if(RM.matches){el.textContent=n;return}
 el.textContent="0";
 setTimeout(()=>{const s=performance.now();requestAnimationFrame(function f(now){const p=Math.min(1,(now-s)/1300);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})},delay)}
function heroCounters(){
 countTo($("#hn"),C.length,900);countTo($("#hbr"),Object.keys(BR).length,1010);countTo($("#hct"),CAT.length,1120);countTo($("#hyr"),YMAX-YMIN+1,1230)}
function heroMine(){
 const el=$("#hmy"),ids=[...MY].filter(i=>B[i]);
 if(!ids.length){el.hidden=true;el.innerHTML="";return}
 el.hidden=false;
 el.innerHTML='<span class="hr-k"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>Suas câmeras</span>'+
  ids.slice(0,3).map(i=>'<button type="button" class="hr-chip" data-id="'+i+'" aria-label="'+esc(B[i].n)+', '+B[i].y+'. Ver no mapa">'+esc(B[i].n)+' <small>'+B[i].y+'</small></button>').join("")+
  (ids.length>3?'<button type="button" class="hr-chip" data-hgo="col">+'+(ids.length-3)+' na coleção</button>':"")}
function enter(k,id){
 $("#open").click();
 if(id)goCam(id);else if(k&&k!=="tree")window.tab(k)}
H.addEventListener("click",e=>{
 const g=e.target.closest("[data-hgo]"),c=e.target.closest("[data-id]");
 if(g){enter(g.dataset.hgo);return}
 if(c)enter("tree",c.dataset.id)});
heroCounters();heroMine();
$("#home").addEventListener("click",()=>{heroMine();heroCounters()});
/* o parallax do anel usa --mx/--my, já definidos pelo pointermove do módulo 1 */

/* ============ navegação: abas, "Mais" no celular ============ */
(function nav(){
 const tabs=$(".tabs");
 const sec=()=>qa(".tab[data-tab]",tabs).filter(b=>!NAV_PRIMARY.includes(b.dataset.tab));
 sec().forEach(b=>b.classList.add("sec"));
 const mb=document.createElement("button");
 mb.type="button";mb.className="tab more";mb.id="more-b";mb.setAttribute("aria-haspopup","true");mb.setAttribute("aria-expanded","false");mb.setAttribute("aria-controls","more");
 mb.innerHTML='<svg class="ti" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/></svg><span class="tx">Mais seções</span><span class="sx" aria-hidden="true">Mais</span>';
 tabs.append(mb);
 const sh=document.createElement("div");sh.id="more";sh.hidden=true;sh.setAttribute("role","group");sh.setAttribute("aria-label","Mais seções");
 $("#app").append(sh);
 const fill=()=>{sh.innerHTML=sec().map(b=>{const ic=b.querySelector(".ti"),lb=(b.querySelector(".tx")||b).textContent.trim();
  return '<button type="button" data-more="'+b.dataset.tab+'"'+(window.__ct===b.dataset.tab?' class="on" aria-current="page"':"")+'>'+(ic?ic.outerHTML.replace('class="ti"','class="ic"'):"")+'<span>'+esc(lb)+'</span></button>'}).join("")+
  qa("a.tab",tabs).map(a=>'<a href="'+esc(a.getAttribute("href"))+'">'+a.querySelector(".ti").outerHTML.replace('class="ti"','class="ic"')+'<span>'+esc(a.querySelector(".tx").textContent)+'</span></a>').join("")};
 const close=(back)=>{if(sh.hidden)return;sh.hidden=true;mb.setAttribute("aria-expanded","false");if(back)mb.focus()};
 mb.onclick=()=>{if(!sh.hidden){close();return}fill();sh.hidden=false;mb.setAttribute("aria-expanded","true");const f=sh.querySelector("button,a");if(f)f.focus()};
 sh.addEventListener("click",e=>{const b=e.target.closest("[data-more]");if(b){close();window.tab(b.dataset.more)}});
 document.addEventListener("click",e=>{if(!sh.hidden&&!e.target.closest("#more,#more-b"))close()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!sh.hidden){close(true);e.stopPropagation()}},true);
 const sync=k=>{const isSec=sec().some(b=>b.dataset.tab===k);mb.classList.toggle("on",isSec);isSec?mb.setAttribute("aria-current","page"):mb.removeAttribute("aria-current");close();
  const on=tabs.querySelector('.tab[data-tab="'+k+'"]');
  if(on&&on.offsetParent&&tabs.scrollWidth>tabs.clientWidth+2&&getComputedStyle(tabs).position!=="fixed"){const r=on.getBoundingClientRect(),t=tabs.getBoundingClientRect();if(r.left<t.left+8||r.right>t.right-8)tabs.scrollTo({left:tabs.scrollLeft+r.left-t.left-48,behavior:RM.matches?"auto":"smooth"})}};
 const _t=window.tab;window.tab=function(k){const r=_t.apply(this,arguments);sync(k);return r};
 sync(window.__ct||"tree");
})();

/* ============ barra de busca: menu "⋯" com Excel, copiar link e limpar filtros ============ */
(function toolbar(){
 const tb=$(".tb"),ft=$("#ft");if(!tb||!ft)return;
 const w=document.createElement("div");w.className="mn-w";
 w.innerHTML='<button class="btn" id="mnb" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="mn" aria-label="Mais ações" title="Mais ações">'+svg("more")+'</button>';
 ft.after(w);
 const mn=document.createElement("div");mn.id="mn";mn.hidden=true;mn.setAttribute("role","group");mn.setAttribute("aria-label","Mais ações");
 [["xl","download","Baixar em Excel"],["cp","link","Copiar link"],["clr","eraser","Limpar filtros"]].forEach(([id,ic,t])=>{const b=$("#"+id);if(!b)return;b.innerHTML=svg(ic)+t;mn.append(b)});
 tb.append(mn);
 const mb=$("#mnb"),close=back=>{if(mn.hidden)return;mn.hidden=true;mb.setAttribute("aria-expanded","false");if(back)mb.focus()};
 mb.onclick=()=>{if(!mn.hidden){close();return}const fg=$("#fg");if(!fg.classList.contains("hide"))$("#ft").click();mn.hidden=false;mb.setAttribute("aria-expanded","true");const f=mn.querySelector("button");if(f)f.focus()};
 document.addEventListener("click",e=>{if(mn.hidden)return;if(e.target.closest("#mn")||e.target.closest("#ft")||!e.target.closest("#mnb"))close()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!mn.hidden){close(true);e.stopPropagation()}},true);
 /* "Limpar tudo" sempre à mão quando há filtros ativos (o módulo 05 refaz #afs inteiro a cada mudança) */
 const afsEl=$("#afs");
 const addAll=()=>{if(!afsEl.classList.contains("hide")&&afsEl.children.length&&!afsEl.querySelector("#afc")){const b=document.createElement("button");b.type="button";b.className="chx";b.id="afc";b.textContent="Limpar tudo";afsEl.append(b)}};
 if(afsEl)new MutationObserver(addAll).observe(afsEl,{childList:true,attributes:true,attributeFilter:["class"]});
 document.addEventListener("click",e=>{if(e.target.id==="afc")$("#clr").click()});
})();

/* ============ mapa: minimapa por categoria, estrelas e setas em SVG, primeira vista ============ */
const STAR=(()=>{let d="";for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?2.3:5.4;d+=(i?"L":"M")+(r*Math.cos(a)).toFixed(2)+" "+(r*Math.sin(a)).toFixed(2)}return d+"Z"})();
function svgFix(){
 qa("#tree .n text.st").forEach(t=>{const x=+t.getAttribute("x"),y=+t.getAttribute("y"),p=document.createElementNS(NS,"path");
  p.setAttribute("class","st");p.setAttribute("d",STAR);p.setAttribute("transform","translate("+(x-6)+" "+(y-4.2)+")");t.replaceWith(p)});
 qa("#tree .fo text").forEach(t=>{if(!/◂/.test(t.textContent))return;t.textContent=t.textContent.replace(/\s*◂/,"");
  const r=t.parentNode.querySelector("rect"),p=document.createElementNS(NS,"path"),cx=+r.getAttribute("x")+(+r.getAttribute("width"))-13,cy=+r.getAttribute("y")+(+r.getAttribute("height"))/2;
  p.setAttribute("class","chv");p.setAttribute("d","M2.2 -3.6L-1.4 0 2.2 3.6");p.setAttribute("transform","translate("+cx+" "+cy+")");t.parentNode.append(p)})}
{const _b=window.build;window.build=function(){const r=_b.apply(this,arguments);svgFix();return r}}
window.mini=function(){
 const s=$("#mms");if(!s)return;let g="";
 CAT.forEach((c,i)=>{g+='<rect x="0" y="'+LY[i][0]+'" width="'+W+'" height="'+LY[i][1]+'" fill="'+c[1]+'" opacity=".15"/>'});
 g+='<rect x="0" y="'+FB[0]+'" width="'+W+'" height="'+FB[1]+'" fill="#64748b" opacity=".12"/>';
 C.forEach(c=>{const m=ok(c);if(S.hide&&!m)return;g+='<rect x="'+c.x+'" y="'+c.cy+'" width="150" height="46" rx="8" fill="'+CAT[c.l][1]+'" opacity="'+(m?.95:.12)+'"/>'});
 s.setAttribute("viewBox","0 0 "+W+" "+(yy+8));s.setAttribute("preserveAspectRatio","none");s.innerHTML=g+'<rect class="vp" id="vp"/>';mmv()};
(function minimap(){
 const tw=$("#tw"),b=$("#mmb");if(!tw||!b)return;let on=false;try{on=localStorage.getItem("evcam_mm")==="1"}catch(e){}
 const set=v=>{on=v;tw.classList.toggle("mm-on",v);b.setAttribute("aria-pressed",v);try{localStorage.setItem("evcam_mm",v?"1":"0")}catch(e){}if(v)mmv()};
 b.onclick=()=>set(!on);set(on)})();
/* a primeira vista abre nas câmeras ★ Minhas (ou num quadro com conteúdo), e não em 1901, que é vazio */
let framed=false;
function retime(cx,vw){
 qa("#tree .n").forEach(n=>{const c=B[n.dataset.id];if(c)n.style.animationDelay=Math.round(Math.min(Math.abs((c.x+NW/2)*Z-cx)/vw,1.6)*240)+"ms"});
 qa("#tree .e").forEach(e=>{const c=B[e.dataset.b];if(c)e.style.animationDelay=Math.round(Math.min(Math.abs((c.x+NW/2)*Z-cx)/vw,1.6)*240+120)+"ms"})}
function frameFirst(){
 if(framed)return;framed=true;
 if(location.hash.length>1&&!sel)return;
 const t=$("#tree");if(!t||!t.clientWidth)return;
 const vw=t.clientWidth,vh=t.clientHeight;
 if(sel){retime((B[sel].x+NW/2)*Z,vw);return}
 let pts=C.filter(c=>MY.has(c.id)&&c.cy!=null&&!(S.hide&&!ok(c)));
 if(!pts.length)pts=["ae1","40d","r5"].map(i=>B[i]).filter(c=>c&&c.cy!=null);
 if(!pts.length)return;
 const z=vw<600?.85:1;if(Math.abs(z-Z)>.002)zoom(z);
 const px=c=>(c.x+NW/2)*Z,py=c=>26+(c.cy+NH/2)*Z;
 let best=null;
 pts.forEach(a=>{const g=pts.filter(b=>Math.abs(px(b)-px(a))<=vw*.40&&Math.abs(py(b)-py(a))<=vh*.36);
  if(!best||g.length>best.g.length||(g.length===best.g.length&&a.y>best.a.y))best={a,g}});
 const g=best.g,cx=g.reduce((s,c)=>s+px(c),0)/g.length,cy=g.reduce((s,c)=>s+py(c),0)/g.length;
 t.scrollTo({left:Math.max(0,cx-vw/2),top:Math.max(0,cy-vh/2),behavior:"auto"});
 retime(cx,vw)}
$("#open").addEventListener("click",()=>{try{frameFirst()}catch(e){}});

/* ============ ficha: título primeiro, navegação da família no rodapé ============ */
function fichaFix(){
 const f=$("#info .fade");if(!f)return;
 const nv=f.querySelector(":scope>.nv2"),h=f.querySelector(":scope>h2"),x=f.querySelector(":scope>.x");
 if(h&&x)x.after(h);else if(h)f.prepend(h);
 if(nv){if(nv.children.length){nv.className="fbar";nv.setAttribute("role","group");nv.setAttribute("aria-label","Navegar pela família");f.append(nv)}else nv.remove()}}
{const _i=window.info;window.info=function(){const r=_i.apply(this,arguments);try{fichaFix()}catch(e){}return r}}

/* ============ lista: selos em palavras e legenda curta ============ */
function listaFix(){
 qa('#lt-t td[data-l="Ano conferido"] .vb').forEach(b=>{if(b.dataset.f)return;b.dataset.f="1";b.textContent=b.classList.contains("ok")?"conferido":"a conferir"})}
{const _r=window.ltR;window.ltR=function(){const r=_r.apply(this,arguments);try{listaFix()}catch(e){}return r}}
{const _c=window.ltCtl;window.ltCtl=function(){const r=_c.apply(this,arguments);
 try{if(!$("#lst .lgd")){const p=document.createElement("p");p.className="lgd";
  p.innerHTML='<span><b>Preço</b> <span class="vb ok">visto</span> anúncio ou loja conferida</span><span><span class="vb es">estimado</span> calculado a partir do preço de referência</span><span><b>Ano</b> <span class="vb ok">conferido</span> confirmado em fonte</span><span><span class="vb es">a conferir</span> ainda sem fonte</span>';
  const c=$("#lt-c");if(c)c.after(p)}}catch(e){}
 return r}}
})();
