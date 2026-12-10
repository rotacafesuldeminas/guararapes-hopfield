# Rascunho das seções 3 a 5 (inglês, para submissão)

Estado: primeiro rascunho. Todo número vem de `experimentos/` ou de `src/` e está na lista de rastreio no fim.
`[REF]` marca citação a levantar e verificar; `[HIST]` marca fato histórico a confirmar com fonte antes de manter no texto.
Nada de referência ou fato histórico foi escrito de memória.

---

## 3. Game design

### 3.1 Overview
*Guararapes · Hopfield* is a short rhythm-and-reflex game (a battle lasts 120 s) whose core mechanic is a Hopfield network [REF].
The player commands a troop of 100 soldiers arranged on a 10×10 grid. Each soldier is a neuron: present (+1) or absent (−1).
Enemy threats cross the field and hit the troop; the player must have the troop in the right formation at the moment of impact.
The setting is the first Battle of Guararapes (Pernambuco, April 1648; sources give 18–19 or 19 April) [HIST: see `fontes-historicas.md`; specialist sources still to be read]. The three troop leaders (André Vidal de Negreiros, Henrique Dias and Antônio Filipe Camarão) commanded Luso-Brazilian forces in that battle, and the Dutch commander, Sigismund von Schkoppe, was wounded in it (the spelling "Schoppe" also occurs). The weapon, formation and enemy type attached to each leader are design simplifications, not historical claims. The setting is a visual and narrative layer only; the rules do not depend on it.
The game runs in a web browser, in plain JavaScript with no libraries and no build step, and needs no administrator rights.

### 3.2 From network concepts to game mechanics
The design goal is that each concept of the network has a visible counterpart in play, so that playing exposes the network's behavior.

| Network concept | Game counterpart |
|---|---|
| Neuron (±1) | One soldier, present or absent |
| Stored memory | A battle formation (three of them) |
| Hebbian weights **W** | The troop's training; the memory of the formations |
| External term **b** | The player's order, which pushes the network toward one formation |
| State noise | The enemy hit, which flips soldiers near the impact point |
| Weight noise | Wear: each error blurs **W** |
| Attractor / convergence | The troop reorganizes by itself after an order or a hit |
| Spurious state (false memory, inverse pattern) | The troop dissolves: defeat |
| Overlap *m* with a memory | How well the troop matches the formation at impact |

### 3.3 The network
The network has N = 100 neurons with states vᵢ ∈ {−1, +1}. The weights follow the Hebb rule, W = (1/N) Σₖ pᵏ(pᵏ)ᵀ with a zero diagonal, over three stored formations:
a *firing line* (five horizontal rows), an *assault wedge* (a triangle with the point up) and a *dispersed order* (a checkerboard).
They hold 50%, 60% and 50% of the soldiers, and the overlaps between pairs are 0.08, 0.00 and 0.00.
Updates are asynchronous: the game updates 260 randomly chosen neurons per second, each taking the sign of its potential uᵢ = Σⱼ Wᵢⱼ vⱼ + bᵢ (ties keep the current value).
Each formation beats one enemy type: firing line beats grenadiers, wedge beats musketeers, dispersed order beats artillery. The enemy type therefore selects the formation the player needs.

### 3.4 Orders, hits and wear
**Order.** Pressing a key sets b = λ·pᵏ with λ = 1.3 for 0.5 s (130 updates), then releases it. The network is not forced into the formation; it is biased, and the final state comes from its own dynamics. A cooldown of 0.25 s limits how often orders can be given.
**Hit.** At impact the game measures the overlap *m* between the troop and the formation that beats the attacker: *m* ≥ 0.9 is *Perfect* (no damage), *m* ≥ 0.55 is *Good* (8 soldiers flipped) and anything lower is an *Error* (38 soldiers flipped). The flipped soldiers are drawn around the impact point with a Gaussian weight whose width depends on the enemy type (σ = 2.6, 3.6 and 2.2 cells), so damage is spatially localized, not uniform.
**Wear.** Each Good adds Gaussian noise to the weights (standard deviation 0.006 per symmetric entry), each Error adds 0.028, and each Perfect multiplies the accumulated noise by 0.76 (the troop rehearses). When the RMS of the accumulated noise reaches 0.062 the memory is declared erased.

