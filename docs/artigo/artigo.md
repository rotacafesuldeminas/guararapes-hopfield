# Guararapes · Hopfield: a game whose troop is a Hopfield network, and an adaptive LVQ adversary compared with a table

*Anonymized manuscript for double-anonymized review (Entertainment Computing). Author details are in `pagina-titulo.md`. Do not add names, affiliations, acknowledgments or the repository's real URL here.*

## Abstract

We describe *Guararapes · Hopfield*, a rhythm-and-reflex game in which the player's troop of 100 soldiers is a Hopfield network: soldiers are neurons, battle formations are stored memories, enemy hits are noise, and a defeat is a false or erased memory. An enemy commander, a learning vector quantization (LVQ) network, chooses the type of each threat and learns from the player's mistakes. We ask whether the network's measured properties can be read back as game behavior, and whether the LVQ commander makes the game harder than a table of error rates per threat type. The implementation reproduces the classical Hebbian capacity (α ≈ 0.14), and the game's wear limit lies at the knee of the measured forgetting curve. With scripted players, in pre-registered experiments replicated on new seeds, the LVQ lowered the win rate of players with a type-dependent habit by 17 to 22 points, but the per-type table did as well or better (by 4.6 to 7.9 points), and on a habit built so that such a table cannot see it, no commander changed the win rate. Over five matches and with the previous threat type in its input, the LVQ learned a context habit, yet a table with the same inputs did at least as well. Changing the learning rate and the number of prototypes did not alter the picture. We report what did not hold, release code and data, and claim nothing about player experience: no human players took part.

**Keywords:** Hopfield; LVQ; games; adversary; difficulty; pre-registration

---

## 1. Introduction

Neural networks are taught as equations, and a Hopfield network is a good example of why that is hard: the Hebb rule, the energy function, the attractors, the false memories and the storage limit are all properties of one small dynamical system, yet they are usually met as separate formulas. Games are a natural vehicle for making such a system tangible. Games that teach neural networks exist, but the ones we found illustrate a network rather than use it as the rule: players act as the nodes of a feed-forward classifier [e.g., Lee and Ali, 2021], play the nodes in classroom activities [Yue et al., 2022] or handle a physical "mechanical" network [Schaffland et al., 2024]. The network is a topic of the game, not its rule. At the other end, the few games that put a network *inside* the gameplay treat it as a technical component; the Hopfield network has been used in this way in a simple shooting game, to recall stored image patterns from the player's actions and to give a character a recognition function, with no teaching aim and no analysis of the network's capacity or false memories [Miyake, 2024, 2025].

This article explores a third option: a game in which the network is the rule. *Guararapes · Hopfield* is a short rhythm-and-reflex game, set in the first Battle of Guararapes (Pernambuco, 1648), in which the player commands a troop of 100 soldiers on a 10×10 grid, and the troop *is* a Hopfield network. Each soldier is a neuron. The battle formations are the stored memories. The player's orders push the network toward a formation, enemy hits are noise, and the troop repairs itself by the network's own dynamics. If the network falls into a false memory, or its memories are erased by accumulated wear, the troop breaks and the match is lost. Concepts from a course on artificial neural networks (Hebbian learning, energy, attractors, spurious states, capacity) thus become mechanics that the player sees and suffers.

A second network gives the game an adaptive opponent. The enemy commander is an LVQ network that chooses the type of each incoming threat from the current situation and learns from the player's mistakes during the match. Most work on dynamic difficulty adjustment adapts *how hard* a game is, by scaling speed, quantity or opponent skill [Souza et al., 2025a; Jonemaro et al., 2026]. Our commander adapts *what it does*: it learns which kind of threat the player handles badly. A systematic review of 65 studies of adaptive game AI found that 55.4% evaluated the adaptation only with simulated players, and that, of 17 studies comparing player experience with a comparator, 13 favored the adaptive agent but only three of those reported a significant difference [Jonemaro et al., 2026]; we evaluate with simulated players too, and say so.

We ask two questions. **(Q1)** Can the properties of a Hopfield network be measured and then read back as the behavior of the game, so that the mapping from concept to mechanic is more than a metaphor? **(Q2)** Does an adaptive LVQ commander make the game harder in a way that a simpler rule, a table of error rates per threat type, does not?

The answers are mixed, and we report them as they came out. For Q1, the implementation reproduces the classical Hebbian capacity (α ≈ 0.14), and the game's wear limit lies at the knee of the measured forgetting curve. The game's parameters were fixed before this analysis, so the analysis explains them afterwards and does not derive them. For Q2, the LVQ commander lowers the win rate of simulated players with a habit tied to the threat type by 17 to 22 points, and the effect replicates with new random seeds, **but a lookup table does at least as well, and significantly better on the simplest habit**. On a habit that depends on context the LVQ gained 2.7 to 5.4 points over the table, but part of that habit is visible to the table; on a habit built and calibrated so that the table cannot see it, the LVQ had no effect. A post hoc sweep of the learning rate did not change this picture.

The contributions are:

1. **A design.** A mapping from Hopfield concepts to game mechanics (soldier = neuron, formation = memory, hit = noise, defeat = false or erased memory), implemented as a playable game that runs in a web browser with no installation or administrator rights (Sections 3 and 4).
2. **A measured network.** An analysis of the game's network (capacity, attractors, basin of attraction, forgetting, effect of the order) that locates the game's parameters on the network's measured curves (Sections 5 and 7.1).
3. **A negative result on the adversary.** A pre-registered evaluation, with a replication on new seeds, of an LVQ commander against a table of error rates per threat type, including a habit built so that the table cannot see it (Sections 6 and 7.2).
4. **Design lessons and a reporting practice.** What the experiments teach about designing adaptive adversaries and games around neural networks, and how we report them: simulated players, fixed seeds, pre-registered hypotheses, corrections for multiple tests and the results that did not hold (Sections 2.5 and 7.3).

We make no claim about player experience, enjoyment or learning: there are no human players in this study, and we do not know whether people learn about neural networks by playing (Section 8). We also searched for a game in which the troop is a Hopfield network, its memories, energy and spurious states are the rules, and a second network adapts the opponent, and did not find one; this is a statement about our non-systematic search (Section 2.4), not about the literature.

The rest of the article is organized as follows. Section 2 reviews the Hopfield network, LVQ, dynamic difficulty adjustment and games that teach neural networks. Section 3 describes the game and Section 4 the adversary. Section 5 analyzes the network, and Section 6 evaluates the adversary. Section 7 discusses the results, Section 8 lists the limitations, and Section 9 concludes.


## 2. Background

### 2.1 The Hopfield network as an associative memory

