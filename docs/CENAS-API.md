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
- Não depender de `ctx.filter` (não existe em todos os navegadores) nem de WebGL obrigatório; funciona em Chromium, Firefox e Safari. Sem bibliotecas externas. Sem arquivos extras (o site é um único HTML).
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
