# A Evolução da Câmeras

Mapa interativo da genealogia de **498 câmeras de 24 marcas**, de 1901 a 2025: árvore por família, lista ordenável, linha do tempo, lentes e adaptadores, preços de usado no Brasil, Japão e EUA, busca da câmera ideal, coleção pessoal, lista de desejos que dá para compartilhar por link e exportação para Excel.

Site no ar: https://victorpn-ai.github.io/Evolu-o-das-cameras/

## Como o projeto está organizado

| Pasta ou arquivo | O que é |
|---|---|
| `index.html` | **O site pronto.** É só esse arquivo que o GitHub Pages publica. Não edite à mão. |
| `dados/cameras.json` | Todas as câmeras (nome, ano, família, preço de referência, concorrentes…). |
| `dados/ancoras.json` | Preços reais vistos em anúncios e lojas, com fonte, link e data. |
| `dados/precos_base.json` | Cotação do dólar em reais e do dólar em ienes. |
| `dados/ajustes.json` | Ajustes manuais raros nos fatores de preço, sempre com o motivo. |
| `dados/fatores.json` | Fatores de preço por tipo de câmera. **Gerado**, não edite. |
| `src/` | Código do site (partes em `src/js`, estilos em `src/css`). |
| `construir.py` | Junta tudo e gera o `index.html`. |
| `ferramentas/calibrar.js` | Recalcula `dados/fatores.json` a partir das âncoras. |
| `preview.jpg` | Imagem que aparece quando alguém compartilha o link no WhatsApp ou no Instagram. |

## Quem atualiza o quê

Quem tem pouca experiência com programação **não precisa mexer em nada disso**. Peça a atualização ao Claude, que edita os arquivos de `dados/`, gera o `index.html` e publica. Se quiser conferir sozinho, os arquivos de `dados/` são texto simples e dá para abrir no navegador do GitHub.

## Como atualizar sozinho, se quiser

1. **Corrigir ou incluir um preço visto:** edite `dados/ancoras.json`. Cada linha é um preço: `id` da câmera (veja em `dados/cameras.json`), mercado (`br`, `jp` ou `us`), mínimo, máximo, fonte, link e data.
2. **Atualizar o câmbio:** edite `dados/precos_base.json`.
3. **Gerar o site novo** (precisa de Python 3 instalado):
   ```
   python3 construir.py
   ```
   Isso recria o `index.html`.
4. **Recalcular os fatores** depois de mudar as âncoras (precisa de Node e Playwright): `node ferramentas/calibrar.js`, e rode o passo 3 de novo.
5. Envie os arquivos alterados ao GitHub (`dados/`, `index.html`). Em poucos minutos o site publicado muda.

## Como os preços funcionam

Cada câmera tem três preços de usado (Brasil, Japão, EUA). O selo **✓ visto** quer dizer que há anúncio ou preço de loja daquele modelo, com fonte e data. O selo **≈ estimado** quer dizer que o valor foi calculado: preço de referência dos EUA × câmbio × fator do tipo de câmera. O passo a passo completo aparece no site, no botão "Como calculamos os preços".

## Lista de desejos

A aba **Desejos** (ícone de coração) guarda as câmeras que a pessoa quer comprar. É diferente da **Minha coleção**, que guarda as que ela já tem.

- **Como marcar:** botão de coração ("Desejo") na ficha da câmera, na aba Lista e nas sugestões da Busca ideal.
- **O que mostra:** preço de usado no mercado escolhido (Brasil, Japão ou EUA) com o selo visto ou estimado, total estimado em faixa (mínimo a máximo), prioridade (alta, média, baixa), uma nota curta por câmera e os links para procurar anúncios. O botão **Já comprei** tira a câmera dos desejos e põe em Minha coleção.
- **Onde ficam os dados:** só no navegador de quem usa, na chave `evcam_wish` do `localStorage`. Não há servidor nem conta. Se o navegador não deixar salvar (por exemplo, dentro de um aplicativo que bloqueia o armazenamento), a lista vale só até fechar a página, e a aba avisa.
- **Compartilhar por link:** o botão "Copiar link da lista" gera um endereço com `#w=` e os códigos das câmeras (por exemplo `#w=ae1,f1,40d`). A prioridade vai junto (`&wp=`). As notas só vão se a pessoa marcar a opção, em `&wn=`. Quem abre o link vê a lista numa tela marcada como **Lista compartilhada**, que não mexe na lista dela, com os botões "Adicionar todas à minha lista" e "Fechar". A lista inteira está dentro do próprio link, nada é enviado a um servidor. Códigos que não existem no mapa são ignorados.
- **Backup:** "Salvar backup" baixa o arquivo `desejos-camera.json`. "Restaurar backup" lê esse arquivo e junta com a lista atual, sem apagar nada. Também dá para copiar a lista como texto ou baixar um CSV (para abrir no Excel).

Código em `src/js/10-desejos.js` e `src/css/desejos.css`.

## Dados conferidos

Os anos de lançamento conferidos em fonte aparecem como "Conferido" na ficha, na lista e na planilha. Os demais estão como "A conferir". Os preços são de referência e não incluem frete nem imposto de importação.

## Fotos

As fotos vêm da Wikipédia e do Wikimedia Commons (com autor e licença quando existem). Elas são buscadas na hora, no navegador de quem visita, e ficam guardadas no próprio navegador por 30 dias.

## Cenas do jogo de fotografia

As cenas (paisagem, urbana, retrato, movimento e noturna) são desenhadas por código em `src/js/13-cenas-<n>-*.js`, sobre o motor `src/js/13-cenas-1-nucleo.js`, sem imagens.
Para acrescentar uma cena nova, copie um desses arquivos e siga a seção "Como criar uma cena nova" de `docs/CENAS-API.md` (peça ao Claude, se preferir).
Para ver as cenas: `NODE_PATH=$(npm root -g) node ferramentas/cenas_folha.js` gera uma folha de contato; `ferramentas/cenas_demo.html` abre uma cena com parâmetros pela URL.
