# Motor das cenas fotográficas — contrato entre o **Agente Cenas** (implementa) e o **Agente Jogo** (usa)

Arquivos do motor: `src/js/13-*.js` (um ou mais; carregam depois de `12-visual.js` e antes de `14-jogo.js`). Exposição: **`window.CENAS`**. O motor **só desenha e calcula**; regras de jogo, pontuação, interface e textos de missão são do Agente Jogo. Quem implementa pode **acrescentar** campos e funções (compatível para trás) e deve atualizar este arquivo; ninguém muda nomes nem significados já combinados aqui.

Convenções: distâncias em **metros**, focais e sensores em **mm**, tempo em **segundos**, abertura como número N (f/2.8 → `2.8`), EV em passos (stops).

## 1. Física que o motor deve respeitar (didática primeiro, mas coerente)
- **EV100 da cena** = luz da cena no ISO 100. Referências: sol forte 15 · sol com nuvens/pôr do sol alto 13–14 · nublado 12 · sombra aberta 11 · interior bem iluminado 7–8 · rua à noite 3–5 · céu estrelado −4 a −2.
- **EV da câmera** = log2(N²/t) − log2(ISO/100). **Exposição (stops) = EV_cena − EV_câmera**: positivo = estourada, negativo = escura. A imagem deve **realmente** clarear/escurecer com isso, com curva de resposta suave e **perda de realces/sombras** conforme a faixa dinâmica do sensor (filme negativo: mais tolerante a superexposição; digital: realces estouram de vez).
- **Campo de visão**: FOV_h = 2·atan(largura_sensor / (2·focal)). Sensor menor = mais corte (mesma lente, enquadramento mais fechado).
- **Profundidade de campo / desfoque**: disco de confusão no sensor c = focal²·|d − s| / (N·d·(s − focal)) para um ponto à distância d com foco em s; "nítido" quando c ≤ diagonal_sensor/1500. O desfoque visível, em pixels da foto, é c convertido pela largura do sensor. Sensor maior com o mesmo enquadramento = menos profundidade de campo.
- **Borrão de movimento** de sujeito com velocidade transversal v a distância d: deslocamento no sensor = focal·v·t/d. **Tremor de mão**: borrão do quadro inteiro que cresce com t e com a focal (regra prática: seguro até t ≈ 1/focal_equivalente com tremor = 1; tremor = 0 simula tripé).
- **Ruído**: cresce com o ISO e com a **redução do sensor**; filme tem **grão** proporcional ao ISO do filme (aspecto diferente do ruído digital). O ruído aparece mais nas sombras.
- **Imperfeições de lente** (opcionais, escaláveis): vinheta e perda de nitidez com a abertura máxima, difração com f/16+ (leve perda de nitidez), pontos de luz fora de foco viram discos (bokeh) — nas cenas com luzes, o formato do disco pode seguir o número de lâminas se informado.

## 2. Sensores
`CENAS.sensor(fmt)` recebe o formato como o site classifica em `c.fm` e devolve `{id, nome, w, h, diag, crop, ruido, dr, tipo}` (w,h em mm; `crop` = fator de corte relativo ao 35 mm; `ruido` 0..1 relativo; `dr` = faixa dinâmica em stops; `tipo`: `'digital'|'filme'`).
Formatos existentes: `35mm` (filme, 36×24) · `Full frame` · `APS-H` · `APS-C` (≈ 22,3×14,9 Canon / 23,5×15,6 outras) · `Micro 4/3` (17,3×13) · `1,5″` · `1″` (13,2×8,8) · `2/3″` · `1/1,7″` · `1/1,8″` · `1/2,3″` · `≤1/2,7″` · `Médio formato` (usar ≈ 56×41,5 ou 56×56 conforme o caso; filme) · `Outros filmes` (110, 126, APS: use o tamanho correspondente aproximado) · `Instantâneo` (filme instantâneo ≈ 62×46).
`CENAS.sensorDeCamera(c)` recebe um objeto de câmera do site (`B[id]`: usa `c.fm`, `c.s` — começa com "Filme" ⇒ filme —, `c.l`) e devolve o sensor (para filme, `tipo:'filme'`).