A Hopfield network [Hopfield, 1982] is a set of N binary units, here vᵢ ∈ {−1, +1}, fully connected by symmetric weights Wᵢⱼ = Wⱼᵢ with Wᵢᵢ = 0. Memories are stored with the Hebb rule, W = (1/N) Σₖ pᵏ(pᵏ)ᵀ, over P patterns pᵏ. Each unit is updated by the sign of its potential, uᵢ = Σⱼ Wᵢⱼ vⱼ + bᵢ, where bᵢ is an external input. With asynchronous updates, symmetric weights and a zero diagonal, the energy E(v) = −½ vᵀWv − bᵀv never increases, so the state always settles in a local minimum of E. The stored patterns are meant to be such minima: a corrupted pattern is pulled back to the nearest memory, and the set of states that end in the same minimum is its *basin of attraction*. The network therefore completes and cleans patterns by itself, which is what the troop does in our game after an order or a hit.

The same energy function has minima that were not stored. Because E(v) = E(−v) when b = 0, the inverse of every stored pattern is also an attractor, which Amit et al. [1985b] report as 2p ground states of the Mattis type (each stored pattern and its inverse) for p stored patterns; the same paper finds additional metastable states that are specific mixtures of the stored patterns. When the number of patterns grows with the network size (p = αN), the model keeps a spin-glass phase alongside the retrieval states: below α_c ≈ 0.14 the states with high overlap with a stored pattern still allow retrieval, with an error under 1.5%, and at α_c they disappear discontinuously [Amit et al., 1985a, 1987]. The retrieval states become the ground states only for α < 0.05, and mixture states appear for α < 0.03 [Amit et al., 1987]. Okada [1996] reviews the storage capacity, the basin of attraction and the existence of spurious memories as the central properties of these models. These *false memories* are what the game turns into the defeat condition (Section 3.5).

Storage is limited. For random patterns and the Hebb rule, the statistical-mechanics analysis puts the limit of useful retrieval near α = P/N ≈ 0.138, above which the stored patterns stop being attractors [Amit et al., 1985a, 1987]; the textbook gives the empirical value 0.15·N and the analytic forms N/(2 ln N) for retrieval with few errors and N/(4 ln N) for near-certain retrieval, so the number of patterns grows more slowly than N [Silva et al., 2016, Eqs. 7.19–7.21; see also McEliece et al., 1987, on the capacity of the Hopfield memory]. Later work studies the capacity with other learning rules and with self-connections [Folli et al., 2017; Gosti et al., 2019], and recent reviews cover the binary case [Bao and Zhao, 2025]. Dense (modern) associative memories, with energies of higher order, store exponentially many patterns [Demircigil et al., 2017; Bao et al., 2022; Lucibello and Mézard, 2024; McAlister et al., 2025]. We use the classical network on purpose: its limits are small enough to be reached in a few seconds of play, and they are the concept the game needs to expose. Section 5.1 checks that our implementation reproduces the classical limit.

Textbook presentations of these models, in the form we follow in the course on which this work is based, are in Silva, Spatti and Flauzino [2016, 2nd ed., Ch. 7 for Hopfield networks, pp. 199–220, and Ch. 9 for LVQ, pp. 243–262]. The textbook gives the empirical capacity of the Hebbian network as 0.15·N and, as analytic forms, N/(2 ln N) for retrieval with few errors and N/(4 ln N) for retrieval with probability close to one [Silva et al., 2016, Eqs. 7.19–7.21 and Table 7.1], which for N = 100 are about 10.9 and 5.5 patterns; it credits the two logarithmic forms to Amit (1992) and Haykin (1999). The game stores three formations in N = 100, below even the stricter value. For LVQ-1 the textbook states the same rule as Kohonen, with a learning rate η ∈ (0, 1] that should be decreased during training [Silva et al., 2016, Sec. 9.3.1, p. 248]; our gain, which starts at 0.3 and decays to 0.03, lies in that range.

### 2.2 Learning vector quantization

Learning Vector Quantization (LVQ) [Kohonen, 1990a, 1990b; Nova and Estévez, 2014] is a supervised, prototype-based classifier. It keeps a small set of labelled prototype vectors in the input space; an input is assigned the label of its nearest prototype. In LVQ-1, during training only the winning (nearest) prototype is changed: it is moved toward the input when the classification is correct and away from it otherwise, with a gain α(t) that decreases monotonically over time and, for fine tuning, starts small (Kohonen suggests 0.01 or 0.02) [Kohonen, 1990a, Sec. III-A, Eq. 11; Nova and Estévez, 2014]. Our commander uses α(n) = max(0.03, 0.3/(1 + n/40)) after n updates (Section 4.3), a larger gain than the one suggested for fine tuning. These values come from the first implementation and were not tuned; Section 6.2.3 reports a post hoc sensitivity sweep, which shows that the floor is never reached in a match (a match makes about 54 updates) and that a gain as small as Kohonen's weakens the commander markedly, while other variations change the result little. Later variants add cost functions, feature relevances and probabilistic assignment [Hammer and Villmann, 2002; Seo and Obermayer, 2003], and prototype models are reviewed by Biehl et al. [2016]; Geva and Sitte [1991] and Liu and Nakagawa [2001] compare LVQ with other prototype classifiers. Its decision rule is easy to inspect, because each prototype is a point that can be read and drawn, and it learns online from one example at a time. These two properties are why we chose it for a commander that must adapt during a two-minute battle and whose lessons should be visible to the player.

Our use departs from the classical one in a way that Section 4 describes: the commander is not told the correct label. It launches a threat, observes the outcome, and moves the winning prototype according to whether the player failed or succeeded. The prototypes thus encode "situations in which this threat type works", not a fixed class boundary.

### 2.3 Dynamic difficulty adjustment

Dynamic difficulty adjustment (DDA) changes a game's challenge during play to fit the player. Recent surveys cover the field: Souza et al. [2025a] review studies of DDA solutions (34 of 547 records, from four databases), and Jonemaro et al. [2026] review 65 studies (2005–2025) of adaptive game AI, most of which use player performance as input (95.4%) and 55.4% of which evaluated the adaptation with simulated players only. Reported approaches include reinforcement learning agents with DDA [Climent et al., 2024], a MAPE-K control loop for single-player games [Souza et al., 2025b], fuzzy logic [Paraschos and Koulouriotis, 2025], deep learning applied to engagement [Romero-Mendez et al., 2023], machine learning in an air-hockey game [Zgonnikov and Mozgovoy, 2026], skill classification with language models [Elshamy et al., 2026], biofeedback [Oner and Kucukkulahli, 2025] and adaptive stealth opponents [Abdullasim, 2026]. Of the 17 studies in Jonemaro et al. that compared player experience with a comparator, 13 favoured the adaptive agent, but only three of those reported a significant difference. In a within-subjects experiment with a first-person shooter, Fisher and Kulshreshth [2024] found no DDA method (performance-based, emotion-based or hybrid) that clearly surpassed static difficulty in engagement or game experience; this is a single study, not a survey. Both are reasons to treat any adaptive-opponent claim with care.

