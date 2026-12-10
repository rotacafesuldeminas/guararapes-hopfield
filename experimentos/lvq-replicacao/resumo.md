# Experimento 1 — LVQ como comandante adaptativo

1000 partidas por célula, sementes 5000–5999 (as mesmas em todas as células). 7 perfis × 4 comandantes.

## Taxa de vitória [IC 95% de Wilson]

| Perfil | Sorteio (sem LVQ) | Fixo: sempre Arco | Bandido sem contexto | LVQ (Schkoppe) |
|---|---|---|---|---|
| Troca tarde para o Arco | 75,6% [72,8%; 78,2%] | 46,8% [43,7%; 49,9%] | 47,6% [44,5%; 50,7%] | 53,5% [50,4%; 56,6%] |
| Troca tarde para a Cunha | 69,4% [66,5%; 72,2%] | 80,5% [77,9%; 82,8%] | 45,8% [42,7%; 48,9%] | 49,4% [46,3%; 52,5%] |
| Descuidado na mata e na fumaça | 73,3% [70,5%; 75,9%] | 73,0% [70,2%; 75,7%] | 74,0% [71,2%; 76,6%] | 77,4% [74,7%; 79,9%] |
| Entra em pânico com a memória desgastada | 73,5% [70,7%; 76,1%] | 73,1% [70,3%; 75,8%] | 72,2% [69,3%; 74,9%] | 71,9% [69,0%; 74,6%] |
| Troca tarde para o Arco, só na mata/fumaça | 92,7% [90,9%; 94,2%] | 74,6% [71,8%; 77,2%] | 81,1% [78,6%; 83,4%] | 83,5% [81,1%; 85,7%] |
| Arco na mata/fumaça, Cunha em campo aberto | 69,3% [66,4%; 72,1%] | 59,5% [56,4%; 62,5%] | 55,6% [52,5%; 58,7%] | 52,3% [49,2%; 55,4%] |
| Erra 10% ao acaso (controle) | 78,0% [75,3%; 80,5%] | 80,9% [78,3%; 83,2%] | 79,5% [76,9%; 81,9%] | 79,2% [76,6%; 81,6%] |

## H1 — efeito do LVQ sobre o sorteio (família primária, p ajustado por Holm)

| Perfil | Δ vitória [IC 95%] | p | p (Holm) | Δ erros por impacto [IC 95%] | p |
|---|---|---|---|---|---|
| Troca tarde para o Arco | −22,1 p.p. [−26,2 p.p.; −18,0 p.p.] | < 0,001 | < 0,001 | +6,4 p.p. [+6,0 p.p.; +6,8 p.p.] | < 0,001 |
| Troca tarde para a Cunha | −20,0 p.p. [−24,2 p.p.; −15,8 p.p.] | < 0,001 | < 0,001 | +5,2 p.p. [+4,8 p.p.; +5,6 p.p.] | < 0,001 |
| Descuidado na mata e na fumaça | +4,1 p.p. [+0,3 p.p.; +7,9 p.p.] | 0,033 | 0,100 | −0,2 p.p. [−0,4 p.p.; −0,1 p.p.] | 0,007 |
| Entra em pânico com a memória desgastada | −1,6 p.p. [−5,5 p.p.; +2,3 p.p.] | 0,422 | 0,844 | −0,0 p.p. [−0,3 p.p.; +0,2 p.p.] | 0,767 |
| Troca tarde para o Arco, só na mata/fumaça | −9,2 p.p. [−12,0 p.p.; −6,4 p.p.] | < 0,001 | < 0,001 | +2,0 p.p. [+1,7 p.p.; +2,2 p.p.] | < 0,001 |
| Arco na mata/fumaça, Cunha em campo aberto | −17,0 p.p. [−21,2 p.p.; −12,8 p.p.] | < 0,001 | < 0,001 | +4,5 p.p. [+4,1 p.p.; +4,9 p.p.] | < 0,001 |
| Erra 10% ao acaso (controle) | +1,2 p.p. [−2,4 p.p.; +4,8 p.p.] | 0,513 | 0,844 | +0,0 p.p. [−0,3 p.p.; +0,3 p.p.] | 0,797 |

## H2 — LVQ contra as linhas de base (Δ vitória do LVQ, [IC 95%], p)

