/* ===== Fotografar sob demanda =====
   O minigame Fotografar (three.js + cenas + jogo, ~850 KB) fica num arquivo à parte (assets/fotografar.js), que só é baixado
   quando a pessoa abre a aba Fotografar ou toca em "Fotografar com esta". Assim o resto do site abre mais rápido.
   window.FOTOGRAFAR_SRC é definido pelo construir.py; se o jogo já veio junto (window.JG), não faz nada. */
(function(){
"use strict";
const SRC=window.FOTOGRAFAR_SRC;if(!SRC||window.JG)return;
let est=0,fila=[];   /* 0 = não baixado, 1 = baixando, 2 = pronto */
function carregar(fn){
 if(est===2){if(fn)fn();return}
 fila.push(fn);if(est===1)return;est=1;
 const s=document.createElement("script");s.src=SRC;s.async=true;
 s.onload=()=>{est=2;fila.splice(0).forEach(f=>{try{if(f)f()}catch(e){console.error(e)}})};
 s.onerror=()=>{est=0;fila=[];s.remove();const j=document.querySelector("#jogo");if(j)j.innerHTML='<p class="sub" style="padding:24px">Não deu para abrir o Fotografar. Confira a internet e tente de novo.</p>'};
 document.head.appendChild(s)}
window.carregarFotografar=carregar;
const _th=window.tabHook;window.tabHook=function(k){if(_th)_th.apply(this,arguments);
 if(k!=="jogo"||est===2)return;
 const j=document.querySelector("#jogo");if(j&&!j.children.length)j.innerHTML='<p class="sub" style="padding:24px" role="status">Abrindo o Fotografar…</p>';
 carregar(()=>{if(window.__ct==="jogo")window.tabHook("jogo")})};
/* botão na ficha da câmera (o jogo põe o mesmo botão quando carrega; ele confere se já existe) */
{const _i=window.info;window.info=function(){const r=_i.apply(this,arguments);try{const b=document.querySelector("#info [data-my]");if(est!==2&&b&&sel&&!document.querySelector("#info [data-jg]"))b.insertAdjacentHTML("afterend",' <button class="btn" type="button" data-jg="'+sel+'">Fotografar com esta</button>')}catch(e){}return r}}
document.addEventListener("click",e=>{if(est===2)return;const b=e.target.closest("[data-jg]");if(!b||!B[b.dataset.jg])return;
 const id=b.dataset.jg;window.tab("jogo");
 carregar(()=>{const t=document.createElement("button");t.type="button";t.hidden=true;t.dataset.jg=id;document.body.appendChild(t);t.click();t.remove()})});
})();