Most of this work adapts *how hard* the game is, typically by scaling speed, quantity or opponent skill. Our commander adapts *what it does*: it learns which threat type the player handles badly. This is closer to opponent modelling than to difficulty scaling. It also gives a simple, strong baseline to compare against: a table of success rates per threat type, of the kind studied in the multi-armed bandit literature [Auer et al., 2002; Slivkins, 2019; Lattimore and Szepesvári, 2020], which uses no network at all. Our baseline is the simplest member of that family: an ε-greedy rule whose estimate per threat type is the smoothed observed error rate (errors + 1)/(attempts + 2), with the same exploration probability ε as the LVQ commander (Section 6.1); it uses no confidence bound, so it is neither UCB nor Thompson sampling. Bandit algorithms appear in games mostly inside tree search [Companez and Aleti, 2016; Francisco-Valencia et al., 2019]; we found no bandit-based opponent adaptation paper in the journals searched. Section 6 compares the LVQ commander to this baseline.

### 2.4 Games that teach neural networks

Game-based learning of artificial intelligence topics is an active area [Milakovic et al., 2026; Sabouri, 2026]. Games that teach neural networks exist. In the Contour to Classification game, middle-school students act as the nodes of a simulated network to classify images, as a way to learn basic concepts of supervised learning [Lee and Ali, 2021]; related classroom activities have students play network nodes [Yue et al., 2022], and a physical "mechanical neural network" serves a similar purpose [Schaffland and Schöning, 2023; Schaffland et al., 2024]. These works concern feed-forward, supervised networks, and their learning goal is how a network classifies or learns. On the Hopfield side, the associative-memory model has been taught in physics courses [Caprioti et al., 2026], and a Japanese game-design line of work uses the Hopfield network inside a simple shooting game. In the first paper, 5 stored 8×8 binary patterns (64 neurons, Hebbian weights, sign activation) are recalled from the trail left by defeated enemies, and the recalled pattern is materialised in the game as a "lost base" [Miyake, 2024]. In the second, the network is the character's pattern-recognition module: the 8×8 region in front of the player is fed to the network, and a laser is fired along the recalled pattern, whose five shapes the player draws beforehand [Miyake, 2025]. Both papers state that the aim is to explore what game designs a recall mechanism allows, and neither has a teaching goal, an analysis of capacity or false memories, or an adaptive adversary (full texts read on J-STAGE, 10 Dec 2026)..

Our searches (LeapSpace, IEEE Xplore, the CAPES portal, Crossref and the open web, in December 2026) did not find a game in which the player's troop is the network, the stored memories, energy landscape, spurious states and capacity of a Hopfield network are the rules, and a second network adapts the opponent. We therefore claim only that the combination is not documented in what we searched, which is a statement about our search, not about the literature as a whole. The search was not systematic; Google Scholar and ACM Digital Library were not covered.

### 2.5 Reporting empirical results on game AI

Our adversary evaluation uses simulated players, a fixed set of random seeds, pre-registered hypotheses and a replication on fresh seeds, and reports what did not hold. This follows the practice of replication and reproducibility reporting discussed for machine learning and game-playing agents [Henderson et al., 2018; Gundersen and Kjensmo, 2018; Pineau et al., 2021; Werner et al., 2024; Xu et al., 2022; Livada et al., 2026], and the case for pre-registering hypotheses before collecting data [Nosek et al., 2018]; we found no pre-registration guide specific to AI or game agents, so we cite the general one, and the cited reproducibility papers were read at metadata and abstract level only. Sections 6 and 8 give the details and the limits (about 80 tests with p-values in total, Holm correction within each family).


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


## 6. Evaluation of the adversary

The question is whether the LVQ commander makes the game harder for a player whose mistakes follow a pattern, and whether it does so better than simpler adaptive rules. We have no human data (Section 8), so the players are scripted bots with a fixed, known habit.

### 6.1 Design

**Players.** Each bot plays well except for one habit, so the commander has something to learn. Seven bots were used:
- *Late to Bow* and *Late to Wedge*: when the formation must change to the Bow (dispersed order) or the Wedge (assault wedge), the order is given 0.22 s before impact instead of as soon as the threat appears. The habit depends on the threat **type**.
- *Late to Bow, only in forest/smoke* (**context × type**): the same lateness, only when visibility is reduced.
- *Mirror* (**context × type, inverted**): in forest or smoke it is late to the Bow; in open field it is late to the Wedge.
- *Careless in forest/smoke* (**context only**): orders 0.27 s before impact when visibility is reduced, whatever the type.
- *Panics when memory is worn* (**state only**): wrong key with probability 0.30 when integrity is below 0.7, 0.03 otherwise.
- *Random 10%*: wrong key 10% of the time, with no pattern.
The last three are controls: none has a weakness the commander can exploit by choosing the threat type (*Careless* depends on visibility, which the pacing rules fix; the other two do not depend on the threat at all). *Mirror* was designed after seeing the first run, which is why a pre-registered replication follows.

**Commanders.** (i) *Random*: the game without the LVQ commander; the type is drawn by the pacing rules. (ii) *Fixed Bow*: always the Bow when allowed. (iii) *Bandit*: the type with the highest observed error rate of the player so far, ignoring the situation (add-one smoothing). (iv) *LVQ*: the commander of Section 4. The three adaptive-or-fixed baselines share the LVQ's exploration rule and the same set of allowed types, so the only difference is how the "best" type is chosen. The bandit is the natural reference: it is a lookup table per type, and any gain of the LVQ over it must come from using the situation vector.

**Protocol.** 1000 matches per profile and commander, with the same 1000 seeds in every cell. Outcome: player win rate (95% Wilson interval) and errors per impact. Differences are two-proportion Wald tests (two-sided, α = 0.05, unpaired, which ignores the weak pairing by seed and so is slightly conservative), with Holm correction inside each family. The first run (seeds 1000–1999) was exploratory. Four hypotheses were then fixed in writing, in a commit made before the second run (seeds 5000–5999, same code): **P1** (LVQ lowers the win rate relative to random, for the four profiles with a habit); **P2** (on *Mirror*, the LVQ beats the bandit; the single primary test); **P3** (LVQ against bandit on the other habit profiles, expected: no advantage); **P4** (on the controls, the interval of LVQ − random lies within ±4 percentage points). Both sets of seeds are reported.

### 6.2 Results

**Table 1.** Player win rate by profile and commander (replication, seeds 5000–5999; 1000 matches per cell, 95% Wilson intervals about ±3 percentage points). Lower is better for the commander.