| Perfil | LVQ − bandido sem contexto | LVQ − fixo Arco |
|---|---|---|
| Troca tarde para o Arco | +5,9 p.p. [+1,5 p.p.; +10,3 p.p.], p 0,008 | +6,7 p.p. [+2,3 p.p.; +11,1 p.p.], p 0,003 |
| Troca tarde para a Cunha | +3,6 p.p. [−0,8 p.p.; +8,0 p.p.], p 0,107 | −31,1 p.p. [−35,1 p.p.; −27,1 p.p.], p < 0,001 |
| Descuidado na mata e na fumaça | +3,4 p.p. [−0,4 p.p.; +7,2 p.p.], p 0,076 | +4,4 p.p. [+0,6 p.p.; +8,2 p.p.], p 0,023 |
| Entra em pânico com a memória desgastada | −0,3 p.p. [−4,2 p.p.; +3,6 p.p.], p 0,881 | −1,2 p.p. [−5,1 p.p.; +2,7 p.p.], p 0,548 |
| Troca tarde para o Arco, só na mata/fumaça | +2,4 p.p. [−0,9 p.p.; +5,7 p.p.], p 0,160 | +8,9 p.p. [+5,4 p.p.; +12,4 p.p.], p < 0,001 |
| Arco na mata/fumaça, Cunha em campo aberto | −3,3 p.p. [−7,7 p.p.; +1,1 p.p.], p 0,139 | −7,2 p.p. [−11,5 p.p.; −2,9 p.p.], p 0,001 |
| Erra 10% ao acaso (controle) | −0,3 p.p. [−3,8 p.p.; +3,2 p.p.], p 0,868 | −1,7 p.p. [−5,2 p.p.; +1,8 p.p.], p 0,341 |

## Análise pré-registrada

### P1 — LVQ − sorteio, perfis com hábito (Holm sobre 4 testes)

| Perfil | Δ vitória [IC 95%] | p | p (Holm) |
|---|---|---|---|
| Troca tarde para o Arco | −22,1 p.p. [−26,2 p.p.; −18,0 p.p.] | < 0,001 | < 0,001 |
| Troca tarde para a Cunha | −20,0 p.p. [−24,2 p.p.; −15,8 p.p.] | < 0,001 | < 0,001 |
| Troca tarde para o Arco, só na mata/fumaça | −9,2 p.p. [−12,0 p.p.; −6,4 p.p.] | < 0,001 | < 0,001 |
| Arco na mata/fumaça, Cunha em campo aberto | −17,0 p.p. [−21,2 p.p.; −12,8 p.p.] | < 0,001 | < 0,001 |

### P2 — espelho: LVQ − bandido sem contexto (teste primário único)

−3,3 p.p. [−7,7 p.p.; +1,1 p.p.], p = 0,139. **Não confirmada.**

### P3 — LVQ − bandido sem contexto, demais perfis com hábito (Holm sobre 3 testes)

| Perfil | Δ vitória [IC 95%] | p | p (Holm) |
|---|---|---|---|
| Troca tarde para o Arco | +5,9 p.p. [+1,5 p.p.; +10,3 p.p.] | 0,008 | 0,025 |
| Troca tarde para a Cunha | +3,6 p.p. [−0,8 p.p.; +8,0 p.p.] | 0,107 | 0,214 |
| Troca tarde para o Arco, só na mata/fumaça | +2,4 p.p. [−0,9 p.p.; +5,7 p.p.] | 0,160 | 0,214 |

### P4 — controles: o IC 95% de (LVQ − sorteio) cabe em ±4 p.p.?

| Perfil | Δ vitória [IC 95%] | Equivalente? |
|---|---|---|
| Erra 10% ao acaso (controle) | +1,2 p.p. [−2,4 p.p.; +4,8 p.p.] | não |
| Descuidado na mata e na fumaça | +4,1 p.p. [+0,3 p.p.; +7,9 p.p.] | não |
| Entra em pânico com a memória desgastada | −1,6 p.p. [−5,5 p.p.; +2,3 p.p.] | não |

## Curva de aprendizado: erros por impacto, por janela de tempo

Janela 0–20 s é o Boqueirão (todos os comandantes sorteiam). Menor é melhor para o jogador; o comandante quer MAIS erros.