## 3. Cenas (mínimo 5; o sistema deve permitir acrescentar outras)
Estilo: **ilustração original** em canvas/vetor (pôster gráfico com grão), coerente com a identidade do site (marfim, preto quente, latão, vermelho de destaque). **Sem fotos, sem logotipos ou personagens de terceiros.** As camadas precisam de **detalhe fino de verdade** (texturas, folhas, janelas, letreiros, fios de cabelo, listras) para que foco/desfoque/movimento sejam **visíveis**. Tudo **determinístico** (mesma entrada ⇒ mesma imagem).
1. `paisagem` — montanhas, lago, árvores/rochas em primeiro plano (2–3 m) até o horizonte (∞). EV ≈ 15 (variante `pordosol` ≈ 11). Ensina: profundidade de campo, hiperfocal, grande-angular, tripé.
2. `urbana` — rua com fachadas, letreiros legíveis, postes, pedestres e carro. EV ≈ 13. Ensina: enquadramento, linhas convergentes (grande-angular), foco no que importa.
3. `retrato` — pessoa a 2–3 m com fundo de folhagem/luzes a 8–20 m. EV ≈ 12. Ensina: abertura grande + focal 85 mm para separar o sujeito do fundo; foco no olho.
4. `movimento` — sujeito rápido (ciclista/skatista/cachorro) cruzando o quadro a 6–10 m, 6–12 m/s. EV ≈ 14. Ensina: velocidade do obturador, congelar × panorâmica (`pan`), timing.
5. `noturna` — cidade à noite com luzes, letreiros neon, carros passando (rastros de luz em exposição longa) e céu. EV ≈ 3–5. Ensina: ISO × ruído, tripé × tremor, abertura grande, exposição longa.
O mundo de cada cena deve ser **maior que o maior campo de visão usado** (≥ 120° × 90°), para o jogador poder **mirar** (`mira`) e usar de 8 a 600 mm.

## 4. API
```js
CENAS.lista        // [{id, nome, desc, dica, ev, variantes:[{id,nome,ev}], duracao /*s, o tempo é cíclico*/,
                   //   alvo:{nome, dist /*m*/}, fundo:{dist}, velocidadeAlvo /*m/s ou 0*/}]
CENAS.cena(id)     // um item da lista
CENAS.sensor(fmt), CENAS.sensorDeCamera(c)             // ver §2
CENAS.render(cv, o)    // desenha a foto no <canvas> cv (usa cv.width × cv.height) e devolve as métricas (abaixo)
CENAS.metricas(o)      // as mesmas métricas, sem desenhar (barato)
CENAS.posicaoAlvo(cenaId, tempo, variante)  // {x,y} normalizado do alvo principal no mundo (para o jogo criar timing/rastreamento)
CENAS.registrar(def)   // acrescenta uma cena nova (formato documentado em "Como criar uma cena nova", abaixo)
CENAS.fisica = { evCamera(f,t,iso), exposicao(evCena,f,t,iso), fovH(w,focal), cdc(focal,f,foco,d), dof(focal,f,foco,sensor), hiperfocal(focal,f,sensor), borraMov(focal,v,t,d) }  // funções puras
```
Parâmetros `o` de `render`/`metricas`:
```js
{ cena:'paisagem', variante:'dia',           // variante opcional
  sensor:{...},                              // de CENAS.sensor()
  focal:50, f:2.8, t:1/125, iso:400,         // focal em mm REAIS; t em segundos
  foco:3,                                    // distância de foco (m); Infinity permitido
  mira:{x:0,y:0},                            // [-1,1] move o enquadramento dentro do mundo (±~25°)
  tremor:1,                                  // 0 = tripé · 1 = mão normal · >1 = mão trêmula
  pan:0,                                     // 0..1: o quanto a câmera acompanha o alvo em movimento
  tempo:0,                                   // s (posição dos elementos móveis; cíclico em CENAS.cena(id).duracao)
  semente:1234,                              // ruído/grão determinístico
  filme:{iso:400, cor:true, grao:1},         // se sensor.tipo=='filme' (iso do filme substitui o ISO da câmera)
  vinheta:0, nitidez:1, lamelas:0,           // características opcionais da lente (0..1; lamelas 0 = círculo)
  qualidade:'visor'|'foto'                   // 'visor': rápido; 'foto': resultado final
}
```
Métricas devolvidas (números em passos, mm, m, px; **px = pixels da foto com 1000 px de largura**, para o jogo comparar entre tamanhos):
```js
{ evCena, evCamera, expo /*stops: >0 estourada, <0 escura*/,
  fovH, fovV /*graus*/,
  dof:{perto, longe, total} /*m; longe pode ser Infinity*/, hiperfocal /*m*/,
  alvo:{nome, dist, desfoquePx, nitido:0..1, noQuadro:bool, cheio:0..1 /*fração da altura do quadro*/, cortado:bool, pos:{x,y}},
  fundo:{dist, desfoquePx}, 
  borraMovPx /*do alvo em movimento*/, borraTremorPx /*do quadro*/,
  ruido:0..1, clipAlto:0..1, clipBaixo:0..1 /*frações de pixels*/,
  notas:[ 'texto em pt-BR explicando o que aconteceu', ... ] }   // usadas como feedback didático
```