| Player profile | Random | Fixed Bow | Bandit | LVQ |
|---|---|---|---|---|
| Late to Bow | 75.6% | 46.8% | 47.6% | 53.5% |
| Late to Wedge | 69.4% | 80.5% | 45.8% | 49.4% |
| Late to Bow, forest/smoke only | 92.7% | 74.6% | 81.1% | 83.5% |
| Mirror | 69.3% | 59.5% | 55.6% | 52.3% |
| *Control:* Careless in forest/smoke | 73.3% | 73.0% | 74.0% | 77.4% |
| *Control:* Panics when worn | 73.5% | 73.1% | 72.2% | 71.9% |
| *Control:* Random 10% | 78.0% | 80.9% | 79.5% | 79.2% |

**The LVQ exploits habits tied to the threat type (P1, confirmed and replicated).** Against random threats, the LVQ lowers the player's win rate by 22.1 points on *Late to Bow* and 20.0 on *Late to Wedge*, by 17.0 on *Mirror* and 9.2 on *Late to Bow, forest/smoke only* (all p < 0.001 after Holm). In the first run the drops were 20.9, 21.9, 18.9 and 7.0 points. Errors per impact rise by 2.0 to 6.4 points in the same profiles. The effect is large, and it appears only where the habit can be reached by choosing the type or its context.

**The LVQ does not beat the bandit (P2 not confirmed; P3 points the other way).**
- On *Mirror*, the pre-registered primary test, the LVQ is 3.3 points better than the bandit, but the difference is not significant (95% CI −7.7 to +1.1, p = 0.139). In the exploratory run it was 5.3 points (p = 0.017), which did not survive the replication. We therefore do not claim an advantage from using the situation vector.
- On *Late to Bow*, the bandit is **better** than the LVQ: the player wins 5.9 points more against the LVQ (95% CI +1.5 to +10.3, Holm p = 0.025). The exploratory run gave the same sign (+6.6, p = 0.003). The LVQ is also 6.7 points worse than always choosing the Bow on this profile (p = 0.003).
- On *Late to Wedge* and *Late to Bow, forest/smoke only* the LVQ is 3.6 and 2.4 points worse than the bandit, without significance (Holm p = 0.214 for both).
- The LVQ does beat the fixed-Bow commander on *Mirror* (7.2 points, p = 0.001), as expected, since that profile has no weak type.

