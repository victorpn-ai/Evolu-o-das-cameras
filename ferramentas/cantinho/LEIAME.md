# Cantinho em quatro versões

Teste de método (24/12/2026): o mesmo canto de 2 × 2 m da casa em Asakusa feito de quatro jeitos, para escolher como os cenários do jogo serão criados. Não faz parte do jogo nem do site.

1. **Como é hoje:** texturas desenhadas em código, luz calculada na hora.
2. **Texturas reais:** Poly Haven (CC0), no tamanho verdadeiro. A luz é a da 1.
3. **Texturas e luz gravada:** o Blender calcula o sol, o céu e a luz que bate e volta, e grava tudo numa imagem que o jogo só multiplica.

4. **Simples, com vida:** a 1 com rastros de quem estava ali e coisas que se mexem (`vida.js`).

A forma dos objetos vem de um lugar só (`canto.js`). Abrir: `npx http-server` na raiz e ir a `/ferramentas/cantinho/`.

## Refazer

```
python3 ferramentas/cantinho/texturas.py          # baixa e prepara tex/
node ferramentas/cantinho/exportar.js             # a forma, em código, vai para o Blender
pip install bpy pyoidn scipy                      # Blender 5.3 como biblioteca, sem abrir janela
python3 ferramentas/cantinho/gravar-luz.py 64 2048
python3 ferramentas/cantinho/fechar-luz.py        # tira o chuvisco e acerta o brilho
npx @gltf-transform/cli meshopt ferramentas/cantinho/luz/canto.glb /tmp/canto.glb --level medium && mv /tmp/canto.glb ferramentas/cantinho/luz/
```

## O que se aprendeu

- A forma continua em código: o caminho código → Blender → jogo funciona e pode ser repetido por ambiente.
- O que se mexe (câmera, planta) não pode ter a luz gravada: usa o próprio quarto como reflexo e só o sol ao vivo. A sombra delas no cenário, porém, está gravada: se saírem do lugar, a sombra fica.
- Cada hora do dia ou tempo (chuva, noite) pede outra gravação e outra imagem de luz.
- Mudou móvel de lugar, grava de novo.
- Na gravação, as normais das texturas ficam de fora: o relevo reage na hora, no material (`versoes.js`).
- Vida não pesa: uns 16 KB de código a mais. O custo dela é pensar a história do lugar e as sombras que se refazem quando algo se mexe.
