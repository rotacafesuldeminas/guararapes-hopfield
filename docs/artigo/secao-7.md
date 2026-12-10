# Rascunho da seção 7 (em inglês): discussão

Cada afirmação aponta para a seção ou o experimento que a sustenta (ver rastreio no fim).

---

## 7. Discussion

### 7.1 A network as the game's mechanic

The central design choice was to make the troop *be* the network instead of illustrating one. The mapping of Section 3.2 gives each concept of a Hopfield network a visible counterpart: a hit is state noise, wear is noise in the weights, defeat is a spurious attractor or an erased memory. The analysis of Section 5 shows that this mapping is not only a metaphor, because the game's behavior can be read off the network's measured properties.

The game's parameters were fixed during development, on 1 December 2026, a week before the analysis, and the repository documents how. The *Error* hit (38 neurons, down from 48) was chosen in the same step as the new formations, from a measurement on the network: the share of false memories after an *Error*, which was 17.5% for the previous formations at 38 neurons and 19.3% for the new ones (`docs/formacoes/taticas.md`; with 48 neurons the new formations gave 78.2%, which is why the damage was lowered). The wear parameters (0.028 per Error, healing factor 0.76, limit 0.062, from 0.024, 0.79 and 0.056) were adjusted by the win rate of scripted bots (66% for a bot that errs 10% of the orders and 28% for one that errs 25%, against ranges of 60–80% and 20–40% required by the test suite). They were not derived from the forgetting or basin curves of Section 5; the analysis explains afterwards why they work. The wear limit sits at the knee of the forgetting curve (retrieval of an intact formation falls from 99% at RMS 0.050 to 80% at 0.062 and 52% at 0.070), so the transition from "healthy" to "lost" happens where the network itself changes behavior. The *Error* hit lies about four neurons inside the edge of the basin of attraction (81% return with a clean **W**, 50% at 42 neurons), so a single mistake is survivable but costly, and wear shrinks the basin until the same hit becomes fatal. This tension is a property of the network that the parameters, set by bot balancing, happen to fall on; we did not design it from the curves. It also yields a figure that a player can feel: about five unhealed Errors reach the limit (5 in 161 of 200 simulated runs, 6 in the rest), while one Perfect for every two Errors postpones defeat to 16–80 Errors or, in 80 of 200 runs, beyond the 120 hits simulated.

Two caveats limit this reading. Only the *Error* hit was set from a network measurement (false memories after the hit); the wear parameters were not tuned against the curves, so their agreement with the knee could be partly luck, and a design that starts from the curves would be a stronger test of the idea. And we measured the network, not the player: that these properties make the game better is a hypothesis about play that we did not test (Section 8).

### 7.2 What the adversary adds, and what it does not

The commander is the part of the article where the result is mainly negative, and we report it as such. An LVQ commander that learns from outcomes makes the game much harder for a player with a type-dependent habit: 17 to 22 points of win rate on the three strongest profiles, replicated with new seeds (Section 6.2). But a lookup table with one error counter per threat type does at least as well, and on the simplest habit (late to the Bow) it does significantly better, in four independent samples (4.6 to 7.9 points). The LVQ's information advantage is its situation vector (requested formation, readiness, noise, integrity, time since the last order, visibility), and the habits where that vector should matter did not show a robust gain:

- On the *Mirror* habit, which depends on the context, the LVQ beat the table by 2.7 to 5.4 points depending on configuration and run, and the second pre-registered run did not confirm the game's configuration after correction (Holm p = 0.072).
- That habit is partly visible to a table anyway. Reduced visibility covers about a third of the threats and open field two thirds, so the habit's trigger meets 34% of Bows but 66% of Wedges (Section 6.2). Type and visibility are independent in the pacing rules (Cramér's V = 0.008); the effect comes from the base rates of the contexts alone. This is a trap for designers of adaptive adversaries: a habit that looks context-dependent can still be exploited by a context-blind rule.
- On a habit built so that a per-type table has no information (late switch of formation in forest or smoke), calibrated beforehand to 74% player wins, no commander changed the win rate, and the LVQ stayed within about 4 points of the table (Section 6.2.2). The LVQ did not learn a habit that depends on the requested formation and on visibility together.

We named plausible reasons for this negative result and tested them in turn. (i) The number of prototypes did not explain it (Section 6.2). (ii) The learning rate did not, within the range tried: seven one-at-a-time variants (Section 6.2.3) and a 4 × 3 grid of initial gain by decay (Section 6.2.4) left the win rate within about 2 to 3 points of the game's value for any α₀ of 0.3 or more; a gain as small as Kohonen's fine-tuning value made the commander much weaker; and the floor is never reached because a match yields about 54 updates. (iii) That the commander controls only the type: for the late-switch habit this holds, since no type-only rule, not even one informed of the trigger, lowered the player's win rate. (iv) That the situation vector lacks the previous type and the visibility at impact, and (v) that a two-feature habit needs more data than one match: in a single match neither a vector with those two features (+0.6 to +1.9 points, not confirmed) nor a table with the right context (−0.4 to −0.8 points against the bandit) helped. Over five matches without reset, the extended LVQ did learn the *Mirror* habit (−7.0 points from the first to the fifth match; −13.9 points against the type-only bandit at match 5, both pre-registered and confirmed), but a table with the same inputs did at least as well (descriptively −16.6 points against the bandit). We read this as: the LVQ's limit in a 120 s match is the amount of data, together with the information in its input, and not its gain; and with enough data it learns a habit, but not better than a table. We did not find a configuration in which it is better than a table, and we do not claim that none exists. The informed rule is not an upper bound (it was worse than the bandit on *Late to Bow* and than the learned commanders in the series), so a negative comparison with it is not evidence that a type-only commander cannot do better.

