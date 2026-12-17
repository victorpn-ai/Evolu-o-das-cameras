;(function(){
"use strict";
/* ===== Cenas 3D (parte 1): núcleo. WebGL2 fora da tela + three.js (window.T3) + pós-processamento próprio.
   Contrato em docs/CENAS-API.md, seção "Cenas 3D". Se não houver WebGL2 (ou der erro), tudo cai nas cenas 2D (13-cenas-*.js). ===== */
var G=(typeof window!=="undefined")?window:globalThis,C=G.CENAS,T=G.T3;
if(!C||!T||typeof document==="undefined")return;
var PI=Math.PI,D2R=PI/180,R2D=180/PI;
function cl(x,a,b){return x<a?a:x>b?b:x}
var cfg={ss:1.25,ssPrev:1,nFoto:28,nPrev:14,subFoto:5,subPrev:3,passoSub:7,mapaSombra:2048,cocMax:.1,previewPx:230000};
var CE=G.CENAS3D={cfg:cfg,defs:{},estado:{disponivel:null,erro:null}};
var C2={render:C.render,metricas:C.metricas,posicaoAlvo:C.posicaoAlvo};   // as versões 2D (intactas)
var PUB2={},PUB3={},ENT={},ORDEM=[];

/* ---------- disponibilidade ---------- */
function disponivel(){
 if(CE.estado.disponivel!==null)return CE.estado.disponivel;
 var ok=false;try{var c=document.createElement("canvas"),g=c.getContext("webgl2");ok=!!g;if(g){var e=g.getExtension("WEBGL_lose_context");if(e)e.loseContext()}}catch(e){ok=false}
 CE.estado.disponivel=ok;return ok}
CE.disponivel=disponivel;
function falha(e){CE.estado.disponivel=false;CE.estado.erro=e;try{console.warn("CENAS3D indisponível, usando 2D:",e&&e.message||e)}catch(x){}sinc()}
function usa3d(id){return !!PUB3[id]&&disponivel()}
function sinc(){for(var i=C.lista.length-1;i>=0;i--){var id=C.lista[i].id;if(!PUB3[id])continue;if(usa3d(id))C.lista[i]=PUB3[id];else if(PUB2[id])C.lista[i]=PUB2[id];else C.lista.splice(i,1)}
 for(var k in PUB3)if(!PUB2[k]&&usa3d(k)&&!C.lista.some(function(x){return x.id===k}))C.lista.push(PUB3[k])}

/* ---------- utilidades para as cenas ---------- */
function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function h2(x,z,s){var h=Math.imul(x|0,374761393)^Math.imul(z|0,668265263)^Math.imul(s|0,1442695041);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vn2(x,z,s){var ix=Math.floor(x),iz=Math.floor(z),fx=x-ix,fz=z-iz,ux=fx*fx*(3-2*fx),uz=fz*fz*(3-2*fz);
 return (h2(ix,iz,s)*(1-ux)+h2(ix+1,iz,s)*ux)*(1-uz)+(h2(ix,iz+1,s)*(1-ux)+h2(ix+1,iz+1,s)*ux)*uz}
function fbm2(x,z,s,o){var r=0,a=.5,f=1;for(var i=0;i<(o||4);i++){r+=a*vn2(x*f,z*f,s+i*31);a*=.5;f*=2}return r/(1-Math.pow(.5,o||4))*1}
var U3={rng:mulberry,ruido:vn2,fbm:fbm2,cl:cl,mix:function(a,b,t){return a+(b-a)*t},suave:function(a,b,x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)}};

/* primitivas low-poly (base em y=0 quando faz sentido) */
var _prim={};
function prim(nome,a,b){var k=nome+"|"+a+"|"+b;if(_prim[k])return _prim[k];var g;
 switch(nome){
  case"cubo":g=new T.BoxGeometry(1,1,1);g.translate(0,.5,0);break;
  case"cone":g=new T.ConeGeometry(1,1,a||6,1);g.translate(0,.5,0);break;
  case"cil":g=new T.CylinderGeometry(1,1,1,a||6,1);g.translate(0,.5,0);break;
  case"tronco":g=new T.CylinderGeometry(b==null?.6:b,1,1,a||6,1);g.translate(0,.5,0);break;
  case"ico":g=new T.IcosahedronGeometry(1,a||0);break;
  case"octa":g=new T.OctahedronGeometry(1,0);break;
  case"dodeca":g=new T.DodecahedronGeometry(1,0);break;
  case"tetra":g=new T.TetrahedronGeometry(1,0);break;
  case"esfera":g=new T.SphereGeometry(1,a||8,b||6);break;
  case"plano":g=new T.PlaneGeometry(1,1);g.rotateX(-PI/2);break;
  default:throw new Error("primitiva desconhecida: "+nome)}
 return _prim[k]=g}

var MAT=null;function matLote(){return MAT||(MAT=new T.MeshLambertMaterial({vertexColors:true}))}
var _M=new T.Matrix4(),_Q=new T.Quaternion(),_E=new T.Euler(),_V=new T.Vector3(),_P=new T.Vector3(),_S=new T.Vector3(),_C=new T.Color(),_C2=new T.Color();
function Lote(ctx,seed){this.ctx=ctx;this.P=[];this.K=[];this.r=mulberry(seed||1)}
/* add(geo, {p:[x,y,z], r:[rx,ry,rz], s:n|[sx,sy,sz]}, cor|função(x,y,z,t)->cor, {vari:.03, face:.02, jit:0, ao:0}) */
Lote.prototype.add=function(geo,xf,cor,op){
 xf=xf||{};op=op||{};var g=geo._ni||(geo._ni=geo.index?geo.toNonIndexed():geo),pa=g.attributes.position,n=pa.count,r=this.r;
 var p=xf.p||[0,0,0],rr=xf.r||[0,0,0],s=xf.s==null?1:xf.s;s=typeof s==="number"?[s,s,s]:s;
 _E.set(rr[0],rr[1],rr[2],"YXZ");_Q.setFromEuler(_E);_M.compose(_P.set(p[0],p[1],p[2]),_Q,_S.set(s[0],s[1],s[2]));
 if(!geo.boundingBox)geo.computeBoundingBox();var by0=geo.boundingBox.min.y,bh=Math.max(1e-6,geo.boundingBox.max.y-by0);
 var vari=op.vari==null?.03:op.vari,fv=op.face==null?.025:op.face,jit=op.jit||0,ao=op.ao||0;
 var base=null;if(typeof cor!=="function"){base=new T.Color(cor);if(vari){base.offsetHSL((r()-.5)*vari*.6,(r()-.5)*vari*1.5,(r()-.5)*vari*2)}}
 var tmp=[];for(var i=0;i<n;i++){_V.fromBufferAttribute(pa,i);var t=(_V.y-by0)/bh;
  if(jit){var q=Math.round(_V.x*977)+","+Math.round(_V.y*977)+","+Math.round(_V.z*977),hh=0;for(var c=0;c<q.length;c++)hh=Math.imul(hh^q.charCodeAt(c),16777619);
   var j1=((hh>>>0)%1000)/1000-.5,j2=((hh>>>10)%1000)/1000-.5,j3=((hh>>>20)%1000)/1000-.5;_V.x+=j1*jit;_V.y+=j2*jit;_V.z+=j3*jit}
  _V.applyMatrix4(_M);tmp.push(_V.x,_V.y,_V.z,t)}
 for(i=0;i<n;i+=3){var fo=fv?(r()-.5)*fv*2:0;
  for(var k=0;k<3;k++){var o=(i+k)*4,x=tmp[o],y=tmp[o+1],z=tmp[o+2],t2=tmp[o+3];this.P.push(x,y,z);
   if(base)_C.copy(base);else{var cc=cor(x,y,z,t2);_C.set(cc)}
   if(ao)_C.multiplyScalar(1-ao*(1-t2));if(fo)_C.offsetHSL(0,0,fo);this.K.push(_C.r,_C.g,_C.b)}}
 return this};
/* grade(x0,z0,x1,z1,nx,nz, fy(x,z)->y, fcor(x,y,z,ny)->cor, {oco:função(x,z)->true para omitir, jit}) : terreno facetado */
Lote.prototype.grade=function(x0,z0,x1,z1,nx,nz,fy,fcor,op){
 op=op||{};var r=this.r,dx=(x1-x0)/nx,dz=(z1-z0)/nz,Y=[],ix,iz;var jt=op.jit||0;
 for(iz=0;iz<=nz;iz++){var row=[];for(ix=0;ix<=nx;ix++){var x=x0+ix*dx+(jt?(h2(ix,iz,7)-.5)*dx*jt:0),z=z0+iz*dz+(jt?(h2(ix,iz,9)-.5)*dz*jt:0);row.push([x,fy(x,z),z])}Y.push(row)}
 var self=this;function tri(a,b,c){var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
  var nxx=uy*vz-uz*vy,nyy=uz*vx-ux*vz,nzz=ux*vy-uy*vx,l=Math.hypot(nxx,nyy,nzz)||1;
  if(nyy<0){var t=b;b=c;c=t;nyy=-nyy}
  var cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3,cz=(a[2]+b[2]+c[2])/3;
  if(op.oco&&op.oco(cx,cy,cz))return;
  _C.set(fcor(cx,cy,cz,nyy/l));var fo=(r()-.5)*(op.face==null?.03:op.face)*2;if(fo)_C.offsetHSL(0,0,fo);
  [a,b,c].forEach(function(v){self.P.push(v[0],v[1],v[2]);self.K.push(_C.r,_C.g,_C.b)})}
 for(iz=0;iz<nz;iz++)for(ix=0;ix<nx;ix++){var a=Y[iz][ix],b=Y[iz][ix+1],c=Y[iz+1][ix],d=Y[iz+1][ix+1];
  if((ix+iz)&1){tri(a,c,b);tri(b,c,d)}else{tri(a,c,d);tri(a,d,b)}}
 return this};
Lote.prototype.malha=function(op){op=op||{};var g=new T.BufferGeometry();
 g.setAttribute("position",new T.BufferAttribute(new Float32Array(this.P),3));g.setAttribute("color",new T.BufferAttribute(new Float32Array(this.K),3));g.computeVertexNormals();
 var m=new T.Mesh(g,op.material||matLote());m.castShadow=op.sombra!==false;m.receiveShadow=op.recebe!==false;m.frustumCulled=false;this.ctx._geos.push(g);return m};

/* espelho: cópia refletida em y=yAgua, com a luz "cozida" nas cores (para lagos) */
function espelhar(ctx,malha,yAgua,fator){
 var g0=malha.geometry,P=g0.attributes.position.array,K=g0.attributes.color.array,N=g0.attributes.normal.array,n=P.length/3,A=ctx.amb||{},sol=A.sol||{dir:[.3,1,.2],cor:"#fff",inten:1},hm=A.hemi||{ceu:"#fff",chao:"#888",inten:.5};
 var sd=new T.Vector3(sol.dir[0],sol.dir[1],sol.dir[2]).normalize(),sc=new T.Color(sol.cor),hc=new T.Color(hm.ceu),hg=new T.Color(hm.chao),P2=new Float32Array(P.length),K2=new Float32Array(K.length);
 fator=fator==null?1:fator;
 for(var i=0;i<n;i+=3){var o=[i,i+2,i+1];for(var k=0;k<3;k++){var s=i+k,d=(o[k])*3,t=s*3;
  P2[t]=P[d];P2[t+1]=2*yAgua-P[d+1];P2[t+2]=P[d+2];
  var nx=N[d],ny=N[d+1],nz=N[d+2],dl=Math.max(0,nx*sd.x+ny*sd.y+nz*sd.z),hw=.5+.5*ny,ir=function(a,b,c){return sc[c]*sol.inten*dl+(hg[c]*(1-hw)+hc[c]*hw)*hm.inten};
  K2[t]=K[d]*ir(0,0,"r")*fator;K2[t+1]=K[d+1]*ir(0,0,"g")*fator;K2[t+2]=K[d+2]*ir(0,0,"b")*fator}}
 var g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(P2,3));g.setAttribute("color",new T.BufferAttribute(K2,3));
 var m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true}));m.frustumCulled=false;ctx._geos.push(g);return m}

