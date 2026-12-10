# Rascunho da seção 6 (em inglês): avaliação do adversário

Fontes: `experimentos/lvq/`, `experimentos/lvq-contexto/` (sementes 1000–1999, exploratório) e `experimentos/lvq-replicacao/` (sementes 5000–5999, pré-registrado em `preregistro-exp1.md`). Lista de números e origens no fim.

---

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

---

## Rastreio dos números (conferir antes de submeter)

| Número no texto | Origem |
|---|---|
| Tabela 1 (taxas de vitória, 7 perfis × 4 comandantes) | `experimentos/lvq-replicacao/resumo.md`, tabela "Taxa de vitória" |
| P1: −22,1, −20,0, −17,0, −9,2 p.p. (Holm < 0,001); primeira rodada −20,9, −21,9, −18,9, −7,0 | `lvq-replicacao/resumo.md` (P1); `lvq/resumo.md` e `lvq-contexto/resumo.md` (H1) |
| Erros por impacto +6,4, +5,2, +4,5, +2,0 p.p. | H1, colunas Δ erros |
| P2: −3,3 [−7,7; +1,1], p = 0,139; exploratório −5,3, p = 0,017 | `lvq-replicacao/resumo.md` (P2); `lvq-contexto/resumo.md` (H2) |
| Late to Bow: LVQ − bandido +5,9 [+1,5; +10,3], Holm 0,025; exploratório +6,6, p = 0,003; LVQ − fixo Arco +6,7, p = 0,003 | P3 e H2 |
| Cunha +3,6, arcoNaMata +2,4 (Holm 0,214 ambos) | P3 |
| LVQ − fixo Arco no espelho −7,2, p = 0,001 | H2 |
| Tabela 4 e 6.2.2 (calibração 71,7% a 0,27 s; F1 +0,9, F2 −1,6, Holm 0,407 e 0,324; G1 −2,7, Holm 0,072; G2 −1,2; controle) | `experimentos/lvq-leve/resumo.md`, `docs/artigo/preregistro-exp4.md` |
| Espelho LVQ pequeno − bandido −3,8 [−6,3; −1,3] no exp. 4 | calculado das taxas (50,5% e 54,3%, n = 3000), não pré-registrado |
| Tabela 3 e 6.2.1 (E1 −5,4 [−8,5; −2,3], Holm 0,002; E2 −0,6; E3 −1,7, Holm 0,048; E4 −1,6; fracoArco +4,6 e +5,5; controle) | `experimentos/lvq-pequeno/resumo.md` |
| Espelho LVQ do jogo − bandido −3,9 [−7,0; −0,8] | calculado aqui das taxas de vitória (55,9% e 52,0%, n = 2000), não pré-registrado |
| Tabela 5 e 6.2.3 (exp. 5 etapa 1; atualizações por partida: mediana 54, p95 66, máx. 76, n = 300) | `experimentos/lvq-taxa/resumo.md`, `preregistro-exp5.md`; `experimentos/lvq-taxa/atualizacoes.csv` (`tools/atualizacoes-lvq.js`, medido depois do pré-registro) |
| Tabela 6 e 6.2.4 (exp. 6: R1 −12,1 e −11,1; R2 +1,9 e +0,6, Holm 0,458 e 0,638; R3 −0,8 e −0,4, Holm 1,0) | `experimentos/contexto/resumo.md`, `preregistro-exp6.md` |
| Tabela 7 e 6.2.4 (exp. 7: T1 −7,0, Holm 0,020; T2 −13,9, Holm < 0,001; tabela − bandido −16,6 descritivo) | `experimentos/serie/resumo.md`, `preregistro-exp6.md` |
| 6.2.4 (exp. 8: grade 4 × 3, melhor célula 0.6/160 −2,1 p.p., resíduo ≤ 1,5; etapa 2 não rodada) | `experimentos/lvq-grade/resumo.md`, `preregistro-exp8.md`. O rótulo "Média dos 3 perfis" na tabela do resumo é erro de rótulo do script: são 2 perfis |
| Tabela 2 (protótipos por classe), erros 21–23% × 22–25% | `experimentos/prototipos/resumo.md` |
| Tipo × visibilidade: 33,6%, 34,4%, 33,8%; V de Cramér 0,008; parcela no hábito do espelho 65,6% (Cunha) × 33,8% (Arco) | `experimentos/tipo-visibilidade/resumo.md` |
| Bandido no espelho 55,6% × sorteio 69,3% (−13,7); arcoNaMata 81,1% × 92,7% (−11,6) | Tabela de vitória (diferenças calculadas aqui, sem teste) |
| Controles +1,2, −1,6, +4,1 (p = 0,033; Holm 0,100); primeira rodada +1,1 (p = 0,573) | P4; `lvq/resumo.md` |
| Curvas: 16,4% → 21,7–24,8% (LVQ) e 22,7–25,1% (bandido) em fracoArco; 21,1% × 18,4% no espelho | tabela "Curva de aprendizado", replicação |
| Ameaças escolhidas pelo comandante: Arco 60–68% × 63–77%; erro 28–32% × 30–37% (fracoArco, 20–120 s) | tabela "Só as ameaças escolhidas" |

## Pontos a decidir ou conferir
- Frase sobre a causa (correlação tipo × visibilidade nas regras de ritmo; 9 protótipos em 8 dimensões): hipóteses não testadas. Testar (por exemplo, tabela de frequência tipo × visibilidade nas partidas) ou manter como hipótese.
- Só está afirmado que o `espelho` foi desenhado depois da primeira rodada (consta no pré-registro). Quando `arcoNaMata` foi desenhado não está registrado; o texto não diz.
- Legenda da Fig. 1 ainda diz que os ICs não são desenhados; agora existem ICs por bootstrap sobre redes. Atualizar `figuras-artigo.mjs` e `legendas.md`.
- Testes de Wald não pareados: a simulação usa as mesmas sementes em todas as células; um teste pareado poderia ter mais poder. Não foi pré-registrado, então ficou fora.
- `trocaNaMata` ficou no piso (exp. 3); refeito calibrado no exp. 4 (0,27 s): F1 e F2 não confirmadas. Pergunta fechada: não achamos situação em que o vetor de situação ajude. Não repetir sem mudar o perfil ou o LVQ.
