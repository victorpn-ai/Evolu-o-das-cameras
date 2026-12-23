/* Refaz o preview.jpg (imagem do link no WhatsApp) a partir da tela inicial. Uso, com o site gerado: NODE_PATH=$(npm root -g) node ferramentas/preview.js */
const path=require("path"),{chromium}=require("playwright"),R=path.resolve(__dirname,"..");
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630},colorScheme:"light",reducedMotion:"reduce"});
 await p.goto("file://"+R+"/index.html");
 await p.addStyleTag({content:".hr-act,.hr-game,.hr-my,.hr-rail,.hr-th,.hr-top{display:none!important}.hr-main{gap:26px!important}.hr-h1{font-size:100px!important}.hr-lens{right:-70px!important;width:640px!important;margin-top:-320px!important;top:50%!important}.hr-main{max-width:570px!important}"});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1500);
 await p.screenshot({path:R+"/preview.jpg",type:"jpeg",quality:88});await b.close()})();
