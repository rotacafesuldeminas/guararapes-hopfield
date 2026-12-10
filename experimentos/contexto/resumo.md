# Experimento 6 — o que limita o LVQ? (pré-registrado)

2000 partidas por célula, sementes 70000–71999, as mesmas em todas as células. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.

## Taxa de vitória do jogador [IC 95% de Wilson]

| Comandante | Troca tarde para o Arco | Arco na mata/fumaça, Cunha em campo aberto | Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) |
|---|---|---|---|
| Sorteio | 75,6% [73,7%; 77,4%] | 69,8% [67,7%; 71,7%] | 73,0% [71,1%; 74,9%] |
| Bandido | 47,3% [45,1%; 49,4%] | 57,2% [55,0%; 59,4%] | 72,9% [70,9%; 74,8%] |
| LVQ do jogo | 50,1% [48,0%; 52,3%] | 51,4% [49,3%; 53,6%] | 74,1% [72,1%; 75,9%] |
| LVQ com tipo anterior e visibilidade no impacto | 53,4% [51,2%; 55,6%] | 53,3% [51,2%; 55,5%] | 74,7% [72,7%; 76,6%] |
| Tabela por contexto | 61,1% [58,9%; 63,2%] | 56,4% [54,2%; 58,5%] | 72,5% [70,5%; 74,4%] |
| Regra informada (conhece o hábito) | 63,5% [61,4%; 65,6%] | 58,7% [56,5%; 60,8%] | 71,5% [69,4%; 73,4%] |
| Sempre trocar de tipo | 82,2% [80,4%; 83,8%] | 77,0% [75,1%; 78,7%] | 72,4% [70,4%; 74,3%] |
| Sempre Arco | 46,8% [44,6%; 48,9%] | 61,0% [58,8%; 63,1%] | 72,2% [70,1%; 74,1%] |

## R1: a regra informada baixa a vitória do jogador em 10 p.p. só escolhendo o tipo? Regra informada − sorteio (Holm sobre 3)

| Perfil | Δ [IC 95%] | p | p (Holm) | Baixou ≥ 10 p.p. (IC superior < −10 p.p. e Holm < 0,05)? |
|---|---|---|---|---|
| Troca tarde para o Arco | −12,1 p.p. [−14,9 p.p.; −9,2 p.p.] | < 0,001 | < 0,001 | não |
| Arco na mata/fumaça, Cunha em campo aberto | −11,1 p.p. [−14,0 p.p.; −8,1 p.p.] | < 0,001 | < 0,001 | não |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | −1,6 p.p. [−4,4 p.p.; +1,2 p.p.] | 0,258 | 0,258 | não |

## R2: a informação do vetor limita o LVQ? LVQ estendido − LVQ do jogo (Holm sobre 2)

| Perfil | Δ [IC 95%] | p | p (Holm) | Resultado |
|---|---|---|---|---|
| Arco na mata/fumaça, Cunha em campo aberto | +1,9 p.p. [−1,2 p.p.; +5,0 p.p.] | 0,229 | 0,458 | não confirmada |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | +0,6 p.p. [−2,1 p.p.; +3,4 p.p.] | 0,638 | 0,638 | não confirmada |

## R3: um modelo com a informação certa aprende o hábito em 120 s? Tabela por contexto − bandido (Holm sobre 2)

| Perfil | Δ [IC 95%] | p | p (Holm) | Resultado |
|---|---|---|---|---|
| Arco na mata/fumaça, Cunha em campo aberto | −0,8 p.p. [−3,9 p.p.; +2,2 p.p.] | 0,587 | 1,000 | não confirmada |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | −0,4 p.p. [−3,2 p.p.; +2,4 p.p.] | 0,776 | 1,000 | não confirmada |

## Descritivo (sem inferência): outras regras que só escolhem o tipo, contra o sorteio

| Perfil | Sempre trocar − sorteio | Sempre Arco − sorteio | Bandido − sorteio | Regra informada − sorteio |
|---|---|---|---|---|
| Troca tarde para o Arco | +6,6 p.p. [+4,0 p.p.; +9,1 p.p.] | −28,8 p.p. [−31,7 p.p.; −26,0 p.p.] | −28,4 p.p. [−31,2 p.p.; −25,5 p.p.] | −12,1 p.p. [−14,9 p.p.; −9,2 p.p.] |
| Arco na mata/fumaça, Cunha em campo aberto | +7,2 p.p. [+4,5 p.p.; +9,9 p.p.] | −8,8 p.p. [−11,7 p.p.; −5,9 p.p.] | −12,6 p.p. [−15,5 p.p.; −9,6 p.p.] | −11,1 p.p. [−14,0 p.p.; −8,1 p.p.] |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | −0,7 p.p. [−3,4 p.p.; +2,1 p.p.] | −0,9 p.p. [−3,7 p.p.; +1,9 p.p.] | −0,2 p.p. [−2,9 p.p.; +2,6 p.p.] | −1,6 p.p. [−4,4 p.p.; +1,2 p.p.] |

## Descritivo (sem inferência): regra informada contra os demais

| Perfil | Regra informada − bandido | Regra informada − LVQ do jogo | Regra informada − LVQ estendido | Regra informada − tabela | LVQ estendido − bandido |
|---|---|---|---|---|---|
| Troca tarde para o Arco | +16,3 p.p. [+13,3 p.p.; +19,3 p.p.] | +13,4 p.p. [+10,4 p.p.; +16,4 p.p.] | +10,1 p.p. [+7,1 p.p.; +13,2 p.p.] | +2,4 p.p. [−0,6 p.p.; +5,5 p.p.] | +6,2 p.p. [+3,1 p.p.; +9,2 p.p.] |
| Arco na mata/fumaça, Cunha em campo aberto | +1,5 p.p. [−1,6 p.p.; +4,6 p.p.] | +7,3 p.p. [+4,2 p.p.; +10,3 p.p.] | +5,3 p.p. [+2,3 p.p.; +8,4 p.p.] | +2,3 p.p. [−0,7 p.p.; +5,4 p.p.] | −3,8 p.p. [−6,9 p.p.; −0,8 p.p.] |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | −1,4 p.p. [−4,2 p.p.; +1,3 p.p.] | −2,6 p.p. [−5,4 p.p.; +0,2 p.p.] | −3,2 p.p. [−6,0 p.p.; −0,5 p.p.] | −1,0 p.p. [−3,8 p.p.; +1,7 p.p.] | +1,8 p.p. [−0,9 p.p.; +4,5 p.p.] |
