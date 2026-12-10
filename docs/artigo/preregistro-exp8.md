# Pré-registro do experimento 8 (interação entre ganho inicial e decaimento da taxa do LVQ)

Escrito e commitado ANTES de rodar. Nada abaixo muda depois de ver os dados.
Código congelado: o commit que contém este arquivo (`tools/experimento-lvq-grade.js`).
**Posterior ao experimento 5**, que variou um parâmetro por vez e deixou a interação sem exploração (seção 8 do artigo). Desta vez a grade é cruzada.

## Por que
O experimento 5 mexeu em `lr0`, `lrMin` e `decay` um de cada vez em torno do jogo. O piso (`lrMin`) não atua (cerca de 54 atualizações por partida, máximo 76 em 300 partidas; o piso entra em 80 ou 360), então fica fixo em 0,03.
Restam `lr0` e `decay`, que juntos definem a taxa nas primeiras ~50 atualizações. Se o efeito de um depende do outro, a varredura de um parâmetro por vez não o via.

## Material congelado
- Grade 4 × 3: `lr0` ∈ {0,1; 0,3; 0,6; 1,0} × `decay` ∈ {10, 40, 160}, `lrMin` = 0,03. A célula (0,3; 40) é o valor do jogo. Rede do jogo (3 protótipos por classe).
- Comparadores: sorteio e bandido sem contexto. Perfis: `fracoArco` e `espelho` (o `trocaLeve` não respondeu a nenhuma variante no experimento 5 e fica fora).
- Sementes: **etapa 1: 90000 a 91499** (1500 partidas por célula; 14 comandantes × 2 perfis = 42000 partidas); **etapa 2: 92000 a 94999** (3000 por célula). Sem sobreposição com os experimentos anteriores.
- Medida: vitória do jogador. Diferença de duas proporções independentes, IC de Wald, bilateral, α = 0,05, Holm dentro de cada família.

## Etapa 1: grade descritiva
Sem p-valores. Tabelas: vitória por célula e perfil; média dos 2 perfis em forma de grade; **resíduo do modelo aditivo** (célula − média da linha − média da coluna + média geral), que mede a interação em p.p.; diferença de cada célula para o jogo e para o bandido.
**Regra de escolha (fixa):** a célula (diferente do jogo) com menor média de vitória do jogador nos 2 perfis. Se a média dela for **pelo menos 3 p.p. menor** que a do jogo, roda-se a etapa 2 com ela; senão, não.

## Etapa 2 (só se a regra mandar)
Comandantes: sorteio, bandido, jogo e a célula escolhida; perfis `fracoArco` e `espelho`; 3000 partidas; sementes 92000 a 94999.
- **A (Holm sobre 2):** célula − jogo em cada perfil, Δ < 0. **B (Holm sobre 2):** célula − bandido em cada perfil, Δ < 0.

## Regra de decisão
- Etapa 1 sem célula com ganho ≥ 3 p.p.: o artigo diz que, na grade testada, nenhuma combinação mudou a vitória do jogador em 3 p.p. ou mais; a taxa não é crítica nessa faixa, inclusive considerando interação. A magnitude da interação (maior |resíduo|) é reportada, sem inferência.
- Etapa 2: A confirmada = a taxa do jogo estava pior que a célula; B confirmada em algum perfil = com a taxa ajustada o LVQ supera a tabela ali; B não confirmada em todos = a conclusão de que o LVQ não supera a tabela resiste ao ajuste conjunto de `lr0` e `decay`.
- Resultado de sinal inverso é reportado como tal. Nenhum teste é acrescentado depois dos dados. Se a etapa 2 ocorrer, soma 4 testes com p-valor. Mudar a taxa do jogo continua sendo decisão do autor.

## Como rodar
```
node tools/experimento-lvq-grade.js 1 1500 experimentos/lvq-grade 90000
# se a regra mandar:
node tools/experimento-lvq-grade.js 2 3000 experimentos/lvq-grade2 92000 <lr0_decaimento>
```