| Perfil | Comandante | 0–20 s | 20–40 s | 40–60 s | 60–80 s | 80–100 s | 100–120 s |
|---|---|---|---|---|---|---|---|
| Troca tarde para o Arco | Sorteio (sem LVQ) | 16,4% | 16,0% | 17,3% | 15,3% | 15,0% | 15,8% |
| Troca tarde para o Arco | Fixo: sempre Arco | 16,4% | 23,3% | 26,0% | 23,7% | 24,0% | 25,2% |
| Troca tarde para o Arco | Bandido sem contexto | 16,4% | 22,7% | 25,1% | 23,4% | 23,7% | 24,8% |
| Troca tarde para o Arco | LVQ (Schkoppe) | 16,4% | 21,7% | 22,7% | 21,7% | 23,3% | 24,8% |
| Troca tarde para a Cunha | Sorteio (sem LVQ) | 12,6% | 13,1% | 13,3% | 12,1% | 12,3% | 13,2% |
| Troca tarde para a Cunha | Fixo: sempre Arco | 12,6% | 11,6% | 11,1% | 10,4% | 10,6% | 10,6% |
| Troca tarde para a Cunha | Bandido sem contexto | 12,6% | 17,4% | 20,3% | 19,0% | 19,8% | 20,5% |
| Troca tarde para a Cunha | LVQ (Schkoppe) | 12,6% | 17,4% | 18,3% | 18,3% | 19,1% | 19,8% |
| Descuidado na mata e na fumaça | Sorteio (sem LVQ) | 0,0% | 0,6% | 6,2% | 2,1% | 3,7% | 4,3% |
| Descuidado na mata e na fumaça | Fixo: sempre Arco | 0,0% | 0,4% | 7,2% | 2,0% | 3,7% | 4,8% |
| Descuidado na mata e na fumaça | Bandido sem contexto | 0,0% | 0,4% | 6,2% | 1,8% | 3,1% | 4,0% |
| Descuidado na mata e na fumaça | LVQ (Schkoppe) | 0,0% | 0,5% | 6,2% | 1,7% | 3,5% | 3,8% |
| Entra em pânico com a memória desgastada | Sorteio (sem LVQ) | 4,9% | 6,5% | 7,6% | 7,7% | 7,5% | 7,4% |
| Entra em pânico com a memória desgastada | Fixo: sempre Arco | 4,9% | 6,5% | 7,4% | 7,4% | 7,8% | 7,3% |
| Entra em pânico com a memória desgastada | Bandido sem contexto | 4,9% | 6,3% | 7,4% | 7,6% | 7,6% | 7,3% |
| Entra em pânico com a memória desgastada | LVQ (Schkoppe) | 4,9% | 6,4% | 7,5% | 7,8% | 7,4% | 7,3% |
| Troca tarde para o Arco, só na mata/fumaça | Sorteio (sem LVQ) | 0,0% | 1,1% | 12,1% | 3,5% | 6,2% | 6,8% |
| Troca tarde para o Arco, só na mata/fumaça | Fixo: sempre Arco | 0,0% | 1,5% | 17,8% | 6,0% | 9,6% | 11,6% |
| Troca tarde para o Arco, só na mata/fumaça | Bandido sem contexto | 0,0% | 1,2% | 15,3% | 5,2% | 9,7% | 11,5% |
| Troca tarde para o Arco, só na mata/fumaça | LVQ (Schkoppe) | 0,0% | 1,2% | 14,0% | 4,9% | 8,5% | 10,7% |
| Arco na mata/fumaça, Cunha em campo aberto | Sorteio (sem LVQ) | 12,6% | 13,3% | 15,1% | 13,8% | 13,9% | 14,3% |
| Arco na mata/fumaça, Cunha em campo aberto | Fixo: sempre Arco | 12,6% | 12,2% | 20,9% | 14,1% | 15,6% | 18,2% |
| Arco na mata/fumaça, Cunha em campo aberto | Bandido sem contexto | 12,6% | 17,0% | 16,6% | 17,7% | 18,2% | 18,4% |
| Arco na mata/fumaça, Cunha em campo aberto | LVQ (Schkoppe) | 12,6% | 17,3% | 18,3% | 19,1% | 19,0% | 21,1% |
| Erra 10% ao acaso (controle) | Sorteio (sem LVQ) | 10,4% | 10,3% | 10,8% | 11,1% | 11,2% | 10,7% |
| Erra 10% ao acaso (controle) | Fixo: sempre Arco | 10,4% | 10,1% | 10,9% | 11,2% | 10,8% | 10,7% |
| Erra 10% ao acaso (controle) | Bandido sem contexto | 10,4% | 10,0% | 10,8% | 10,9% | 11,0% | 10,8% |
| Erra 10% ao acaso (controle) | LVQ (Schkoppe) | 10,4% | 10,1% | 11,1% | 11,2% | 11,1% | 10,7% |

## Só as ameaças escolhidas pelo comandante (não as sorteadas): erros por impacto e parcela de Arco