/* ---------- sky dome e água ---------- */
var SKYV="varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";
var SKYF="precision highp float;uniform vec3 uTop,uHor,uMid,uSunCol,uSunDir,uGround,uTint;uniform float uSunCos,uGlow,uEsp;varying vec3 vDir;"+
"vec3 sky(vec3 d){float t=clamp(d.y,0.,1.);vec3 c=mix(uHor,uMid,smoothstep(0.,.14,t));c=mix(c,uTop,smoothstep(.1,.75,t));"+
"float s=max(dot(d,uSunDir),0.);c+=uSunCol*(uGlow*pow(s,6.)*.35+uGlow*pow(s,48.)*.9);"+
"float disc=smoothstep(uSunCos-.00035,uSunCos+.00035,dot(d,uSunDir));c=mix(c,uSunCol*40.,disc);return c;}"+
"void main(){vec3 d=normalize(vDir);vec3 c;if(d.y>=0.||uEsp<.5){c=sky(vec3(d.x,max(d.y,0.),d.z));if(d.y<0.)c=mix(c,uGround,smoothstep(0.,-.12,d.y));}else{c=sky(vec3(d.x,-d.y,d.z))*uTint;}gl_FragColor=vec4(c,1.);}";
var WATF="precision highp float;uniform vec3 uCor,uSunCol,uSunDir;uniform float uA;uniform vec3 uCam;varying vec3 vW;"+
"float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}"+
"void main(){vec3 v=normalize(vW-uCam);vec2 q=vec2(vW.x*.35,vW.z*3.2);float rp=vn(q)*.6+vn(q*2.3+7.)*.4;"+
"vec3 n=normalize(vec3((rp-.5)*.10,1.,(vn(q+3.)-.5)*.05));vec3 r=reflect(v,n);float sp=pow(max(dot(r,uSunDir),0.),220.)*1.4+pow(max(dot(r,uSunDir),0.),24.)*.2;"+
"float fr=pow(1.-abs(v.y),3.);float a=clamp(uA*(.75+.5*rp)+fr*.18,0.,.9);vec3 c=uCor*(.8+.4*rp)+uSunCol*sp;gl_FragColor=vec4(c,a);}";
function ctxAgua(ctx,o){
 var x0=o.x0,x1=o.x1,z0=o.z0,z1=o.z1,g=new T.PlaneGeometry(x1-x0,z1-z0);g.rotateX(-PI/2);g.translate((x0+x1)/2,o.y,(z0+z1)/2);
 var A=ctx.amb||{},sol=A.sol||{dir:[0,1,0],cor:"#fff"},cam=ctx.camera;
 var m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uCor:{value:new T.Color(o.cor||"#3a7a9a")},uA:{value:o.alpha==null?.45:o.alpha},uSunCol:{value:new T.Color(sol.cor)},uSunDir:{value:new T.Vector3(sol.dir[0],sol.dir[1],sol.dir[2]).normalize()},uCam:{value:new T.Vector3(cam[0],cam[1],cam[2])}},
  vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:WATF});
 var me=new T.Mesh(g,m);me.renderOrder=5;me.frustumCulled=false;ctx._geos.push(g);return me}

