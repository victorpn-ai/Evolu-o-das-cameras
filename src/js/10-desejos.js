/* ===== Aba Desejos: lista de desejos salva no navegador, link para compartilhar e backup em arquivo =====
   Onde ficam os dados: localStorage, chave "evcam_wish" = {v:1,mk,s,items:[{id,p,n}]}
     id = id da câmera · p = prioridade (0 nenhuma, 1 alta, 2 média, 3 baixa) · n = nota curta (até 140 letras).
   A ordem de "items" é a ordem de exibição "mais recentes primeiro": o que entra novo vai para o começo.
   Link: #w=id1,id2,...&wp=um dígito de prioridade por câmera&wn=notas (JSON em base64url, só se a pessoa marcar).
   Segurança: tudo que vem de link, de backup ou do localStorage é dado não confiável. Os ids são validados contra B,
   os textos são limpos e escapados com esc() antes de ir para o HTML. */
(function(){
const WK="evcam_wish",MAXN=300,MAXNOTE=140,NOTELINK=80,MAXHASH=1800;
const PN={1:"Alta",2:"Média",3:"Baixa"},PCOL={1:"#b91c1c",2:"#b45309",3:"#1d4ed8"};
const SORTS=[["add","Mais recentes"],["pri","Prioridade"],["pa","Preço: menor primeiro"],["pd","Preço: maior primeiro"],["ya","Ano: mais antigo"],["yd","Ano: mais novo"],["nm","Nome (A–Z)"]];
const HEART='<svg class="wh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7s-7.6-4.6-9.4-9.4C1.3 7.8 3.4 4.4 7 4.4c2 0 3.6 1 5 3 1.4-2 3-3 5-3 3.6 0 5.7 3.4 4.4 6.9-1.8 4.8-9.4 9.4-9.4 9.4z"/></svg>';
const WL={mk:"br",s:"add",items:[]};   /* a lista da pessoa */
let SH=null;                            /* lista recebida por link, em modo "compartilhada": {items,bad,src} */
let mem=false,memWarned=false,badLink=false,inclNotes=false,linkOpen=false,pend=0,io=null;
const qs=(s,r)=>(r||document).querySelector(s),qa=(s,r)=>[...(r||document).querySelectorAll(s)];
const vis=()=>{const e=qs("#wsh");return!!e&&!e.classList.contains("hide")};
const find=id=>WL.items.find(x=>x.id===id);
const fmtN=n=>Math.round(n).toLocaleString("pt-BR");
const plural=(n,a,b)=>n+" "+(n==1?a:b);
/* toast da aba; se o navegador não deixou salvar, avisa uma vez (o aviso fixo fica dentro da aba) */
function say(msg,act){if(mem&&!memWarned){memWarned=true;msg+=". Este navegador não deixa salvar: a lista vale só enquanto a página estiver aberta. Use Salvar backup."}toast(msg,act)}

/* ---------- validação (tudo que vem de fora passa por aqui) ---------- */
const okId=id=>typeof id=="string"&&/^[a-z0-9-]{1,24}$/.test(id)&&Object.prototype.hasOwnProperty.call(B,id);
const cleanNote=s=>(typeof s=="string"?s:"").replace(/[\u0000-\u001f\u007f-\u009f‪-‮⁦-⁩]/g," ").replace(/\s+/g," ").trim().slice(0,MAXNOTE);
const cleanPri=p=>{p=+p;return p>=1&&p<=3?Math.floor(p):0};
function clean(arr){const seen=new Set(),out=[];
 (Array.isArray(arr)?arr:[]).forEach(x=>{if(typeof x=="string")x={id:x};if(!x||typeof x!="object"||!okId(x.id)||seen.has(x.id)||out.length>=MAXN)return;seen.add(x.id);out.push({id:x.id,p:cleanPri(x.p),n:cleanNote(x.n)})});
 return out}

/* ---------- guardar no navegador (se não puder, a lista fica só na memória e a tela avisa) ---------- */
function readStore(raw){
 try{if(raw===undefined)raw=localStorage.getItem(WK)}catch(e){mem=true;return}
 if(!raw)return;
 try{const j=JSON.parse(raw);if(j&&typeof j=="object"){WL.items=clean(j.items);if(MKB[j.mk])WL.mk=j.mk;if(SORTS.some(x=>x[0]==j.s))WL.s=j.s}}catch(e){}}
function writeStore(){clearTimeout(pend);pend=0;
 const s=JSON.stringify({v:1,mk:WL.mk,s:WL.s,items:WL.items});
 try{localStorage.setItem(WK,s);if(localStorage.getItem(WK)!==s)throw 0;mem=false;return true}
 catch(e){mem=true;return false}}
const saveSoon=()=>{clearTimeout(pend);pend=setTimeout(writeStore,350)};
addEventListener("pagehide",()=>{if(pend)writeStore()});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&pend)writeStore()});
addEventListener("storage",e=>{if(e.key!=WK)return;WL.items=[];readStore(e.newValue||"");syncBtns();badge();if(vis()&&!SH)render()});