### 3.5 Defeat conditions
The player loses in one of three ways. (i) *False memory*: the network has been stable for 1.2 sweeps with no order active and no formation has *m* ≥ 0.8. (ii) *Inverse*: the same condition, with a formation at *m* ≤ −0.8. (iii) *Erased memory*: wear reaches the limit above. Cases (i) and (ii) are the classical spurious attractors of a Hopfield network; (iii) is capacity loss made visible.

### 3.6 Pacing and difficulty
The battle crosses six route segments (open field, closed forest where threats are visible only in the last part of their path, marsh with faster and denser threats, and so on). Along the battle the travel time of threats shrinks and the gap between them narrows. Some threats arrive in pairs of the same type. Random events (one guaranteed, a second with 50% chance, 12–15 s each) help or hinder the player. Two rules keep the game playable: two impacts that require different formations are never closer than 0.8 s, and no enemy type repeats more than three times in a row.

---

## 4. The adversary: an LVQ commander

### 4.1 Role
The enemy commander (Sigismund von Schkoppe, the Dutch commander in the first battle [HIST: spelled "Schoppe" in some sources]) is a second network, a Learning Vector Quantization network (LVQ-1) [REF]. It does not decide when or where a threat appears; the spawner does. It chooses only the **type** of the next threat, among the types the pacing rules allow. The aim is that difficulty depends on the player's habits, not only on speed and quantity.

### 4.2 Situation vector
When a threat is launched, the commander sees an eight-value vector in [0, 1]: the formation currently requested (three one-hot values), readiness (overlap with the requested formation), noise, memory integrity, time since the last order, and reduced visibility (forest or smoke).

### 4.3 Prototypes and learning
The network has nine labelled prototypes (three per enemy type), initialized at random around the center of the space, with learning rate 0.3 decaying with the number of updates (floor 0.03). The prototype nearest to the situation names the type to launch.
At impact, the commander learns from the outcome. After an *Error*, the winning prototype is attracted to the situation if its class is the launched type and repelled otherwise. After a *Good*, the same happens at half rate. After a *Perfect*, the winning prototype is repelled if its class matches (that situation does not work for that type), and nothing else changes.
During the opening segment the commander launches at random while it observes and learns. After that, the probability of a random type falls from 0.6 to 0.35 over the battle, so exploration never disappears. A game event, *Schkoppe takes command*, sets it to zero for 12–15 s.
The game shows the commander's confidence in each type and a sentence describing the lesson it last learned (the prototype that moved most), so the adaptation is visible to the player.

---

## 5. Analysis of the network

All results in this section come from simulating the game's own network (same code as the game) with fixed random seeds, in `experimentos/hopfield/`. Each cell has 500 repetitions per formation unless stated. Intervals are 95% Wilson intervals, except for the capacity study (Section 5.1), where the patterns tested in one network are not independent and the intervals are bootstrap intervals over the 500 networks.

### 5.1 Capacity
As a check of the implementation, we stored random ±1 patterns in a network of N = 100 and measured the fraction that remain fixed points (Fig. 1). The fraction is 97% at α = P/N = 0.10, 81% at 0.14, 40% at 0.20 and 14% at 0.25, which is the gradual degradation expected around the classical Hebbian limit α ≈ 0.138 [REF]; the transition is smooth because N is small. When the three game formations are stored together with random extra patterns, they are slightly more stable than random patterns (86% against 81% at α = 0.14, 46% against 40% at α = 0.20). We do not claim this as a general property: it concerns three specific structured patterns with low mutual overlap.
Fig. 1 shows no intervals because the patterns of one network are not independent, so a binomial interval would be too narrow.

### 5.2 Attractors
Starting from random states, the three-formation network ends in a stored formation in 40% of the runs (13–14% each), in the inverse of a formation in 40% (13–14% each) and in a mixture of formations in 20%. It never ended in any other state. The inverse patterns are as frequent as the formations themselves, which is why the game treats the inverse as a distinct defeat.

### 5.3 Basin of attraction
After a hit flips *k* soldiers near the impact point, and with no order given, the network returns to the same formation (overlap ≥ 0.8) in 100% of the trials for *k* up to 25 on a clean **W** and in 0% at *k* ≥ 50 (Fig. 2). Measured in steps of one neuron (500 repetitions per formation and *k*, an independent sample), the return probability falls below 50% at *k* = 42 for localized damage and *k* = 44 for uniform damage; it is 81% at *k* = 38 (the *Error* hit), 26% at *k* = 45 and 3% at *k* = 49. The coarser sweep of the first sample gave 79% at *k* = 38 and 23% at *k* = 45, consistent within sampling error. The *Error* hit therefore lies about four neurons inside the edge of the basin: it hurts, but a clean network usually recovers alone. Localized damage is slightly worse than uniform damage near the edge (for example 26% against 33% at *k* = 45; 47% against 59% at *k* = 42); far from the edge the two agree.
Wear shrinks the basin. At the game's wear limit (RMS 0.062) the network returns to the same formation after an *Error* hit in only 20% of the trials, and it ends in no formation at all (a defeat) in 77%, against 21% with a clean **W**.

