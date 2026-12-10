# Experimento 3 — LVQ pequeno (replicação pré-registrada)

2000 partidas por célula, sementes 20000–21999, as mesmas em todas as células. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.

## Taxa de vitória [IC 95% de Wilson]

| Perfil | Sorteio | Bandido | LVQ pequeno (1 por classe) | LVQ do jogo (3 por classe) |
|---|---|---|---|---|
| Arco na mata/fumaça, Cunha em campo aberto | 69,6% [67,5%; 71,6%] | 55,9% [53,7%; 58,0%] | 50,4% [48,3%; 52,6%] | 52,0% [49,8%; 54,2%] |
| Troca tarde de formação na mata/fumaça (qualquer tipo) | 5,2% [4,3%; 6,3%] | 5,8% [4,8%; 6,9%] | 5,2% [4,3%; 6,3%] | 4,1% [3,3%; 5,1%] |
| Troca tarde para o Arco | 76,8% [74,8%; 78,5%] | 45,5% [43,3%; 47,7%] | 50,1% [47,9%; 52,3%] | 51,0% [48,8%; 53,2%] |
| Erra 10% ao acaso (controle) | 78,3% [76,4%; 80,1%] | 79,5% [77,6%; 81,2%] | 77,1% [75,2%; 78,9%] | 79,1% [77,3%; 80,9%] |

## Família primária (Holm sobre 4 testes, bilateral, α = 0,05)

| Teste | Perfil | Contraste (vitória do jogador) | Δ [IC 95%] | p | p (Holm) | Resultado |
|---|---|---|---|---|---|---|
| E1 | Arco na mata/fumaça, Cunha em campo aberto | LVQ pequeno (1 por classe) − Bandido | −5,4 p.p. [−8,5 p.p.; −2,3 p.p.] | < 0,001 | 0,002 | **confirmada** (comandante da frente melhor) |
| E2 | Troca tarde de formação na mata/fumaça (qualquer tipo) | LVQ pequeno (1 por classe) − Bandido | −0,6 p.p. [−2,0 p.p.; +0,9 p.p.] | 0,445 | 0,654 | não confirmada |
| E3 | Troca tarde de formação na mata/fumaça (qualquer tipo) | LVQ do jogo (3 por classe) − Bandido | −1,7 p.p. [−3,0 p.p.; −0,3 p.p.] | 0,016 | 0,048 | **confirmada** (comandante da frente melhor) |
| E4 | Arco na mata/fumaça, Cunha em campo aberto | LVQ pequeno (1 por classe) − LVQ do jogo (3 por classe) | −1,6 p.p. [−4,6 p.p.; +1,5 p.p.] | 0,327 | 0,654 | não confirmada |

## Família secundária: hábito de tipo (Holm sobre 2 testes)

| Perfil | Contraste | Δ [IC 95%] | p | p (Holm) |
|---|---|---|---|---|
| Troca tarde para o Arco | LVQ pequeno (1 por classe) − Bandido | +4,6 p.p. [+1,5 p.p.; +7,7 p.p.] | 0,004 | 0,004 |
| Troca tarde para o Arco | LVQ do jogo (3 por classe) − Bandido | +5,5 p.p. [+2,4 p.p.; +8,6 p.p.] | < 0,001 | 0,001 |

## Efeito sobre o sorteio (descritivo)

| Perfil | LVQ pequeno − sorteio | LVQ do jogo − sorteio | Bandido − sorteio |
|---|---|---|---|
| Arco na mata/fumaça, Cunha em campo aberto | −19,1 p.p. [−22,1 p.p.; −16,2 p.p.] | −17,6 p.p. [−20,6 p.p.; −14,6 p.p.] | −13,7 p.p. [−16,7 p.p.; −10,8 p.p.] |
| Troca tarde de formação na mata/fumaça (qualquer tipo) | +0,0 p.p. [−1,4 p.p.; +1,4 p.p.] | −1,1 p.p. [−2,4 p.p.; +0,2 p.p.] | +0,6 p.p. [−0,9 p.p.; +2,0 p.p.] |
| Troca tarde para o Arco | −26,6 p.p. [−29,5 p.p.; −23,8 p.p.] | −25,7 p.p. [−28,6 p.p.; −22,9 p.p.] | −31,2 p.p. [−34,1 p.p.; −28,4 p.p.] |

## Controle (erra10): equivalência a ±5 p.p. em relação ao sorteio

| Contraste | Δ [IC 95%] | Equivalente? |
|---|---|---|
| LVQ pequeno (1 por classe) − Sorteio | −1,2 p.p. [−3,8 p.p.; +1,4 p.p.] | sim |
| LVQ do jogo (3 por classe) − Sorteio | +0,8 p.p. [−1,7 p.p.; +3,4 p.p.] | sim |
| Bandido − Sorteio | +1,1 p.p. [−1,4 p.p.; +3,7 p.p.] | sim |

## Curva de aprendizado: erros por impacto (descritivo)

| Perfil | Comandante | 20–40 s | 40–60 s | 60–80 s | 80–100 s | 100–120 s |
|---|---|---|---|---|---|---|
| Arco na mata/fumaça, Cunha em campo aberto | Sorteio | 12,9% | 15,6% | 13,4% | 13,9% | 14,3% |
| Arco na mata/fumaça, Cunha em campo aberto | Bandido | 16,4% | 16,2% | 18,1% | 18,8% | 18,6% |
| Arco na mata/fumaça, Cunha em campo aberto | LVQ pequeno (1 por classe) | 17,2% | 19,2% | 19,2% | 19,4% | 22,0% |
| Arco na mata/fumaça, Cunha em campo aberto | LVQ do jogo (3 por classe) | 16,7% | 17,9% | 18,8% | 19,6% | 21,7% |
| Troca tarde de formação na mata/fumaça (qualquer tipo) | Sorteio | 2,5% | 33,1% | 13,8% | 16,6% | 27,4% |
| Troca tarde de formação na mata/fumaça (qualquer tipo) | Bandido | 2,5% | 32,9% | 12,4% | 16,3% | 28,0% |
| Troca tarde de formação na mata/fumaça (qualquer tipo) | LVQ pequeno (1 por classe) | 2,6% | 32,5% | 13,4% | 16,6% | 29,1% |
| Troca tarde de formação na mata/fumaça (qualquer tipo) | LVQ do jogo (3 por classe) | 2,6% | 33,3% | 13,6% | 16,7% | 31,3% |
| Troca tarde para o Arco | Sorteio | 15,9% | 16,9% | 15,0% | 15,6% | 15,7% |
| Troca tarde para o Arco | Bandido | 21,9% | 25,1% | 22,6% | 23,7% | 25,3% |
| Troca tarde para o Arco | LVQ pequeno (1 por classe) | 21,8% | 22,9% | 22,8% | 23,4% | 25,3% |
| Troca tarde para o Arco | LVQ do jogo (3 por classe) | 21,2% | 22,4% | 22,2% | 23,4% | 24,7% |
| Erra 10% ao acaso (controle) | Sorteio | 10,4% | 10,4% | 11,3% | 10,9% | 10,9% |
| Erra 10% ao acaso (controle) | Bandido | 10,4% | 10,3% | 10,9% | 11,0% | 10,9% |
| Erra 10% ao acaso (controle) | LVQ pequeno (1 por classe) | 10,5% | 10,6% | 11,2% | 11,0% | 10,8% |
| Erra 10% ao acaso (controle) | LVQ do jogo (3 por classe) | 10,5% | 10,5% | 11,2% | 11,1% | 11,1% |
