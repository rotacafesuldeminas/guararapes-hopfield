# Experimento 1 — LVQ como comandante adaptativo

1000 partidas por célula, sementes 1000–1999 (as mesmas em todas as células). 5 perfis × 4 comandantes.

## Taxa de vitória [IC 95% de Wilson]

| Perfil | Sorteio (sem LVQ) | Fixo: sempre Arco | Bandido sem contexto | LVQ (Schkoppe) |
|---|---|---|---|---|
| Troca tarde para o Arco | 72,0% [69,1%; 74,7%] | 44,7% [41,6%; 47,8%] | 44,5% [41,4%; 47,6%] | 51,1% [48,0%; 54,2%] |
| Troca tarde para a Cunha | 72,9% [70,1%; 75,6%] | 80,9% [78,3%; 83,2%] | 48,7% [45,6%; 51,8%] | 51,0% [47,9%; 54,1%] |
| Descuidado na mata e na fumaça | 73,9% [71,1%; 76,5%] | 75,7% [72,9%; 78,3%] | 75,8% [73,0%; 78,4%] | 75,0% [72,2%; 77,6%] |
| Entra em pânico com a memória desgastada | 71,7% [68,8%; 74,4%] | 73,3% [70,5%; 75,9%] | 70,9% [68,0%; 73,6%] | 71,3% [68,4%; 74,0%] |
| Erra 10% ao acaso (controle) | 79,9% [77,3%; 82,3%] | 81,3% [78,8%; 83,6%] | 80,1% [77,5%; 82,5%] | 79,4% [76,8%; 81,8%] |

## H1 — efeito do LVQ sobre o sorteio (família primária, p ajustado por Holm)

| Perfil | Δ vitória [IC 95%] | p | p (Holm) | Δ erros por impacto [IC 95%] | p |
|---|---|---|---|---|---|
| Troca tarde para o Arco | −20,9 p.p. [−25,1 p.p.; −16,7 p.p.] | < 0,001 | < 0,001 | +6,7 p.p. [+6,2 p.p.; +7,1 p.p.] | < 0,001 |
| Troca tarde para a Cunha | −21,9 p.p. [−26,0 p.p.; −17,8 p.p.] | < 0,001 | < 0,001 | +5,0 p.p. [+4,6 p.p.; +5,4 p.p.] | < 0,001 |
| Descuidado na mata e na fumaça | +1,1 p.p. [−2,7 p.p.; +4,9 p.p.] | 0,573 | 1,000 | −0,1 p.p. [−0,2 p.p.; +0,1 p.p.] | 0,349 |
| Entra em pânico com a memória desgastada | −0,4 p.p. [−4,4 p.p.; +3,6 p.p.] | 0,843 | 1,000 | −0,0 p.p. [−0,3 p.p.; +0,3 p.p.] | 0,988 |
| Erra 10% ao acaso (controle) | −0,5 p.p. [−4,0 p.p.; +3,0 p.p.] | 0,781 | 1,000 | +0,2 p.p. [−0,1 p.p.; +0,5 p.p.] | 0,253 |

## H2 — LVQ contra as linhas de base (Δ vitória do LVQ, [IC 95%], p)

| Perfil | LVQ − bandido sem contexto | LVQ − fixo Arco |
|---|---|---|
| Troca tarde para o Arco | +6,6 p.p. [+2,2 p.p.; +11,0 p.p.], p 0,003 | +6,4 p.p. [+2,0 p.p.; +10,8 p.p.], p 0,004 |
| Troca tarde para a Cunha | +2,3 p.p. [−2,1 p.p.; +6,7 p.p.], p 0,304 | −29,9 p.p. [−33,8 p.p.; −26,0 p.p.], p < 0,001 |
| Descuidado na mata e na fumaça | −0,8 p.p. [−4,6 p.p.; +3,0 p.p.], p 0,678 | −0,7 p.p. [−4,5 p.p.; +3,1 p.p.], p 0,716 |
| Entra em pânico com a memória desgastada | +0,4 p.p. [−3,6 p.p.; +4,4 p.p.], p 0,844 | −2,0 p.p. [−5,9 p.p.; +1,9 p.p.], p 0,318 |
| Erra 10% ao acaso (controle) | −0,7 p.p. [−4,2 p.p.; +2,8 p.p.], p 0,697 | −1,9 p.p. [−5,4 p.p.; +1,6 p.p.], p 0,285 |

