# Experimento 1 — LVQ como comandante adaptativo

1000 partidas por célula, sementes 1000–1999 (as mesmas em todas as células). 3 perfis × 4 comandantes.

## Taxa de vitória [IC 95% de Wilson]

| Perfil | Sorteio (sem LVQ) | Fixo: sempre Arco | Bandido sem contexto | LVQ (Schkoppe) |
|---|---|---|---|---|
| Troca tarde para o Arco, só na mata/fumaça | 92,2% [90,4%; 93,7%] | 76,9% [74,2%; 79,4%] | 81,6% [79,1%; 83,9%] | 85,2% [82,9%; 87,3%] |
| Arco na mata/fumaça, Cunha em campo aberto | 70,6% [67,7%; 73,3%] | 59,0% [55,9%; 62,0%] | 57,0% [53,9%; 60,0%] | 51,7% [48,6%; 54,8%] |
| Erra 10% ao acaso (controle) | 79,9% [77,3%; 82,3%] | 81,3% [78,8%; 83,6%] | 80,1% [77,5%; 82,5%] | 79,4% [76,8%; 81,8%] |

## H1 — efeito do LVQ sobre o sorteio (família primária, p ajustado por Holm)

| Perfil | Δ vitória [IC 95%] | p | p (Holm) | Δ erros por impacto [IC 95%] | p |
|---|---|---|---|---|---|
| Troca tarde para o Arco, só na mata/fumaça | −7,0 p.p. [−9,8 p.p.; −4,2 p.p.] | < 0,001 | < 0,001 | +1,8 p.p. [+1,6 p.p.; +2,1 p.p.] | < 0,001 |
| Arco na mata/fumaça, Cunha em campo aberto | −18,9 p.p. [−23,1 p.p.; −14,7 p.p.] | < 0,001 | < 0,001 | +4,6 p.p. [+4,2 p.p.; +5,0 p.p.] | < 0,001 |
| Erra 10% ao acaso (controle) | −0,5 p.p. [−4,0 p.p.; +3,0 p.p.] | 0,781 | 0,781 | +0,2 p.p. [−0,1 p.p.; +0,5 p.p.] | 0,253 |

## H2 — LVQ contra as linhas de base (Δ vitória do LVQ, [IC 95%], p)

| Perfil | LVQ − bandido sem contexto | LVQ − fixo Arco |
|---|---|---|
| Troca tarde para o Arco, só na mata/fumaça | +3,6 p.p. [+0,3 p.p.; +6,9 p.p.], p 0,031 | +8,3 p.p. [+4,9 p.p.; +11,7 p.p.], p < 0,001 |
| Arco na mata/fumaça, Cunha em campo aberto | −5,3 p.p. [−9,7 p.p.; −0,9 p.p.], p 0,017 | −7,3 p.p. [−11,6 p.p.; −3,0 p.p.], p 0,001 |
| Erra 10% ao acaso (controle) | −0,7 p.p. [−4,2 p.p.; +2,8 p.p.], p 0,697 | −1,9 p.p. [−5,4 p.p.; +1,6 p.p.], p 0,285 |

## Curva de aprendizado: erros por impacto, por janela de tempo

Janela 0–20 s é o Boqueirão (todos os comandantes sorteiam). Menor é melhor para o jogador; o comandante quer MAIS erros.