function montaCeu(A,camPos){
 var c=A.ceu,sd=new T.Vector3(A.sol.dir[0],A.sol.dir[1],A.sol.dir[2]).normalize();
 var mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,vertexShader:SKYV,fragmentShader:SKYF,uniforms:{
  uTop:{value:new T.Color(c.topo)},uHor:{value:new T.Color(c.horizonte)},uMid:{value:new T.Color(c.meio||c.horizonte)},uGround:{value:new T.Color(c.chao||c.horizonte)},uSunCol:{value:new T.Color(A.sol.cor)},uSunDir:{value:sd},
  uSunCos:{value:Math.cos((c.solRaio||1.6)*D2R)},uGlow:{value:c.brilho==null?1:c.brilho},uEsp:{value:c.espelho?1:0},uTint:{value:new T.Color(c.espelhoCor||"#cfe0ee")}}});
 var m=new T.Mesh(new T.SphereGeometry(5000,32,20),mat);m.position.set(camPos[0],camPos[1],camPos[2]);m.renderOrder=-10;m.frustumCulled=false;return m}

/* ---------- entradas (cenas construídas, em cache) ---------- */
function ambienteDe(def,vari){return typeof def.ambiente==="function"?def.ambiente(vari):def.ambiente}
function constroi(id,vari){
 var def=CE.defs[id],A=ambienteDe(def,vari),cam=(def.camera&&def.camera.pos)||[0,1.6,0],scene=new T.Scene(),geos=[];
 var ctx={T:T,cena:scene,variante:vari,camera:cam,amb:A,_geos:geos,util:U3,rng:mulberry,prim:prim,ruido:vn2,fbm:fbm2,
  lote:function(seed){return new Lote(ctx,seed)},espelhar:function(m,y,f){return espelhar(ctx,m,y,f)},agua:function(o){return ctxAgua(ctx,o)},
  cor:function(h){return new T.Color(h)}};
 var res=def.construir(ctx)||{};
 var f=A.nevoa||{cor:A.ceu.horizonte,dens:.0003};scene.fog=new T.FogExp2(new T.Color(f.cor),f.dens);
 var sol=A.sol,hm=A.hemi||{ceu:"#bcd0ff",chao:"#7a6a50",inten:.5};
 var sun=new T.DirectionalLight(new T.Color(sol.cor),sol.inten*PI),sd=new T.Vector3(sol.dir[0],sol.dir[1],sol.dir[2]).normalize(),sb=A.sombra||{centro:[0,0,-20],raio:40};
 var ce=sb.centro;sun.position.set(ce[0]+sd.x*sb.raio*2,ce[1]+sd.y*sb.raio*2,ce[2]+sd.z*sb.raio*2);sun.target.position.set(ce[0],ce[1],ce[2]);
 sun.castShadow=true;var sc=sun.shadow.camera,rd=sb.raio;sc.left=-rd;sc.right=rd;sc.top=rd;sc.bottom=-rd;sc.near=.5;sc.far=rd*5;sun.shadow.mapSize.set(cfg.mapaSombra,cfg.mapaSombra);
 sun.shadow.bias=sb.bias==null?-.0006:sb.bias;sun.shadow.normalBias=sb.normalBias==null?.04:sb.normalBias;sun.shadow.radius=3;
 scene.add(sun,sun.target);
 if(A.fill){var fd=A.fill.dir,fl=new T.DirectionalLight(new T.Color(A.fill.cor),A.fill.inten*PI);fl.position.set(cam[0]+fd[0]*50,cam[1]+fd[1]*50,cam[2]+fd[2]*50);fl.target.position.set(cam[0],cam[1],cam[2]);scene.add(fl,fl.target)}
 scene.add(new T.HemisphereLight(new T.Color(hm.ceu),new T.Color(hm.chao),hm.inten*PI));
 var ceu=montaCeu(A,cam);scene.add(ceu);
 var e={id:id,vari:vari,scene:scene,sun:sun,ceu:ceu,res:res,A:A,cam:cam,geos:geos,sombraOk:false,fog:scene.fog};
 return e}
