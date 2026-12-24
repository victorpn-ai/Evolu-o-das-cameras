/* ===== Parte 2: preços em R$, conferência, lentes, fotos, busca ===== */
const DOL=(DADOS.precos&&DADOS.precos.cambio&&DADOS.precos.cambio.BRL)||5.78,FXD=(DADOS.precos&&DADOS.precos.cambio&&DADOS.precos.cambio.data)||"";
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const num=n=>Math.round(n).toLocaleString("pt-BR");
const fxs=String(DOL).replace(".",",");
function prr(c){const m=String(c.$).match(/\d[\d.]*/g);if(!m)return null;const v=m.map(x=>+x.replace(/\./g,""));return[v[0],v[v.length-1]]}
const rr=n=>num(n<1000?Math.round(n/10)*10:Math.round(n/50)*50);
function brl(c){const p=prr(c);return p?(p[0]==p[1]?"R$ "+rr(p[0]*DOL):"R$ "+rr(p[0]*DOL)+" a "+rr(p[1]*DOL)):"—"}
function pxs(c){const p=prr(c);return p?`~${brl(c)} <small class="sub">(US$ ${esc(String(c.$).replace("–"," a "))} × ${fxs})</small>`:"sem estimativa"}

/* conferência: o que foi checado em fonte */
const VS=DADOS.fontes,CORR=DADOS.correcoes,TOCHK=DADOS.aconferir,VER={};
C.forEach(c=>{if(c.vs)VER[c.id]=c.vs});
function vst(c){return VER[c.id]?`✓ Ano conferido: ${esc(VS[VER[c.id]])}`+(TOCHK[c.id]?`<br>⚠ ${esc(TOCHK[c.id])}`:""):`⚠ A conferir (sem checagem em fonte)`+(TOCHK[c.id]?`<br>${esc(TOCHK[c.id])}`:"")+(c.y>=2025?" · lançamento recente":"")}
function vtxt(c){return VER[c.id]?"Conferido":"A conferir"}