## Curva de aprendizado: erros por impacto, por janela de tempo

Janela 0–20 s é o Boqueirão (todos os comandantes sorteiam). Menor é melhor para o jogador; o comandante quer MAIS erros.

| Perfil | Comandante | 0–20 s | 20–40 s | 40–60 s | 60–80 s | 80–100 s | 100–120 s |
|---|---|---|---|---|---|---|---|
| Troca tarde para o Arco | Sorteio (sem LVQ) | 16,8% | 15,8% | 15,8% | 14,9% | 16,4% | 15,7% |
| Troca tarde para o Arco | Fixo: sempre Arco | 16,8% | 23,4% | 25,2% | 23,5% | 23,8% | 25,6% |
| Troca tarde para o Arco | Bandido sem contexto | 16,8% | 23,1% | 25,5% | 22,9% | 23,7% | 25,4% |
| Troca tarde para o Arco | LVQ (Schkoppe) | 16,8% | 21,6% | 23,0% | 22,0% | 23,6% | 25,1% |
| Troca tarde para a Cunha | Sorteio (sem LVQ) | 12,7% | 12,8% | 13,8% | 11,9% | 13,0% | 12,9% |
| Troca tarde para a Cunha | Fixo: sempre Arco | 12,7% | 11,6% | 10,8% | 10,7% | 10,8% | 10,8% |
| Troca tarde para a Cunha | Bandido sem contexto | 12,7% | 16,6% | 19,2% | 18,8% | 19,7% | 21,8% |
| Troca tarde para a Cunha | LVQ (Schkoppe) | 12,7% | 16,6% | 18,0% | 18,5% | 19,0% | 19,5% |
| Descuidado na mata e na fumaça | Sorteio (sem LVQ) | 0,0% | 0,4% | 6,6% | 2,1% | 3,3% | 4,1% |
| Descuidado na mata e na fumaça | Fixo: sempre Arco | 0,0% | 0,5% | 6,8% | 2,3% | 3,8% | 4,6% |
| Descuidado na mata e na fumaça | Bandido sem contexto | 0,0% | 0,5% | 5,6% | 1,9% | 3,2% | 3,9% |
| Descuidado na mata e na fumaça | LVQ (Schkoppe) | 0,0% | 0,5% | 5,8% | 1,8% | 3,2% | 4,5% |
| Entra em pânico com a memória desgastada | Sorteio (sem LVQ) | 4,4% | 6,2% | 7,4% | 7,7% | 8,4% | 8,0% |
| Entra em pânico com a memória desgastada | Fixo: sempre Arco | 4,4% | 6,4% | 7,2% | 7,4% | 8,1% | 7,9% |
| Entra em pânico com a memória desgastada | Bandido sem contexto | 4,4% | 6,4% | 7,1% | 7,5% | 7,8% | 7,8% |
| Entra em pânico com a memória desgastada | LVQ (Schkoppe) | 4,4% | 6,5% | 7,5% | 7,8% | 8,1% | 8,0% |
| Erra 10% ao acaso (controle) | Sorteio (sem LVQ) | 9,9% | 10,1% | 11,0% | 11,0% | 11,1% | 10,6% |
| Erra 10% ao acaso (controle) | Fixo: sempre Arco | 9,9% | 10,1% | 11,0% | 11,0% | 10,8% | 10,8% |
| Erra 10% ao acaso (controle) | Bandido sem contexto | 9,9% | 10,2% | 11,0% | 10,9% | 11,0% | 11,0% |
| Erra 10% ao acaso (controle) | LVQ (Schkoppe) | 9,9% | 10,2% | 11,2% | 11,1% | 11,0% | 11,2% |

## Só as ameaças escolhidas pelo comandante (não as sorteadas): erros por impacto e parcela de Arco