### 5.4 Forgetting
With an intact formation (*k* = 0) and only noise in **W**, the formation is retrieved in 99% of the trials at RMS 0.050, 80% at 0.062, 52% at 0.070, 26% at 0.080 and 10% at 0.090 (Fig. 3). The game's limit of 0.062 sits at the knee of this curve: before it the memory is intact, after it the network loses it quickly. Under the game's wear rule (0.028 per Error, 0.006 per Good, healing factor 0.76 per Perfect), simulated with the game's own network and update code (200 runs per sequence), the limit is reached after 5 consecutive Errors in 161 of 200 runs and 6 in the other 39 (mean 5.2); alternating Errors with Goods gives 5 Errors in every run. Healing changes the picture: one Perfect after every 3 Errors still ends in defeat (8--9 Errors), after every 4 Errors at 7, but with one Perfect after every 2 Errors the limit was not reached within 120 hits in 80 of 200 runs and, in the other 120, only after 16 to 80 Errors. Alternating one Error with one Perfect, or one Error with four Goods and one Perfect, never reached it. Without Errors, about 107 consecutive Goods (range 102--114) are needed. This links the wear parameter to the behavior of the network, rather than leaving it as an arbitrary constant.

### 5.5 Effect of the order
We started from one formation, damaged by *k* flipped neurons, and gave the order for a different formation. With a clean **W** or moderate wear (RMS up to 0.03), the network reached the target formation in 100% of the trials for every *k* tested (0, 8, 38, 55), with a median of 0.34–0.35 s to reach an overlap of 0.9 (90th percentile 0.36 s). At the wear limit the order still works in 77–82% of the trials, and the 90th percentile of the convergence time rises to 0.50 s in the worst case. The convergence time sits well below the 0.8 s minimum gap between impacts that require different formations, leaving the rest of the gap for the player's reaction.
A caveat: the 0.8 s rule was chosen for playability, and we did not test it with human players.

---

## Rastreio dos números (para conferir antes de submeter)
| Afirmação | Arquivo |
|---|---|
| Capacidade (97%, 81%, 40%, 14%; 86%, 46%) | `experimentos/hopfield/resumo.md`, seção A; `capacidade.csv` |
| Censo de atratores (40/40/20) e sobreposições | `experimentos/hopfield/resumo.md`, seção A; `censo.csv` |
| Bacia (100% até k = 25; passos de 1: 81% em 38, 26% em 45, 3% em 49, 0% a partir de 50; metade em k = 42 localizado e 44 uniforme) | seção B2; `bacia-fina.csv`. Grosso (79% em 38; 20% e 77% no limite): seção B, `bacia.csv` |
| Localizado × uniforme (26% × 33% em k = 45; 47% × 59% em k = 42) | seção B2 |
| Esquecimento (99, 80, 52, 26, 10%) | seção B; `esquecimento.csv` |
| Ordem (100%, 0,34–0,35 s, p90 0,36 s, 77–82%, 0,50 s) | seção C; `ordem.csv` |
| 5 erros seguidos (161/200; 6 nos outros 39; média 5,2), 8–9 com 1 Perfeito a cada 3 erros, ~107 Bons seguidos | `tools/experimento-desgaste.js`, `experimentos/desgaste/desgaste.json` |
| Parâmetros do jogo (λ, tempos, limiares, taxas) | `src/config.js`, `src/game/battle.js`, `src/net/lvq.js`, `src/game/commander.js` |

## Pontos a decidir ou conferir
- A seção 3.6 resume a rampa de dificuldade; os valores exatos estão em `src/config.js` e não foram todos citados.
- Nomes: os quatro são figuras da guerra (verificado só em fontes gerais, ver `secao-8.md`); associação arma/formação/inimigo por líder é decisão de design, dita como tal no texto. Falta fonte especializada.
- A seção 5.1 diz que o ganho das formações sobre os padrões aleatórios "não é uma propriedade geral". Se quiser sustentar, testar outras formações estruturadas.
