/* ===== Ficha técnica estruturada (dados/fichas.json) e comparador de até 6 câmeras =====
   - fichaHtml(c): bloco "Ficha técnica" da ficha da câmera (chamado em info(), 01-base1.js).
   - Substitui table(), bar() e tog() de 01-base1.js: comparação com até CMPMAX câmeras, linhas agrupadas,
     destaque do que muda e do melhor valor, filtro "só diferenças" e link para compartilhar (#c=id1,id2…).
   - Preço de nova no Brasil é ESTIMADO: preço de lançamento nos EUA × câmbio × IMPN (impostos e margem). */
(function(){
const FT=(DADOS.fichas&&DADOS.fichas.fichas)||{};
window.FICHA=FT;
const CMPMAX=6,IMPN=1.45;
window.CMPMAX=CMPMAX;
const n1=(v,d)=>Number(v).toLocaleString("pt-BR",{maximumFractionDigits:d||0});
const novaBR=f=>f&&f.msrp?rbrl(f.msrp*DOL*IMPN):null;
window.ftNovaBR=c=>novaBR(FT[c.id]);
const isoMax=f=>{const m=String(f.iso||"").replace(/\./g,"").match(/[–-]\s*(\d+)/);return m?+m[1]:null};
const fpsMax=f=>{const m=String(f.fps||"").match(/^(\d+(?:,\d+)?)/);return m?+m[1].replace(",","."):null};
const vidRank=f=>{const v=String(f.vid||"");const k=v.match(/(\d+(?:,\d+)?)K/g);if(!k)return /Full HD/.test(v)?2:/HD/.test(v)?1:0;return Math.max(...k.map(x=>+x.replace("K","").replace(",",".")))};
const FMR={"Médio formato":9,"Full frame":8,"35mm":8,"APS-H":7,"APS-C":6,"Micro 4/3":5,"1,5″":4.5,"1″":4,"2/3″":3,"1/1,7″":2.5,"1/1,8″":2.4,"1/2,3″":2,"≤1/2,7″":1};
const fpsTxt=f=>f.fps=="—"?"—":esc(String(f.fps).replace(/^([\d,]+)/,"$1 fps"));
const ibisTxt=f=>f.ibis>0?`Sim, até ${n1(f.ibis,1)} stops`:"Não (só na lente)";
const vedTxt=f=>f.ved===true?"Sim":f.ved===false?"Não":"—";
const srcTxt=f=>f.src?`Conferido em <a href="${esc(f.src)}" target="_blank" rel="noopener noreferrer">${esc(new URL(f.src).hostname.replace(/^www\./,""))} ↗</a>.`:f.ac?"⚠ Câmera recente: dados ainda a conferir.":"Especificação do fabricante no lançamento.";

/* ---------- bloco da ficha da câmera ---------- */
window.fichaHtml=function(c){const f=FT[c.id];if(!f)return"";const nv=novaBR(f);
 return`<section class="ftb" aria-label="Ficha técnica"><h3>Ficha técnica</h3><dl class="ftg">`+
 `<dt>Resolução</dt><dd>${n1(f.mp,1)} MP · ${esc(c.fm)}</dd>`+
 `<dt>Foco automático</dt><dd>${esc(f.af)}</dd>`+
 `<dt>ISO nativo</dt><dd>${esc(f.iso)}</dd>`+
 `<dt>Vídeo</dt><dd>${esc(f.vid)}</dd>`+
 `<dt>Estabilização no corpo</dt><dd>${ibisTxt(f)}</dd>`+
 `<dt>Rajada</dt><dd>${fpsTxt(f)}</dd>`+
 `<dt>Peso</dt><dd>${n1(f.g)} g (com bateria)</dd>`+
 `<dt>Vedação</dt><dd>${vedTxt(f)}</dd>`+
 `<dt>Lançamento</dt><dd>US$ ${n1(f.msrp)} (corpo, EUA)</dd>`+
 (nv?`<dt>Nova no Brasil</dt><dd>≈ R$ ${n1(nv)} <span class="vb es" title="Estimativa: preço de lançamento × câmbio × ${String(IMPN).replace(".",",")}">≈ estimado</span></dd>`:"")+
 `</dl><p class="sub">${srcTxt(f)}</p></section>`};

/* ---------- barra de comparação ---------- */
window.bar=function(){const b=$("#bar");b.classList.toggle("on",cmp.length>0);
 b.innerHTML=`<b>Comparar</b>${cmp.map(i=>`<span class="cp">${esc(B[i].n)}<button data-cmp="${i}" aria-label="Remover ${esc(B[i].n)}">×</button></span>`).join("")}<button class="btn p" id="go" ${cmp.length<2?"disabled":""}>Ver ${cmp.length}/${CMPMAX}</button>`};
window.tog=function(id){const i=cmp.indexOf(id);
 if(i>=0)cmp.splice(i,1);else if(cmp.length<CMPMAX)cmp.push(id);else{toast("A comparação aceita até "+CMPMAX+" câmeras. Remova uma antes.");return}
 bar();if(sel)info();
 if(!$("#modal").hidden&&$("#mc .cmpt")){if(cmp.length>=2)table(true);else $("#modal").hidden=true}};

/* ---------- tabela de comparação ---------- */
let SODIF=false;
/* cada linha: [rótulo, texto(c), número(c) para achar o melhor, "max"|"min"] ou {g:"grupo"} */
const ROWS=()=>[
 {g:"Geral"},
 ["Marca",c=>esc(c.b)],["Ano",c=>c.y],["Tipo",c=>esc(c.t)],["Nível",c=>esc(TN[c.tr])],
 ["Encaixe",c=>esc(c.mts.join(" + "))+(c.fixed?" (não removível)":"")],["Objetiva",c=>esc(c.lens||"—")],
 {g:"Ficha técnica"},
 ["Resolução",c=>FT[c.id]?n1(FT[c.id].mp,1)+" MP":"—",c=>FT[c.id]&&FT[c.id].mp,"max"],
 ["Sensor",c=>esc(c.fm),c=>FMR[c.fm],"max"],
 ["Foco automático",c=>FT[c.id]?esc(FT[c.id].af):"—"],
 ["ISO nativo",c=>FT[c.id]?esc(FT[c.id].iso):"—",c=>FT[c.id]&&isoMax(FT[c.id]),"max"],
 ["Vídeo",c=>FT[c.id]?esc(FT[c.id].vid):"—",c=>FT[c.id]&&vidRank(FT[c.id]),"max"],
 ["Estabilização no corpo",c=>FT[c.id]?ibisTxt(FT[c.id]):"—",c=>FT[c.id]&&FT[c.id].ibis,"max"],
 ["Rajada",c=>FT[c.id]?fpsTxt(FT[c.id]):esc(c.f),c=>FT[c.id]&&fpsMax(FT[c.id]),"max"],
 ["Peso",c=>FT[c.id]?n1(FT[c.id].g)+" g":"—",c=>FT[c.id]&&FT[c.id].g,"min"],
 ["Vedação",c=>FT[c.id]?vedTxt(FT[c.id]):"—"],
 ["Sensor / filme (texto)",c=>esc(c.s)],
 {g:"Preço"},
 ["Lançamento (EUA)",c=>FT[c.id]?"US$ "+n1(FT[c.id].msrp):"—",c=>FT[c.id]&&FT[c.id].msrp,"min"],
 ["Nova no Brasil ≈",c=>{const v=novaBR(FT[c.id]);return v?"≈ R$ "+n1(v):"—"},c=>novaBR(FT[c.id]),"min"],
 ["Usada · Brasil",c=>ptxt(c,"br"),c=>pbrl(c,"br"),"min"],
 ["Usada · Japão",c=>ptxt(c,"jp"),c=>pbrl(c,"jp"),"min"],
 ["Usada · EUA",c=>ptxt(c,"us"),c=>pbrl(c,"us"),"min"],
];
window.table=function(keep){const m=cmp.map(i=>B[i]).filter(Boolean);if(m.length<1)return;
 const sc=keep&&$("#mc .cmpw")?$("#mc .cmpw").scrollLeft:0;
 let body="",grp="",nd=0;
 ROWS().forEach(r=>{if(r.g){grp=`<tr class="cg"><th scope="rowgroup" colspan="${m.length+1}">${r.g}</th></tr>`;return}
  const tx=m.map(c=>String(r[1](c))),dif=new Set(tx).size>1;if(dif)nd++;
  if(SODIF&&!dif)return;
  let best=null;if(r[2]&&dif){const v=m.map(c=>{const x=r[2](c);return typeof x=="number"&&isFinite(x)&&x>0?x:null}),ok=v.filter(x=>x!=null);
   if(ok.length>=2&&new Set(ok).size>1){const b=r[3]=="min"?Math.min(...ok):Math.max(...ok);best=v.map(x=>x===b)}}
  if(grp){body+=grp;grp=""}
  body+=`<tr class="${dif?"df":""}"><th scope="row">${r[0]}</th>${tx.map((t,i)=>`<td${best&&best[i]?' class="bst"':""}>${t}${best&&best[i]?'<span class="ft-sr"> (melhor)</span>':""}</td>`).join("")}</tr>`});
 const hd=m.map(c=>`<th scope="col"><span class="nb">${esc(c.b)} · ${c.y}</span><span class="cmpn">${esc(c.n)}</span><button class="ib cpx" data-cmp="${c.id}" aria-label="Tirar ${esc(c.n)} da comparação" title="Tirar da comparação">×</button></th>`).join("");
 const semF=m.filter(c=>!FT[c.id]).length;
 $("#mc").innerHTML=`<div class="mh"><b>Comparação · ${m.length} câmeras</b><button class="btn" data-x>Fechar</button></div>
<div class="cmpo"><label class="cmpd"><input type="checkbox" id="cmp-dif"${SODIF?" checked":""}> Mostrar só o que muda (${nd} ${nd==1?"linha":"linhas"})</label><button class="btn" type="button" id="cmp-lk">Copiar link da comparação</button></div>
<div class="cmpw" tabindex="0" role="region" aria-label="Tabela de comparação, role para o lado"><table class="cmpt"><thead><tr><th scope="col"><span class="ft-sr">Item</span></th>${hd}</tr></thead><tbody>${body}</tbody></table></div>
<p class="sub"><span class="cmpk df">Faixa colorida</span> = linhas em que as câmeras diferem. <span class="cmpk bst">Destaque verde</span> = melhor valor da linha (mais resolução, ISO, vídeo, estabilização e rajada; menos peso e preço). ${semF?`${semF==1?"Uma câmera ainda não tem":semF+" câmeras ainda não têm"} ficha técnica completa (modelos antigos ou de filme). `:""}Nova no Brasil = preço de lançamento nos EUA × câmbio × ${String(IMPN).replace(".",",")} (estimativa de impostos e margem; promoções e a idade do modelo mudam muito esse valor). Usadas: ✓ = visto em anúncio ou loja; ≈ = estimado. <button class="lk" data-px type="button">Como calculamos</button></p>`;
 $("#modal").hidden=false;if(sc)$("#mc .cmpw").scrollLeft=sc};

document.addEventListener("change",e=>{if(e.target.id=="cmp-dif"){SODIF=e.target.checked;table(true);const x=$("#cmp-dif");if(x)x.focus()}});
document.addEventListener("click",e=>{if(e.target.id!="cmp-lk")return;
 const u=location.href.split("#")[0]+"#c="+cmp.join(",");
 const done=()=>toast("Link da comparação copiado");
 try{navigator.clipboard.writeText(u).then(done,()=>prompt("Copie o link:",u))}catch(x){prompt("Copie o link:",u)}});

/* ---------- link direto #c=id1,id2 ---------- */
(function(){const q=new URLSearchParams(location.hash.slice(1));if(!q.has("c"))return;
 const ids=[...new Set(String(q.get("c")).split(","))].filter(i=>B[i]).slice(0,CMPMAX);if(!ids.length)return;
 $("#hero").classList.add("gone");
 Promise.resolve().then(()=>{$("#open").click();cmp.length=0;ids.forEach(i=>cmp.push(i));bar();if(cmp.length>=2)table()})})();
bar();
})();