## 5. Desempenho e compatibilidade
- `qualidade:'visor'`: ≥ 20 quadros/s em 480×320 num Chromium desktop comum (o jogo pode renderizar em resolução menor e escalar); `qualidade:'foto'`: ≤ ~1,5 s em 1200×800.
- Não depender de `ctx.filter` (não existe em todos os navegadores) nem de WebGL obrigatório; funciona em Chromium, Firefox e Safari. Sem bibliotecas externas **em tempo de execução** (o three.js é empacotado no próprio HTML, §7). Sem arquivos extras (o site é um único HTML).
- Sem estado global escondido: o resultado depende só de `o` (+ cena registrada).

## 6. Como criar uma cena nova
Cada cena é um arquivo `src/js/13-cenas-<n>-<nome>.js` (o número garante que carrega depois de `13-cenas-1-nucleo.js`, pois os arquivos entram por ordem de nome) que chama `CENAS.registrar(def)`. Tudo é desenhado por código no canvas, sem imagens.

**Ideia:** a cena é uma pilha de **camadas planas** em profundidade `z` (metros). Cada camada é desenhada em **metros no plano dela**, com a origem no eixo da câmera e o **eixo y para cima** (a câmera fica a y = 0; para uma câmera a 1,6 m do chão, o chão fica em y = -1,6). O motor aplica o enquadramento (focal, sensor, `mira`) e **desfoca cada camada** conforme o disco de confusão da distância `z`; por isso, ponha cada coisa na camada da distância certa e com detalhe fino. Para desenhar em perspectiva 3D, projete: `x = z * X / Z`, `y = z * (Y - alturaCamera) / Z` (veja `13-cenas-3-urbana.js`).

```js
CENAS.registrar({
  id:'minha', nome:'Minha cena', desc:'Texto curto', dica:'Dica de uso',
  ev:13,                                   // EV100 padrão
  variantes:[{id:'dia',nome:'Dia',ev:13}],  // opcional; leia v.variante dentro das camadas
  duracao:8,                               // s; tempo cíclico (0 = parada)
  alvo:{nome:'Árvore', dist:6, altura:3, largura:2},   // alvo principal
  fundo:{dist:100}, velocidadeAlvo:0,      // m/s transversal (0 = parado)
  alvoPos:function(t,variante){ return {x:0, y:0, z:6}; },   // centro do alvo (m) em z; muda com t se ele se move
  camadas:[                                // qualquer ordem; o motor ordena do mais longe ao mais perto
    {id:'ceu', z:1e5, desenhar:function(g,v){ g.fillStyle='#8cc'; g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0); }},
    {id:'arv', z:6,   desenhar:function(g,v){ g.fillStyle='#363'; g.beginPath(); g.arc(0,1,1.2,0,6.3); g.fill();
                                              v.luz(2,2,0.05,'#ffe9a8',20); }}   // luz pontual: vira disco de bokeh fora de foco
  ]
});
```
- `desenhar(g, v)`: `g` é o contexto 2D já transformado (metros, y para cima). `v`: `x0,x1,y0,y1` (janela visível em metros, com margem), `mpx` (metros por pixel: use para pular detalhe menor que 1 px e para larguras de linha), `tempo`, `dt` (tempo de exposição), `variante`, `vis` (true no visor: desenhe menos detalhe), `luz(x,y,raioM,cor,intensidade)`, `texto(str,x,y,tamanhoM,cor,fonte)` (texto legível, o contexto tem y invertido), `rng(semente)` (gerador determinístico), `util` (`rng, fbm, ruido, mix, hex`).
- Opções da camada: `movel:true` (tem movimento: o motor acumula vários instantes da exposição e aplica `pan`), `anim:true` (depende de `tempo`), `y:[min,max]` (faixa vertical, para descartar a camada), `zFoco` (distância usada no desfoque, se diferente de `z`).
- Mantenha tudo determinístico (nada de `Math.random`; use `v.rng(semente)`), e agrupe muitas formas iguais em um só `beginPath()/fill()` para ficar rápido. O mundo deve passar de 120° x 90°: desenhe sempre a janela `x0..x1`, `y0..y1`, não só o quadro central.
- Para testar: abra `ferramentas/cenas_demo.html?cena=minha` (acrescente o `<script>` do seu arquivo na página) ou rode `NODE_PATH=$(npm root -g) node ferramentas/cenas_folha.js`.

