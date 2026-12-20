/* ===== Páginas do site: cada aba tem o seu endereço (lista/, lentes/, busca/…). Inserido no <head> de cada página pelo construir.py.
   Por dentro o site continua guardando a aba no "#t=…" (como antes); aqui trocamos o "#t=lst" do endereço por "lista/",
   para quem copiar o link ou o Google ver uma página própria. Links antigos com "#t=…" continuam abrindo a aba certa. ===== */
(function(){
var P=window.PAGINAS=@@PAGINAS@@;window.TITULOS=@@TITULOS@@;
var arq=location.protocol==="file:"?"index.html":"";
var raiz=new URL(document.currentScript.getAttribute("data-raiz")||"./",location.href).pathname;
function daUrl(path){var r=(path||location.pathname).slice(raiz.length).split("/")[0]+"/";for(var k in P)if(P[k]&&P[k]===r)return k;return "tree"}
window.PAGINA=daUrl();
/* aba pedida agora: #w= (lista de desejos compartilhada) > #t= > pasta do endereço */
window.tAtual=function(){var q=new URLSearchParams(location.hash.slice(1));return q.has("w")?"wsh":(q.get("t")||daUrl())};
function conv(u){
 if(typeof u!=="string"||u.charAt(0)!=="#")return u;
 /* sem "#t=": é o mapa, a não ser que a página ainda esteja abrindo (aí vale a pasta do endereço) */
 var q=new URLSearchParams(u.slice(1)),t=q.has("w")?"wsh":(q.get("t")||(window.__ct?"tree":daUrl()));if(!(t in P))return u;
 q.delete("t");var s=q.toString();return raiz+P[t]+arq+(s?"#"+s:"");
}
window.endPagina=conv;
/* o endereço atual já é este "#…"? */
window.mesmoEnd=function(h){var a=location.pathname+(location.hash.length>1?location.hash:"");return conv(h==="#"?"#":h).replace(/#$/,"")===a};
["pushState","replaceState"].forEach(function(m){var o=history[m];history[m]=function(st,ti,u){return o.call(this,st,ti,conv(u))}});
})();