| Perfil | Comandante | 0–20 s | 20–40 s | 40–60 s | 60–80 s | 80–100 s | 100–120 s |
|---|---|---|---|---|---|---|---|
| Troca tarde para o Arco, só na mata/fumaça | Sorteio (sem LVQ) | 0,0% | 1,1% | 12,7% | 3,2% | 6,5% | 7,1% |
| Troca tarde para o Arco, só na mata/fumaça | Fixo: sempre Arco | 0,0% | 1,3% | 17,8% | 5,3% | 10,2% | 11,2% |
| Troca tarde para o Arco, só na mata/fumaça | Bandido sem contexto | 0,0% | 0,9% | 14,8% | 5,1% | 9,5% | 12,1% |
| Troca tarde para o Arco, só na mata/fumaça | LVQ (Schkoppe) | 0,0% | 1,0% | 14,6% | 4,8% | 8,5% | 10,8% |
| Arco na mata/fumaça, Cunha em campo aberto | Sorteio (sem LVQ) | 12,7% | 13,0% | 15,3% | 12,8% | 14,0% | 14,4% |
| Arco na mata/fumaça, Cunha em campo aberto | Fixo: sempre Arco | 12,7% | 12,1% | 20,5% | 14,5% | 15,5% | 17,6% |
| Arco na mata/fumaça, Cunha em campo aberto | Bandido sem contexto | 12,7% | 16,4% | 16,0% | 17,6% | 18,1% | 18,7% |
| Arco na mata/fumaça, Cunha em campo aberto | LVQ (Schkoppe) | 12,7% | 16,9% | 18,3% | 18,2% | 19,6% | 21,8% |
| Erra 10% ao acaso (controle) | Sorteio (sem LVQ) | 9,9% | 10,1% | 11,0% | 11,0% | 11,1% | 10,6% |
| Erra 10% ao acaso (controle) | Fixo: sempre Arco | 9,9% | 10,1% | 11,0% | 11,0% | 10,8% | 10,8% |
| Erra 10% ao acaso (controle) | Bandido sem contexto | 9,9% | 10,2% | 11,0% | 10,9% | 11,0% | 11,0% |
| Erra 10% ao acaso (controle) | LVQ (Schkoppe) | 9,9% | 10,2% | 11,2% | 11,1% | 11,0% | 11,2% |

## Só as ameaças escolhidas pelo comandante (não as sorteadas): erros por impacto e parcela de Arco

| Perfil | Comandante | 20–40 s | 40–60 s | 60–80 s | 80–100 s | 100–120 s |
|---|---|---|---|---|---|---|
| Troca tarde para o Arco, só na mata/fumaça | Bandido sem contexto | 0,9% erro · 30,2% Arco | 17,9% erro · 47,6% Arco | 6,6% erro · 60,0% Arco | 12,1% erro · 60,2% Arco | 15,0% erro · 65,5% Arco |
| Troca tarde para o Arco, só na mata/fumaça | LVQ (Schkoppe) | 1,2% erro · 34,2% Arco | 17,7% erro · 44,8% Arco | 6,1% erro · 49,2% Arco | 10,0% erro · 43,1% Arco | 13,2% erro · 55,9% Arco |
| Arco na mata/fumaça, Cunha em campo aberto | Bandido sem contexto | 23,0% erro · 13,9% Arco | 16,2% erro · 22,9% Arco | 20,6% erro · 41,2% Arco | 20,5% erro · 33,5% Arco | 21,2% erro · 42,7% Arco |
| Arco na mata/fumaça, Cunha em campo aberto | LVQ (Schkoppe) | 24,1% erro · 18,9% Arco | 22,0% erro · 35,6% Arco | 22,0% erro · 36,8% Arco | 22,5% erro · 35,6% Arco | 25,7% erro · 44,4% Arco |
| Erra 10% ao acaso (controle) | Bandido sem contexto | 10,4% erro · 30,6% Arco | 11,0% erro · 33,1% Arco | 10,8% erro · 32,1% Arco | 11,0% erro · 33,1% Arco | 10,8% erro · 32,1% Arco |
| Erra 10% ao acaso (controle) | LVQ (Schkoppe) | 10,4% erro · 34,5% Arco | 11,5% erro · 33,5% Arco | 11,1% erro · 33,0% Arco | 11,4% erro · 33,5% Arco | 11,4% erro · 33,5% Arco |

## Tempo até a derrota (só partidas perdidas; NÃO comparar entre comandantes: viés de sobrevivência)

| Perfil | Sorteio (sem LVQ) | Fixo: sempre Arco | Bandido sem contexto | LVQ (Schkoppe) |
|---|---|---|---|---|
| Troca tarde para o Arco, só na mata/fumaça | 78 derrotas, 60 s | 231 derrotas, 68 s | 184 derrotas, 71 s | 148 derrotas, 70 s |
| Arco na mata/fumaça, Cunha em campo aberto | 294 derrotas, 41 s | 410 derrotas, 51 s | 430 derrotas, 45 s | 483 derrotas, 49 s |
| Erra 10% ao acaso (controle) | 201 derrotas, 45 s | 187 derrotas, 46 s | 199 derrotas, 47 s | 206 derrotas, 45 s |