/* ---------- preços (usa as funções de 06-precos.js) ---------- */
function priceHTML(c){const k=WL.mk,r=pm(c,k);if(!r)return'<span class="sub">Preço: sem estimativa neste mercado</span>';
 const eq=k=="br"?"":` <small class="sub">≈ R$ ${fmtN(rbrl(toBRL(mid(r),k)))}</small>`;
 return`${MKB[k].n}: <b>${prange(c,k)}</b> ${pbadge(r)}${eq}${psrc(r)}`}
function totals(list){let lo=0,hi=0,n=0,nv=0;list.forEach(x=>{const r=pm(B[x.id],WL.mk);if(r){lo+=r.lo;hi+=r.hi;n++;if(r.conf=="v")nv++}});return{lo,hi,n,nv,miss:list.length-n}}
const rangeTxt=t=>t.lo==t.hi?pfmt(t.lo,WL.mk):pfmt(t.lo,WL.mk)+" a "+fmtN(t.hi);
function sortedList(list){const a=list.map((x,i)=>({x,i,c:B[x.id]})),byI=(p,q)=>p.i-q.i,pv=o=>pbrl(o.c,WL.mk);
 const pr=d=>(p,q)=>{const u=pv(p),v=pv(q);if(u==null&&v==null)return byI(p,q);if(u==null)return 1;if(v==null)return-1;return(u-v)*d||byI(p,q)};
 const F={add:byI,pri:(p,q)=>((p.x.p||9)-(q.x.p||9))||byI(p,q),pa:pr(1),pd:pr(-1),ya:(p,q)=>(p.c.y-q.c.y)||byI(p,q),yd:(p,q)=>(q.c.y-p.c.y)||byI(p,q),
  nm:(p,q)=>norm(qn(p.c)).localeCompare(norm(qn(q.c)),"pt-BR")||byI(p,q)};
 return a.sort(F[WL.s]||byI).map(o=>o.x)}

/* ---------- botão de coração (ficha, Lista e Busca ideal) ---------- */
window.wishBtn=function(id,mode){const c=B[id];if(!c)return"";const on=!!find(id),nm=esc(qn(c)),t=on?"Tirar da lista de desejos":"Adicionar à lista de desejos";
 return mode=="ib"
  ?`<button type="button" class="ib wbt${on?" on":""}" data-wi="${esc(id)}" aria-pressed="${on}" aria-label="Desejo: ${nm}" title="${t}">${HEART}</button>`
  :`<button type="button" class="btn wbt${on?" on":""}" data-wi="${esc(id)}" aria-pressed="${on}" aria-label="Desejo: ${nm}" title="${t}">${HEART}<span>Desejo</span></button>`};
function syncBtns(){qa("[data-wi]").forEach(b=>{const on=!!find(b.dataset.wi);b.setAttribute("aria-pressed",on);b.classList.toggle("on",on);b.title=on?"Tirar da lista de desejos":"Adicionar à lista de desejos"})}
function badge(){const n=WL.items.length,b=qs("#wsh-bg"),t=qs('.tab[data-tab="wsh"]');
 if(b){b.textContent=n>99?"99+":n;b.hidden=!n}
 if(t){if(n)t.setAttribute("aria-label","Desejos, "+plural(n,"câmera","câmeras"));else t.removeAttribute("aria-label")}}