| Perfil | Comandante | 20–40 s | 40–60 s | 60–80 s | 80–100 s | 100–120 s |
|---|---|---|---|---|---|---|
| Troca tarde para o Arco | Bandido sem contexto | 34,7% erro · 73,9% Arco | 36,6% erro · 77,0% Arco | 30,5% erro · 64,3% Arco | 29,6% erro · 63,4% Arco | 30,8% erro · 66,1% Arco |
| Troca tarde para o Arco | LVQ (Schkoppe) | 31,6% erro · 67,8% Arco | 31,3% erro · 65,7% Arco | 28,2% erro · 60,5% Arco | 28,5% erro · 61,5% Arco | 29,9% erro · 63,2% Arco |
| Troca tarde para a Cunha | Bandido sem contexto | 24,5% erro · 12,9% Arco | 30,4% erro · 10,7% Arco | 23,8% erro · 18,8% Arco | 24,6% erro · 17,1% Arco | 25,1% erro · 17,2% Arco |
| Troca tarde para a Cunha | LVQ (Schkoppe) | 24,1% erro · 16,8% Arco | 25,6% erro · 16,9% Arco | 22,3% erro · 20,3% Arco | 23,0% erro · 19,6% Arco | 24,4% erro · 18,0% Arco |
| Descuidado na mata e na fumaça | Bandido sem contexto | 0,3% erro · 28,3% Arco | 5,6% erro · 32,6% Arco | 1,7% erro · 35,4% Arco | 3,2% erro · 36,1% Arco | 3,9% erro · 37,1% Arco |
| Descuidado na mata e na fumaça | LVQ (Schkoppe) | 0,5% erro · 33,1% Arco | 5,9% erro · 32,0% Arco | 1,5% erro · 34,0% Arco | 3,6% erro · 33,2% Arco | 3,7% erro · 34,3% Arco |
| Entra em pânico com a memória desgastada | Bandido sem contexto | 6,5% erro · 30,3% Arco | 7,6% erro · 32,2% Arco | 7,5% erro · 32,9% Arco | 7,6% erro · 34,2% Arco | 7,4% erro · 32,3% Arco |
| Entra em pânico com a memória desgastada | LVQ (Schkoppe) | 6,6% erro · 33,2% Arco | 7,6% erro · 33,3% Arco | 7,8% erro · 32,7% Arco | 7,5% erro · 33,6% Arco | 7,4% erro · 33,6% Arco |
| Troca tarde para o Arco, só na mata/fumaça | Bandido sem contexto | 1,3% erro · 29,5% Arco | 19,5% erro · 48,9% Arco | 6,7% erro · 61,0% Arco | 12,3% erro · 61,3% Arco | 14,2% erro · 64,8% Arco |
| Troca tarde para o Arco, só na mata/fumaça | LVQ (Schkoppe) | 1,4% erro · 33,9% Arco | 16,9% erro · 44,9% Arco | 6,4% erro · 50,4% Arco | 10,0% erro · 42,4% Arco | 12,9% erro · 56,0% Arco |
| Arco na mata/fumaça, Cunha em campo aberto | Bandido sem contexto | 22,9% erro · 14,2% Arco | 17,1% erro · 23,0% Arco | 20,9% erro · 42,1% Arco | 20,1% erro · 35,6% Arco | 20,9% erro · 41,4% Arco |
| Arco na mata/fumaça, Cunha em campo aberto | LVQ (Schkoppe) | 23,7% erro · 18,3% Arco | 20,6% erro · 33,7% Arco | 23,2% erro · 37,1% Arco | 21,9% erro · 36,0% Arco | 24,8% erro · 43,9% Arco |
| Erra 10% ao acaso (controle) | Bandido sem contexto | 9,9% erro · 30,2% Arco | 10,8% erro · 30,5% Arco | 10,5% erro · 33,0% Arco | 11,3% erro · 32,9% Arco | 10,7% erro · 32,6% Arco |
| Erra 10% ao acaso (controle) | LVQ (Schkoppe) | 10,5% erro · 33,3% Arco | 11,0% erro · 32,5% Arco | 10,9% erro · 33,3% Arco | 11,3% erro · 33,6% Arco | 11,1% erro · 32,9% Arco |

## Tempo até a derrota (só partidas perdidas; NÃO comparar entre comandantes: viés de sobrevivência)

| Perfil | Sorteio (sem LVQ) | Fixo: sempre Arco | Bandido sem contexto | LVQ (Schkoppe) |
|---|---|---|---|---|
| Troca tarde para o Arco | 244 derrotas, 40 s | 532 derrotas, 52 s | 524 derrotas, 53 s | 465 derrotas, 54 s |
| Troca tarde para a Cunha | 306 derrotas, 37 s | 195 derrotas, 29 s | 542 derrotas, 47 s | 506 derrotas, 46 s |
| Descuidado na mata e na fumaça | 267 derrotas, 72 s | 270 derrotas, 72 s | 260 derrotas, 73 s | 226 derrotas, 74 s |
| Entra em pânico com a memória desgastada | 265 derrotas, 65 s | 269 derrotas, 66 s | 278 derrotas, 63 s | 281 derrotas, 67 s |
| Troca tarde para o Arco, só na mata/fumaça | 73 derrotas, 65 s | 254 derrotas, 71 s | 189 derrotas, 73 s | 165 derrotas, 76 s |
| Arco na mata/fumaça, Cunha em campo aberto | 307 derrotas, 39 s | 405 derrotas, 53 s | 444 derrotas, 43 s | 477 derrotas, 47 s |
| Erra 10% ao acaso (controle) | 220 derrotas, 43 s | 191 derrotas, 43 s | 205 derrotas, 43 s | 208 derrotas, 45 s |
