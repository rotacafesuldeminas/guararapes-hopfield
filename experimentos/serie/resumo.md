# Experimento 7 — séries de partidas: o LVQ precisa de mais dados? (pré-registrado)

800 séries de 5 partidas por perfil e comandante; sementes 80000–83999, as mesmas em todos os comandantes; o comandante não é reiniciado dentro da série. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.

## Arco na mata/fumaça, Cunha em campo aberto: vitória do jogador por número da partida na série [IC 95% de Wilson]

| Comandante | Partida 1 | Partida 2 | Partida 3 | Partida 4 | Partida 5 |
|---|---|---|---|---|---|
| Sorteio | 69,5% [66,2%; 72,6%] | 69,9% [66,6%; 73,0%] | 70,4% [67,1%; 73,4%] | 70,4% [67,1%; 73,4%] | 67,6% [64,3%; 70,8%] |
| Bandido | 54,0% [50,5%; 57,4%] | 59,0% [55,6%; 62,4%] | 55,8% [52,3%; 59,2%] | 56,4% [52,9%; 59,8%] | 59,0% [55,6%; 62,4%] |
| LVQ do jogo | 49,1% [45,7%; 52,6%] | 48,9% [45,4%; 52,3%] | 44,3% [40,8%; 47,7%] | 45,4% [42,0%; 48,8%] | 48,0% [44,6%; 51,5%] |
| LVQ com tipo anterior e visibilidade no impacto | 52,1% [48,7%; 55,6%] | 47,3% [43,8%; 50,7%] | 46,3% [42,8%; 49,7%] | 43,9% [40,5%; 47,3%] | 45,1% [41,7%; 48,6%] |
| Tabela por contexto | 55,6% [52,2%; 59,0%] | 46,0% [42,6%; 49,5%] | 41,8% [38,4%; 45,2%] | 41,9% [38,5%; 45,3%] | 42,4% [39,0%; 45,8%] |

## Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo): vitória do jogador por número da partida na série [IC 95% de Wilson]

| Comandante | Partida 1 | Partida 2 | Partida 3 | Partida 4 | Partida 5 |
|---|---|---|---|---|---|
| Sorteio | 73,6% [70,5%; 76,6%] | 73,3% [70,1%; 76,2%] | 73,9% [70,7%; 76,8%] | 73,3% [70,1%; 76,2%] | 72,3% [69,0%; 75,2%] |
| Bandido | 74,9% [71,8%; 77,8%] | 74,1% [71,0%; 77,0%] | 73,1% [69,9%; 76,1%] | 74,8% [71,6%; 77,6%] | 70,3% [67,0%; 73,3%] |
| LVQ do jogo | 75,0% [71,9%; 77,9%] | 75,8% [72,7%; 78,6%] | 76,1% [73,1%; 78,9%] | 72,0% [68,8%; 75,0%] | 76,6% [73,6%; 79,4%] |
| LVQ com tipo anterior e visibilidade no impacto | 75,9% [72,8%; 78,7%] | 75,3% [72,1%; 78,1%] | 74,8% [71,6%; 77,6%] | 74,5% [71,4%; 77,4%] | 72,5% [69,3%; 75,5%] |
| Tabela por contexto | 72,9% [69,7%; 75,8%] | 75,1% [72,0%; 78,0%] | 72,6% [69,4%; 75,6%] | 74,9% [71,8%; 77,8%] | 73,9% [70,7%; 76,8%] |

## T1: mais experiência ajuda? Partida 5 − partida 1 (Holm sobre 4, Δ < 0 = ajuda)

| Perfil | Comandante | Δ [IC 95%] | p | p (Holm) | Resultado |
|---|---|---|---|---|---|
| Arco na mata/fumaça, Cunha em campo aberto | LVQ do jogo | −1,1 p.p. [−6,0 p.p.; +3,8 p.p.] | 0,653 | 0,896 | não confirmada |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | LVQ do jogo | +1,6 p.p. [−2,6 p.p.; +5,8 p.p.] | 0,448 | 0,896 | não confirmada |
| Arco na mata/fumaça, Cunha em campo aberto | LVQ com tipo anterior e visibilidade no impacto | −7,0 p.p. [−11,9 p.p.; −2,1 p.p.] | 0,005 | 0,020 | **confirmada** |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | LVQ com tipo anterior e visibilidade no impacto | −3,4 p.p. [−7,7 p.p.; +0,9 p.p.] | 0,123 | 0,369 | não confirmada |

## T2: na partida 5, o LVQ estendido supera o bandido? (Holm sobre 2)

| Perfil | Δ [IC 95%] | p | p (Holm) | Resultado |
|---|---|---|---|---|
| Arco na mata/fumaça, Cunha em campo aberto | −13,9 p.p. [−18,7 p.p.; −9,0 p.p.] | < 0,001 | < 0,001 | **confirmada** |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | +2,2 p.p. [−2,2 p.p.; +6,7 p.p.] | 0,319 | 0,319 | não confirmada |

## Descritivo (sem inferência): partida 5

| Perfil | LVQ do jogo − bandido | LVQ estendido − bandido | Tabela − bandido | Bandido − sorteio |
|---|---|---|---|---|
| Arco na mata/fumaça, Cunha em campo aberto | −11,0 p.p. [−15,9 p.p.; −6,1 p.p.] | −13,9 p.p. [−18,7 p.p.; −9,0 p.p.] | −16,6 p.p. [−21,5 p.p.; −11,8 p.p.] | −8,6 p.p. [−13,3 p.p.; −3,9 p.p.] |
| Troca tarde de formação na mata/fumaça, antecedência 0.27 s (qualquer tipo) | +6,4 p.p. [+2,1 p.p.; +10,7 p.p.] | +2,2 p.p. [−2,2 p.p.; +6,7 p.p.] | +3,6 p.p. [−0,8 p.p.; +8,0 p.p.] | −2,0 p.p. [−6,4 p.p.; +2,4 p.p.] |
