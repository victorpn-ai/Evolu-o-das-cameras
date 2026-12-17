/* ===== Fotografar (aba "jogo") · 1/5 · utilidades, escalas de exposição, formatação e guardar no navegador =====
   Os arquivos 14-jogo-*.js e 14-jogo.js formam o minigame. Tudo mora em window.JG (nada de nomes soltos no topo).
   Design e decisões: docs/JOGO-DESIGN.md. Motor das cenas: window.CENAS (docs/CENAS-API.md). */
(function(){
"use strict";
const JG=window.JG=window.JG||{};
const ES=typeof esc==="function"?esc:s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const log2=Math.log2;

/* ---------- formatação (pt-BR) ---------- */
const vir=s=>String(s).replace(".",",");
const n1=x=>vir((Math.round(x*10)/10).toFixed(1));
const n2=x=>vir((Math.round(x*100)/100).toFixed(2));
const fEv=e=>{const v=Math.round(e*10)/10;return(v>0?"+":v<0?"−":"")+vir(Math.abs(v).toFixed(1))};
const fN=n=>"f/"+vir(n>=10?String(Math.round(n)):String(Math.round(n*10)/10));
const fT=t=>{if(t>=0.95)return(Math.abs(t-Math.round(t))<.05?String(Math.round(t)):vir(String(Math.round(t*10)/10)))+"″";
 if(t>=0.7)return vir(String(Math.round(t*10)/10))+"″";if(t>=0.45)return"1/2";if(t>=0.37)return"0,4″";if(t>=0.28)return"1/3";
 return"1/"+Math.round(1/t)};
const fTsr=t=>{if(t>=0.95)return(Math.abs(t-Math.round(t))<.05?String(Math.round(t)):vir(String(Math.round(t*10)/10)))+" segundos";return"1 sobre "+Math.round(1/t)+" de segundo"};
const fD=m=>m===Infinity||m>=1e4?"∞":m<1?Math.round(m*100)+" cm":m<10?vir(String(Math.round(m*10)/10))+" m":Math.round(m)+" m";
const fMm=x=>(x>=100?Math.round(x):Math.round(x*10)/10).toString().replace(".",",")+" mm";
const pad2=n=>String(n).padStart(2,"0");
const hoje=()=>{const d=new Date();return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate())};
const dataBR=ts=>{const d=new Date(ts);return pad2(d.getDate())+"/"+pad2(d.getMonth()+1)+"/"+d.getFullYear()};
const hash=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let a=(seed>>>0)||1;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}};
const plural=(n,a,b)=>n+" "+(n===1?a:b);
/* texto limpo (valores vindos de fora): sem controle, sem bidi, tamanho limitado */
const limpa=(s,max)=>(typeof s==="string"?s:"").replace(/[\u0000-\u001f\u007f-\u009f‪-‮⁦-⁩]/g," ").replace(/\s+/g," ").trim().slice(0,max||80);
const num=(x,a,b,d)=>{x=+x;return isFinite(x)?clamp(x,a,b):d};

/* ---------- escalas de 1/3 de passo ---------- */
/* abertura: do mais fechado para o mais aberto; tempo: do mais rápido para o mais lento; ISO: do mais baixo para o mais alto.
   Em todas, andar para a DIREITA (índice maior) = MAIS LUZ. */
const AB=[64,57,51,45,40,36,32,29,25,22,20,18,16,14,13,11,10,9,8,7.1,6.3,5.6,5,4.5,4,3.5,3.2,2.8,2.5,2.2,2,1.8,1.6,1.4,1.2,1.1,1];
const TEMPOS=[8000,6400,5000,4000,3200,2500,2000,1600,1250,1000,800,640,500,400,320,250,200,160,125,100,80,60,50,40,30,25,20,15,13,10,8,6,5,4].map(d=>1/d)
 .concat([0.3,0.4,0.5,0.6,0.8,1,1.3,1.6,2,2.5,3.2,4,5,6,8,10,13,15,20,25,30]);
const ISOS=[50,64,80,100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000,10000,12800,16000,20000,25600,32000,40000,51200,64000,80000,102400];
const ISOS_PASSO_INTEIRO=[50,100,200,400,800,1600,3200,6400,12800,25600,51200,102400];
const ISOF=[10,25,50,64,100,125,200,400,800,1600,3200];
/* índice do valor mais próximo (em passos de luz) */
const maisPerto=(arr,v,f)=>{let bi=0,bd=1e9;arr.forEach((x,i)=>{const d=Math.abs(log2((f?f(x):x)/(f?f(v):v)));if(d<bd){bd=d;bi=i}});return bi};

/* ---------- guardar no navegador (localStorage com try/catch; se falhar, só memória) ---------- */
const KEY="evcam_jg",KALB="evcam_jg_alb";
const arm={mem:false,avisou:false,cheio:false};
const memo={};
function ler(k){try{const s=localStorage.getItem(k);if(s==null)return memo[k]||null;return JSON.parse(s)}catch(e){arm.mem=true;return memo[k]||null}}
function gravar(k,obj){memo[k]=obj;try{const s=JSON.stringify(obj);localStorage.setItem(k,s);if(localStorage.getItem(k)!==s)throw 0;arm.mem=false;return true}catch(e){arm.mem=true;return false}}

JG.u={ES,clamp,log2,vir,n1,n2,fEv,fN,fT,fTsr,fD,fMm,pad2,hoje,dataBR,hash,rng,plural,limpa,num,maisPerto};
JG.esc={AB,TEMPOS,ISOS,ISOS_PASSO_INTEIRO,ISOF};
JG.arm=arm;
JG.KEY=KEY;JG.KALB=KALB;
JG.ler=ler;JG.gravar=gravar;
})();
