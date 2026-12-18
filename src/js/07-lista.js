/* ===== Aba Lista: todas as câmeras em tabela, com ordenação, agrupamento e filtros ===== */
const LT={q:"",b:new Set(),c:new Set(),f:new Set(),r:new Set(),mt:"",a:YMIN,z:YMAX,mn:false,va:false,vp:false,mk:"br",s:"y",d:1,g:"",open:false};
const LCOL=[["n","Câmera",c=>norm(c.n)],["b","Marca",c=>c.b],["y","Ano",c=>c.y],["l","Categoria",c=>c.l],["fm","Formato",c=>FM.indexOf(c.fm)],["tr","Nível",c=>LV[c.tr]],["mt","Encaixe",c=>c.mts[0]],["px","Preço",c=>pbrl(c,LT.mk)],["vs","Ano conferido",c=>VER[c.id]?1:0]];
const LCK={};LCOL.forEach(x=>LCK[x[0]]=x);
const BRK=Object.keys(BR);
const LG={b:["Marca",c=>c.b,c=>BRK.indexOf(c.b)],l:["Categoria",c=>CAT[c.l][0],c=>c.l],dec:["Década",c=>Math.floor(c.y/10)*10+"",c=>Math.floor(c.y/10)],fm:["Formato",c=>c.fm,c=>FM.indexOf(c.fm)],tr:["Nível",c=>TN[c.tr],c=>-LV[c.tr]],mt:["Encaixe",c=>c.mts[0],c=>-(MC[c.mts[0]]||0)]};
function lok(c){if(LT.q&&!norm(LT.q).split(/\s+/).every(t=>c.k.includes(t)))return false;
if(LT.b.size&&!LT.b.has(c.b))return false;if(LT.c.size&&!LT.c.has(c.l))return false;if(LT.f.size&&!LT.f.has(c.fm))return false;if(LT.r.size&&!LT.r.has(c.tr))return false;
if(LT.mt&&!c.mts.includes(LT.mt))return false;if(c.y<LT.a||c.y>LT.z)return false;if(LT.mn&&!MY.has(c.id))return false;if(LT.va&&!VER[c.id])return false;
if(LT.vp){const r=pm(c,LT.mk);if(!r||r.conf!="v")return false}return true}
function lcmp(a,b){const k=LCK[LT.s][2],x=k(a),y=k(b),nx=x==null||x!==x,ny=y==null||y!==y;if(nx||ny)return nx&&ny?0:nx?1:-1;
const r=typeof x=="string"?x.localeCompare(y,"pt-BR"):x-y;return r?r*LT.d:(a.y-b.y)||norm(a.n).localeCompare(norm(b.n))}
function lrows(){return C.filter(lok).sort(lcmp)}
function lgroups(list){if(!LT.g)return[["",list]];const g=LG[LT.g],m=new Map();list.forEach(c=>{const n=g[1](c);if(!m.has(n))m.set(n,{o:g[2](c),l:[]});m.get(n).l.push(c)});return[...m.entries()].sort((a,b)=>a[1].o-b[1].o).map(([n,v])=>[n,v.l])}
function lnfilters(){return LT.b.size+LT.c.size+LT.f.size+LT.r.size+(LT.mt?1:0)+(LT.a>YMIN||LT.z<YMAX?1:0)+(LT.mn?1:0)+(LT.va?1:0)+(LT.vp?1:0)}
function lrow(c){const r=pm(c,LT.mk),m=LT.mk,eq=r&&m!="br"?`<small class="sub">≈ R$ ${rbrl(toBRL(mid(r),m)).toLocaleString("pt-BR")}</small>`:"",on=cmp.includes(c.id),mine=MY.has(c.id);
return`<tr><th scope="row" data-l="Câmera"><button class="lk" data-tg="${c.id}" title="Ver no mapa">${esc(c.n)}</button></th><td data-l="Marca"><span class="dt" style="--c:${BR[c.b]}"></span>${esc(c.b)}</td><td data-l="Ano" class="nu">${c.y}</td><td data-l="Categoria"><span class="dt" style="--c:${CAT[c.l][1]}"></span>${esc(CAT[c.l][0])}</td><td data-l="Formato">${esc(c.fm)}</td><td data-l="Nível">${esc(TN[c.tr])}</td><td data-l="Encaixe">${esc(c.mts.map(sh).join(" + "))}</td><td data-l="Preço (${MKB[m].n})" class="nu">${r?prange(c,m)+" "+pbadge(r,true)+(eq?"<br>"+eq:""):"—"}</td><td data-l="Ano conferido" class="ct">${VER[c.id]?`<span class="vb ok" title="${esc(VS[VER[c.id]])}">✓</span>`:`<span class="vb es" title="Sem conferência em fonte">≈</span>`}</td><td class="ac2"><button class="ib${mine?" on":""}" data-lm="${c.id}" aria-pressed="${mine}" aria-label="${mine?"Tirar":"Pôr"} ${esc(c.n)} ${mine?"da":"na"} minha coleção" title="Minha coleção">${mine?"★":"☆"}</button><button class="ib${on?" on":""}" data-lc="${c.id}" aria-pressed="${on}" aria-label="${on?"Remover":"Adicionar"} ${esc(c.n)} ${on?"da":"à"} comparação" title="Comparar">⇄</button>${wishBtn(c.id,"ib")}</td></tr>`}
function lhead(){return LCOL.map(([k,t])=>{const on=LT.s==k,lb=k=="px"?"Preço ("+MKB[LT.mk].n+")":t;return`<th scope="col" aria-sort="${on?(LT.d>0?"ascending":"descending"):"none"}"><button class="sbt" data-lts="${k}" type="button">${esc(lb)}<span class="ar" aria-hidden="true">${on?(LT.d>0?"▲":"▼"):"↕"}</span></button></th>`}).join("")+`<th scope="col"><span class="sr">Ações</span></th>`}
function ltR(){const list=lrows(),gs=lgroups(list),n=list.length;
$("#lt-c").textContent=`Mostrando ${n} de ${C.length} câmeras`;
const nf=lnfilters();$("#lt-fb").textContent="Filtros"+(nf?" ("+nf+")":"")+(LT.open?" ▴":" ▾");$("#lt-fb").setAttribute("aria-expanded",LT.open);
$("#lt-dir").textContent=LT.d>0?"↑ Crescente":"↓ Decrescente";
if(!n){$("#lt-t").innerHTML=`<div class="em2"><b>Nenhuma câmera com esses filtros.</b><p class="sub">Tente tirar algum filtro.</p><button class="btn p" data-ltclr>Limpar filtros</button></div>`;return}
const mkgrp=(nm,l)=>{if(!LT.g)return"";const ps=l.map(c=>pbrl(c,LT.mk)).filter(v=>v!=null).sort((a,b)=>a-b),md=ps.length?ps[Math.floor(ps.length/2)]:null;return`<tr class="gh"><th colspan="10" scope="colgroup"><b>${esc(nm)}</b> · ${l.length} ${l.length==1?"câmera":"câmeras"}${md!=null?` · preço mediano ≈ R$ ${rbrl(md).toLocaleString("pt-BR")}`:""}</th></tr>`};
$("#lt-t").innerHTML=`<div class="ltw"><table class="lt"><caption class="sr">Lista de câmeras. Os botões nos títulos das colunas ordenam a lista.</caption><thead><tr>${lhead()}</tr></thead><tbody>${gs.map(([nm,l])=>mkgrp(nm,l)+l.map(lrow).join("")).join("")}</tbody></table></div>`}
function ltChips(k,list,set,lab){return list.map(([v,t,c])=>`<button class="qc" type="button" style="--c:${c||"#64748b"}" data-ltf="${k}" data-v="${esc(String(v))}" aria-pressed="${set.has(v)}">${esc(t)}</button>`).join("")}
function ltCtl(){const ms=mountsFor();
$("#lst").innerHTML=`<div class="gw lw"><h2>Lista de câmeras</h2><p class="sub">Todas as câmeras do mapa em tabela. Clique no título de uma coluna para ordenar (de novo para inverter), ou escolha abaixo. Clique no nome de uma câmera para vê-la no mapa.</p>
<div class="lbar"><div class="srch lq"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="lt-q" type="search" placeholder="Buscar na lista…" autocomplete="off" aria-label="Buscar na lista" value="${esc(LT.q)}"></div>
<label class="fl2"><span>Ordenar por</span><select class="sl" id="lt-s">${LCOL.map(([k,t])=>`<option value="${k}"${LT.s==k?" selected":""}>${k=="px"?"Preço":t}</option>`).join("")}</select></label>
<button class="btn" id="lt-dir" type="button"></button>
<label class="fl2"><span>Agrupar por</span><select class="sl" id="lt-g"><option value="">Sem grupos</option>${Object.entries(LG).map(([k,v])=>`<option value="${k}"${LT.g==k?" selected":""}>${v[0]}</option>`).join("")}</select></label>
<label class="fl2"><span>Preço de</span><select class="sl" id="lt-m">${MKT.map(m=>`<option value="${m.k}"${LT.mk==m.k?" selected":""}>${m.n}</option>`).join("")}</select></label>
<button class="btn" id="lt-fb" type="button" aria-controls="lt-fp" aria-expanded="false">Filtros</button><button class="btn" id="lt-xl" type="button" title="Baixar em Excel as câmeras desta lista, na ordem em que aparecem">⬇ Excel desta lista</button></div>
<div id="lt-fp" class="lfp${LT.open?"":" hide"}" role="region" aria-label="Filtros da lista">
<div class="grp"><span class="lb">Marca</span><div class="grp">${ltChips("b",BRK.map(b=>[b,b+" "+C.filter(c=>c.b==b).length,BR[b]]),LT.b)}</div></div>
<div class="grp"><span class="lb">Categoria</span><div class="grp">${ltChips("c",CAT.map((l,i)=>[i,l[0],l[1]]),LT.c)}</div></div>
<div class="grp"><span class="lb">Formato</span><div class="grp">${ltChips("f",FM.map(f=>[f,f]),LT.f)}</div></div>
<div class="grp"><span class="lb">Nível</span><div class="grp">${ltChips("r",["E","I","P"].map(t=>[t,TN[t],"#ca8a04"]),LT.r)}</div></div>
<div class="grp"><span class="lb">Encaixe</span><select class="sl" id="lt-mt" aria-label="Encaixe"><option value="">Qualquer</option>${ms.map(m=>`<option value="${esc(m)}"${LT.mt==m?" selected":""}>${esc(m)} (${MC[m]||0})</option>`).join("")}</select></div>
<div class="grp"><span class="lb">Ano</span><div class="yr"><input class="in" id="lt-a" type="number" inputmode="numeric" min="${YMIN}" max="${YMAX}" value="${LT.a}" aria-label="Ano inicial"> <span>até</span> <input class="in" id="lt-z" type="number" inputmode="numeric" min="${YMIN}" max="${YMAX}" value="${LT.z}" aria-label="Ano final"></div></div>
<div class="grp"><span class="lb">Mostrar só</span><div class="grp"><button class="qc" type="button" style="--c:#f59e0b" data-ltf="mn" aria-pressed="${LT.mn}">★ Minhas</button><button class="qc" type="button" style="--c:#16a34a" data-ltf="va" aria-pressed="${LT.va}">✓ Ano conferido</button><button class="qc" type="button" style="--c:#16a34a" data-ltf="vp" aria-pressed="${LT.vp}">✓ Preço visto (no mercado escolhido)</button></div></div>
<div><button class="btn" data-ltclr type="button">Limpar filtros</button></div></div>
<p class="sub" id="lt-c" role="status"></p><div id="lt-t"></div>
<p class="sub">“Visto” quer dizer que há anúncio ou preço de loja conferido para aquele modelo naquele mercado; “estimado” é calculado. <button class="lk" data-px type="button">Como calculamos os preços</button></p></div>`;ltR()}
function ltClear(){Object.assign(LT,{q:"",mt:"",a:YMIN,z:YMAX,mn:false,va:false,vp:false});["b","c","f","r"].forEach(k=>LT[k].clear());ltCtl()}
function ltFocus(sel){const e=document.querySelector(sel);if(e)e.focus()}
document.addEventListener("input",e=>{if(e.target.id=="lt-q"){LT.q=e.target.value;ltR()}else if(e.target.id=="lt-a"||e.target.id=="lt-z"){const v=parseInt(e.target.value,10);if(isNaN(v))return;if(e.target.id=="lt-a")LT.a=Math.max(YMIN,Math.min(v,YMAX));else LT.z=Math.max(YMIN,Math.min(v,YMAX));ltR()}});
document.addEventListener("change",e=>{const i=e.target.id;if(i=="lt-s"){LT.s=e.target.value;LT.d=LT.s=="y"||LT.s=="px"?LT.d:1;ltR()}else if(i=="lt-g"){LT.g=e.target.value;ltR()}else if(i=="lt-m"){LT.mk=e.target.value;ltR()}else if(i=="lt-mt"){LT.mt=e.target.value;ltR()}});
document.addEventListener("click",e=>{const t=e.target;if(!$("#lst")||!$("#lst").contains(t))return;
const so=t.closest("[data-lts]");if(so){const k=so.dataset.lts;if(LT.s==k)LT.d=-LT.d;else{LT.s=k;LT.d=1}$("#lt-s").value=LT.s;ltR();ltFocus('[data-lts="'+k+'"]');return}
if(t.id=="lt-dir"){LT.d=-LT.d;ltR();return}
if(t.id=="lt-fb"){LT.open=!LT.open;$("#lt-fp").classList.toggle("hide",!LT.open);ltR();return}
const fc=t.closest("[data-ltf]");if(fc){const k=fc.dataset.ltf,v=fc.dataset.v;if(k=="mn"||k=="va"||k=="vp"){LT[k]=!LT[k];fc.setAttribute("aria-pressed",LT[k])}else{const val=k=="c"?+v:v,s=LT[k];s.has(val)?s.delete(val):s.add(val);fc.setAttribute("aria-pressed",s.has(val))}ltR();return}
if(t.closest("[data-ltclr]")){ltClear();return}
const lm=t.closest("[data-lm]");if(lm){const i=lm.dataset.lm,had=MY.has(i);had?MY.delete(i):MY.add(i);svMy();if(built){build();upd()}if(sel)info();ltR();ltFocus('[data-lm="'+i+'"]');toast(had?"Removida da coleção: "+B[i].n:"Adicionada à coleção: "+B[i].n,had?["Desfazer",()=>{MY.add(i);svMy();if(built){build();upd()}ltR()}]:null);return}
const lc=t.closest("[data-lc]");if(lc){const i=lc.dataset.lc;if(!cmp.includes(i)&&cmp.length>=(window.CMPMAX||3)){toast("A comparação aceita até "+(window.CMPMAX||3)+" câmeras. Remova uma antes.");return}tog(i);ltR();ltFocus('[data-lc="'+i+'"]');return}
if(t.id=="lt-xl"){const list=lrows();if(!list.length)return;t.disabled=true;(async()=>{try{const d=new Date(),nm="lista-de-cameras-"+d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")+".xlsx",r=await saveFile(nm,buildBook(list));if(r=="saved"||r=="fallback")toast("Planilha gerada: "+list.length+" câmeras");else if(r=="host")toast("Este aplicativo não salva arquivos. Abra a página no navegador.")}catch(err){toast("Não consegui gerar a planilha.")}t.disabled=false})()}});
