# Checklist de qualidade dos níveis

Todo cenário novo ou refeito passa por aqui antes de ser dado como pronto. A referência é o que já ficou bom: a **rua da loja** e o **interior da loja**.

## O que a rua e a loja têm
| | Rua da loja | Interior da loja |
|---|---|---|
| Tamanho | uns 24 m de calçada: pequena e cheia, em vez de grande e vazia | 4,8 × 7 m, teto baixo |
| Limites | cada ponta fecha com motivo (obra, viaduto, cruzamento, prédio) | paredes cobertas, depósito visível atrás do balcão |
| Camadas | máquina de bebida perto, faixa e gente no meio, letreiros e torre ao fundo | caixote na mão, estante no meio, Mori-san no fim do corredor |
| Vida | gente que atravessa no verde, carros que param, conveniência com funcionário | vendedor, fregueses, papéis, etiquetas, desgaste |
| Luz | vitrines acesas e reflexo no asfalto puxam o olho | fitas de luz nas prateleiras, sombra que assenta os móveis |
| Uso | porta, oficina, estação e gente: o que chama atenção responde | tudo que está à venda se pega |

## Como conferir
1. `node ferramentas/rever-nivel.js /tmp/revisao shibuya:manha mar:tarde` fotografa a chegada e os pontos mais afastados, nos quatro lados, na altura dos olhos. Para um ponto certo: `--em=x,z`. Para a loja e a rua dela, tire as fotos no próprio jogo.
2. Olhe **cada** vista, também uma para cima e uma para o chão, e em cada hora em que o lugar abre.
3. Marque cada item: passa, reprova (com o número da vista) ou não se aplica.
4. O que reprova se conserta; o que ficar, escreva no PR.

## Bloqueia: um só reprova o lugar
1. **Rua com fim.** Nenhuma vista termina em céu, névoa ou chão vazio na altura dos olhos. Feche com curva, cruzamento, viaduto, prédio atravessado ou serra. Mar, rio e céu acima dos telhados são fundo de verdade.
2. **Sem ilha no vazio.** Atrás da primeira fileira de prédios há a segunda, e depois o horizonte, em toda direção que se vê.
3. **Sem caixote.** Prédio a menos de uns 25 m tem entrada, janela com moldura, beiral, calha ou cano, ar-condicionado, placa ou número. Casa japonesa tem muro, portão, entrada (genkan), telhado de telha, varal ou vaso. Os fundos também contam, se dá para chegar lá.
4. **Vitrine com fundo.** Loja ao alcance tem interior: balcão, prateleira, luz e alguém. Modelo a seguir: `conveniencia.js` com `assado.js`. Foto chapada só de longe.
5. **Sem lote vazio.** Nenhum chão liso maior que uns 4 × 4 m sem motivo. Praça que é vazia na vida real ganha piso trabalhado, uso e gente.
6. **Tudo encaixado.** Nada atravessa parede, flutua ou mostra o avesso. Uma entrada pertence a um prédio, e o que está dentro dela se vê.
7. **Bom de todo ângulo.** Objeto grande continua inteiro visto de baixo, de trás e de perto (a lanterna do portão, por exemplo).
8. **Marco reconhecível.** Lugar real: busque planta e fotos antes de construir. Quem conhece tem de reconhecer. O mesmo lugar visto de longe e de perto usa o mesmo modelo.

## Vida
9. Cada vista tem três camadas: algo a menos de 3 m, o assunto e o fundo.
10. Há sinais de uso: bicicleta, vaso, lixeira, cartaz, fio, bueiro, desgaste. A mesma peça repetida não aparece igual lado a lado.
11. O chão tem emenda, borda, sujeira, folha ou sombra, e muda de material onde muda o uso.
12. A gente tem motivo para estar ali: compra, reza, espera, fotografa. Todo balcão tem quem atenda.
13. A luz tem intenção: o mais claro ou colorido é para onde se deve ir. Interior não é caixa escura.
14. O som vem de algo que se vê e segue o estado dele. Nada em ritmo fixo de fundo.

## Jogo
15. Em 5 segundos dá para saber onde se está, para onde ir e o que vale uma foto.
16. Há pelo menos três bons enquadramentos e uma surpresa fora do caminho principal.
17. O que parece usável é usável, ou mostra por que não (porta com aviso).
18. O limite do mapa tem motivo físico: grade, obra, água, cancela. Nunca parede invisível.

## Técnica
19. `ferramentas/conferir-passeios.js` passa, e também `conferir-atravessados.js` e `conferir-ambientes.js` quando se aplicam.
20. Triângulos e chamadas de desenho comparados antes e depois (o `rever-nivel.js` mostra). Referência: a rua da loja, com 1,43 milhão de triângulos, rodou a 120 quadros/s no computador do Victor. Peça repetida vai em `InstancedMesh`; detalhe fino, só perto; nenhuma lâmpada nova sem necessidade.
21. Modelo e som de terceiros com licença conferida e crédito (`FONTES-LIVRES.md`).
