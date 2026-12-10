# Experimento 5, etapa 1 — taxa de aprendizado do LVQ (pré-registrado)

2000 partidas por célula, sementes 50000–51999, as mesmas em todas as células. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.

## Taxa de vitória do jogador [IC 95% de Wilson]

| Comandante | Troca tarde para o Arco | Arco na mata/fumaça, Cunha em campo aberto | Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | Média dos 3 perfis |
|---|---|---|---|---|
| Sorteio | 72,9% [70,9%; 74,8%] | 70,9% [68,9%; 72,8%] | 74,6% [72,6%; 76,4%] | 72,8% |
| Bandido | 46,9% [44,8%; 49,1%] | 56,5% [54,3%; 58,6%] | 73,4% [71,4%; 75,2%] | 58,9% |
| LVQ jogo (0,3; 0,03; 40) | 50,9% [48,7%; 53,1%] | 52,5% [50,4%; 54,7%] | 75,1% [73,2%; 77,0%] | 59,5% |
| LVQ Kohonen (0,02; 0,01; 40) | 66,3% [64,1%; 68,3%] | 65,6% [63,5%; 67,7%] | 75,1% [73,2%; 77,0%] | 69,0% |
| LVQ lr0 0,1 | 55,1% [53,0%; 57,3%] | 54,6% [52,5%; 56,8%] | 75,4% [73,5%; 77,3%] | 61,7% |
| LVQ lr0 0,6 | 48,0% [45,9%; 50,2%] | 52,7% [50,5%; 54,9%] | 75,4% [73,5%; 77,2%] | 58,7% |
| LVQ piso 0,01 | 50,9% [48,7%; 53,1%] | 52,5% [50,4%; 54,7%] | 75,1% [73,2%; 77,0%] | 59,5% |
| LVQ piso 0,1 | 50,9% [48,7%; 53,1%] | 52,5% [50,4%; 54,7%] | 75,1% [73,2%; 77,0%] | 59,5% |
| LVQ decaimento 10 | 51,1% [48,9%; 53,3%] | 54,2% [52,0%; 56,4%] | 74,2% [72,2%; 76,1%] | 59,8% |
| LVQ decaimento 160 | 52,1% [50,0%; 54,3%] | 52,8% [50,7%; 55,0%] | 76,4% [74,5%; 78,2%] | 60,5% |

## Variante contra o valor do jogo e contra o bandido (descritivo; sem p-valor, sem inferência)

| Variante | Δ vs jogo, Troca tarde para o Arco | Δ vs jogo, Arco na mata/fumaça, Cunha em campo aberto | Δ vs jogo, Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | Média Δ vs jogo | Média Δ vs bandido |
|---|---|---|---|---|---|
| Kohonen (0,02; 0,01; 40) | +15,3 p.p. [+12,3 p.p.; +18,4 p.p.] | +13,1 p.p. [+10,1 p.p.; +16,1 p.p.] | +0,0 p.p. [−2,7 p.p.; +2,7 p.p.] | +9,5 p.p. | +10,1 p.p. |
| lr0 0,1 | +4,2 p.p. [+1,2 p.p.; +7,3 p.p.] | +2,1 p.p. [−1,0 p.p.; +5,2 p.p.] | +0,3 p.p. [−2,4 p.p.; +3,0 p.p.] | +2,2 p.p. | +2,8 p.p. |
| lr0 0,6 | −2,9 p.p. [−5,9 p.p.; +0,2 p.p.] | +0,2 p.p. [−2,9 p.p.; +3,2 p.p.] | +0,3 p.p. [−2,4 p.p.; +2,9 p.p.] | −0,8 p.p. | −0,2 p.p. |
| piso 0,01 | +0,0 p.p. [−3,1 p.p.; +3,1 p.p.] | +0,0 p.p. [−3,1 p.p.; +3,1 p.p.] | +0,0 p.p. [−2,7 p.p.; +2,7 p.p.] | +0,0 p.p. | +0,6 p.p. |
| piso 0,1 | +0,0 p.p. [−3,1 p.p.; +3,1 p.p.] | +0,0 p.p. [−3,1 p.p.; +3,1 p.p.] | +0,0 p.p. [−2,7 p.p.; +2,7 p.p.] | +0,0 p.p. | +0,6 p.p. |
| decaimento 10 | +0,2 p.p. [−2,9 p.p.; +3,3 p.p.] | +1,7 p.p. [−1,4 p.p.; +4,7 p.p.] | −0,9 p.p. [−3,6 p.p.; +1,7 p.p.] | +0,3 p.p. | +0,9 p.p. |
| decaimento 160 | +1,2 p.p. [−1,8 p.p.; +4,3 p.p.] | +0,3 p.p. [−2,8 p.p.; +3,4 p.p.] | +1,3 p.p. [−1,4 p.p.; +3,9 p.p.] | +0,9 p.p. | +1,5 p.p. |

## Regra de escolha para a etapa 2

Melhor variante (menor média de vitória do jogador): **lr0alto** (lr0 0,6), −0,8 p.p. em relação ao jogo.
Ganho < 3 p.p.: **etapa 2 não é rodada**; o artigo diz que nenhuma variante testada mexeu na vitória do jogador em 3 p.p. ou mais.
