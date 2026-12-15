# A Evolução da Câmeras

Mapa interativo da genealogia de **498 câmeras de 24 marcas**, de 1901 a 2025: árvore por família, lista ordenável, linha do tempo, lentes e adaptadores, preços de usado no Brasil, Japão e EUA, busca da câmera ideal, coleção pessoal e exportação para Excel.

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

## Dados conferidos

Os anos de lançamento conferidos em fonte aparecem como "Conferido" na ficha, na lista e na planilha. Os demais estão como "A conferir". Os preços são de referência e não incluem frete nem imposto de importação.

## Fotos

As fotos vêm da Wikipédia e do Wikimedia Commons (com autor e licença quando existem). Elas são buscadas na hora, no navegador de quem visita, e ficam guardadas no próprio navegador por 30 dias.
