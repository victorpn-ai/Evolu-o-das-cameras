/* Confere as páginas das câmeras (cameras/) contra o próprio site: preço, categoria, formato, encaixe e segmento calculados
   no navegador têm de bater com o que o ferramentas/paginas_cameras.py escreveu. Também confere os links internos.
   Uso, depois de `python3 construir.py`:  NODE_PATH=$(npm root -g) node ferramentas/conferir_paginas.js */
const fs=require("fs"),path=require("path"),{chromium}=require("playwright");
const R=path.resolve(__dirname,"..");
(async()=>{
 const b=await chromium.launch(),p=await b.newPage();
 await p.route(/^https?:/,r=>r.abort());
 await p.goto("file://"+R+"/index.html");
 const S=await p.evaluate(()=>C.map(c=>({id:c.id,url:DADOS.enderecos[c.id],nome:qn(c),y:c.y,fm:c.fm,mts:c.mts.join(" + "),nivel:TN[c.tr],rr:RRN[c.rr],px:MKT.map(m=>[m.k,pm(c,m.k)?prange(c,m.k):null,(pm(c,m.k)||{}).conf]),
  nova:FICHA[c.id]&&ftNovaBR(c)?"≈ R$ "+ftNovaBR(c).toLocaleString("pt-BR"):null,cat:c.l})));
 const CAT=["Câmera clássica","Telemétrica","Compacta de filme","SLR de filme","DSLR","Mirrorless","Compacta digital","Instantânea"];
 const erros=[],vistos=new Set(),un=s=>s.replace(/&#x27;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
 const arq=f=>fs.readFileSync(path.join(R,f),"utf8"),smap=arq("sitemap.xml"),ind=arq("cameras/index.html");
 for(const c of S){const f="cameras/"+c.url+"/index.html",e=(q,a,b)=>erros.push(`${c.id} ${q}: site "${a}", página "${b}"`);
  if(!fs.existsSync(path.join(R,f))){erros.push("sem página: "+c.id);continue}
  const h=arq(f),tg=[...(h.match(/<p class="tags">(.*?)<\/p>/)||["",""])[1].matchAll(/<span>(.*?)<\/span>/g)].map(m=>un(m[1]));
  const es=[String(c.y),CAT[c.cat],c.fm,c.mts,"Nível: "+c.nivel];if(tg.join("|")!==es.join("|"))e("etiquetas",es.join("|"),tg.join("|"));
  const h1=un((h.match(/<h1>(.*?)<\/h1>/)||[])[1]||"");if(h1!==c.nome)e("nome",c.nome,h1);
  if(!h.includes("</span> "+c.rr+"</b>"))e("raridade",c.rr,"?");
  for(const [k,v,conf] of c.px){const m=h.match(new RegExp(`data-px="${k}">(.*?)</p><span class="vb (ok|es)"`));
   if((m?m[1]:null)!==v||(m&&(m[2]=="ok")!==(conf=="v")))e("preço "+k,v+" "+conf,m&&m[1]+" "+m[2])}
  if(c.nova&&!h.includes(c.nova+" (estimado)"))e("nova",c.nova,"?");
  if(/@@|undefined|None|NaN/.test(h))erros.push(c.id+": sobrou marcador ou valor vazio");
  if(!smap.includes(`/cameras/${c.url}/<`))erros.push("fora do sitemap: "+c.id);
  if(!ind.includes(`href="${c.url}/"`))erros.push("fora do índice: "+c.id);
  for(const m of h.matchAll(/href="(\.\.[^"#?]*)/g))vistos.add(path.join("cameras",c.url,m[1]))}
 for(const v of vistos)if(!fs.existsSync(path.join(R,v))||(v.endsWith("/")&&!fs.existsSync(path.join(R,v,"index.html"))))erros.push("link quebrado: "+v);
 await b.close();
 console.log(erros.length?erros.slice(0,40).join("\n")+`\n${erros.length} erros`:`${S.length} páginas conferem com o site; ${vistos.size} links internos existem`);
 process.exit(erros.length?1:0)})();