### Extensões ao contrato (compatíveis)
`alvo.altura/largura` na definição da cena e em `CENAS.cena(id).alvo`; métricas `alvo.borraoPx` (borrão total do alvo: desfoque + movimento + tremor + difração + lente; `alvo.nitido` usa esse total) e `alvo.pos` = posição do alvo **no quadro** (-1..1, y para cima); `posicaoAlvo` devolve o valor de `mira` que centraliza o alvo (x: ±25°, y: ±18° = ±1); `CENAS.util`, `CENAS.fisica.limite/difracao/equivalente`. `metricas()` estima `clipAlto/clipBaixo` por um modelo; `render()` devolve os valores medidos na imagem. Critério de nitidez do contrato (diagonal/1500): 50 mm f/1,8 em full frame focado a 3 m dá DoF 2,83–3,20 m (0,37 m).

## 7. Cenas 3D (WebGL2, low-poly) — `window.CENAS3D`
Estética atual das cenas: **dioramas low-poly 3D** (flat shading, paleta suave, luz de fim de tarde, sombras suaves, névoa atmosférica), renderizados por **three.js empacotado** (`src/vendor/three-mini.js` → `window.T3`, ≈ 535 KB, gerado por `ferramentas/construir_three.sh`; **sem CDN**). As cenas 2D (`13-cenas-*.js`) continuam no código e entram sozinhas **quando não há WebGL2 ou se algo der erro** (o motor 3D chama `falha()` e `CENAS.lista` volta às versões 2D). O contrato público (`CENAS.render/metricas/posicaoAlvo/lista/cena`, §4) **não mudou**; o jogo não sabe qual motor está desenhando (a métrica extra `m.motor` vale `"3d"`).

Arquivos (ordem de carregamento por nome): `13-cenas3d-1-nucleo.js` (núcleo + pós) → `13-cenas3d-2-paisagem.js`, `13-cenas3d-3-retrato.js`, … (uma cena por arquivo, `13-cenas3d-<n>-<nome>.js`). Cenas 3D prontas: `paisagem` (dia, pôr do sol), `retrato`, `urbana` e `noturna` (as duas últimas dividem o gerador de cidade `13-cenas3d-4a-cidade.js` → `window.CIDADE3D`). Falta em 3D (segue em 2D): `movimento`.

### 7.1 Princípios (valem para toda cena nova)
- **A câmera é fixa**; `mira {x,y}∈[-1,1]` **gira a câmera** (yaw = `mira.x·25°`, pitch = `mira.y·18°`) em torno da posição `camera.pos`. **O cenário nunca se move** por causa da mira (nada de paralaxe por camadas). O alvo é um objeto 3D real no mundo.
- Nada interativo/arrastável no cenário. Tudo **procedural**: primitivas, *vertex colors*, variação de cor determinística (`ctx.rng(seed)`; nunca `Math.random`). Sem texturas de imagem, sem arquivos extras.
- Direção de arte: diorama "de brinquedo", flat shading, poucos polígonos (alvo ≲ 80 mil triângulos), paleta harmônica, hora dourada, névoa que dá profundidade, **primeiro plano / plano médio / fundo**; luzes pequenas **emissivas com valor HDR alto** viram bokeh de verdade.
- O mundo precisa ser **maior que o maior campo de visão** (≥ 120°×90° + a rotação da mira de ±37° × ±27°): estenda chão, água, montanhas e folhagem por todo o arco visível.
- **Convenções de eixos.** Mundo do three.js: **x para a direita, y para cima, a câmera olha para −Z** (profundidade = −Z). Já `alvoPos` usa a convenção 2D do contrato: posição **relativa à câmera**, `{x direita, y cima, z = profundidade positiva à frente}` (o motor converte: `mundo = cam + (x, y, −z)`). Metros.
- O motor reaproveita a física existente (§1 e `CENAS.metricas`): campo de visão (sensor + focal), círculo de confusão, exposição, ruído, tremor. As métricas vêm da mesma função de antes, alimentada por `alvo`, `fundo`, `variantes` e `alvoPos` da cena 3D.

