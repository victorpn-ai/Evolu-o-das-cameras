/* ===== App instalável (PWA): registra o service worker (sw.js) e oferece "Instalar app" =====
   Só roda no site publicado (https, fora de iframe). No arquivo local ou dentro do Artifact não faz nada. */
(function(){
let topo=true;try{topo=window.top===window}catch(e){topo=false}
if(!("serviceWorker" in navigator)||location.protocol!="https:"||!topo)return;
addEventListener("load",()=>{navigator.serviceWorker.register((window.RAIZ||"")+"sw.js").catch(()=>{})});
let ev=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ev=e;
 let visto=false;try{visto=sessionStorage.getItem("evcam_inst")=="1";sessionStorage.setItem("evcam_inst","1")}catch(x){}
 if(!visto)setTimeout(()=>toast("Quer usar como app no celular ou no computador?",["Instalar",()=>{if(ev){ev.prompt();ev=null}}]),4000)});
addEventListener("appinstalled",()=>{ev=null;toast("App instalado. Ele abre direto da tela inicial, mesmo sem internet.")});
})();