function entrada(id,vari){
 var k=id+"|"+vari,e=ENT[k];
 if(e){ORDEM.splice(ORDEM.indexOf(k),1);ORDEM.push(k);return e}
 e=ENT[k]=constroi(id,vari);ORDEM.push(k);
 while(ORDEM.length>3){var kk=ORDEM.shift(),o=ENT[kk];delete ENT[kk];try{o.sun.shadow.dispose&&o.sun.shadow.dispose();o.geos.forEach(function(g){g.dispose()});o.scene.traverse(function(x){if(x.material&&x.material!==MAT)x.material.dispose&&x.material.dispose()})}catch(x){}}
 return e}

/* ---------- renderizador compartilhado e passes de pós ---------- */
var R=null,HDR=true,QUAD=null,QCAM=null,MAT_={},RTS=null,SZ={w:0,h:0};
var PV="varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";
var FA="precision highp float;uniform sampler2D tColor,tDepth;uniform float uNear,uFar,uF,uN,uS,uK,uRho0,uCmax,uW,uDs,uDt,uSa,uSb,uTx;varying vec2 vUv;"+
"float lin(float z){float nd=z*2.-1.;return 2.*uNear*uFar/(uFar+uNear-nd*(uFar-uNear))*1000.;}"+
"void main(){vec3 c=texture2D(tColor,vUv).rgb;float D=lin(texture2D(tDepth,vUv).x);"+
/* suavização do degrau entre subquadros: o subquadro é espalhado na horizontal por uSa px (camada do alvo: |prof-uDs|<uDt) ou uSb px (resto), pegando só amostras da camada que se move; vence a mais próxima */
"if(uSa+uSb>2.5){float n=clamp(ceil(max(uSa,uSb)/4.5),2.,4.);vec3 ac=vec3(0.);bool inA=abs(D-uDs)<uDt;"+
" for(int i=0;i<4;i++){if(float(i)>=n)break;float f=(float(i)+.5)/n-.5;vec3 cc=c;float dd=D;"+
"  if(uSa>.5){vec2 ua=vUv+vec2(f*uSa*uTx,0.);float da=lin(texture2D(tDepth,ua).x);if(abs(da-uDs)<uDt&&(da<dd||inA)){cc=texture2D(tColor,ua).rgb;dd=da;}}"+
"  if(uSb>.5){vec2 ub=vUv+vec2(f*uSb*uTx,0.);float db=lin(texture2D(tDepth,ub).x);if(abs(db-uDs)>=uDt&&(db<dd||!inA)){cc=texture2D(tColor,ub).rgb;dd=db;}}"+
"  ac+=cc;}c=ac/n;}"+
"float zl=D*.001;"+
"float coc=uF*uF*(D-uS)/(uN*D*(uS-uF));float rho=.5*coc*uK;float rr=(rho<0.?-1.:1.)*sqrt(rho*rho+uRho0*uRho0);rr=clamp(rr,-uCmax,uCmax);gl_FragColor=vec4(min(c,vec3(64.)),rr)*uW;}";
var FCP="precision highp float;uniform sampler2D tSrc;varying vec2 vUv;void main(){gl_FragColor=texture2D(tSrc,vUv);}";
var FT1="precision highp float;uniform sampler2D tSrc;uniform vec2 uTile;varying vec2 vUv;void main(){float m=0.;for(int j=0;j<4;j++)for(int i=0;i<4;i++){vec2 o=(vec2(float(i),float(j))-1.5)/4.*uTile;m=max(m,-textureLod(tSrc,vUv+o,1.).a);}gl_FragColor=vec4(m,0.,0.,1.);}";
var FT2="precision highp float;uniform sampler2D tTile;uniform vec2 uTexel;uniform int uK;varying vec2 vUv;void main(){float m=0.;for(int j=-10;j<=10;j++){if(j<-uK||j>uK)continue;for(int i=-10;i<=10;i++){if(i<-uK||i>uK)continue;"+
"float v=texture2D(tTile,vUv+vec2(float(i),float(j))*uTexel).r;float d=length(vec2(float(i),float(j)))*8.;if(v+8.>=d)m=max(m,v);}}gl_FragColor=vec4(m,0.,0.,1.);}";
var FF="precision highp float;uniform sampler2D tAcc,tTile;uniform vec2 uSize;uniform float uGain,uVg,uSg,uFloor,uX0,uSh,uSeed,uGs,uFilm,uBw,uBlades,uTremLen,uCmax,uSs;uniform int uN;uniform vec2 uTremDir;varying vec2 vUv;"+
"float h12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031+uSeed*.0137);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}"+
"float gn(vec2 p,float s){return(h12(p+s)+h12(p*1.37+s+17.)-1.)*3.4;}"+
"float tone(float x){if(x<=uFloor*.5)return 0.;if(x<uX0)return x<uFloor?x*x/uFloor*.5:x;float t=(x-uX0)/(1.-uX0);return min(1.,uX0+(1.-uX0)*uSh*(t/(1.+t)));}"+
"float enc(float y){return y<=.0031308?12.92*y:1.055*pow(y,1./2.4)-.055;}"+
"void main(){const vec3 LW=vec3(.2126,.7152,.0722);vec2 px=vUv*uSize;vec4 c0=textureLod(tAcc,vUv,0.);float cc=c0.a;float R=min(max(abs(cc),texture2D(tTile,vUv).r),uCmax);vec3 col;"+
"float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));"+
"if(R<.6&&uTremLen<.6){vec2 e=.3/uSize;col=(textureLod(tAcc,vUv+vec2(e.x,e.y*.4),0.).rgb+textureLod(tAcc,vUv+vec2(-e.x,-e.y*.4),0.).rgb+textureLod(tAcc,vUv+vec2(-e.x*.4,e.y),0.).rgb+textureLod(tAcc,vUv+vec2(e.x*.4,-e.y),0.).rgb)*.25;}"+
"else{float hw0=1.+.2*min(dot(c0.rgb,LW),24.);vec3 bgC=c0.rgb*hw0,fgC=vec3(0.);float bgW=hw0,fgW=0.,fgA=0.;float rc=max(abs(cc),.6);int nn=min(uN,8+int(R*1.5));float fn=float(nn);float sp=R*sqrt(3.14159/fn);float lod=max(0.,log2(max(sp*uSs,1.))-.35);float rot=ign*6.2831853;"+
" for(int i=0;i<64;i++){if(i>=nn)break;float fi=float(i)+.5;float r=R*sqrt(fi/fn);float a=fi*2.39996323+rot;if(uBlades>2.5){float sg=6.2831853/uBlades;float an=mod(a,sg)-sg*.5;r*=cos(3.14159265/uBlades)/cos(an);}"+
"  vec2 d=vec2(cos(a),sin(a))*r;vec2 off=d+uTremDir*uTremLen*(fract(fi*.61803399+ign)-.5);vec4 s=textureLod(tAcc,vUv+off/uSize,lod);float cs=s.a;float hw=1.+.2*min(dot(s.rgb,LW),24.);float dist=length(d);"+
"  if(cs<cc-1.&&cs<-.75){float rho=-cs;float cv=clamp(rho-dist+.5,0.,1.);fgC+=s.rgb*cv*hw;fgW+=cv*hw;fgA+=cv*R*R/(fn*max(rho*rho,.36));}"+
"  else{float rad=cs>cc?min(abs(cs),rc):abs(cs);float cv=clamp(rad-dist+.5,0.,1.);bgC+=s.rgb*cv*hw;bgW+=cv*hw;}}"+
" vec3 bg=bgC/bgW;vec3 fg=fgW>0.?fgC/fgW:bg;col=mix(bg,fg,clamp(fgA,0.,1.));}"+
"vec2 q=px-uSize*.5;float vv=uGain*(1.-uVg*dot(q,q)/dot(uSize*.5,uSize*.5));vec3 L=col*vv;if(uBw>.5)L=vec3(dot(L,LW));float lum=dot(L,LW);"+
"vec2 gp=floor(px/uGs);float sd=sqrt(uSg*uSg/.18*lum+uSg*uSg*.02+uFloor*uFloor*.05);"+
"if(uFilm>.5){float env=sqrt(lum>1.?0.:lum*(1.2-lum))*.6+.15;float n0=gn(gp,3.)*uSg*.9*env*1.25;L+=n0;}else{float n0=gn(px,1.)*sd;vec2 cp=floor(px*.5);L+=vec3(n0+gn(cp,5.)*.3*sd,n0,n0+gn(cp,8.)*.3*sd);}"+
"vec3 o=vec3(enc(tone(L.r)),enc(tone(L.g)),enc(tone(L.b)));o+=(h12(px+.5)-.5)/255.;gl_FragColor=vec4(o,1.);}";

