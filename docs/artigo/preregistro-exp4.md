# Pré-registro do experimento 4 (perfil menos letal)

Escrito e commitado ANTES de rodar o experimento. Nada abaixo muda depois de ver os dados.
Código congelado: o commit que contém este arquivo (`tools/experimento-lvq-leve.js`, `tools/lib/perfis-preregistro3.js`, `tools/calibra-exp4.js`).

## Por que
No experimento 3 o perfil `trocaNaMata` (antecedência de 0,22 s ao trocar de formação na mata/fumaça) era letal: o jogador vencia ~5% das partidas com qualquer comandante, inclusive sob sorteio. Não houve espaço para medir
se o LVQ ajuda onde uma tabela por tipo não enxerga o hábito. Este experimento repete a pergunta com o mesmo hábito em outra intensidade.

## Calibração (feita antes, só com o comandante sorteio, sementes 40000–40299; nenhuma comparação entre comandantes foi olhada)
`tools/calibra-exp4.js` mede, para cada antecedência (menor = mais tarde), a vitória do jogador sob sorteio e a parcela de ameaças no hábito por tipo
(visibilidade reduzida e formação pedida diferente do tipo). Resultados (300 partidas por linha):

| Antecedência | Vitória do jogador (sorteio) | Amplitude da parcela no hábito entre tipos |
|---|---|---|
| 0,04 · 0,08 · 0,12 · 0,16 s | 0,0% | 1,4 a 2,6 p.p. |
| 0,23 s | 12,7% | 1,7 p.p. |
| 0,24 s | 31,0% | 1,5 p.p. |
| 0,25 s | 44,7% | 0,9 p.p. |
| 0,26 s | 57,0% | 0,6 p.p. |
| **0,27 s** | **71,7%** | **0,9 p.p.** |
| 0,28 s | 86,0% | 0,6 p.p. |
| 0,34 s ou mais | 98% a 100% | ≤ 1,1 p.p. |

Escolha: **0,27 s**, a antecedência com vitória sob sorteio mais próxima de 70% (os outros perfis do projeto ficam entre 69% e 78%). A curva é íngreme (cerca de 13 p.p. por 0,01 s), de modo que um perfil mais brando não é uma questão de afinar mais.
A parcela de ameaças no hábito é praticamente igual entre os três tipos (amplitude 0,9 p.p.): uma tabela por tipo não deveria ganhar informação sobre este hábito. (As calibrações com 0,04 a 0,16 s, executadas primeiro por engano de sentido da escala, também foram só sob sorteio.)

## Material congelado
- Sementes: 30000 a 32999 (3000 partidas por célula), as mesmas em todas as células. Sem sobreposição com 1000–1999, 5000–5999, 9000–9999, 20000–21999 e 40000–40299.
- Comandantes: sorteio; bandido sem contexto; LVQ pequeno (1 por classe); LVQ do jogo (3 por classe). Idênticos ao experimento 3.
- Perfis: `trocaLeve` (o hábito acima, antecedência 0,27 s); `espelho` (âncora, já medido); `erra10` (controle).
- Medida: vitória do jogador (menor é melhor para o comandante). Diferença de duas proporções independentes, IC de Wald, bilateral, α = 0,05, Holm dentro de cada família.

## Verificação de validade do perfil novo (antes de interpretar)
- **V1.** Vitória do jogador sob sorteio em `trocaLeve` entre 55% e 85%. Fora disso, o experimento é declarado não informativo (sem nova rodada).
- **V2.** Bandido − sorteio em `trocaLeve` com limite superior do IC acima de −5 p.p. Se o IC ficar inteiramente abaixo de −5 p.p., a premissa de que a tabela por tipo não enxerga o hábito falhou, e os testes F1 e F2 não respondem à pergunta.

## Hipóteses
**Família primária (Holm sobre 2 testes)**
- **F1.** `trocaLeve`: LVQ pequeno − bandido < 0.
- **F2.** `trocaLeve`: LVQ do jogo − bandido < 0.

**Família secundária (Holm sobre 2 testes), `espelho`**
- **G1.** LVQ do jogo − bandido < 0 (no experimento 3 foi −3,9 p.p., não pré-registrado).
- **G2.** LVQ pequeno − LVQ do jogo (no experimento 3: −1,6 p.p., ns).

**Controle.** `erra10`: IC 95% de (cada comandante − sorteio) dentro de ±5 p.p.

## Regra de decisão
- Só se V1 e V2 valerem, F1 e F2 respondem à pergunta. F1 ou F2 confirmada (p Holm < 0,05, Δ < 0): o artigo pode dizer que o vetor de situação do LVQ ajuda onde uma tabela por tipo não pode. Nenhuma das duas confirmada: o artigo diz que, num perfil calibrado, não encontramos tal situação, com o poder de 3000 partidas (IC de cerca de ±2,5 p.p. na diferença).
- G1 e G2 decidem se o texto pode dizer que o LVQ do jogo (3 por classe) também supera a tabela no `espelho`, e se 1 e 3 protótipos se distinguem. Se G2 de novo não confirmar, o artigo não afirma que um é melhor que o outro.
- Resultado com sinal inverso é reportado como tal. Nenhum teste é acrescentado depois dos dados. Mudar `perClass` no jogo continua sendo decisão do autor.

## Como rodar
```
node tools/calibra-exp4.js 300 40000 0.27
node tools/experimento-lvq-leve.js 3000 experimentos/lvq-leve 30000
```
