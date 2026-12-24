/* ===== Página de uma câmera (cameras/<nome>/) e índice (cameras/): foto, desejos, coleção, compartilhar e busca =====
   Usa as mesmas chaves do site no navegador: evcam_wish (10-desejos.js) e evcam_my (01-base1.js), então o que a pessoa
   marca aqui aparece nas abas Desejos e Minha coleção. O construir.py junta este arquivo com o 09-fotos.js. */
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),3200)}
const ler=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
const gravar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){toast("Este navegador não deixa salvar");return false}};

/* desejos e coleção: relê o que está salvo a cada clique, para não apagar o que outra aba do site gravou */
const lerDes=()=>{const j=ler("evcam_wish"),o=j&&typeof j=="object"&&!Array.isArray(j)?j:{v:1,mk:"br",s:"add"};o.items=Array.isArray(o.items)?o.items:[];return o};
const lerCol=()=>{const j=ler("evcam_my");return Array.isArray(j)?j:Object.keys({...(ler("evcam_col")||{}).items,...ler("evcam_colph")})};   /* a mesma regra do 01-base1.js: começa vazia */
const idD=x=>x&&typeof x=="object"?x.id:x;
const bd=$("[data-de]"),bm=$("[data-mi]"),bs=$("[data-sh]");
function pintar(){if(!sel)return;const d=lerDes().items.some(x=>idD(x)==sel),m=lerCol().includes(sel);
 bd.setAttribute("aria-pressed",d);bd.textContent=d?"Na lista de desejos":"Quero comprar";
 bm.setAttribute("aria-pressed",m);bm.textContent=m?"Na minha coleção":"Tenho esta câmera"}
if(sel){[bd,bm,bs].forEach(b=>b.hidden=false);pintar();
 bd.onclick=()=>{const o=lerDes(),tem=o.items.some(x=>idD(x)==sel);
  if(!tem&&o.items.length>=300){toast("A lista de desejos chegou ao limite de 300 câmeras");return}
  o.items=tem?o.items.filter(x=>idD(x)!=sel):[{id:sel,p:0,n:""},...o.items];
  if(gravar("evcam_wish",o))toast(tem?"Tirada da lista de desejos":"Salva na lista de desejos");pintar()};
 bm.onclick=()=>{const l=lerCol(),tem=l.includes(sel);
  if(gravar("evcam_my",tem?l.filter(x=>x!=sel):[...l,sel]))toast(tem?"Tirada da sua coleção":"Salva na sua coleção");pintar()};
 bs.onclick=async()=>{const u=location.href.split("#")[0];
  if(navigator.share&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({title:document.title,url:u})}catch(e){}return}
  try{await navigator.clipboard.writeText(u);toast("Link copiado")}catch(e){prompt("Copie o link:",u)}};
 addEventListener("storage",pintar);addEventListener("pageshow",pintar);
 loadPhoto()}

/* foto ampliada: fecha no botão, no fundo ou com Esc, e devolve o foco */
const md=$("#modal");let volta=null;
new MutationObserver(()=>{const ab=!md.hidden;document.querySelectorAll("body>header,body>main,body>footer").forEach(e=>e.inert=ab);
 if(ab){volta=volta||$("#info .phm");const f=$("#mc [data-x]");if(f)f.focus()}else if(volta){volta.focus();volta=null}}).observe(md,{attributes:true,attributeFilter:["hidden"]});
document.addEventListener("click",e=>{if(e.target==md||e.target.closest("[data-x]"))md.hidden=true});
document.addEventListener("keydown",e=>{if(e.key=="Escape")md.hidden=true});

/* índice: filtro por nome */
const fq=$("#fq");
if(fq){fq.closest(".bus").hidden=false;const it=[...document.querySelectorAll(".ix li")].map(li=>[li,norm(li.closest(".mk").querySelector("h2").textContent+" "+li.textContent)]);
 fq.oninput=()=>{const q=norm(fq.value).trim().split(/\s+/).filter(Boolean);let n=0;
  it.forEach(([li,t])=>{const v=q.every(x=>t.includes(x));li.hidden=!v;if(v)n++});
  document.querySelectorAll(".mk").forEach(s=>s.hidden=!s.querySelector("li:not([hidden])"));
  $(".ir").hidden=q.length>0;$("#fn").textContent=q.length?(n?n+(n==1?" câmera":" câmeras"):"Nenhuma câmera com esse nome"):""}}
