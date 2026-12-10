# Pré-registro da replicação do experimento 1 (LVQ × perfis de jogador)

Escrito e commitado ANTES de rodar a replicação. Nada abaixo muda depois de ver os dados.

## Por que replicar
O perfil `espelho` foi desenhado depois de ver o primeiro resultado (`experimentos/lvq`), e o contraste LVQ × bandido sobre ele
(5,3 p.p., p = 0,017) não sobrevive à correção por múltiplas comparações. A replicação testa a mesma pergunta com sementes novas
e hipóteses fixadas antes.

## Material congelado
- Código: commit `49f316c` (perfis em `tools/lib/perfis-habito.js`, comandantes em `tools/lib/comandantes.js`, sem recalibrar nada).
- Sementes: 5000 a 5999 (as anteriores foram 1000 a 1999; não há sobreposição). As mesmas sementes em todas as células.
- 1000 partidas por célula; 7 perfis × 4 comandantes (sorteio, fixo Arco, bandido sem contexto, LVQ).
- Perfis com hábito de tipo ou de tipo × contexto: `fracoArco`, `fracoCunha`, `arcoNaMata`, `espelho`.
- Perfis sem hábito explorável pelo tipo (controles): `erra10`, `descuidadoMata`, `panico`.

## Hipóteses e testes (bilaterais, α = 0,05, diferença de duas proporções, IC de Wald)
- **P1 (família primária, Holm sobre 4 testes).** Para cada perfil com hábito, a taxa de vitória do jogador é menor com o LVQ que com o sorteio.
- **P2 (teste primário único).** No `espelho`, a taxa de vitória do jogador é menor com o LVQ que com o bandido sem contexto.
- **P3 (família secundária, Holm sobre 3 testes).** LVQ contra bandido em `fracoArco`, `fracoCunha` e `arcoNaMata`. Resultado esperado: sem vantagem do LVQ.
- **P4 (controles, equivalência).** Em cada controle, o IC 95% de (LVQ − sorteio) fica dentro de ±4 p.p.

## Regra de decisão
- P2 confirmada (p < 0,05): o contexto dá ao LVQ vantagem sobre o bandido, e o artigo pode dizer isso, com a ressalva de que só vale para hábitos que dependem do contexto.
- P2 não confirmada: o artigo diz que o LVQ iguala uma tabela por tipo e que o ganho sobre ela não se sustentou na replicação.
- Em qualquer caso, os dois conjuntos de sementes são reportados.

## Fora do pré-registro (exploratório, só descritivo)
Curvas de aprendizado por janela de tempo e escolhas do comandante por janela.