/* o botão da ficha entra ao lado de "Marcar como minha", sem mexer no HTML da ficha */
{const _i=info;info=function(){_i.apply(this,arguments);try{const b=qs("#info [data-my]");if(b&&sel&&!qs("#info [data-wi]"))b.insertAdjacentHTML("afterend"," "+window.wishBtn(sel,"btn"))}catch(e){}}}

/* ---------- mudar a lista ---------- */
function changed(){writeStore();syncBtns();badge();updateLinkBox();if(vis()&&!SH)render()}
function toggleWish(id){if(!okId(id))return;const c=B[id],it=find(id);
 if(it){const i=WL.items.indexOf(it);WL.items.splice(i,1);changed();
  say("Tirada da lista de desejos: "+c.n,["Desfazer",()=>{if(!find(id)){WL.items.splice(Math.min(i,WL.items.length),0,it);changed()}}]);return}
 if(WL.items.length>=MAXN){toast("A lista chegou ao limite de "+MAXN+" câmeras. Remova alguma para adicionar outra.");return}
 WL.items.unshift({id,p:0,n:""});changed();
 say("Na lista de desejos: "+c.n,["Ver lista",()=>window.tab("wsh")])}
function removeItem(id){const it=find(id);if(!it)return;const i=WL.items.indexOf(it),card=qs('#wsh article[data-wid="'+id+'"]'),nx=card&&(card.nextElementSibling||card.previousElementSibling);
 WL.items.splice(i,1);changed();
 const nid=nx&&nx.dataset&&nx.dataset.wid,f=nid&&qs('#wsh article[data-wid="'+nid+'"] [data-wrm]')||qs("#wsh-h");if(f)f.focus({preventScroll:false});
 say("Tirada da lista de desejos: "+B[id].n,["Desfazer",()=>{if(!find(id)){WL.items.splice(Math.min(i,WL.items.length),0,it);changed()}}])}
function setPri(id,p){const it=find(id);if(!it)return;it.p=it.p==p?0:p;writeStore();updateLinkBox();
 if(WL.s=="pri")render('[data-wp="'+p+'"][data-wid="'+id+'"]');
 else qa('#wsh [data-wp][data-wid="'+id+'"]').forEach(b=>b.setAttribute("aria-pressed",it.p==+b.dataset.wp))}
/* "Já comprei": sai dos desejos e vai para Minha coleção (★) */
function bought(id){const it=find(id),c=B[id];if(!it||!c)return;const i=WL.items.indexOf(it),had=MY.has(id);
 WL.items.splice(i,1);MY.add(id);svMy();changed();if(built){build();upd()}if(sel)info();
 say(c.n+" foi para Minha coleção",["Desfazer",()=>{if(!find(id))WL.items.splice(Math.min(i,WL.items.length),0,it);if(!had){MY.delete(id);svMy();if(built){build();upd()}if(sel)info()}changed()}])}
/* junta uma lista de fora (link ou backup) com a da pessoa, sem apagar nada */
function mergeIn(inc){let dup=0,skipped=0;const fresh=[];
 clean(inc).forEach(x=>{const m=find(x.id);if(m){dup++;if(!m.p&&x.p)m.p=x.p;if(!m.n&&x.n)m.n=x.n}else fresh.push(x)});
 const room=Math.max(0,MAXN-WL.items.length);if(fresh.length>room){skipped=fresh.length-room;fresh.length=room}
 WL.items=fresh.concat(WL.items);changed();return{added:fresh.length,dup,skipped}}

