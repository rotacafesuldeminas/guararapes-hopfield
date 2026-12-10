# Pré-registro do experimento 5 (taxa de aprendizado do LVQ)

Escrito e commitado ANTES de rodar o experimento. Nada abaixo muda depois de ver os dados.
Código congelado: o commit que contém este arquivo (`tools/experimento-lvq-taxa.js`; perfis e comandantes de `tools/lib/`).

## Por que
Os valores da taxa do LVQ do jogo (α(n) = max(0,03; 0,3/(1 + n/40))) foram os da primeira implementação e nunca foram justificados nem variados. Todos os resultados do artigo
(LVQ não supera a tabela por tipo; ganho pequeno no `espelho`; nenhum efeito no `trocaLeve`) valem para esse único ajuste. Um revisor pode dizer que o LVQ perdeu por estar mal ajustado, e uma das
razões que listamos para o resultado negativo ("LVQ-1 lento em 120 s") é justamente sobre velocidade de aprendizado. Este experimento mede quanto o resultado depende da taxa.
**Posterior ao desenho dos experimentos 1 a 4**: a varredura foi decidida depois de vermos os resultados deles, e é rotulada assim no artigo.

## Material congelado
- Rede: a do jogo (3 protótipos por classe, `LVQ_CFG` com `explore` e `tau` do jogo); só mudam `lr0`, `lrMin` e `decay`.
- Variantes (uma alteração por vez em torno do jogo, mais a sugestão de Kohonen para ajuste fino):

| Id | lr0 | lrMin | decay |
|---|---|---|---|
| `base` (jogo) | 0,3 | 0,03 | 40 |
| `kohonen` | 0,02 | 0,01 | 40 |
| `lr0baixo` | 0,1 | 0,03 | 40 |
| `lr0alto` | 0,6 | 0,03 | 40 |
| `minBaixo` | 0,3 | 0,01 | 40 |
| `minAlto` | 0,3 | 0,1 | 40 |
| `rapido` | 0,3 | 0,03 | 10 |
| `lento` | 0,3 | 0,03 | 160 |

- Comparadores: sorteio e bandido sem contexto (ε-greedy com taxa suavizada), idênticos aos experimentos anteriores.
- Perfis: `fracoArco` (hábito de tipo, onde o bandido foi melhor), `espelho` (onde o LVQ teve pequena vantagem) e `trocaLeve` (0,27 s; hábito que a tabela não enxerga). Mesmas definições dos experimentos 1 a 4.
- Medida: vitória do jogador (menor é melhor para o comandante). Diferença de duas proporções independentes, IC de Wald, bilateral, α = 0,05, Holm dentro de cada família.
- Sementes: **etapa 1: 50000 a 51999** (2000 partidas por célula); **etapa 2: 60000 a 62999** (3000 por célula). As mesmas em todas as células de cada etapa. Sem sobreposição com 1000–1999, 5000–5999, 9000–9999, 20000–21999, 30000–32999 e 40000–40299.
- Tempo estimado: etapa 1, cerca de 45 min (10 comandantes × 3 perfis × 2000).

## Etapa 1: varredura descritiva
Sem p-valores e sem inferência: tabela de vitória do jogador por variante e perfil (IC de Wilson), diferença de cada variante para o jogo (com IC, só descritivo) e médias sobre os 3 perfis.
Como se escolhem 1 entre 7 variantes, a etapa 1 sozinha não sustenta uma afirmação (maldição do vencedor).

**Regra de escolha (fixa):** a variante com **menor média de vitória do jogador** nos 3 perfis. Se essa média for **pelo menos 3 p.p. menor** que a do `base`, roda-se a etapa 2 com ela. Senão, **não se roda** a etapa 2.
(3 p.p. corresponde a cerca de 3,3 erros-padrão da média dos 3 perfis com 2000 partidas.) Empate: `base`.

## Etapa 2: confirmação, só se a regra acima mandar
Comandantes: sorteio, bandido, `base` e a variante escolhida; os 3 perfis; sementes 60000 a 62999.
- **Família A (Holm sobre 3):** variante − `base` em cada perfil (A1 `fracoArco`, A2 `espelho`, A3 `trocaLeve`), Δ < 0.
- **Família B (Holm sobre 3):** variante − bandido em cada perfil (B1, B2, B3), Δ < 0.

## Regra de decisão
- Etapa 1 sem variante com ganho ≥ 3 p.p.: o artigo diz que, nas 7 variações testadas, nenhuma mudou a vitória do jogador em 3 p.p. ou mais em relação ao jogo; a taxa não é crítica na faixa testada. Isto é descritivo.
- Etapa 2: A confirmada = a taxa do jogo estava pior que a variante, e o artigo reporta o ganho (e que a escolha é posterior). B confirmada em algum perfil = com a taxa ajustada o LVQ supera a tabela ali; B não confirmada em todos = a conclusão de que o LVQ não supera a tabela resiste ao ajuste da taxa.
- Resultado de sinal inverso é reportado como tal. Nenhum teste é acrescentado depois dos dados. Mudar a taxa do jogo continua sendo decisão do autor.
- Nenhum perfil novo nem variante nova depois dos dados. Se a etapa 2 ocorrer, o experimento todo soma 6 testes a mais com p-valor (cerca de 86 no artigo).

## Como rodar
```
node tools/experimento-lvq-taxa.js 1 2000 experimentos/lvq-taxa 50000
# se a regra mandar:
node tools/experimento-lvq-taxa.js 2 3000 experimentos/lvq-taxa2 60000 <variante>
```