**The bandit also exploits the habits we built to need the context.** *Mirror* was built so that, ignoring the situation, neither type would be weaker. The bandit nevertheless lowers the win rate by 13.7 points against random threats (55.6% against 69.3%), and by 11.6 points on *Late to Bow, forest/smoke only*. We checked the obvious explanation, that the pacing rules correlate threat type with visibility, and it is false: in 300 simulated matches (24,615 threats) reduced visibility accompanies 33.6% of Lines, 34.4% of Wedges and 33.8% of Bows (Cramér's V = 0.008). The cause is the base rate of the contexts. Reduced visibility covers about a third of the threats and open field two thirds, so the *Mirror* habit (Bow late in forest or smoke, Wedge late in open field) meets the condition in 34% of Bows but 66% of Wedges. The two types are therefore not equally weak, and a per-type table learns to send Wedges. The mirror habit is thus only partly invisible to a table. Making the two conditions equally frequent would give a cleaner test of the situation vector; we leave that to future work.

**Controls: no exploitation, but no equivalence either (P4 not confirmed).** On the three controls the difference LVQ − random is +1.2 (95% CI −2.4 to +4.8), −1.6 (−5.5 to +2.3) and +4.1 points (+0.3 to +7.9, p = 0.033, Holm p = 0.100). None of the intervals lies within ±4 points, so equivalence is not shown. This is a limit of the sample, not evidence of an effect: 1000 matches per cell give a 95% interval for the difference with a half-width of about 4 points, as wide as the margin we pre-registered, so the margin was too narrow for the design. The *Careless* control moves in the direction that favors the player (+4.1 points of player wins), which is the opposite of exploitation, and in the first run it was +1.1 (p = 0.573). Errors per impact on the controls change by 0.3 points or less in absolute value (*Careless*: −0.2, p = 0.007, in the player's favor).

**Learning curve.** Figure 5 plots errors per impact in 20 s windows. The first window is the opening, where all commanders draw at random, so the curves coincide. On *Late to Bow* the error rate rises from 16.4% to 21.7–24.8% for the LVQ and 22.7–25.1% for the bandit. The bandit is ahead in the 20–60 s windows (22.7% against 21.7%, 25.1% against 22.7%) and the two meet near the end (24.8% in both at 100–120 s). On *Mirror* the LVQ ends higher than the bandit (21.1% against 18.4% at 100–120 s), which is the only place where the LVQ shows a late advantage; it is not matched by a significant difference in the final win rate. On the controls all curves are flat and overlap. So the LVQ learns **more slowly** than a per-type table when the habit is a type habit, and at best matches it afterward. Looking only at threats chosen by the commander (not by the random opening or exploration), the LVQ launches fewer Bows than the bandit on *Late to Bow* (60–68% against 63–77%), and its choices cause fewer errors (28–32% against 30–37%). We tested one candidate cause, that nine prototypes in eight dimensions need more updates than three counters. In a further exploratory run (new seeds 9000–9999, 1000 matches per cell) we varied the number of prototypes per class from 1 to 9, keeping everything else fixed (Table 2).

**Table 2.** Player win rate by number of LVQ prototypes per class (difference from the bandit in points; positive means the bandit is better; unadjusted p, 10 comparisons).

| Commander | *Late to Bow* | *Mirror* |
|---|---|---|
| Bandit | 44.5% | 54.0% |
| LVQ, 1 per class (3 prototypes) | 48.3% (+3.8, p = 0.088) | 46.1% (−7.9, p < 0.001) |
| LVQ, 2 per class | 50.9% (+6.4, p = 0.004) | 49.3% (−4.7, p = 0.035) |
| LVQ, 3 per class (the game) | 52.4% (+7.9, p < 0.001) | 52.2% (−1.8, p = 0.420) |
| LVQ, 5 per class | 51.9% (+7.4, p < 0.001) | 51.2% (−2.8, p = 0.210) |
| LVQ, 9 per class (27 prototypes) | 52.6% (+8.1, p < 0.001) | 54.0% (0.0, p = 1.000) |

The hypothesis is not supported as stated. On *Late to Bow* the number of prototypes barely changes the learning curve (errors per impact at 20–60 s are 21–23% for every variant, against 22–25% for the bandit), and even with one prototype per class the LVQ does not catch the bandit (+3.8 points, not significant). On this profile the gap in favor of the bandit appears for the third time with new seeds (+7.9 points for the game's configuration), and its cause remains unknown. On *Mirror*, in contrast, fewer prototypes are clearly better: with one per class the LVQ beats the bandit by 7.9 points, and the advantage shrinks to zero at nine per class. So prototype count matters where the habit depends on the context, which is the only place where the LVQ can be better than a per-type table, and it does not explain the slowness on type habits. These are exploratory results from a post-hoc analysis, so we replicated them in a third, pre-registered experiment (Section 6.2.1).

#### 6.2.1 Pre-registered test of the small commander

We fixed in writing, before running, a new set of seeds (20000–21999, 2000 matches per cell), four commanders (random, bandit, LVQ with 1 prototype per class, LVQ of the game with 3), four profiles (*Mirror*, *Late to Bow*, the control *Random 10%*, and a new profile, *Late switch in forest/smoke*, in which the player switches formation late in forest or smoke whatever the threat type, so that a per-type table sees no weak type), and four primary tests with Holm correction. The control margin was ±5 points, wider than before, because 2000 matches give a difference interval of about ±3 points.

**Table 3.** Player win rate, pre-registered run (95% Wilson intervals about ±2 points).

| Profile | Random | Bandit | LVQ, 1 per class | LVQ, 3 per class (game) |
|---|---|---|---|---|
| Mirror | 69.6% | 55.9% | 50.4% | 52.0% |
| Late switch in forest/smoke | 5.2% | 5.8% | 5.2% | 4.1% |
| Late to Bow | 76.8% | 45.5% | 50.1% | 51.0% |
| *Control:* Random 10% | 78.3% | 79.5% | 77.1% | 79.1% |

- **E1, confirmed.** On *Mirror* the small LVQ beats the bandit by 5.4 points (95% CI −8.5 to −2.3, Holm p = 0.002). The effect is smaller than the 7.9 points of the exploratory run, as expected when a selected result is repeated.
- **E4, not confirmed.** The small LVQ is not shown to differ from the LVQ of the game on *Mirror* (−1.6 points, CI −4.6 to +1.5, Holm p = 0.654). So the data do not say that one prototype per class is better than three, only that the small commander is better than the table. For the game's configuration the difference from the bandit on *Mirror* was −3.9 points (approximate 95% CI −7.0 to −0.8; not one of the pre-registered tests).
- **E2 and E3 are not informative.** On the new profile every commander leaves the player at 4–6% wins, including random threats (5.2%): the habit is so costly that the player almost always loses, and there is no room for any commander to do worse than that. E2 was not confirmed (−0.6 points, p = 0.654 after Holm). E3 passed the pre-registered rule (−1.7 points, CI −3.0 to −0.3, Holm p = 0.048), but the margin is a single point at the floor, and the game's LVQ differs from random threats by −1.1 points (CI −2.4 to +0.2). We do not claim it. The profile was badly calibrated; we repeated the test with a calibrated profile (Section 6.2.2).
- **Habit of type, again.** On *Late to Bow* the bandit is better than the small LVQ by 4.6 points and than the LVQ of the game by 5.5 (Holm p = 0.004 and 0.001). This is the fourth sample (after seeds 1000–1999, 5000–5999 and 9000–9999) in which the table beats the LVQ on this profile.
- **Control.** On *Random 10%* all three commanders are equivalent to random threats within ±5 points (the widest interval is −1.7 to +3.4).

#### 6.2.2 A habit that a per-type table cannot see

We calibrated the late-switch habit using only random threats (seeds 40000–40299): the player's win rate falls from 98–100% at 0.34 s of lead time to 5% at 0.22 s, and we chose 0.27 s (71.7%), in the range of the other profiles. At that setting the share of threats that fall in the habit (reduced visibility and a formation different from the threat type) is the same for the three types within 0.9 points (27.8%, 27.5%, 26.9%), so a per-type table has no information about the habit. Two validity checks were fixed beforehand: the win rate under random threats between 55% and 85%, and the bandit not lowering it by more than 5 points. Both held (74.0%; bandit minus random −0.0 points, CI −2.3 to +2.2). The experiment used 3000 matches per cell (seeds 30000–32999), the same four commanders, and two primary tests (Holm).

**Table 4.** Player win rate, second pre-registered run (95% Wilson intervals about ±1.7 points).

| Profile | Random | Bandit | LVQ, 1 per class | LVQ, 3 per class (game) |
|---|---|---|---|---|
| Late switch in forest/smoke (0.27 s) | 74.0% | 74.0% | 74.9% | 72.4% |
| Mirror | 70.1% | 54.3% | 50.5% | 51.6% |
| *Control:* Random 10% | 78.0% | 80.1% | 78.2% | 77.1% |

- **F1 and F2, not confirmed.** On the late-switch profile the small LVQ is 0.9 points worse than the bandit (CI −1.3 to +3.1, Holm p = 0.407) and the LVQ of the game is 1.6 points better (CI −3.8 to +0.6, Holm p = 0.324). Neither differs from random threats (+0.9 and −1.6 points). So the LVQ did not learn a habit that depends on the formation currently requested and on visibility, although its situation vector contains both. With 3000 matches, the difference interval has a half-width of about 2.2 points, so effects larger than about 4 points are excluded; smaller effects are not.
- **Mirror, again.** The LVQ of the game is 2.7 points better than the bandit (CI −5.2 to −0.2, p = 0.036, Holm p = 0.072, so G1 is not confirmed); the experiment 3 estimate was −3.9. The small LVQ against the game's LVQ differs by −1.2 points (Holm p = 0.366), as in experiment 3. The small LVQ against the bandit is −3.8 points (approximate CI −6.3 to −1.3; not pre-registered), against −5.4 in experiment 3.
- **Control.** All three commanders are equivalent to random threats within ±5 points on *Random 10%* (the bandit at +2.2, CI +0.1 to +4.2).

We therefore found no situation in which the LVQ helps where a per-type table cannot. The only context habit on which the LVQ beats the table, *Mirror*, is also partly visible to the table through the base rates of the contexts, and the gain there is 2.7 to 5.4 points depending on the configuration and the run.

#### 6.2.3 Sensitivity to the learning rate (post hoc)

The gain schedule of the LVQ, α(n) = max(α_min, α₀/(1 + n/d)) with (α₀, α_min, d) = (0.3, 0.03, 40), was fixed in the first implementation and never tuned. A reviewer could say that the LVQ lost to the table because it was badly tuned, so we ran a sweep that was decided **after** experiments 1 to 4 and pre-registered before running (`preregistro-exp5.md`): seven variants, changing one parameter at a time, plus the value suggested by Kohonen for fine tuning (0.02, 0.01, 40); three profiles (*Late to Bow*, *Mirror*, *Late switch in forest/smoke*); the random and bandit commanders; 2000 matches per cell, seeds 50000–51999. Stage 1 was descriptive; a confirmation stage on new seeds would run only if the best variant lowered the mean player win rate by 3 points or more. It did not (best: α₀ = 0.6, −0.8 points), so stage 2 was not run and nothing in this section is a hypothesis test.

**Table 5.** Player win rate by learning-rate variant (2000 matches per cell; the game's value is the reference).

| Commander | Late to Bow | Mirror | Late switch in forest/smoke (0.27 s) |
|---|---|---|---|
| Random | 72.9% | 70.9% | 74.6% |
| Bandit | 46.9% | 56.5% | 73.4% |
| LVQ, game (0.3; 0.03; 40) | 50.9% | 52.5% | 75.1% |
| α₀ = 0.1 | 55.1% | 54.6% | 75.4% |
| α₀ = 0.6 | 48.0% | 52.7% | 75.4% |
| d = 10 | 51.1% | 54.2% | 74.2% |
| d = 160 | 52.1% | 52.8% | 76.4% |
| Kohonen (0.02; 0.01; 40) | 66.3% | 65.6% | 75.1% |
| α_min = 0.01 or 0.1 | same as the game | same | same |

- **The floor never acts.** In 300 matches (100 per profile, seeds 50000–50099) the LVQ of the game made a median of 54 updates, 95th percentile 66, maximum 76, and the floor is reached only after 80 (α_min = 0.1) or 360 (0.03) updates, so the two floor variants give exactly the results of the game. We did not know this when we fixed the grid.
- **A rate that is too small hurts the commander a lot.** With Kohonen's 0.02 the player wins 15.3 and 13.1 points more than against the game's value on the two type habits, and 9.5 points more on average. The value in the game is far from this regime.
- **Larger or slower variants change little.** Between α₀ = 0.1 and 0.6 and between d = 10 and 160, the win rate moves by 5 points at most in one cell (α₀ = 0.1, *Late to Bow*: +4.2, CI +1.2 to +7.3), and most differences are within ±3 points with intervals that include zero. The best rate on *Late to Bow* (α₀ = 0.6, 48.0%) is still 1.1 points worse than the bandit (46.9%).
- **The conclusion does not depend on the rate.** On *Late to Bow* no variant beats the bandit; on *Mirror* all non-degenerate variants are 1.9 to 4.0 points better than the bandit, as in the other experiments; on *Late switch in forest/smoke* no variant differs from random threats (73.4% to 76.4% against 74.6%).

#### 6.2.4 What limits the commander? Information, data and the gain (experiments 6 to 8)

Section 7.2 lists reasons for the negative result. After experiment 5 we tested three of them in experiments 6 to 8, each pre-registered before running (`preregistro-exp6.md`, `preregistro-exp8.md`; seeds disjoint from all earlier runs). The profiles are *Late to Bow*, *Mirror* and *Late switch in forest/smoke* (0.27 s). We added three references: a *rule informed of the habit* (it knows each profile's trigger and picks the type that exploits it), *always switch type* and *always Bow*. The informed rule is **not** a ceiling: it only chooses the type, and the bandit and *always Bow* beat it on *Late to Bow* (Table 6).

**Table 6.** Player win rate in experiment 6 (2000 matches per cell; the commander learns inside one 120 s match).

| Commander | Late to Bow | Mirror | Late switch (0.27 s) |
|---|---|---|---|
| Random | 75.6% | 69.8% | 73.0% |
| Bandit | 47.3% | 57.2% | 72.9% |
| LVQ, game (8 features) | 50.1% | 51.4% | 74.1% |
| LVQ + previous type + visibility at impact (12 features) | 53.4% | 53.3% | 74.7% |
| Table by context (24 cells) | 61.1% | 56.4% | 72.5% |
| Informed rule | 63.5% | 58.7% | 71.5% |
| Always switch type | 82.2% | 77.0% | 72.4% |
| Always Bow | 46.8% | 61.0% | 72.2% |

- **Reason 1, "the commander controls only the type": supported for the late-switch habit, with a caveat.** On that profile no type-only rule moved the win rate (differences from random threats −0.2 to −1.6 points, all intervals include zero), not even the informed one (−1.6 [−4.4; +1.2]). So whatever the network knows, picking the type cannot exploit that habit; this matches Section 4's design (the spawner fixes when and where). On the two type habits the informed rule lowered the player's wins by 12.1 and 11.1 points, but the pre-registered criterion for "10 points or more" (upper limit of the interval below −10) was not met (−9.2 and −8.1), and the informed rule is worse than the bandit on *Late to Bow* (+16.3 points). We do not read this as a bound on what a type-only commander can do.
- **Reason 4 (new): the situation vector lacks the previous type and the visibility at impact. Not supported in one match.** The extended LVQ was no better than the game's: +1.9 [−1.2; +5.0] on *Mirror* and +0.6 [−2.1; +3.4] on the late switch (Holm p = 0.458 and 0.638, "not confirmed"; the signs are against the extension).
- **Reason 2, "a two-feature habit needs more data": not supported by a better model in one match.** A table that has the right context (previous type × visibility at impact × type) was not better than the type-only bandit: −0.8 [−3.9; +2.2] on *Mirror* and −0.4 [−3.2; +2.4] on the late switch (Holm p = 1.0).

Experiment 7 gave the commander more data: 800 series of five matches per profile, with the commander **not** reset inside the series, on *Mirror* and on the late switch (seeds 80000–83999). The pre-registered tests (Holm over 4 and over 2) found two effects, both on *Mirror* and both for the extended LVQ: its win rate fell 7.0 points from match 1 to match 5 (−7.0 [−11.9; −2.1], Holm p = 0.020), and at match 5 it was 13.9 points below the bandit (−13.9 [−18.7; −9.0], Holm p < 0.001). The game's LVQ did not improve across matches (−1.1 [−6.0; +3.8], not confirmed), and nothing changed on the late switch (+2.2 [−2.2; +6.7] against the bandit).

**Table 7.** Experiment 7, *Mirror*: player win rate by match number in the series (800 series; commander carried over).

| Commander | Match 1 | Match 2 | Match 3 | Match 4 | Match 5 |
|---|---|---|---|---|---|
| Random | 69.5% | 69.9% | 70.4% | 70.4% | 67.6% |
| Bandit | 54.0% | 59.0% | 55.8% | 56.4% | 59.0% |
| LVQ, game | 49.1% | 48.9% | 44.3% | 45.4% | 48.0% |
| LVQ extended | 52.1% | 47.3% | 46.3% | 43.9% | 45.1% |
| Table by context | 55.6% | 46.0% | 41.8% | 41.9% | 42.4% |

Two readings that were **not** pre-registered. First, descriptively, the context table reaches 42% from match 3 on and is 16.6 points below the bandit at match 5 (−16.6 [−21.5; −11.8], not a test), so with several matches the information that was missing is useful, and the plain table still uses it better than the LVQ (+2.7 points for the extended LVQ, interval not reported as a test). Second, the informed rule (58.7% in one match, Table 6) is worse than the learned commanders in the series (42–48%): a rule that knows the trigger of the habit does not know how to exploit it best, which is why we do not call it a ceiling. The confirmed effect is therefore "more data and the right inputs let the LVQ learn a context habit", not "the LVQ beats a table": the table with the same inputs does at least as well.

**The gain is not the missing piece (experiment 8).** A grid of the initial gain α₀ ∈ {0.1, 0.3, 0.6, 1.0} by the decay constant d ∈ {10, 40, 160} (α_min = 0.03), on *Late to Bow* and *Mirror* (1500 matches per cell, seeds 90000–91499), was descriptive. The mean of the two profiles ranges from 49.8% (α₀ = 0.6, d = 160) to 57.6% (α₀ = 0.1, d = 10), against 51.9% for the game's cell and 50.7% for the bandit. The best cell is 2.1 points below the game's, short of the 3 points pre-registered for a confirmation stage, so stage 2 was not run. The interaction (residual of an additive model) is at most 1.5 points in absolute value, within the noise of 1500 matches. Large α₀ (0.6 and 1.0) are all within about 2 points of the game's value; a small one (0.1) is 3.9 to 5.7 points worse, as in Section 6.2.3. A different schedule does not give the LVQ a clear advantage over the bandit (best cell 0.9 points below it, not a test).

### 6.3 What the evaluation supports

1. A commander that learns from outcomes makes the game much harder for a player with a type-dependent habit: 17 to 22 points of win rate on the three strongest profiles, replicated with new seeds.
2. The effect is no larger than that of a table of error rates per type on habits tied to the type, where the table is better in every sample (4.6 to 7.9 points). On a habit tied to the context (*Mirror*) the LVQ is 2.7 to 5.4 points better than the table, depending on configuration and run, but that habit is partly visible to the table through the base rates of the contexts. On a habit that a per-type table cannot see, calibrated beforehand, the LVQ did not reduce the player's win rate (Section 6.2.2).
3. The LVQ does not hurt players without an exploitable habit within the precision of the experiment (±4 points), but we cannot claim equivalence.
4. With more data (five matches without reset) and a situation vector that includes the previous threat type and the visibility at impact, the LVQ does learn the *Mirror* habit (−7.0 points from match 1 to 5, −13.9 against the type-only bandit), but a table with the same inputs does at least as well, and on the late-switch habit no commander, no information set and no learning schedule moved the win rate (Section 6.2.4).
5. The LVQ is kept in the game for its visible, explainable behavior (the "lesson learned" shown to the player, Section 4.3) and for its link to the course material, not for a measured advantage over simpler rules.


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


## 8. Limitations

**No human players.** All evidence about difficulty and about the adversary comes from scripted bots. We do not know how people perceive the difficulty ramp, whether the commander's adaptation is noticeable or fun, or whether human mistakes follow habits like the ones we simulated. The article therefore makes no claim about player experience, learning, or engagement; it describes a design and measures the behavior of its networks. A study with players would need ethics approval and is future work.

**The simulated players are ours.** Nine player profiles were written by the authors, and the result for a profile depends on how it was written. Two profiles were designed after seeing data (*Mirror*, after the first run, and *Late switch in forest/smoke*, whose first version was too lethal, see below). The three controls have no exploitable habit by construction, so they test that the LVQ does no harm, not that it helps. The bots use fixed lead times and fixed error probabilities, which is a poor model of human timing variability.

**The commander only chooses the threat type.** The spawner fixes when threats appear and the pacing rules fix the context, so the LVQ can exploit only habits that vary with the type or with the situation at launch. This is a design choice that keeps the game fair, but it limits what any commander can do, and it is why habits unrelated to type are, by construction, not exploitable.

**The LVQ does not beat a lookup table, and we could not show when it should.** On habits tied to the threat type, a bandit that keeps one error counter per type is as good as or better than the LVQ (4.6 to 7.9 points in four samples). On the one context habit where the LVQ is ahead (*Mirror*), the context frequencies are unequal (about one third of threats in forest or smoke), so a per-type table captures part of the habit; the LVQ's advantage there is 2.7 to 5.4 points, varies across runs, and is not significant in the second pre-registered run after correction (Holm p = 0.072). A calibrated profile built so that a per-type table has no information (Section 6.2.2) showed no LVQ effect, with intervals that exclude differences above about 4 points. We tested two LVQ sizes (1 and 3 prototypes per class) and could not tell them apart (−1.6 and −1.2 points, not significant), and a post hoc sweep of the learning rate (Section 6.2.3) did not change the picture. The LVQ stays in the game for its visible, explainable behavior, not for a measured advantage.

**Pre-registration is informal.** The pre-registrations (`preregistro-exp1.md`, `preregistro-exp3.md`, `preregistro-exp4.md`, `preregistro-exp5.md`, `preregistro-exp6.md`, `preregistro-exp8.md`) are files committed to the project's git history before each run, with no external registry or independent timestamp, so a reader must trust the commit dates. The first experiment, the prototype sweep and the first version of the late-switch profile were exploratory, and the fifth experiment was decided after the first four. Across the four experiments and the prototype sweep we report about 80 tests with a p-value (20 in the first experiment, 12 in its context extension, 28 in the replication, 10 in the prototype sweep, 6 in the third experiment and 4 in the fourth; the fifth, a learning-rate sweep, was descriptive and added none), plus equivalence and descriptive intervals; correction (Holm) was applied inside each pre-registered family, not across experiments. The first pre-registration also set an equivalence margin (±4 points) that was too narrow for 1000 matches, so no control was declared equivalent in that run; later runs used 2000 and 3000 matches with a ±5 margin. The effect sizes of results that were selected after looking at data (for example 7.9 points for the small LVQ on *Mirror*) shrank on replication (5.4 and 3.8), as expected.

**The learning-rate study is bounded.** Experiment 5 changed one parameter at a time (seven variants, three profiles, 2000 matches per cell) and experiment 8 explored the interaction between the initial gain and the decay on a 4 × 3 grid (two profiles, 1500 matches per cell), with the floor fixed at 0.03. The two floor variants of experiment 5 are equivalent to the game's rule by construction, since no match reaches the floor (median 54 updates per match, maximum 76 in 300 matches), which we measured only after fixing the grid. Neither stage-2 confirmation (3 points or more) was run, because no variant or cell reached it (best: −0.8 and −2.1 points), so these studies support no claim that one rate is better than another. Other schedules (constant rate, per-prototype counts, other LVQ variants) were not tried.

**The "informed rule" is not a ceiling, and the series tests are simplified.** The rule that knows each profile's trigger only chooses the type; the bandit and *always Bow* beat it on *Late to Bow* and the learned commanders beat it on *Mirror* over five matches. It was kept as a reference, not as an upper bound. In experiment 7 the matches of a series are treated as independent samples at each position (800 series, five positions), although the commander is carried over inside a series; the tests compare match 5 with match 1 and not the full learning curve, and the bandit and the table have the same inputs as the LVQ only in the "extended" configuration. The new "extended" LVQ (12 features) and the context table are our own constructions, not standard components.

**Calibrating a profile is delicate.** The late-switch profile moves from 5% to 86% player wins between 0.22 s and 0.28 s of lead time (about 13 points per 0.01 s). The first version (0.22 s) left the player at 4–6% wins with every commander, so it could not measure anything; the second version (0.27 s) was chosen by looking only at random threats, before comparing commanders. Other habits could behave differently, and our negative result holds for this habit and this setting.

**Statistics.** Differences in win rate use unpaired two-proportion tests with Wald intervals, although all commanders play the same seeds; a paired analysis could have more power and was not pre-registered. Intervals for the capacity study come from a bootstrap over networks because the patterns tested in one network are not independent; the other studies use Wilson intervals on independent trials. Matches within a cell share seeds with other cells, but we treat cells as independent.

**The Hopfield analysis is small and specific.** The network has 100 binary neurons and three stored formations; the capacity study confirms the classical Hebbian limit (α ≈ 0.138) and is a check of the implementation, not a new result. The basin and forgetting curves describe this network, this damage model (a localized or uniform flip of *k* neurons) and these wear parameters, and the game's parameters were not tuned from them: we report that two of them (the wear limit and the *Error* hit) happen to fall near the knee of the curves. The wear study stops each run at 120 hits, so for sequences that alternate Errors and Perfects some runs never reached the limit and the number of Errors for the others is conditional on reaching it. The experiments run the game's own code, not an independent implementation, so an error in the game would also be in the measurements; the 133 unit tests cover the network and the rules but not the experiment scripts.

**Historical setting.** The Battle of Guararapes is the theme, not the subject of this article, and we make no historical claim beyond naming it. The game uses the names of three leaders of the Luso-Brazilian forces in the first battle (April 1648) — André Vidal de Negreiros, Henrique Dias and Antônio Filipe Camarão — and of the Dutch commander, Sigismund von Schkoppe, who was wounded in it. We took these from encyclopedic sources and one academic database (BRASILHIS, University of Salamanca), not from the chronicles or from specialist histories, which we have not read. The assignment of a weapon, a formation and an enemy type to each leader is a **game design simplification**, taken from the author's own content notes for the game (`docs/conteudo.md`: an irregular army with "old rifles, machetes, bows and arrows", against musketeers, grenadiers and cannon) and not from a source: narrative sources associate Camarão's troops with bows and arrows and Henrique Dias's with blades, but we found no rigorous source for the weapons, and none for firearms in Vidal de Negreiros's terço. Camarão died in 1648, after the first battle, so the game's setting excludes the second one (1649), although some texts list him there. The commander appears in the text mainly as the label of the LVQ network. [HIST: sources and gaps in `docs/artigo/fontes-historicas.md`.]

**One game, one configuration.** We report results for one game with one set of pacing and difficulty rules. We do not know how far the findings (for example, the base-rate effect that lets a per-type table capture a context habit) carry to other games or to other ramps.


## 9. Conclusion and future work

We presented *Guararapes · Hopfield*, a short browser game in which the player's troop is a Hopfield network: each soldier is a neuron, the battle formations are the stored memories, enemy hits are noise, and defeat is a spurious attractor or an erased memory. A second network, an LVQ commander, chooses the type of each threat from the situation and learns from the player's mistakes.

**What the evidence supports.**
- The mapping from network concepts to game mechanics (Section 3.2) can be measured on the network itself. Capacity reproduces the classical Hebbian limit (α ≈ 0.14). The game's wear limit sits at the knee of the forgetting curve, and the *Error* hit lies about four neurons inside the edge of the basin of attraction. About five unhealed Errors reach the limit, and enough Perfects postpone it (Sections 5 and 7.1). The game's parameters were fixed before this analysis, which explains them afterwards and did not derive them.
- An adaptive commander can make the game much harder for a player with a habit tied to the threat type (17 to 22 points of win rate), and the effect replicates with new seeds. But a lookup table with one error counter per type does at least as well, and significantly better on the simplest habit. On a context habit the LVQ gained 2.7 to 5.4 points over the table depending on configuration and run, and part of that habit is visible to the table through the unequal frequencies of the contexts. On a habit built so that a per-type table cannot see it, calibrated beforehand, the LVQ had no effect (Section 6).

**What it does not support.** We do not claim that the LVQ is a better adversary than simpler rules, that one prototype per class is better than three, that the game is fun or that players learn about neural networks from it. We have no human players, and the pre-registrations are informal (Section 8).

**Future work.**
1. *A study with players.* Measure perceived difficulty, whether the commander's adaptation is noticeable, and whether the on-screen explanations (energy, matrix **W**, the commander's "lesson") help people understand the network. This needs ethics approval and a protocol; it is the main missing piece.
2. *A stronger adversary test.* Experiments 6 to 8 already tested the commander's input, the amount of data and the gain schedule. What remains is to give the commander more levers (when or where a threat appears, not only its type), to try other learning rules (per-prototype rates, other LVQ variants), and to test again against the table, with a pre-registered design and habits that the table cannot see, over series of matches rather than single ones.
3. *More formations.* The capacity analysis suggests how many formations a 10×10 troop can hold (the game uses three); a game with more formations would make false memories more frequent and would test the capacity mechanic more directly.
4. *Open materials.* The game, the experiment scripts, the pre-registrations and the data are released under the MIT licence at [URL: a preencher quando o repositório for publicado], so the experiments can be repeated with `node tools/*.js` and no installation beyond Node.js.

---

## Declarations (manuscript copy)

**Ethics.** No human participants, human data or biological material were involved: all players in the experiments are scripted programs. Institutional ethics approval and informed consent therefore do not apply.

**Data and code availability.** The game, the experiment scripts, the pre-registrations and the data are available at [URL anonimizada do repositório, a preencher] under the MIT licence (Elsevier Option C: deposit in a repository and link at submission).

**Declaration of generative AI use.** See the title page.

## References

[A lista de referências ainda não foi montada neste arquivo: ver `referencias.md` (fichas verificadas) e preencher no estilo da revista (numerado ou autor–ano, conforme o guia).]