function mkMat(frag,uni,extra){var m=new T.ShaderMaterial(Object.assign({vertexShader:PV,fragmentShader:frag,uniforms:uni,depthTest:false,depthWrite:false,transparent:false},extra||{}));return m}
function U(v){return{value:v}}
function iniciaR(){
 if(R)return;
 var cv=document.createElement("canvas");cv.width=64;cv.height=64;
 R=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:false,depth:true,stencil:false,powerPreference:"high-performance",preserveDrawingBuffer:false});
 R.autoClear=false;R.setPixelRatio(1);R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;R.setClearColor(0x000000,1);
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
 HDR=R.extensions.has("EXT_color_buffer_float")||R.extensions.has("EXT_color_buffer_half_float");
 var g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
 QUAD=new T.Mesh(g,new T.MeshBasicMaterial());QUAD.frustumCulled=false;QCAM=new T.OrthographicCamera(-1,1,1,-1,0,1);
 MAT_.coc=mkMat(FA,{tColor:U(null),tDepth:U(null),uNear:U(.3),uFar:U(6000),uF:U(50),uN:U(2.8),uS:U(3000),uK:U(1),uRho0:U(0),uCmax:U(50),uW:U(1),uDs:U(0),uDt:U(1),uSa:U(0),uSb:U(0),uTx:U(1)},{blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,blendEquationAlpha:T.AddEquation});
 MAT_.cp=mkMat(FCP,{tSrc:U(null)});
 MAT_.t1=mkMat(FT1,{tSrc:U(null),uTile:U(new T.Vector2(.1,.1))});
 MAT_.t2=mkMat(FT2,{tTile:U(null),uTexel:U(new T.Vector2(.1,.1)),uK:U(1)});
 MAT_.fin=mkMat(FF,{tAcc:U(null),tTile:U(null),uSize:U(new T.Vector2(64,64)),uGain:U(1),uVg:U(0),uSg:U(.01),uFloor:U(1e-4),uX0:U(.8),uSh:U(1.15),uSeed:U(1),uGs:U(1),uFilm:U(0),uBw:U(0),uBlades:U(0),uTremLen:U(0),uCmax:U(50),uSs:U(1),uN:U(16),uTremDir:U(new T.Vector2(1,0))});
 QUAD.material=MAT_.cp}
