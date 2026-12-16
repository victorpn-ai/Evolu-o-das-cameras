/* ===== Preços por mercado: Brasil, Japão e EUA ===== */
/* Dados em dados/precos.json: câmbio, fatores por tipo de câmera e "âncoras" (preços vistos em anúncios reais).
   Quando existe uma âncora para o modelo naquele mercado, o preço é "visto" (✓). Sem âncora, ele é estimado (≈):
   preço base dos EUA × câmbio × fator do tipo de câmera naquele mercado. */
const PD=DADOS.precos||{},PCB=PD.cambio||{};
const MKT=[{k:"br",n:"Brasil",s:"R$",de:"no mercado brasileiro (OLX, Mercado Livre, Enjoei)"},{k:"jp",n:"Japão",s:"¥",de:"no mercado japonês (lojas de usados e marketplaces)"},{k:"us",n:"EUA",s:"US$",de:"no mercado americano (KEH, MPB, eBay)"}];
const MKB={};MKT.forEach(m=>MKB[m.k]=m);
const FXL={us:1,br:DOL,jp:PCB.JPY||150};            // moeda local por US$
const SEGN={mf:"Médio formato",inst:"Instantâneas",cl:"Clássicas (caixa, fole, TLR)",leica:"Leica de filme",tele:"Telemétricas",cf:"Compactas de filme",slr:"SLR de filme",dslr1:"DSLR até 2011",dslr2:"DSLR de 2012 em diante",mir1:"Mirrorless até 2015",mir2:"Mirrorless de 2016 em diante",cd1:"Compactas digitais até 2011",cd2:"Compactas digitais de 2012 em diante"};
function seg(c){if(c.fm=="Médio formato")return"mf";if(c.l==7)return"inst";if(c.l==0)return"cl";if(c.b=="Leica"&&c.l<4)return"leica";if(c.l==1)return"tele";if(c.l==2)return"cf";if(c.l==3)return"slr";if(c.l==4)return c.y<2012?"dslr1":"dslr2";if(c.l==5)return c.y<2016?"mir1":"mir2";return c.y<2012?"cd1":"cd2"}
const ANC={};(PD.ancoras||[]).forEach(a=>{(ANC[a.id+"|"+a.m]=ANC[a.id+"|"+a.m]||[]).push(a)});
function rndP(v,k){const s=k=="jp"?(v<10000?500:v<100000?1000:5000):k=="us"?(v<100?5:v<1000?10:50):(v<1000?10:v<5000?50:100);return Math.max(s,Math.round(v/s)*s)}
const PCACHE={};
/* devolve {lo,hi,conf:"v"|"e",a:[âncoras],seg,f} em moeda local, ou null */
function pm(c,k){const key=c.id+"|"+k;if(key in PCACHE)return PCACHE[key];let r=null;const as=ANC[key];
if(as){const lo=Math.min(...as.map(a=>a.min)),hi=Math.max(...as.map(a=>a.max));r={lo,hi,conf:"v",a:as,seg:seg(c)}}
else{const p=prr(c);if(p){const s=seg(c),f=((PD.fatores||{})[s]||{})[k],fx=f==null?1:f;r={lo:rndP(p[0]*FXL[k]*fx,k),hi:rndP(p[1]*FXL[k]*fx,k),conf:"e",seg:s,f:fx}}}
return PCACHE[key]=r}
const toBRL=(v,k)=>k=="br"?v:v/FXL[k]*DOL;
const mid=(r)=>(r.lo+r.hi)/2,rbrl=v=>v<1000?Math.round(v/10)*10:Math.round(v/50)*50;
function pbrl(c,k){const r=pm(c,k);return r?toBRL(mid(r),k):null}                // R$ equivalente (para ordenar e filtrar)
function pfmt(v,k){const m=MKB[k];return m.s+" "+Math.round(v).toLocaleString("pt-BR")}
function prange(c,k){const r=pm(c,k);if(!r)return"—";return r.lo==r.hi?pfmt(r.lo,k):pfmt(r.lo,k)+" a "+Math.round(r.hi).toLocaleString("pt-BR")}
function pbadge(r,short){if(!r)return"";return r.conf=="v"?`<span class="vb ok" title="Preço visto em anúncios ou lojas">${short?"":"✓ "}visto</span>`:`<span class="vb es" title="Preço estimado, sem anúncio conferido para este modelo">${short?"":"≈ "}estimado</span>`}
function psrc(r){if(!r||r.conf!="v")return"";const a=r.a[0];const lk=a.url&&/^https:\/\//.test(a.url)?`<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.fonte)}</a>`:esc(a.fonte);return` <small class="sub">${lk}, ${esc(a.data)}${a.obs?" · "+esc(a.obs):""}</small>`}
/* bloco da ficha */
function pxBlock(c){const rows=MKT.map(m=>{const r=pm(c,m.k);if(!r)return`<div class="pr"><b>${m.n}</b><span>sem estimativa</span></div>`;
const eq=m.k=="br"?"":` <small class="sub">≈ R$ ${rbrl(toBRL(mid(r),m.k)).toLocaleString("pt-BR")}</small>`;
return`<div class="pr"><b>${m.n}</b><span>${prange(c,m.k)}${eq}</span>${pbadge(r)}${psrc(r)}</div>`}).join("");
return`<div class="pm">${rows}</div><button class="lk" data-px type="button">Como calculamos os preços</button>`}
/* texto simples (comparação e planilha) */
function ptxt(c,k){const r=pm(c,k);return r?prange(c,k)+(r.conf=="v"?" ✓":" ≈"):"—"}
/* janela explicativa */
function pxModal(){const fx=PD.fatores||{},an=PD.ancoras||[];const nA={};an.forEach(a=>{const s=a.seg||(B[a.id]?seg(B[a.id]):"");nA[s+"|"+a.m]=(nA[s+"|"+a.m]||0)+1});
const tb=Object.keys(SEGN).filter(s=>fx[s]).map(s=>`<tr><th>${esc(SEGN[s])}</th>${["br","jp","us"].map(k=>{const n=(fx[s].n||{})[k]||0;return`<td>${fx[s][k]!=null?"× "+String(fx[s][k]).replace(".",","):"—"}${n?` <small class="sub">(${n} ${n>1?"preços":"preço"})</small>`:` <small class="sub">(sem preço visto)</small>`}</td>`}).join("")}</tr>`).join("");
const vn=k=>an.filter(a=>a.m==k).length;
$("#mc").innerHTML=`<div class="mh"><b>Como calculamos os preços</b><button class="btn" data-x>Fechar</button></div><div class="mo2 pxm">
<p>Cada câmera tem três preços de <b>usado</b>, um para cada mercado, porque a mesma câmera custa valores bem diferentes em cada país. Os valores são de referência para você saber se um anúncio está caro ou barato. Não trate como preço fechado.</p>
<h3>O selo ao lado de cada preço</h3>
<p><span class="vb ok">✓ visto</span> Encontramos anúncios ou preços de loja desse modelo naquele mercado e usamos a faixa observada. A fonte e a data aparecem ao lado. Hoje são ${vn("br")} no Brasil, ${vn("jp")} no Japão e ${vn("us")} nos EUA.</p>
<p><span class="vb es">≈ estimado</span> Não achamos anúncio desse modelo. O valor é calculado: <b>preço de referência nos EUA</b> × <b>câmbio</b> × <b>fator do tipo de câmera</b>. O fator vem dos modelos do mesmo tipo em que temos preço visto naquele mercado. Onde não há nenhum, usamos a média dos tipos parecidos. É o selo mais comum, então trate como ordem de grandeza.</p>
<h3>Fatores de preço por tipo de câmera</h3>
<p class="sub">Quanto cada mercado paga, em relação ao preço de referência do nosso cadastro, já com o câmbio. "× 1,3" quer dizer 30% acima da referência; "× 0,5" quer dizer metade. Onde não achamos preço visto, o fator vem da média dos tipos parecidos (digitais ou de filme).</p>
${tb?`<div style="overflow:auto"><table class="pxt"><thead><tr><th>Tipo</th><th>Brasil</th><th>Japão</th><th>EUA</th></tr></thead><tbody>${tb}</tbody></table></div>`:`<p class="sub">Ainda sem fatores calculados.</p>`}
${Object.keys(PD.ajustes||{}).length?`<p class="sub"><b>Ajustes manuais:</b> ${Object.entries(PD.ajustes).map(([s,v])=>esc(SEGN[s]||s)+" ("+Object.keys(v).filter(k=>k!="motivo").map(k=>MKB[k].n+" × "+String(v[k]).replace(".",",")).join(", ")+"): "+esc(v.motivo||"")).join(" ")}</p>`:""}<h3>Lentes</h3>
<p>As lentes seguem a mesma ideia, com uma diferença: <b>não há calibração própria</b>. Cada lente traz uma faixa de preço de <b>usada</b> em dólar (mercado internacional: eBay, KEH, MPB). Se achamos um preço <span class="vb ok">✓ visto</span> naquele país, com fonte e data, ele aparece no lugar. Se não, o selo é <span class="vb es">≈ estimado</span>: a faixa em dólar × o câmbio × um <b>fator geral</b>, igual para todas as lentes do mesmo grupo (lentes com foco automático usam o fator das câmeras digitais; lentes manuais, o das de filme). Por isso a estimativa de uma lente é mais grosseira que a de uma câmera.</p>
${(()=>{const p=(PD.fatores||{}).prior,f=g=>["br","jp","us"].map(k=>MKB[k].n+" × "+String(p[g][k]).replace(".",",")).join(", ");return p&&p.dig&&p.fil?`<p class="sub">Fatores gerais de hoje. Lentes automáticas: ${f("dig")}. Lentes manuais: ${f("fil")}.</p>`:""})()}
<h3>Câmbio usado</h3>
<p>US$ 1 = R$ ${String(DOL).replace(".",",")}${PCB.JPY?` e US$ 1 = ¥ ${String(PCB.JPY).replace(".",",")}`:""}${PCB.data?` (${esc(PCB.data)})`:` (${FXD})`}. Os valores em ¥ e US$ são convertidos para reais só para ordenar e comparar mercados.</p>
<h3>O que os preços não incluem</h3>
<ul><li>Frete, imposto de importação e taxa de compra no exterior. Importar do Japão ou dos EUA costuma somar de 60% a 100% ao preço.</li><li>Estado do exemplar, acessórios, lente junto e número de disparos mudam muito o valor. A faixa é de corpo ou kit simples em estado de uso normal.</li><li>Modelos raros ou de coleção variam de anúncio para anúncio e a faixa pode ficar larga.</li><li>Preços mudam. Confira nos botões OLX, Enjoei, Mercado Livre e Google, na ficha de cada câmera.</li></ul>
${an.length?`<h3>Preços vistos (${an.length})</h3><details><summary>Mostrar todos</summary><div class="sub pxa">${an.map(a=>`<div><b>${esc(a.nome||(B[a.id]?B[a.id].n:a.id))}</b> · ${esc(MKB[a.m].n)}: ${pfmt(a.min,a.m)}${a.max!=a.min?" a "+Math.round(a.max).toLocaleString("pt-BR"):""} · ${a.url&&/^https:\/\//.test(a.url)?`<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.fonte)}</a>`:esc(a.fonte)}, ${esc(a.data)}</div>`).join("")}</div></details>`:""}
</div>`;$("#modal").hidden=false}
document.addEventListener("click",e=>{if(e.target.closest("[data-px]")){e.preventDefault();pxModal()}});
