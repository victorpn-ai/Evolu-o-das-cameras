# Fotografar — design do minigame (aba `jogo`)

**Rótulo da aba:** "Fotografar" (10 letras; no celular vai para "Mais"). **Id:** `jogo`. **Código:** `src/js/14-jogo*.js`, `src/css/jogo.css`. **Motor:** `window.CENAS` (veja `CENAS-API.md`); o jogo só decide regras, pontos e textos.

## Fantasia e tom
Você é o(a) fotógrafo(a) da *Gazeta da Luz*, um jornal inventado. O editor manda **pautas** e cada câmera do acervo é um equipamento diferente: a Brownie só tem um tempo e uma abertura, a Sure Shot decide quase tudo sozinha, a EOS 40D deixa você mandar em tudo. Escolher a câmera é escolher o tipo de quebra-cabeça. Humor leve ("o fundo ficou tão desfocado que virou pintura"), precisão técnica sempre. Visual do site: visor num corpo de câmera escuro com moldura de latão; o resto é marfim/preto quente.

## Loop principal (cada foto)
1. Leia a **pauta** (ou fotografe à vontade no modo Livre).
2. **Olhe pelo visor**: arraste para enquadrar, gire o anel de zoom (ou troque a lente), foque (anel ou toque).
3. **Equilibre a luz** com abertura, tempo e ISO até a agulha do fotômetro chegar ao 0 — cada ajuste mexe também no fundo (desfoque), no movimento (borrão) e no ruído. Esse é o quebra-cabeça: três alavancas de luz, três efeitos colaterais.
4. **Dispare** (clique do obturador, visor escurece, foto aparece).
5. **Revelação com porquê**: estrelas com o motivo de cada uma, números legíveis ("exposição +1,3", "fundo bem desfocado") e uma dica do que mudar. Dá vontade de tentar "mais uma" para a próxima estrela.

## Modos
- **Livre**: qualquer cena, câmera e lente, sem nota; mostra a leitura das métricas e o "porquê". É o laboratório.
- **Missões**: 15 pautas (3 por cena). Cada uma tem **3 estrelas cumulativas** (1ª fácil, 2ª o objetivo técnico, 3ª refinamento ou criatividade) e inclui pautas em que o borrão é **desejado** (panorâmica, fantasma de longa exposição, rastros de luz). Dica em dois níveis e "ajuda ao vivo" opcional (lista de metas com ✓/✗ enquanto você ajusta).
- **Desafio do dia**: uma missão sorteada pela data (mesma para todos), com uma regra extra (câmera sorteada, ISO máximo, sem tripé…). Conta sequência de dias.
- **Duelo**: a mesma cena com duas câmeras (por padrão uma sua e a **rival da época** do próprio acervo), mesmo enquadramento e exposição automática. Você **aposta** antes ("quem terá o fundo mais desfocado?") e então as fotos são reveladas lado a lado com o motivo físico (tamanho do sensor, abertura máxima, grão × ruído).
- **Qual lente?**: rodadas de 5 fotos misteriosas; adivinhe focal, abertura, tempo ou sensor. Ao responder, aparecem miniaturas de todas as opções para ver a diferença.
- **Revelação (filme × digital)** não é um modo à parte, é uma regra da câmera: **digital** mostra a foto na hora, com histograma, e refazer é de graça; **filme** tem rolo (12 poses no 35 mm, 8 a 12 no médio formato, 8 na instantânea), ISO e cor/P&B escolhidos ao carregar, **nenhuma prévia**, e a foto só aparece ao "revelar o rolo" na sala escura (folha de contatos). **Instantânea** imprime na hora e a imagem "emerge" em alguns segundos.
- **Álbum**: miniaturas, filtros, comparar duas fotos (parâmetros e métricas lado a lado), baixar PNG com faixa de legenda (câmera, lente, f, tempo, ISO, cena, data), repetir os mesmos ajustes no visor.

## Progressão e recompensas (leves, sem rede)
Estrelas (até 45) dão um título (Estagiário → Repórter → Fotógrafo → Editor de fotografia). **Selos** (≈ 20) com nomes de fotógrafos e termos de ofício, cada um com uma frase verdadeira: Daguerre (primeira foto), Cartier-Bresson (instante decisivo: congelar o ciclista), Ansel Adams (grupo f/64: tudo nítido), Brassaï (noite), Marc Ferrez (paisagem), Vivian Maier (rua), Karsh (retrato), Edgerton (alta velocidade), Capa ("perto o bastante"), Eastman (primeiro rolo), Salgado (P&B), Land (instantâneas), mais Hiperfocal, Sunny 16, Reciprocidade, Bokeh, Duelista, Olho de lince, Sequência. Nada trava: todas as missões ficam abertas; o botão "Próxima pauta" sugere uma ordem.

## Pontuação justa e explicável
- Cada estrela é uma **lista de metas** com valor medido × limite e ✓/✗ ("Exposição: erro de 0,3 passo (máx. 1,0) ✓"). Estrela N só vale se a N−1 também passou. Os números vêm das métricas do motor (`expo`, `alvo.nitido`, `fundo.desfoquePx`, `borraMovPx`, `borraTremorPx`, `ruido`, `clip*`, `fovH`…), em pixels de uma foto de 1000 px.
- Limites ficam numa **tabela de dados** no começo do arquivo (fácil de calibrar). A 3ª estrela de algumas pautas exige equipamento (ex.: bokeh forte pede sensor grande e lente aberta); a pauta avisa isso ("Equipamento: …") em vez de esconder. As estrelas 1 e 2 são sempre possíveis com qualquer câmera que controle a exposição.
- Duelo e Qual lente? dão pontos por acerto e sequência, não estrelas.