function passe(mat,alvo,limpa){QUAD.material=mat;R.setRenderTarget(alvo||null);if(limpa){R.setClearColor(0x000000,0);R.clear(true,false,false);R.setClearColor(0x000000,1)}R.render(QUAD,QCAM)}
function mkRT(w,h,op){return new T.WebGLRenderTarget(w,h,Object.assign({type:HDR?T.HalfFloatType:T.UnsignedByteType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false},op||{}))}
function alocaRTs(rw,rh,W,H){
 var k=rw+"x"+rh+"x"+W+"x"+H+HDR;if(RTS&&RTS.k===k)return RTS;
 if(RTS)["cena","acc","mip","t1","t2"].forEach(function(n){RTS[n]&&RTS[n].dispose()});
 var dt=new T.DepthTexture(rw,rh);dt.type=T.UnsignedIntType;dt.format=T.DepthFormat;
 var tw=Math.ceil(W/8),th=Math.ceil(H/8);
 RTS={k:k,cena:mkRT(rw,rh,{depthBuffer:true,depthTexture:dt}),acc:mkRT(rw,rh),mip:mkRT(rw,rh,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),t1:mkRT(tw,th),t2:mkRT(tw,th),tw:tw,th:th};return RTS}

/* ---------- câmera ---------- */
function camAjusta(cam,e,p,W,H,yaw,pitch){
 var fovH=C.fisica.fovH(p.sensor.w,p.focal)*D2R,asp=W/H;cam.aspect=asp;cam.fov=2*Math.atan(Math.tan(fovH/2)/asp)*R2D;cam.near=.3;cam.far=6000;cam.updateProjectionMatrix();
 cam.position.set(e.cam[0],e.cam[1],e.cam[2]);cam.rotation.set(pitch,-yaw,0,"YXZ");cam.updateMatrixWorld(true)}
var CAMERA=null;
function angAlvo(p,def,t,cam){var a=def.alvoPos(t,p.variante);return{yaw:Math.atan2(a.x,a.z),pit:Math.atan2(a.y,Math.hypot(a.x,a.z))}}