/* ---------- link para compartilhar ---------- */
const b64e=s=>{let r="";new TextEncoder().encode(s).forEach(x=>r+=String.fromCharCode(x));return btoa(r).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
const b64d=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)))};
function baseUrl(){let u="";try{if(/^https?:$/.test(location.protocol))u=location.href.split("#")[0]}catch(e){}
 if(!u){const m=qs('meta[property="og:url"]');u=m&&/^https:\/\//.test(m.content)?m.content:""}
 if(!u)try{u=location.href.split("#")[0]}catch(e){}return u}
function hashFor(items,notesMax){let h="w="+items.map(x=>x.id).join(",");
 if(items.some(x=>x.p))h+="&wp="+items.map(x=>x.p).join("");
 if(notesMax>0){const o={};let k=0;items.forEach((x,i)=>{if(x.n&&k<notesMax){o[i]=x.n.slice(0,NOTELINK);k++}});if(k)h+="&wn="+b64e(JSON.stringify(o))}
 return h}
function linkFor(items){const all=inclNotes?items.filter(x=>x.n).length:0;let k=all,h=hashFor(items,k);while(k>0&&h.length>MAXHASH){k--;h=hashFor(items,k)}
 return{url:baseUrl()+"#"+h,cut:all-k}}
function parseHash(hash){let q;try{q=new URLSearchParams(String(hash).replace(/^#/,""))}catch(e){return null}
 if(!q.has("w"))return null;
 const raw=(q.get("w")||"").split(",").slice(0,MAXN+60),pr=q.get("wp")||"";let notes={};
 try{const wn=q.get("wn");if(wn&&/^[A-Za-z0-9_-]{1,12000}$/.test(wn)){const o=JSON.parse(b64d(wn));if(o&&typeof o=="object"&&!Array.isArray(o))notes=o}}catch(e){}
 const items=[],seen=new Set();let bad=0;
 raw.forEach((id,i)=>{id=id.trim().toLowerCase();if(!id)return;if(!okId(id)){bad++;return}if(seen.has(id)||items.length>=MAXN)return;seen.add(id);
  const nt=Object.prototype.hasOwnProperty.call(notes,i)?notes[i]:"";items.push({id,p:cleanPri(pr[i]),n:cleanNote(nt)})});
 return{items,bad}}
function openShared(hash){const r=parseHash(hash);
 if(!r||!r.items.length){SH=null;badLink=true;return false}
 SH={items:r.items,bad:r.bad,src:String(hash)};badLink=false;return true}
function exitShared(focus){SH=null;try{if(/(^#|&)w=/.test(location.hash))history.replaceState(null,"","#t=wsh")}catch(e){}render();if(focus){const h=qs("#wsh-h");if(h)h.focus()}}
function adopt(){if(!SH)return;const before=WL.items.slice(),r=mergeIn(SH.items);exitShared(true);
 if(r.added)toast(plural(r.added,"câmera adicionada","câmeras adicionadas")+" à sua lista"+(r.dup?" ("+r.dup+" já "+(r.dup==1?"estava":"estavam")+")":"")+(r.skipped?". "+r.skipped+" ficaram de fora (limite de "+MAXN+")":""),["Desfazer",()=>{WL.items=before;changed()}]);
 else toast("Você já tem todas essas câmeras na sua lista")}
/* copiar: Clipboard API, depois um campo escondido; se nada funcionar, mostra a caixa do link para copiar à mão */
async function copyText(s){try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(s);return true}}catch(e){}
 const ae=document.activeElement;
 try{const ta=document.createElement("textarea");ta.value=s;ta.setAttribute("readonly","");ta.setAttribute("aria-hidden","true");ta.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0";document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,s.length);const ok=document.execCommand("copy");ta.remove();if(ae&&ae.focus)ae.focus({preventScroll:true});return ok}
 catch(e){return false}}
function showLinkBox(){const d=qs("#wsh-ld");if(d){d.open=true;linkOpen=true}const i=qs("#wsh-lk");if(i){i.focus();i.select()}toast("Não consegui copiar sozinho. Copie o link da caixa.")}
async function copyLink(){if(!WL.items.length)return;const L=linkFor(WL.items);
 if(await copyText(L.url))toast(L.cut?"Link copiado. "+plural(L.cut,"nota ficou","notas ficaram")+" de fora para o link não ficar longo.":"Link da lista copiado");else showLinkBox()}
async function shareLink(){if(!WL.items.length)return;const L=linkFor(WL.items);
 try{await navigator.share({title:"Minha lista de desejos de câmeras",text:"Minha lista de desejos ("+plural(WL.items.length,"câmera","câmeras")+") em A Evolução das Câmeras",url:L.url})}
 catch(e){if(e&&e.name=="AbortError")return;if(await copyText(L.url))toast("Link da lista copiado");else showLinkBox()}}
function updateLinkBox(){const i=qs("#wsh-lk");if(!i||SH)return;const L=linkFor(WL.items);i.value=L.url;
 const s=qs("#wsh-ln");if(s)s.textContent=L.url.length+" caracteres"+(L.cut?" · "+plural(L.cut,"nota fora","notas fora")+", para o link não ficar longo":"")}

/* ---------- backup em arquivo, texto e CSV ---------- */
const stamp=()=>new Date().toISOString();
async function backup(){if(!WL.items.length){toast("Sua lista está vazia");return}
 const o={app:"evolucao-das-cameras",tipo:"desejos",v:1,t:stamp(),mk:WL.mk,items:WL.items.map(x=>({id:x.id,p:x.p,n:x.n}))};
 const r=await saveFile("desejos-camera.json",new Blob([JSON.stringify(o,null,1)],{type:"application/json"}));
 toast(r=="declined"?"Backup cancelado":r=="host"?"Este aplicativo não salva arquivos. Abra a página no navegador.":"Backup salvo: desejos-camera.json")}
async function restore(file){
 try{
  if(file.size>2e6)throw new Error("grande");
  const j=JSON.parse(await file.text());
  if(!j||typeof j!="object"||Array.isArray(j)&&!j.length)throw new Error("forma");
  if(!Array.isArray(j)&&Array.isArray(j.my)&&!Array.isArray(j.items)){toast("Esse arquivo é um backup da Minha coleção. Restaure-o na aba Minha coleção.");return}
  const arr=Array.isArray(j)?j:j.items;
  if(!Array.isArray(arr))throw new Error("forma");
  const inc=clean(arr);
  if(!inc.length){toast("O arquivo não tem nenhuma câmera que eu reconheça.");return}
  const r=mergeIn(inc);
  toast("Backup restaurado: "+plural(r.added,"câmera nova","câmeras novas")+(r.dup?" ("+r.dup+" já "+(r.dup==1?"estava":"estavam")+" na lista)":"")+(r.skipped?". "+r.skipped+" ficaram de fora (limite de "+MAXN+")":""))
 }catch(e){toast("Esse arquivo não parece um backup da lista de desejos. Escolha o desejos-camera.json.")}}
function asText(items){const m=MKB[WL.mk],t=totals(items);
 const L=items.map((x,i)=>{const c=B[x.id],r=pm(c,WL.mk);return(i+1)+". "+qn(c)+" ("+c.y+")"+(x.p?" · prioridade "+PN[x.p].toLowerCase():"")+(r?" · "+m.n+": "+prange(c,WL.mk)+(r.conf=="v"?" (visto)":" (estimado)"):"")+(x.n?" · "+x.n:"")});
 return"Minha lista de desejos · A Evolução das Câmeras\n\n"+L.join("\n")+(t.n?"\n\nTotal estimado ("+m.n+"): "+rangeTxt(t):"")+"\n\nAbrir a lista: "+linkFor(WL.items).url}
async function copyAsText(){if(!WL.items.length)return;if(await copyText(asText(sortedList(WL.items))))toast("Lista copiada como texto");else toast("Não consegui copiar. Tente o backup ou o link.")}
async function saveCsv(){if(!WL.items.length)return;
 const q=s=>{s=String(s);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'},m=MKB[WL.mk];
 const rows=[["Câmera","Marca","Ano","Categoria","Prioridade","Mercado","Preço mínimo","Preço máximo","Moeda","Selo do preço","Nota"]];
 sortedList(WL.items).forEach(x=>{const c=B[x.id],r=pm(c,WL.mk);rows.push([qn(c),c.b,c.y,CAT[c.l][0],x.p?PN[x.p]:"",m.n,r?r.lo:"",r?r.hi:"",m.s,r?(r.conf=="v"?"visto":"estimado"):"",x.n])});
 const blob=new Blob(["﻿"+rows.map(r=>r.map(q).join(";")).join("\r\n")],{type:"text/csv;charset=utf-8"}),r=await saveFile("desejos-camera.csv",blob);
 toast(r=="declined"?"Cancelado":r=="host"?"Este aplicativo não salva arquivos. Abra a página no navegador.":"Planilha CSV salva: desejos-camera.csv")}

/* ---------- a aba ---------- */
function card(x,ro){const c=B[x.id],mine=MY.has(x.id),nm=esc(qn(c)),id=esc(x.id);
 const edit=ro
  ?(x.p?`<p class="wpv">Prioridade: <b>${PN[x.p]}</b></p>`:"")+(x.n?`<p class="wnv">${esc(x.n)}</p>`:"")
  :`<div class="wpri" role="group" aria-label="Prioridade: ${nm}"><span>Prioridade</span>${[1,2,3].map(p=>`<button type="button" class="qc" style="--c:${PCOL[p]}" data-wp="${p}" data-wid="${id}" aria-pressed="${x.p==p}">${PN[p]}</button>`).join("")}</div><label class="wnl"><span>Nota</span><input class="in" maxlength="${MAXNOTE}" data-wn="${id}" value="${esc(x.n)}" placeholder="Ex.: só se vier com a lente 50 mm" autocomplete="off"></label>`;
 const acts=ro?window.wishBtn(x.id,"btn"):(mine?"":`<button type="button" class="btn" data-wbuy="${id}" title="Tira dos desejos e põe em Minha coleção" aria-label="Já comprei ${nm}: mover para Minha coleção">Já comprei</button>`)+`<button type="button" class="btn" data-wrm="${id}" aria-label="Remover ${nm} da lista de desejos">Remover</button>`;
 return`<article class="rc wi" style="--b:${BR[c.b]}" data-wid="${id}"><div class="rph" data-rph="${id}"></div><span class="nb">${esc(c.b)} · ${c.y}</span><h3>${esc(c.n)}</h3><span class="sub">${esc(CAT[c.l][0])} · ${esc(c.fm)} · ${esc(c.mts.join(" + "))}</span><p class="wpr">${priceHTML(c)}</p>${mine?'<span class="wmine">★ Já está na sua coleção</span>':""}${edit}<div class="ac"><button type="button" class="btn p" data-tg="${id}" aria-label="Ver ${nm} no mapa">Ver no mapa</button>${acts}</div>${srch(c)}</article>`}
function summary(list){const t=totals(list),mk=MKB[WL.mk],n=list.length;let tot;
 if(!t.n)tot="Sem estimativa de preço para estas câmeras neste mercado.";
 else{const eq=WL.mk=="br"?"":` <small class="sub">(≈ R$ ${fmtN(rbrl(toBRL(t.lo,WL.mk)))} a ${fmtN(rbrl(toBRL(t.hi,WL.mk)))})</small>`;tot=`Total estimado · ${mk.n}: <b>${rangeTxt(t)}</b>${eq}`}
 const det=t.n?`${t.n} de ${n} com preço${t.nv?` (${t.nv} visto, ${t.n-t.nv} estimado)`:" (todos estimados)"}${t.miss?`; ${t.miss} sem estimativa`:""}. `:"";
 return`<div class="wsum"><div><div class="wn">${plural(n,"câmera","câmeras")}</div><div class="wtot">${tot}</div><small class="sub">${det}Soma das faixas de cada câmera, sem frete nem imposto de importação. <button class="lk" data-px type="button">Como calculamos os preços</button></small></div>
<div class="wctl"><div class="fl2"><span id="wsh-mkl">Preço de</span><div class="grp" role="group" aria-labelledby="wsh-mkl">${MKT.map(m=>`<button type="button" class="qc" data-wmk="${m.k}" aria-pressed="${WL.mk==m.k}">${m.n}</button>`).join("")}</div></div>
<label class="fl2"><span>Ordenar por</span><select class="sl" id="wsh-s">${SORTS.map(([k,t])=>`<option value="${k}"${WL.s==k?" selected":""}>${t}</option>`).join("")}</select></label></div></div>`}
function emptyHTML(){return`<div class="em2 wem"><svg class="wh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7s-7.6-4.6-9.4-9.4C1.3 7.8 3.4 4.4 7 4.4c2 0 3.6 1 5 3 1.4-2 3-3 5-3 3.6 0 5.7 3.4 4.4 6.9-1.8 4.8-9.4 9.4-9.4 9.4z"/></svg><b>Sua lista de desejos está vazia</b>
<p class="sub">Toque no coração ${HEART.replace('class="wh"','class="wh wi0"')} (“Desejo”) em uma câmera: na ficha do mapa, na Lista ou nas sugestões da Busca ideal. Aqui você compara os preços de usado, anota o que quer, escolhe as prioridades e compartilha por link.</p>
<div class="tch"><button type="button" class="btn p" data-wgo="lst">Ver a Lista de câmeras</button><button type="button" class="btn" data-wgo="buy">Fazer a Busca ideal</button><button type="button" class="btn" data-wa="rs">⬆ Restaurar backup</button></div></div>`}
function ownHead(){const L=WL.items.length?linkFor(WL.items):null,canShare=typeof navigator.share=="function";
 return`<div class="wact${canShare?"":" wact1"}" role="group" aria-label="Compartilhar e guardar a lista"><button type="button" class="btn p" data-wa="link">Copiar link da lista</button>${canShare?'<button type="button" class="btn" data-wa="share">Compartilhar</button>':""}<button type="button" class="btn" data-wa="bk">⬇ Salvar backup</button><button type="button" class="btn" data-wa="rs">⬆ Restaurar backup</button><button type="button" class="btn" data-wa="txt">Copiar como texto</button><button type="button" class="btn" data-wa="csv">Baixar CSV</button></div>
<details class="wlkd" id="wsh-ld"${linkOpen?" open":""}><summary>Ver o link e as opções</summary><label class="ck"><input type="checkbox" id="wsh-notes"${inclNotes?" checked":""}> Incluir minhas notas no link (quem abrir vai ler o que você escreveu)</label><input class="in" id="wsh-lk" readonly aria-label="Link da sua lista" value="${esc(L?L.url:"")}"><small class="sub" id="wsh-ln"></small><p class="sub">A lista vai dentro do próprio link: nada é enviado a um servidor. Quem abrir vê a lista numa tela separada e escolhe se quer adicioná-la à própria lista.</p></details>`}
function render(keep){const el=qs("#wsh");if(!el)return;const y=el.scrollTop,ro=!!SH,list=ro?SH.items:WL.items,n=list.length;
 let h=`<div class="gw wsh"><h2 id="wsh-h" tabindex="-1">${ro?"Lista compartilhada":"Lista de desejos"}</h2>`;
 if(ro){const have=SH.items.filter(x=>find(x.id)).length;
  h+=`<section class="wbn" role="region" aria-label="Lista compartilhada"><b>Esta é uma lista compartilhada com você</b><p>${plural(n,"câmera","câmeras")}. Ela não muda a sua lista até você escolher adicioná-la.${have?` Você já tem ${have==n?"todas":have} na sua lista.`:""}${SH.bad?` ${plural(SH.bad,"item do link não foi reconhecido e ficou","itens do link não foram reconhecidos e ficaram")} de fora.`:""}</p><div class="tch"><button type="button" class="btn p" data-wa="adopt">Adicionar todas à minha lista</button><button type="button" class="btn" data-wa="close">Fechar</button></div></section>`}
 else h+=`<p class="sub wint">As câmeras que você quer comprar. A lista fica salva só neste navegador: para levá-la a outro aparelho ou mandar para alguém, use o link ou o backup. Ela é diferente de <b>Minha coleção</b>, onde ficam as câmeras que você já tem.</p>${mem?'<p class="wmem" role="status">Este navegador não deixa guardar dados desta página. Sua lista vale só enquanto a página estiver aberta. Use <b>⬇ Salvar backup</b> para não perdê-la.</p>':""}`;
 if(!n&&!ro)h+=emptyHTML();
 else{h+=summary(list)+(ro?"":ownHead())+`<div class="rs wl">${sortedList(list).map(x=>card(x,ro)).join("")}</div>`}
 h+=`<input type="file" id="wsh-rf" accept=".json,application/json" hidden></div>`;
 el.innerHTML=h;el.scrollTop=y;updateLinkBox();lazyPhotos(el);
 if(keep){const f=qs(keep,el);if(f)f.focus({preventScroll:true})}}
/* fotos: só buscam quando o cartão aparece na tela (a lista pode ter centenas) */
function lazyPhotos(root){if(typeof phLazy!="function")return;if(io){io.disconnect();io=null}
 if(!("IntersectionObserver" in window)){phLazy(root);return}
 io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){io.unobserve(en.target);phLazy(en.target)}}),{rootMargin:"300px"});
 qa("article[data-wid]",root).forEach(c=>io.observe(c))}
function enter(){if(badLink){badLink=false;toast("O link que você abriu não tem câmeras que eu reconheça. Aqui está a sua lista.")}
 render();
 if(SH)queueMicrotask(()=>{try{history.replaceState(null,"",SH.src.charAt(0)=="#"?SH.src:"#"+SH.src)}catch(e){}})}   /* mantém o #w= na barra, para o link poder ser copiado de lá */

/* ---------- eventos ---------- */
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
 const wi=t.closest("[data-wi]");if(wi){e.preventDefault();toggleWish(wi.dataset.wi);return}
 const el=qs("#wsh");if(!el||!el.contains(t))return;
 let b;
 if(b=t.closest("[data-wa]")){const a=b.dataset.wa;
  if(a=="link")copyLink();else if(a=="share")shareLink();else if(a=="bk")backup();else if(a=="txt")copyAsText();else if(a=="csv")saveCsv();
  else if(a=="rs"){const f=qs("#wsh-rf");f.value="";f.click()}
  else if(a=="adopt")adopt();else if(a=="close")exitShared(true);
  return}
 if(b=t.closest("[data-wp]")){setPri(b.dataset.wid,+b.dataset.wp);return}
 if(b=t.closest("[data-wrm]")){removeItem(b.dataset.wrm);return}
 if(b=t.closest("[data-wbuy]")){bought(b.dataset.wbuy);return}
 if(b=t.closest("[data-wmk]")){WL.mk=b.dataset.wmk;writeStore();render('[data-wmk="'+WL.mk+'"]');return}
 if(b=t.closest("[data-wgo]")){window.tab(b.dataset.wgo)}});
document.addEventListener("change",e=>{const t=e.target;
 if(t.id=="wsh-rf"&&t.files&&t.files[0]){restore(t.files[0]);t.value=""}
 else if(t.id=="wsh-s"){WL.s=t.value;writeStore();render("#wsh-s")}
 else if(t.id=="wsh-notes"){inclNotes=t.checked;updateLinkBox()}});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset&&t.dataset.wn){const it=find(t.dataset.wn);if(it){it.n=cleanNote(t.value);saveSoon();updateLinkBox()}}});
document.addEventListener("focusin",e=>{if(e.target.id=="wsh-lk")e.target.select()});
document.addEventListener("toggle",e=>{if(e.target.id=="wsh-ld")linkOpen=e.target.open},true);

/* ---------- ligação com as abas e com os links #w= ---------- */
const _th=window.tabHook;
window.tabHook=function(k){if(_th)_th.apply(this,arguments);if(k=="wsh")enter()};
/* quem cola um link #w= com o site já aberto */
function checkHash(){let h="";try{h=location.hash}catch(e){return}
 if(!/(^#|&)w=/.test(h))return;
 const fresh=!(SH&&SH.src===h);if(fresh)openShared(h);
 if(qs("#app").classList.contains("hide")){qs("#hero").classList.add("gone");qs("#open").click()}
 if(fresh||window.__ct!="wsh")window.tab("wsh",true)}   /* "voltar" até um #w= também reabre a lista recebida */
addEventListener("hashchange",checkHash);
addEventListener("popstate",()=>setTimeout(checkHash,0));

readStore();
try{if(/(^#|&)w=/.test(location.hash))openShared(location.hash)}catch(e){}
badge();
})();
