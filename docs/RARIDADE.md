# Raridade (5 níveis)

Raridade quer dizer **quão difícil é achar a peça à venda hoje**, não quanto ela custa.

| Nível | Nome | Na prática |
|---|---|---|
| 1 | Comum | Fabricada aos milhões ou ainda à venda. Aparece em qualquer loja de usados. |
| 2 | Incomum | Anúncios toda semana, mas não em toda vitrine. |
| 3 | Rara | Tiragem menor ou poucas sobreviveram inteiras. Precisa garimpar. |
| 4 | Muito rara | Poucas unidades à venda no mundo por vez. |
| 5 | Lendária | Tiragem de centenas ou poucos milhares (Nikon I, Hansa Canon, Hasselblad 1600F, Kodak DCS 100, Ur-Leica). |

- Dados: `dados/raridade.json` (nível de cada câmera e lente + nomes, cores e textos dos níveis).
- Gerado por `ferramentas/raridade.py`: nota automática (idade + preço de usado + linha) e depois os ajustes feitos à mão (tiragem conhecida). Para mudar uma peça, ponha o id em `AJUSTES` e rode `python3 ferramentas/raridade.py && python3 construir.py`.
- Câmeras de 2016 em diante ficam no máximo em Incomum (Rara se for Leica, Hasselblad ou médio formato).
- Site: selo no painel da câmera, coluna/ordenação/agrupamento/filtro na Lista, filtro no mapa (`#rr=5` no link), busca por "lendária", coluna na planilha.
- Jogo: o sorteio usa `PESO_RARIDADE` (jogo/estoque.js); o balcão só expõe Rara para cima; uma Rara no junk é o achado (5%). A ficha mostra o selo e peças Muito rara/Lendária dão um aviso ao pegar.