/* ---------- registro ---------- */
CE.registrar3d=function(id,def){
 if(!id||!def||typeof def.construir!=="function"||typeof def.alvoPos!=="function")throw new Error("registrar3d: precisa de id, construir(ctx) e alvoPos(t,variante)");
 def.id=id;CE.defs[id]=def;
 var p2=PUB2[id]||C.cena(id)||{};if(!PUB2[id]&&p2.id)PUB2[id]=p2;
 var vs=(def.variantes&&def.variantes.length?def.variantes:(p2.variantes||[{id:"padrao",nome:"Padrão",ev:def.ev}])).map(function(v){return{id:v.id,nome:v.nome||v.id,ev:v.ev!=null?v.ev:(def.ev!=null?def.ev:p2.ev)}});
 var pub={id:id,nome:def.nome||p2.nome||id,desc:def.desc||p2.desc||"",dica:def.dica||p2.dica||"",ev:def.ev!=null?def.ev:(p2.ev!=null?p2.ev:vs[0].ev),variantes:vs,duracao:def.duracao||p2.duracao||8,
  alvo:Object.assign({nome:"Alvo",dist:5,altura:1,largura:1},p2.alvo,def.alvo),fundo:Object.assign({dist:50},p2.fundo,def.fundo),velocidadeAlvo:def.velocidadeAlvo!=null?def.velocidadeAlvo:(p2.velocidadeAlvo||0),motor:"3d"};
 PUB3[id]=pub;if(!PUB2[id]&&!C.lista.some(function(x){return x.id===id}))C.lista.push(pub);
 /* definição-sombra no registro 2D: só serve para as métricas (norm/alvoPos) reutilizarem a física existente */
 C._reg["3d:"+id]={def:{id:"3d:"+id,alvoPos:def.alvoPos,camadas:[]},pub:Object.assign({},pub,{id:"3d:"+id})};
 sinc();return pub};

/* ---------- API pública (envolve a 2D) ---------- */
C.cena=function(id){for(var i=0;i<C.lista.length;i++)if(C.lista[i].id===id)return C.lista[i];return null};
C.metricas=function(o){var id=o&&o.cena;return usa3d(id)?metricas3d(o):C2.metricas(o)};
function metricas3d(o){var m=C2.metricas(Object.assign({},o,{cena:"3d:"+o.cena}));return m}
C.posicaoAlvo=function(id,tempo,vari){
 if(!usa3d(id))return C2.posicaoAlvo(id,tempo,vari);
 var a=CE.defs[id].alvoPos(+tempo||0,vari||PUB3[id].variantes[0].id);return{x:Math.atan2(a.x,a.z)*R2D/25,y:Math.atan2(a.y,Math.hypot(a.x,a.z))*R2D/18}};
/* posição do alvo na tela (0..1, y para baixo) para uma pose de câmera qualquer; só 3D */
C.telaAlvo=function(o){var id=o&&o.cena;if(!usa3d(id))return null;var m=metricas3d(o);return{x:m.alvo.pos.x/2+.5,y:.5-m.alvo.pos.y/2}};
C.render=function(cv,o){
 var id=o&&o.cena;if(!usa3d(id))return C2.render(cv,o);
 try{return render3d(cv,o)}catch(e){falha(e);return C2.render(cv,o)}};

