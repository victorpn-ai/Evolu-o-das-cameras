/* Exemplo mínimo de cena 3D (usado em docs/CENAS-API.md, seção "Cenas 3D", e em ferramentas/cenas3d_teste.js).
   Uma bola vermelha cruza o quadro a 8 m/s sobre um gramado, com postes ao fundo. Não é carregado pelo site. */
CENAS3D.registrar3d("exemplo",{
 nome:"Exemplo (bola)", desc:"Cena mínima de exemplo.", dica:"Use pan para acompanhar a bola.", ev:14,
 variantes:[{id:"padrao",nome:"Padrão",ev:14}], duracao:6,
 alvo:{nome:"Bola",dist:8,altura:.6,largura:.6}, fundo:{dist:60}, velocidadeAlvo:8,
 camera:{pos:[0,1.5,0]},                      // câmera fixa; olha para -Z (profundidade = -Z)
 ambiente:{                                   // luz, céu e névoa (dados puros)
  sol:{dir:[-.4,.6,-.5],cor:"#ffe0b0",inten:.8}, hemi:{ceu:"#b4cdf0",chao:"#8a7a5a",inten:.4},
  ceu:{topo:"#5f9ad6",meio:"#a9cbe6",horizonte:"#f4e2c6"}, nevoa:{cor:"#ecdcc2",dens:.004},
  sombra:{centro:[0,0,-8],raio:20}},
 /* posição do alvo RELATIVA à câmera: x direita, y cima, z = profundidade (positiva à frente) */
 alvoPos:function(t){return{x:-24+8*(((t%6)+6)%6),y:.3-1.5,z:8}},
 construir:function(ctx){
  var r=ctx.rng(5),chao=ctx.lote(1),postes=ctx.lote(2),i;
  chao.grade(-60,10,60,-80,40,30,function(x,z){return 0},function(x,y,z){return r()<.5?"#9cbc6c":"#8db061"},{face:.05});
  ctx.cena.add(chao.malha());
  for(i=0;i<14;i++)postes.add(ctx.prim("cil",6),{p:[-30+i*4.6,0,-14-(i%4)*9],s:[.15,2.6,.15]},"#8a6040");
  ctx.cena.add(postes.malha());
  var bola=new ctx.T.Mesh(ctx.prim("ico",1),new ctx.T.MeshLambertMaterial({color:"#e0443c"}));bola.scale.setScalar(.3);bola.castShadow=true;ctx.cena.add(bola);
  return{sombraDinamica:true,atualizar:function(t){bola.position.set(-24+8*(((t%6)+6)%6),.3,-8)}}}
});