What the LVQ does offer is legibility. It is a small network whose prototypes can be read; the game shows the commander's confidence in each type and a sentence about the last lesson it learned (Section 4.3). We kept it for that reason, as a visible adversary that fits the course material, and not for a measured gain over simpler rules. A reader who wants a stronger adversary should start from the bandit.

### 7.3 Lessons for the design of games around neural networks

1. **Let the network produce the rules.** Capacity, basin and forgetting give the designer an interpretable account of difficulty. Wear and noise are numbers one can calibrate against curves, which is more transparent than tuning hit points by feel.
2. **Compare an adaptive adversary with a table before claiming that it learns.** An adversary that lowers the player's win rate (here, by 22 points) can be doing so by a trivial rule. Our only protection against this error was the bandit baseline.
3. **Check what the habit looks like to the baseline.** The *Mirror* habit was meant to be invisible to a per-type rule and was not, because of unequal context frequencies. Measuring the trigger's share per type before running the experiment would have caught this.
4. **Calibrate synthetic players, and do it before comparing commanders.** The first version of our late-switch profile left the player at 5% wins with every commander; a profile near a cliff in difficulty (5% to 86% over 0.06 s of lead time) cannot measure anything.
5. **Pre-register, even informally.** Our first positive result over the table (5.3 points on *Mirror*) became 3.3 points and not significant in a pre-registered replication, and a later exploratory finding (7.9 points for a small LVQ) shrank to 5.4 and 3.8. Without the replications, the article would have claimed an advantage of the LVQ that the data do not support.

### 7.4 Scope

All results concern one game, with scripted players. They say what the networks do under the game's rules, and they say little about how people experience those rules. The extent to which the findings carry to other games, to human players, or to other adversary designs (for instance, one that also chooses when or where a threat appears) is open.

---

## Rastreio (conferir antes de submeter)

| Afirmação | Origem |
|---|---|
| Parâmetros fixados em 01/12/2026, análise em 08/12/2026 | `git log -S"zero: 0.062" -- src/config.js` (commit `f6cbbc4`, 2026-12-01); commit `8aa5568` (2026-12-08) |
| 99% a 0,050; 80% a 0,062; 52% a 0,070 | `experimentos/hopfield/esquecimento.csv`, seção 5.4 |
| Erro (k = 38): 81% de retorno, metade em 42 | `experimentos/hopfield/bacia-fina.csv` (seção B2 do `resumo.md`) |
| 5 erros: 161/200, 6: 39/200; 1 Perfeito a cada 2 erros sem chegar ao limite | `experimentos/desgaste/desgaste.json`, seção 5.4 |
| −17 a −22 p.p. sobre o sorteio (três perfis mais fortes) | `lvq-replicacao/resumo.md` (−22,1; −20,0; −17,0) |
| Bandido melhor em `fracoArco`, 4,6 a 7,9 p.p., quatro amostras | `secao-8.md` (rastreio); `lvq`, `lvq-replicacao`, `prototipos`, `lvq-pequeno` |
| `espelho` 2,7 a 5,4 p.p.; Holm 0,072 | `lvq-pequeno`, `lvq-leve` |
| 34% dos Arcos e 66% das Cunhas no gatilho; V de Cramér 0,008; 1/3 e 2/3 | `experimentos/tipo-visibilidade/resumo.md` |
| Perfil calibrado: 74% de vitória; dentro de ~4 p.p. | `experimentos/lvq-leve/resumo.md`, `preregistro-exp4.md` |
| 5,3 → 3,3 p.p.; 7,9 → 5,4 → 3,8 | `lvq-contexto`, `lvq-replicacao`; `prototipos`, `lvq-pequeno`, `lvq-leve` |
| 5% a 86% em 0,06 s de antecedência | `preregistro-exp4.md` (0,22 s: ~5% no exp. 3; 0,28 s: 86%) |
| LVQ atrás da tabela no primeiro minuto e igual no fim | curvas de `lvq-replicacao/resumo.md`, seção 6.2 |

## Pontos a decidir ou conferir
- Três razões para o resultado negativo (só o tipo é controlado; hábito de duas características exige mais dados; LVQ-1 lento em 120 s): hipóteses. A terceira tem apoio parcial (curva), as duas primeiras não foram testadas. Manter o texto como "seem plausible" ou cortar.
- A lista de lições (7.3) mistura resultados medidos e opinião de desenho; as lições 3 e 4 vêm de erros nossos reportados na seção 6. Conferir o tom com o orientador.
- "Parameters fixed on 1 December": confirmado e justificado por dados do repositório. Valores iniciais (`0,024 / 0,79 / 0,056`, `erro: 48`) em `1ba2172` e ajuste (`0,028 / 0,76 / 0,062`, `erro: 38`) em `f6cbbc4`, ambos em 01/12/2026, sem mudança depois. Justificativa do `erro: 38`: `docs/formacoes/taticas.md` (falsa memória após Erro: 78,2% com 48 neurônios e 19,3% com 38, contra 17,5% nas formações antigas). Justificativa do desgaste: mensagem do commit `f6cbbc4` ("Bots dentro das faixas (erra 10%: 66%; erra 25%: 28%)") e faixas em `tests/bots.test.js` (60–80% e 20–40%). As curvas de esquecimento e de bacia (exp. 2) são posteriores (08/12).