| Perfil | Comandante | 20–40 s | 40–60 s | 60–80 s | 80–100 s | 100–120 s |
|---|---|---|---|---|---|---|
| Troca tarde para o Arco | Bandido sem contexto | 36,9% erro · 75,0% Arco | 36,6% erro · 77,6% Arco | 29,4% erro · 63,4% Arco | 29,5% erro · 63,4% Arco | 31,6% erro · 65,9% Arco |
| Troca tarde para o Arco | LVQ (Schkoppe) | 33,5% erro · 68,8% Arco | 31,7% erro · 65,7% Arco | 28,0% erro · 61,0% Arco | 28,9% erro · 60,5% Arco | 31,1% erro · 63,9% Arco |
| Troca tarde para a Cunha | Bandido sem contexto | 24,2% erro · 12,8% Arco | 28,8% erro · 11,9% Arco | 24,1% erro · 18,3% Arco | 24,2% erro · 18,3% Arco | 26,4% erro · 17,2% Arco |
| Troca tarde para a Cunha | LVQ (Schkoppe) | 24,0% erro · 17,5% Arco | 25,2% erro · 18,4% Arco | 23,5% erro · 20,3% Arco | 23,2% erro · 19,8% Arco | 23,6% erro · 18,5% Arco |
| Descuidado na mata e na fumaça | Bandido sem contexto | 0,5% erro · 29,6% Arco | 5,4% erro · 32,7% Arco | 1,8% erro · 35,5% Arco | 3,4% erro · 36,6% Arco | 3,8% erro · 36,5% Arco |
| Descuidado na mata e na fumaça | LVQ (Schkoppe) | 0,5% erro · 33,6% Arco | 5,7% erro · 32,7% Arco | 1,9% erro · 33,6% Arco | 3,2% erro · 34,0% Arco | 4,3% erro · 33,2% Arco |
| Entra em pânico com a memória desgastada | Bandido sem contexto | 5,9% erro · 30,8% Arco | 7,1% erro · 32,0% Arco | 7,6% erro · 32,4% Arco | 7,6% erro · 33,1% Arco | 7,8% erro · 33,3% Arco |
| Entra em pânico com a memória desgastada | LVQ (Schkoppe) | 6,3% erro · 33,4% Arco | 7,7% erro · 33,5% Arco | 7,8% erro · 32,9% Arco | 8,0% erro · 32,7% Arco | 8,1% erro · 32,5% Arco |
| Erra 10% ao acaso (controle) | Bandido sem contexto | 10,4% erro · 30,6% Arco | 11,0% erro · 33,1% Arco | 10,8% erro · 32,1% Arco | 11,0% erro · 33,1% Arco | 10,8% erro · 32,1% Arco |
| Erra 10% ao acaso (controle) | LVQ (Schkoppe) | 10,4% erro · 34,5% Arco | 11,5% erro · 33,5% Arco | 11,1% erro · 33,0% Arco | 11,4% erro · 33,5% Arco | 11,4% erro · 33,5% Arco |

## Tempo até a derrota (só partidas perdidas; NÃO comparar entre comandantes: viés de sobrevivência)

| Perfil | Sorteio (sem LVQ) | Fixo: sempre Arco | Bandido sem contexto | LVQ (Schkoppe) |
|---|---|---|---|---|
| Troca tarde para o Arco | 280 derrotas, 38 s | 553 derrotas, 53 s | 555 derrotas, 53 s | 489 derrotas, 50 s |
| Troca tarde para a Cunha | 271 derrotas, 40 s | 191 derrotas, 30 s | 513 derrotas, 48 s | 490 derrotas, 47 s |
| Descuidado na mata e na fumaça | 261 derrotas, 74 s | 243 derrotas, 73 s | 242 derrotas, 71 s | 250 derrotas, 73 s |
| Entra em pânico com a memória desgastada | 283 derrotas, 68 s | 267 derrotas, 67 s | 291 derrotas, 68 s | 287 derrotas, 68 s |
| Erra 10% ao acaso (controle) | 201 derrotas, 45 s | 187 derrotas, 46 s | 199 derrotas, 47 s | 206 derrotas, 45 s |
