# Experimento 8, etapa 1 — interação entre ganho inicial e decaimento (pré-registrado)

1500 partidas por célula, sementes 90000–91499, as mesmas em todas as células. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.

## Taxa de vitória do jogador [IC 95% de Wilson]

| Comandante | Troca tarde para o Arco | Arco na mata/fumaça, Cunha em campo aberto | Média dos 3 perfis |
|---|---|---|---|
| Sorteio | 74,0% [71,7%; 76,2%] | 69,9% [67,6%; 72,2%] | 72,0% |
| Bandido | 46,5% [44,0%; 49,1%] | 54,9% [52,4%; 57,4%] | 50,7% |
| LVQ lr0 0.1, decaimento 10 | 58,5% [56,0%; 60,9%] | 56,8% [54,3%; 59,3%] | 57,6% |
| LVQ lr0 0.1, decaimento 40 | 57,8% [55,3%; 60,3%] | 55,7% [53,2%; 58,2%] | 56,8% |
| LVQ lr0 0.1, decaimento 160 | 56,8% [54,3%; 59,3%] | 54,9% [52,3%; 57,4%] | 55,8% |
| LVQ lr0 0.3, decaimento 10 | 53,8% [51,3%; 56,3%] | 54,0% [51,5%; 56,5%] | 53,9% |
| LVQ lr0 0.3, decaimento 40 | 51,7% [49,1%; 54,2%] | 52,1% [49,6%; 54,7%] | 51,9% |
| LVQ lr0 0.3, decaimento 160 | 51,1% [48,5%; 53,6%] | 53,3% [50,7%; 55,8%] | 52,2% |
| LVQ lr0 0.6, decaimento 10 | 51,0% [48,5%; 53,5%] | 53,5% [50,9%; 56,0%] | 52,2% |
| LVQ lr0 0.6, decaimento 40 | 49,3% [46,8%; 51,9%] | 51,5% [49,0%; 54,1%] | 50,4% |
| LVQ lr0 0.6, decaimento 160 | 47,7% [45,1%; 50,2%] | 51,9% [49,4%; 54,5%] | 49,8% |
| LVQ lr0 1, decaimento 10 | 50,3% [47,8%; 52,9%] | 52,7% [50,2%; 55,2%] | 51,5% |
| LVQ lr0 1, decaimento 40 | 49,6% [47,1%; 52,1%] | 52,4% [49,9%; 54,9%] | 51,0% |
| LVQ lr0 1, decaimento 160 | 51,9% [49,4%; 54,5%] | 54,1% [51,6%; 56,6%] | 53,0% |

## Grade: média dos 2 perfis da vitória do jogador (descritivo)

| lr0 \ decaimento | 10 | 40 | 160 |
|---|---|---|---|
| 0.1 | 57,6% | 56,8% | 55,8% |
| 0.3 | 53,9% | 51,9% | 52,2% |
| 0.6 | 52,2% | 50,4% | 49,8% |
| 1 | 51,5% | 51,0% | 53,0% |

## Interação: resíduo do modelo aditivo (célula − linha − coluna + média geral; descritivo)

| lr0 \ decaimento | 10 | 40 | 160 |
|---|---|---|---|
| 0.1 | +0,1 p.p. | +0,5 p.p. | −0,6 p.p. |
| 0.3 | +0,4 p.p. | −0,3 p.p. | −0,2 p.p. |
| 0.6 | +0,6 p.p. | +0,1 p.p. | −0,7 p.p. |
| 1 | −1,1 p.p. | −0,4 p.p. | +1,5 p.p. |

## Cada célula contra o valor do jogo e contra o bandido (descritivo; sem p-valor, sem inferência)

| Célula | Δ vs jogo, Troca tarde para o Arco | Δ vs jogo, Arco na mata/fumaça, Cunha em campo aberto | Média Δ vs jogo | Média Δ vs bandido |
|---|---|---|---|---|
| lr0 0.1, decaimento 10 | +6,8 p.p. [+3,2 p.p.; +10,4 p.p.] | +4,7 p.p. [+1,1 p.p.; +8,2 p.p.] | +5,7 p.p. | +6,9 p.p. |
| lr0 0.1, decaimento 40 | +6,1 p.p. [+2,6 p.p.; +9,7 p.p.] | +3,6 p.p. [+0,0 p.p.; +7,2 p.p.] | +4,9 p.p. | +6,0 p.p. |
| lr0 0.1, decaimento 160 | +5,1 p.p. [+1,6 p.p.; +8,7 p.p.] | +2,7 p.p. [−0,8 p.p.; +6,3 p.p.] | +3,9 p.p. | +5,1 p.p. |
| lr0 0.3, decaimento 10 | +2,1 p.p. [−1,4 p.p.; +5,7 p.p.] | +1,9 p.p. [−1,7 p.p.; +5,4 p.p.] | +2,0 p.p. | +3,2 p.p. |
| lr0 0.3, decaimento 160 | −0,6 p.p. [−4,2 p.p.; +3,0 p.p.] | +1,1 p.p. [−2,4 p.p.; +4,7 p.p.] | +0,3 p.p. | +1,4 p.p. |
| lr0 0.6, decaimento 10 | −0,7 p.p. [−4,2 p.p.; +2,9 p.p.] | +1,3 p.p. [−2,2 p.p.; +4,9 p.p.] | +0,3 p.p. | +1,5 p.p. |
| lr0 0.6, decaimento 40 | −2,3 p.p. [−5,9 p.p.; +1,2 p.p.] | −0,6 p.p. [−4,2 p.p.; +3,0 p.p.] | −1,5 p.p. | −0,3 p.p. |
| lr0 0.6, decaimento 160 | −4,0 p.p. [−7,6 p.p.; −0,4 p.p.] | −0,2 p.p. [−3,8 p.p.; +3,4 p.p.] | −2,1 p.p. | −0,9 p.p. |
| lr0 1, decaimento 10 | −1,3 p.p. [−4,9 p.p.; +2,2 p.p.] | +0,6 p.p. [−3,0 p.p.; +4,2 p.p.] | −0,4 p.p. | +0,8 p.p. |
| lr0 1, decaimento 40 | −2,1 p.p. [−5,6 p.p.; +1,5 p.p.] | +0,3 p.p. [−3,3 p.p.; +3,8 p.p.] | −0,9 p.p. | +0,3 p.p. |
| lr0 1, decaimento 160 | +0,3 p.p. [−3,3 p.p.; +3,8 p.p.] | +2,0 p.p. [−1,6 p.p.; +5,6 p.p.] | +1,1 p.p. | +2,3 p.p. |

## Regra de escolha para a etapa 2

Melhor célula (menor média de vitória do jogador): **0.6_160** (lr0 0.6, decaimento 160), −2,1 p.p. em relação ao jogo.
Ganho < 3 p.p.: **etapa 2 não é rodada**; o artigo diz que nenhuma célula da grade mexeu na vitória do jogador em 3 p.p. ou mais.