### 7.2 `CENAS3D.registrar3d(id, def)`
Registra (ou substitui) a versão 3D da cena `id`. Se já existir uma cena 2D com o mesmo `id`, os campos omitidos (`nome`, `desc`, `dica`, `ev`, `variantes`, `duracao`, `alvo`, `fundo`, `velocidadeAlvo`) **herdam da 2D** (mantenha as mesmas `variantes` e o mesmo `alvo.nome/dist/altura/largura`, pois as missões do jogo dependem delas). Se não existir, a cena é acrescentada a `CENAS.lista`.
```js
CENAS3D.registrar3d(id, {
  nome, desc, dica, ev, duracao, variantes:[{id,nome,ev}],        // como em §4/§6
  alvo:{nome, dist, altura, largura}, fundo:{dist}, velocidadeAlvo,   // idem; velocidadeAlvo>0 ativa borrão de movimento/pan
  camera:{pos:[x,y,z]},                  // posição FIXA da câmera no mundo (m)
  ambiente: obj | function(variante)→obj,  // luz, céu, névoa (dados; veja 7.3)
  alvoPos: function(t, variante)→{x,y,z},  // alvo relativo à câmera (convenção 2D: z = profundidade positiva)
  construir: function(ctx)→{atualizar?, sombraDinamica?}   // monta a geometria UMA vez por (cena, variante)
})
```
- `construir(ctx)` roda só ao entrar na cena/variante (há cache de 3 cenas construídas); **não** reconstrua nada a cada quadro. Deve adicionar seus objetos a `ctx.cena` (um `THREE.Scene`; luzes, céu e névoa são criados pelo motor a partir de `ambiente`). Pode devolver `{atualizar:function(t,variante){…}, sombraDinamica:true}`: `atualizar` posiciona os objetos que se movem no tempo `t` (o motor chama uma vez por subquadro do borrão de movimento); `sombraDinamica` refaz o mapa de sombras a cada foto (use só se algo que projeta sombra se move).
- Cenas com alvo em movimento: `velocidadeAlvo>0` **e** `atualizar`. O motor renderiza até 5 subquadros na foto (`cfg.subFoto`, passo alvo `cfg.passoSub` px) e suaviza o degrau entre eles no passe de acúmulo (espalha cada subquadro na horizontal só na camada que se move: a do alvo, |profundidade − do alvo| < largura/2, ou o resto sob pan) ao longo do tempo de exposição e acumula; com `pan` a câmera acompanha o alvo (fundo riscado, alvo nítido).

### 7.3 `ambiente`
```js
{ sol:{dir:[x,y,z] /* vetor PARA o sol */, cor:'#ffe0a8', inten:1.15},       // inten 1 = albedo×cosθ (o motor multiplica por π)
  fill:{dir:[…], cor:'#fff1dc', inten:.5},                                     // opcional: luz de preenchimento sem sombra
  hemi:{ceu:'#b4cdf0', chao:'#9d8a68', inten:.8},                              // luz ambiente (céu/chão)
  ceu:{topo:'#4a86cf', meio:'#8fbbe4', horizonte:'#f6e6cc', solRaio:1.5 /*° do disco*/, brilho:1, chao:'#d9cdb8',
       espelho:false /*true: hemisfério inferior espelha o céu (lagos)*/, espelhoCor:'#bcd4e2'},
  nevoa:{cor:'#ecdcc2', dens:.00023},                                           // FogExp2: a cor deve ser ≈ ceu.horizonte
  sombra:{centro:[x,y,z], raio:46, bias, normalBias} }                           // mapa de sombras só nessa região
```
Exposição: renderize a cena **como uma foto bem exposta** (EV da variante): o motor aplica `2^expo` e a curva de tom depois. Não corrija brilho por EV dentro da cena.