/* ---------- renderização ---------- */
var _tmpv=new T.Vector3();
function render3d(cv,o){
 iniciaR();
 var gl=R.getContext(),PF=CE.perfil?{}:null,mk=function(n){if(PF){gl.finish();PF[n]=performance.now()}},t00=performance.now(),id=o.cena,def=CE.defs[id],W=cv.width|0,H=cv.height|0,m=metricas3d(o),pn=C._norm(Object.assign({},o,{cena:"3d:"+id})),sn=pn.sensor,F=pn.focal;
 var prev=(o.preview!=null?!!o.preview:pn.qualidade==="visor")||W*H<cfg.previewPx*.5;
 var e=entrada(id,pn.variante),res=e.res;mk('entrada');
 var k=W/sn.w;
 /* movimento: deslocamento do alvo durante a exposição (px) */
 var a0=def.alvoPos(pn.tempo-pn.t/2,pn.variante),a1=def.alvoPos(pn.tempo+pn.t/2,pn.variante);
 var dTot=Math.abs((a1.x/a1.z-a0.x/a0.z)*F*k),din=!!res.atualizar&&(PUB3[id].velocidadeAlvo>0||def.dinamica);
 var K=1;if(din&&dTot>1)K=cl(Math.ceil(Math.max(dTot*(1-pn.pan),dTot*pn.pan)/(prev?9:cfg.passoSub)),1,prev?cfg.subPrev:cfg.subFoto);
 var ss=(prev||K>1)?cfg.ssPrev:cfg.ss,rw=Math.max(8,Math.round(W*ss)),rh=Math.max(8,Math.round(H*ss)),rt=alocaRTs(rw,rh,W,H);
 if(SZ.w!==W||SZ.h!==H){R.setSize(W,H,false);SZ.w=W;SZ.h=H}
 if(!CAMERA)CAMERA=new T.PerspectiveCamera(50,1,.3,6000);
 var yaw0=pn.mira.x*25*D2R,pit0=pn.mira.y*18*D2R,tc=angAlvo(pn,def,pn.tempo);
 /* parâmetros do pós */
 var lente=sn.diag*.00018*Math.pow(4/pn.f,2)*(2-pn.nitidez),dif=C.fisica.difracao(pn.f),rho0=.5*Math.sqrt(lente*lente+dif*dif)*k,cmax=Math.max(8,cfg.cocMax*W);
 var foco=isFinite(pn.foco)?Math.min(pn.foco*1000,1e9):1e9;
 var mc=MAT_.coc.uniforms;mc.uNear.value=.3;mc.uFar.value=6000;mc.uF.value=F;mc.uN.value=pn.f;mc.uS.value=Math.max(foco,F*1.01);mc.uK.value=k;mc.uRho0.value=rho0;mc.uCmax.value=cmax;mc.uW.value=1/K;var spA=K>1?dTot*(1-pn.pan)*ss/(K-1):0,spB=K>1?dTot*pn.pan*ss/(K-1):0,tolS=Math.max(.6,.5*((PUB3[id].alvo&&PUB3[id].alvo.largura)||1))*1000;mc.uSa.value=spA;mc.uSb.value=spB;mc.uDt.value=tolS;mc.uTx.value=1/rw;
 var alvoAcc=K>1?rt.acc:rt.mip;
 R.setRenderTarget(alvoAcc);R.setClearColor(0x000000,0);R.clear(true,false,false);R.setClearColor(0x000000,1);
 for(var q=0;q<K;q++){
  var u=K>1?q/(K-1)-.5:0,tq=pn.tempo+u*pn.t,yaw=yaw0,pit=pit0;
  if(pn.pan>0&&K>1){var ta=angAlvo(pn,def,tq);yaw+=pn.pan*(ta.yaw-tc.yaw);pit+=pn.pan*(ta.pit-tc.pit)}
  if(res.atualizar)res.atualizar(tq,pn.variante);
  camAjusta(CAMERA,e,pn,W,H,yaw,pit);
  if(K>1){var as_=def.alvoPos(tq,pn.variante);_tmpv.set(e.cam[0]+as_.x,e.cam[1]+as_.y,e.cam[2]-as_.z).applyMatrix4(CAMERA.matrixWorldInverse);mc.uDs.value=-_tmpv.z*1000}
  if(q===0&&(!e.sombraOk||res.sombraDinamica))R.shadowMap.needsUpdate=true;   // sombras: uma vez por foto (só atualiza se algo se move)
  R.setRenderTarget(rt.cena);R.clear(true,true,false);R.render(e.scene,CAMERA);mk('cena');R.shadowMap.needsUpdate=false;e.sombraOk=true;
  mc.tColor.value=rt.cena.texture;mc.tDepth.value=rt.cena.depthTexture;passe(MAT_.coc,alvoAcc,false)}
 R.shadowMap.needsUpdate=false;
 if(K>1){MAT_.cp.uniforms.tSrc.value=rt.acc.texture;passe(MAT_.cp,rt.mip,false)}mk('coc');
 /* tiles do desfoque do primeiro plano */
 MAT_.t1.uniforms.tSrc.value=rt.mip.texture;MAT_.t1.uniforms.uTile.value.set(8/W,8/H);passe(MAT_.t1,rt.t1,false);
 MAT_.t2.uniforms.tTile.value=rt.t1.texture;MAT_.t2.uniforms.uTexel.value.set(1/rt.tw,1/rt.th);MAT_.t2.uniforms.uK.value=Math.min(10,Math.ceil(cmax/8)+1);passe(MAT_.t2,rt.t2,false);
 mk('tiles');
 /* passe final: desfoque + exposição + tom + ruído + vinheta + tremor */
 var film=sn.tipo==="filme",gain=Math.pow(2,m.expo),sg=C._sigmaMedio(pn)*(film?1.25:1),floor=Math.pow(2,-sn.dr+1),vg=pn.vinheta*cl((5.6-pn.f)/4.2,0,1)+.1,gs=film?Math.max(1,Math.round(pn.filme.grao*(pn.iso/400)*1.2)):1;
 var trem=m.borraTremorPx*W/1000,rr=C.util.rng(pn.semente*31+7),ang=rr()*6.2832,mf=MAT_.fin.uniforms;
 mf.tAcc.value=rt.mip.texture;mf.tTile.value=rt.t2.texture;mf.uSize.value.set(W,H);mf.uGain.value=gain;mf.uVg.value=vg;mf.uSg.value=sg;mf.uFloor.value=floor;mf.uX0.value=film?.5:.8;mf.uSh.value=film?1.02:1.15;
 mf.uSeed.value=(pn.semente%9973)+1;mf.uGs.value=gs;mf.uFilm.value=film?1:0;mf.uBw.value=(!pn.filme.cor&&film)?1:0;mf.uBlades.value=pn.lamelas>=3?pn.lamelas:0;
 mf.uTremLen.value=trem>.4?trem:0;mf.uTremDir.value.set(Math.cos(ang),-Math.sin(ang));mf.uCmax.value=cmax;mf.uSs.value=ss;mf.uN.value=prev?cfg.nPrev:cfg.nFoto;
 passe(MAT_.fin,null,false);mk('final');
 cv.getContext("2d").drawImage(R.domElement,0,0,W,H);mk('draw');
 /* posição do alvo no quadro (projeção exata) */
 camAjusta(CAMERA,e,pn,W,H,yaw0,pit0);var a=def.alvoPos(pn.tempo,pn.variante);_tmpv.set(e.cam[0]+a.x,e.cam[1]+a.y,e.cam[2]-a.z).project(CAMERA);
 m.alvo.pos={x:_tmpv.x,y:_tmpv.y};m.alvo.noQuadro=Math.abs(_tmpv.x)<=1&&Math.abs(_tmpv.y)<=1&&_tmpv.z<1;
 /* realces/sombras medidos (só na foto) */
 if(!prev){try{var d=cv.getContext("2d").getImageData(0,0,W,H).data,cA=0,cB=0,n=0;for(var i=1;i<d.length;i+=16){n++;if(d[i]>=250)cA++;else if(d[i]<=4)cB++}m.clipAlto=cA/n;m.clipBaixo=cB/n}catch(x){}}
 m.motor="3d";m._ms={total:performance.now()-t00,sub:K};if(PF){var ks=['entrada','cena','coc','tiles','final','draw'],pv=t00,o2={};ks.forEach(function(k){o2[k]=Math.round(PF[k]-pv);pv=PF[k]});m._ms.etapas=o2}return m}
CE._entradas=function(){return ENT};CE._camera=function(){return CAMERA};
CE.limpa=function(){ORDEM.slice().forEach(function(k){delete ENT[k]});ORDEM.length=0};
CE.Lote=Lote;CE.prim=prim;CE.util=U3;
})();