## Dicas e feedback
Cada controle tem uma frase curta (abertura grande = fundo desfocado; tempo curto congela; ISO alto = ruído). Depois de cada foto o jogo escreve até três "porquês" dos números mais marcantes e uma sugestão ("Superexposta em +1,7: feche para f/5,6 ou use 1/1000"). As `notas` do motor vão como detalhe.

## Camada de realismo da câmera
**Os limites são típicos da categoria e da época, não as especificações do modelo** (a interface diz isso). O sensor vem de `CENAS.sensorDeCamera(c)`.
- **Tempo mais rápido**: caixa fixo 1/50 · clássicas e fole 1/250 (até 1935) ou 1/500 · telemétricas 1/500 (até 1955) ou 1/1000 · SLR de filme 1/1000 (anos 70), 1/2000 (80), 1/4000 (90+; 1/2000 nas de entrada, 1/8000 nas profissionais) · DSLR e mirrorless 1/4000 (até 2006 ou entrada) ou 1/8000 · compactas digitais 1/2000 a 1/4000. **Mais lento**: 30 s (compactas: 15 s). Passos de 1/3.
- **ISO**: filme = o do rolo (lista por época; instantânea tem o do cartucho); digital por geração e tamanho de sensor (400 até 2003, 1600 até 2008, 6400 até 2013, 12800 a 51200 depois).
- **Controle de exposição**: *manual* (SLR, telemétricas, clássicas, mirrorless/DSLR, compactas digitais avançadas), *automático* (compactas AF de filme, instantâneas, compactas digitais de entrada antigas: a câmera escolhe abertura e tempo, você só compensa ±2 passos) e *fixo* (caixa). Foco: manual (anel), AF (toque no visor escolhe alvo/fundo/∞) ou fixo.
- **Lente fixa**: parser de `c.m` ("Zoom 28–140mm f/2.8–4.5 (equiv.)", "Lente fixa 35mm f/2.8", "Lente bifocal 38/80 mm f/3.7–7.3", "Zoom até 115 mm"…) com fallback por categoria e conversão de "equiv." pelo fator de corte (em compactas de sensor pequeno sem a palavra, a faixa também é tratada como equivalente). Bifocal vira duas posições.
- **Lente trocável**: lentes de `DADOS.lentes` com encaixe nativo ou **com adaptador** (lógica `adaptable()`/`FL`; sem anel de abertura e sem adaptador oficial, a abertura fica travada na máxima; cobertura menor que o sensor gera vinheta). Sem catálogo (ou sem lentes compatíveis): 14, 24, 35, 50, 85, 135, 200 mm, zooms 18-55, 24-70, 70-200, 100-400 (escaladas para médio formato). Atalhos de enquadramento por **focal equivalente** (24 · 35 · 50 · 85 · 135 · 200) escolhem a lente que serve em cada câmera.
- **Estabilização**: `estabilizacao` da lente ("4 stops") e "estabilização no corpo" reduzem o tremor. **Tripé**: tremor 0, mas leva 2 s para montar (o visor trava) e impede a panorâmica; algumas pautas exigem mão livre.

## Visor, controles e acessibilidade
Visor = `CENAS.render` em `qualidade:'visor'` (resolução reduzida e adaptativa) + moldura, grade de terços opcional, ponto de foco que fica verde com o alvo nítido, leituras de tempo/abertura/ISO/focal/distância, **fotômetro** −3…+3 com agulha, **régua de foco** com a profundidade de campo e marcas de alvo/fundo, indicador de campo de visão e aviso de tremor. As três alavancas de luz seguem a mesma lógica: **◂ menos luz · mais luz ▸**. Mouse, toque e teclado: setas = mira; `A` abertura, `T` tempo, `I` ISO, `F` foco, `+`/`−` zoom (Shift inverte); Espaço/Enter dispara; `G` grade, `E` tripé, `P` acompanhar (segure), `M` mudo, `R` revelar. Alvos ≥ 44 px, `aria-live` educado para fotômetro e resultado, `prefers-reduced-motion` (o visor começa parado, com um controle de "momento"), nenhum flash: o disparo só escurece o visor por um instante. Som opcional sintetizado (WebAudio), mudo lembrado, só depois de um clique.

## Dados no navegador (`localStorage`, com aviso se falhar)
`evcam_jg` (preferências, progresso, selos, sequência, rolos em andamento) e `evcam_jg_alb` (álbum: até 40 fotos, miniatura JPEG ≈ 6–10 KB e parâmetros; a foto grande é recalculada porque o motor é determinístico). Tudo que é lido passa por validação.

## Próximos passos (fora da v1)
Flash (compactas) · atraso do obturador como regra opcional · "teto do equipamento" calculado por busca (quais estrelas são possíveis com esta câmera) · link de desafio com semente para dividir com amigos · mais cenas e missões via `CENAS.registrar` · histograma na sala escura · sensação de emulsão por filme (Kodachrome, Tri-X…) · mira pelo giroscópio no celular · ZIP do álbum · modo professor com folha de exercícios · cartão de pontuação para compartilhar · sonificação do fotômetro para quem não enxerga.