### 7.4 `ctx` (ajudantes para construir)
`ctx.T` (= `window.T3`, classes do three), `ctx.cena`, `ctx.variante`, `ctx.camera` ([x,y,z]), `ctx.amb` (o `ambiente` resolvido), `ctx.rng(seed)`, `ctx.util` (`ruido(x,z,s)`, `fbm(x,z,s,oitavas)`, `suave(a,b,x)`, `mix`, `cl`), `ctx.prim(nome,a,b)` (primitivas low-poly em cache, base em y=0: `cubo`, `cone(seg)`, `cil(seg)`, `tronco(seg,raioTopo)`, `ico(detalhe)`, `octa`, `dodeca`, `tetra`, `esfera`, `plano`).
- `ctx.lote(seed)` → agrupador de geometria (1 *draw call* por lote, flat shading, cores por vértice):
  `lote.add(geo, {p:[x,y,z], r:[rx,ry,rz], s:n|[sx,sy,sz]}, cor | function(x,y,z,t)→cor, {vari:.03, face:.025, jit:0, ao:0})` (`vari` = variação de matiz/luz por objeto, `face` = variação por face, `jit` = deslocamento de vértices, `ao` = escurece a base);
  `lote.grade(x0,z0,x1,z1,nx,nz, fy(x,z)→y, fcor(x,y,z,ny)→cor, {jit, face, oco:function(x,y,z)→true p/ omitir célula})` (terreno facetado);
  `lote.malha({sombra:true, recebe:true})` → `THREE.Mesh` pronto para `ctx.cena.add(...)`.
- `ctx.espelhar(malha, yAgua, fator)` → cópia refletida (luz "cozida") para lagos; `ctx.agua({x0,x1,z0,z1,y,cor,alpha})` → plano d'água translúcido com reflexo do sol (use com `ceu.espelho:true`).
- Luzes emissivas (bokeh): `new T.Mesh(esfera, new T.MeshBasicMaterial({color:new T.Color('#ffe2a8').multiplyScalar(8), fog:false}))`; valores 5–10 viram discos quentes, 15+ estouram em branco.

### 7.5 Pós-processamento (já pronto no núcleo; não precisa mexer)
Cena → *render target* HDR (half float, com textura de profundidade) → (a) **profundidade de campo real** por pixel (círculo de confusão da profundidade linear com a MESMA fórmula de `CENAS.fisica.cdc`, em px da foto; *gather* de 28 amostras (visor 14) em espiral áurea, pesos extras para realces, primeiro plano desfocado sobrepõe o fundo nítido; lamelas ≥3 dão discos poligonais) → (b) exposição `2^expo` e curva de tom (digital: realces estouram; filme: ombro suave) → (c) ruído/grão ∝ ISO (`C._sigmaMedio`) → (d) vinheta → (e) tremor (desfoque direcional) e **borrão de movimento** (subquadros). Suavização (antialias) é feita aqui (supersampling 1,25× na foto + amostragem do *gather*). Ajustes em `CENAS3D.cfg` (`ss`, `nFoto`, `nPrev`, `subFoto`, `subPrev`, `mapaSombra`); `CENAS3D.perfil=true` acrescenta `m._ms.etapas`. `o.preview` (ou `qualidade:'visor'`, ou canvas pequeno) usa menos amostras e 1× sem supersampling.
Desempenho medido (Chromium + SwiftShader, 2 CPUs): foto 640×427 ≈ 110–220 ms (≈ 240 com 8 subquadros); visor 480×320 ≈ 45–105 ms (≥ 9 fps).

### 7.6 Exemplo mínimo (arquivo `ferramentas/cenas3d_exemplo.js`; cena parada ou móvel, com `atualizar`)
```js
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
```
Para testar: `node ferramentas/cenas3d_teste.js` (Playwright com `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`) gera a folha de contato e confere erros, largura da página e invariância do cenário ao mirar.
