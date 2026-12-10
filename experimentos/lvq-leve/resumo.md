# Experimento 4 — perfil menos letal (pré-registrado)

3000 partidas por célula, sementes 30000–32999, as mesmas em todas as células. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.

## Taxa de vitória [IC 95% de Wilson]

| Perfil | Sorteio | Bandido | LVQ pequeno (1 por classe) | LVQ do jogo (3 por classe) |
|---|---|---|---|---|
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | 74,0% [72,4%; 75,5%] | 74,0% [72,4%; 75,5%] | 74,9% [73,3%; 76,4%] | 72,4% [70,7%; 73,9%] |
| Arco na mata/fumaça, Cunha em campo aberto | 70,1% [68,5%; 71,7%] | 54,3% [52,5%; 56,1%] | 50,5% [48,7%; 52,3%] | 51,6% [49,8%; 53,4%] |
| Erra 10% ao acaso (controle) | 78,0% [76,4%; 79,4%] | 80,1% [78,7%; 81,5%] | 78,2% [76,7%; 79,6%] | 77,1% [75,6%; 78,6%] |

## Verificação de validade do perfil novo

Vitória do jogador sob sorteio: 74,0% (faixa exigida: 55% a 85%) → válido.
Bandido − sorteio: −0,0 p.p. [−2,3 p.p.; +2,2 p.p.] (a premissa é que uma tabela por tipo não enxerga o hábito; falha se o IC ficar abaixo de −5 p.p.) → premissa mantida.

## Família primária (Holm sobre 2 testes, bilateral, α = 0,05)

| Teste | Perfil | Contraste (vitória do jogador) | Δ [IC 95%] | p | p (Holm) | Resultado |
|---|---|---|---|---|---|---|
| F1 | Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | LVQ pequeno (1 por classe) − Bandido | +0,9 p.p. [−1,3 p.p.; +3,1 p.p.] | 0,407 | 0,407 | não confirmada |
| F2 | Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | LVQ do jogo (3 por classe) − Bandido | −1,6 p.p. [−3,8 p.p.; +0,6 p.p.] | 0,162 | 0,324 | não confirmada |

## Família secundária: `espelho` (Holm sobre 2 testes)

| Teste | Contraste | Δ [IC 95%] | p | p (Holm) |
|---|---|---|---|---|
| G1 | LVQ do jogo (3 por classe) − Bandido | −2,7 p.p. [−5,2 p.p.; −0,2 p.p.] | 0,036 | 0,072 |
| G2 | LVQ pequeno (1 por classe) − LVQ do jogo (3 por classe) | −1,2 p.p. [−3,7 p.p.; +1,4 p.p.] | 0,366 | 0,366 |

## Efeito sobre o sorteio (descritivo)

| Perfil | LVQ pequeno − sorteio | LVQ do jogo − sorteio | Bandido − sorteio |
|---|---|---|---|
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | +0,9 p.p. [−1,3 p.p.; +3,1 p.p.] | −1,6 p.p. [−3,9 p.p.; +0,6 p.p.] | −0,0 p.p. [−2,3 p.p.; +2,2 p.p.] |
| Arco na mata/fumaça, Cunha em campo aberto | −19,7 p.p. [−22,1 p.p.; −17,2 p.p.] | −18,5 p.p. [−20,9 p.p.; −16,1 p.p.] | −15,8 p.p. [−18,2 p.p.; −13,4 p.p.] |

## Controle (erra10): equivalência a ±5 p.p. em relação ao sorteio

| Contraste | Δ [IC 95%] | Equivalente? |
|---|---|---|
| LVQ pequeno (1 por classe) − Sorteio | +0,2 p.p. [−1,9 p.p.; +2,3 p.p.] | sim |
| LVQ do jogo (3 por classe) − Sorteio | −0,8 p.p. [−2,9 p.p.; +1,3 p.p.] | sim |
| Bandido − Sorteio | +2,2 p.p. [+0,1 p.p.; +4,2 p.p.] | sim |

## Curva de aprendizado: erros por impacto (descritivo)

| Perfil | Comandante | 20–40 s | 40–60 s | 60–80 s | 80–100 s | 100–120 s |
|---|---|---|---|---|---|---|
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | Sorteio | 0,5% | 6,1% | 2,0% | 3,6% | 4,0% |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | Bandido | 0,5% | 6,0% | 1,8% | 3,5% | 4,2% |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | LVQ pequeno (1 por classe) | 0,5% | 6,1% | 2,0% | 3,3% | 4,0% |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | LVQ do jogo (3 por classe) | 0,5% | 6,0% | 2,0% | 3,2% | 4,1% |
| Arco na mata/fumaça, Cunha em campo aberto | Sorteio | 13,2% | 15,5% | 13,3% | 13,8% | 14,2% |
| Arco na mata/fumaça, Cunha em campo aberto | Bandido | 16,4% | 15,9% | 17,7% | 18,7% | 18,8% |
| Arco na mata/fumaça, Cunha em campo aberto | LVQ pequeno (1 por classe) | 17,4% | 18,4% | 18,9% | 19,5% | 21,6% |
| Arco na mata/fumaça, Cunha em campo aberto | LVQ do jogo (3 por classe) | 16,6% | 18,4% | 18,6% | 19,8% | 21,5% |
| Erra 10% ao acaso (controle) | Sorteio | 10,5% | 10,7% | 10,8% | 11,1% | 11,1% |
| Erra 10% ao acaso (controle) | Bandido | 10,4% | 10,7% | 10,8% | 11,0% | 10,8% |
| Erra 10% ao acaso (controle) | LVQ pequeno (1 por classe) | 10,4% | 10,9% | 10,9% | 11,2% | 11,0% |
| Erra 10% ao acaso (controle) | LVQ do jogo (3 por classe) | 10,5% | 10,7% | 11,0% | 11,2% | 11,0% |
