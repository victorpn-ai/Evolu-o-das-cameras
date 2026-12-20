# App instalável (PWA)

O site publicado pode ser instalado no celular e no computador, sem loja de aplicativos.

- `manifest.webmanifest` (raiz): nome, cores, ícones e atalhos (Lista, Busca ideal, Desejos).
- `icones/`: ícones do app (192, 512, maskable 512, apple-touch 180 e favicon 32).
- `src/sw.js` → `sw.js` (raiz): o service worker. **O `sw.js` da raiz é gerado** pelo `construir.py`, que troca `@@VERSAO@@` por um resumo das páginas e de `assets/` e `@@PAGINAS@@` pela lista de páginas e arquivos guardados para uso offline (o `assets/fotografar.js` só é guardado depois de aberto); assim cada build novo limpa o cache antigo.
- `src/pwa-head.html`: as tags do `<head>` (manifesto, ícones). O `construir.py` insere no `index.html`.
- `src/js/18-app.js`: registra o service worker e mostra "Instalar" uma vez por sessão. Só roda em https fora de iframe (no Artifact e no arquivo local não faz nada).

Offline: as páginas vêm da rede quando há internet e do cache quando não há. Fotos da Wikipédia não ficam guardadas.

Como instalar: no Android/Chrome, menu ⋮ → "Instalar app" (ou o aviso do próprio site). No iPhone/Safari, botão Compartilhar → "Adicionar à Tela de Início".