/* encaixes: flange (mm), círculo de imagem coberto (diagonal, mm), anel de abertura (1 = sim) */
const FL=[["Canon EF",44,43,0],["Canon EF-S",44,28,0],["Canon RF",20,43,0],["Canon RF-S",20,28,0],["Canon EF-M",18,28,0],["Canon FD",42,43,1],["Canon FL",42,43,1],["M39 (rosca)",28.8,43,1],["Nikon F",46.5,43,1],["Nikon Z",16,43,0],["Nikon 1 (CX)",17,16,0],["Sony E",18,43,0],["Sony A (Minolta)",44.5,43,0],["Minolta SR/MD",43.5,43,1],["Leica M",27.8,43,1],["Leica L",20,43,0],["Leica R",47,43,1],["Pentax K",45.46,43,1],["Pentax Q",9.2,8,0],["Micro Four Thirds",19.25,22,0],["Four Thirds",38.67,22,0],["Olympus OM",46,43,1],["M42 (rosca)",45.5,43,1],["Contax/Yashica C/Y",45.5,43,1],["Fujifilm X",17.7,28,1],["Fujifilm GF",26.7,55,1],["Hasselblad V",74.9,79,1],["Hasselblad H",61.63,67,0],["Hasselblad XCD",18,55,0],["Mamiya 645",63.3,70,1],["Mamiya RB",111,90,1],["Mamiya RZ",105.7,90,0],["Pentax 67",84.95,90,1],["Pentax 645",70.87,70,1],["Canon R",42,43,1],["Nikon S",34.85,43,1],["Olympus Pen F",28.95,30,1],["Contax G",29,43,1],["Contax N",48,43,0],["Contax 645",64,70,0],["Leica S",53,54,0],["Bronica ETR",69,70,1],["Bronica SQ",85,79,1],["Bronica GS",85,90,1],["Mamiya 6",56.2,79,1],["Mamiya 7",59,90,1],["Rollei 6000",74,79,0],["Pentacon Six (baioneta)",74.1,79,1],["Hasselblad 1600F",82.1,79,1]];
const FLM={};FL.forEach(x=>FLM[x[0]]=x);
/* FL e FD têm a mesma trava: uma entra na câmera da outra, sem acoplar a abertura */
const FLFD=(a,b)=>a=="Canon FL"&&b=="Canon FD"||a=="Canon FD"&&b=="Canon FL",FLFDT="Os encaixes FL e FD têm a mesma trava: a lente entra direto, com a luz medida na abertura de trabalho (a imagem do visor escurece).";
const SD={"35mm":43,"Full frame":43,"APS-H":34,"APS-C":28,"Micro 4/3":22,"1,5″":23,"1″":16,"2/3″":11,"1/1,7″":9,"1/1,8″":9,"1/2,3″":7.7,"≤1/2,7″":6};
const MC={};C.forEach(c=>c.mts.forEach(t=>MC[t]=(MC[t]||0)+1));
function mcol(n){const k=n.split(/[ /(]/)[0],m={Canon:BR.Canon,Nikon:BR.Nikon,Sony:BR.Sony,Leica:BR.Leica,Pentax:BR.Pentax,Hasselblad:BR.Hasselblad,Mamiya:BR.Mamiya,Fujifilm:BR.Fujifilm,Olympus:BR.Olympus,Minolta:BR.Minolta,Contax:BR.Contax,Micro:BR.Panasonic,Four:BR.Panasonic};return m[k]||"#64748b"}
const sh=n=>MSH[n]||n;
function adaptable(c){if(c.fixed)return null;const m=c.mts[0],f=FLM[m];if(!f)return null;const sd=c.fm=="Médio formato"?f[2]:(SD[c.fm]||0);if(!sd)return null;return FL.filter(x=>x[0]!=m&&!c.mts.includes(x[0])&&x[1]>f[1]+.4&&x[2]>=sd*.97).sort((a,b)=>(MC[b[0]]||0)-(MC[a[0]]||0))}
function lensTxt(c){if(c.fixed)return"Lente fixa: não aceita outras objetivas";const f=FLM[c.mts[0]];if(!f)return"Encaixe nativo: "+esc(c.mts.join(" + "));const a=adaptable(c)||[];return`Nativo ${esc(c.mts.map(sh).join(" + "))} (flange ${String(f[1]).replace(".",",")} mm)`+(a.length?`<br>Adaptador simples (sem vidro): ${a.slice(0,8).map(x=>esc(sh(x[0]))).join(", ")}${a.length>8?` e mais ${a.length-8}`:""}`:`<br>Sem adaptador simples (o flange é longo ou o sensor é grande demais)`)+` <button class="lk" data-lensfor="${c.id}">Calcular →</button>`}
const OFF={"Canon EF>Canon RF":"Adaptador oficial Canon EF-EOS R: mantém foco automático, estabilização e controle de abertura.","Canon EF-S>Canon RF":"O mesmo adaptador oficial EF-EOS R: mantém foco automático e estabilização (em full frame a imagem é recortada).","Canon EF>Canon RF-S":"Adaptador oficial Canon EF-EOS R: mantém foco automático, estabilização e controle de abertura.","Canon EF-S>Canon RF-S":"Adaptador oficial Canon EF-EOS R: mantém foco automático e estabilização.","Canon EF>Canon EF-M":"Adaptador oficial Canon EF-EOS M: mantém foco automático e estabilização.","Canon EF-S>Canon EF-M":"Adaptador oficial Canon EF-EOS M: mantém foco automático e estabilização.","Nikon F>Nikon Z":"Adaptador oficial FTZ/FTZ II: foco automático só em lentes AF-S, AF-P e AF-I; lentes AI/AI-S funcionam no manual.","Sony A (Minolta)>Sony E":"Adaptadores oficiais Sony LA-EA: com foco automático nas lentes Sony A (alguns modelos têm motor próprio).","Four Thirds>Micro Four Thirds":"Adaptador oficial Olympus/Panasonic: mantém foco automático em lentes Four Thirds compatíveis."};
function verdict(a,b){const A=FLM[a],Bm=FLM[b];if(a==b)return{k:"ok",t:"Encaixe nativo",l:["A lente entra direto, sem adaptador."]};if(FLFD(a,b))return{k:"ok",t:"Entra direto",l:[FLFDT]};const d=A[1]-Bm[1],cov=A[2]>=Bm[2]*.97,l=[];
if(d>.4){l.push(`Espaçador de ${d.toFixed(2).replace(".",",")} mm entre a lente e a câmera: um adaptador sem vidro, que não degrada a imagem e preserva o foco no infinito.`);
if(OFF[a+">"+b])l.push(OFF[a+">"+b]);else l.push("Adaptadores de terceiros costumam ser mecânicos: sem foco automático, sem estabilização e, em lentes sem anel de abertura, com a abertura travada.");
if(!A[3]&&!OFF[a+">"+b])l.push("Esta lente não tem anel de abertura: a câmera a controla por contatos elétricos. Um adaptador sem eletrônica deixa a abertura fixa.");
if(A[3])l.push("A lente tem anel de abertura: você ajusta a abertura nela mesma e mede a luz na câmera.");
if(!cov)l.push(`A lente foi pensada para sensores menores (círculo de imagem ≈ ${A[2]} mm; o sensor pede ≈ ${Bm[2]} mm): haverá vinheta ou será preciso recortar a imagem.`);
return{k:cov?"ok":"mid",t:cov?"Dá para adaptar, com espaçador simples":"Dá para adaptar, mas a imagem perde cobertura",l}}
if(d>=-.4){l.push("Os flanges são praticamente iguais: não sobra espaço para um adaptador. Só trocando a baioneta da câmera ou da lente.");return{k:"no",t:"Não há adaptador simples",l}}
l.push(`A lente precisa ficar ${(-d).toFixed(1).replace(".",",")} mm mais perto do sensor do que a câmera permite.`,"Só existem adaptadores com lente extra (óptica), que perdem luz e nitidez e tiram o foco do infinito em alguns casos. Raramente vale a pena.");return{k:"no",t:"Não há adaptador simples",l}}

/* busca e fotos */
const qn=c=>c.b=="URSS"?c.n:(c.n.toLowerCase().startsWith(c.b.toLowerCase())?c.n:c.b+" "+c.n);
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function srch(c){const q=qn(c),e=encodeURIComponent(q),G=x=>"https://www.google.com/search?q="+encodeURIComponent(q+" "+x),
g=[["Brasil",[["OLX","https://www.olx.com.br/brasil?q="+e],["Enjoei","https://www.enjoei.com.br/s?q="+e],["Mercado Livre","https://lista.mercadolivre.com.br/"+slug(q)]]],["Japão",[["Mercari","https://jp.mercari.com/search?keyword="+e],["Map Camera",G("site:mapcamera.com")],["Kakaku 中古",G("site:kakaku.com 中古")]]],["EUA",[["eBay vendidos","https://www.ebay.com/sch/i.html?_nkw="+e+"&LH_Sold=1&LH_Complete=1"],["MPB",G("site:mpb.com")],["KEH",G("site:keh.com")]]],["Geral",[["Google",G("usada comprar")],["Fotos","https://www.google.com/search?tbm=isch&q="+e]]]];
return`<details class="srd"><summary>Ver anúncios reais</summary>${g.map(([n,l])=>`<div class="sb"><b class="sgl">${n}</b>${l.map(([x,u])=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${x} ↗</a>`).join("")}</div>`).join("")}<p class="sub">Os preços da ficha são de referência. Compare com anúncios de verdade antes de comprar. Importar do Japão ou dos EUA soma imposto e frete.</p></details>`}
const GLYPH='<svg class="pf" width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6.5" width="19" height="13" rx="2.5"/><circle cx="12" cy="13" r="4"/><path d="M8 6.5l1.4-2.5h5.2L16 6.5"/></svg>';
function phBox(c){return`<div class="ph" style="--b:${BR[c.b]}" data-ph="${c.id}">${GLYPH}</div>`}
const PH={};
const SW=new Set("canon nikon sony leica pentax hasselblad mamiya fujifilm fuji olympus minolta panasonic kodak polaroid konica yashica ricoh sigma contax rollei rolleiflex bronica ihagee argus zeiss ikon camera cameras digital slr film series lumix cybershot cyber shot powershot the".split(" "));
const toks=s=>norm(s).replace(/α/g,"alpha").replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(t=>t&&!SW.has(t));
function samePage(title,c){const a=toks(c.n).join(" "),b=toks(title.replace(/\(.*?\)/g,"")).join(" ");return a&&a==b}
{const _i=info;info=function(){_i();loadPhoto()}}
{const _s=svMy;svMy=function(){_s();colSave();if(!$("#col").classList.contains("hide"))colR()}}
