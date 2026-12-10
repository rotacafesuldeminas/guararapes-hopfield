# Legendas das figuras (rascunho, em inglês)

Gerar: `node tools/figuras-artigo.mjs en` (ou `pt`). SVG; converter para PDF/EPS conforme a revista pedir.

- **Fig. 1 — Capacity.** Fraction of stored patterns that are fixed points of the Hebbian network (N = 100) versus load α = P/N, for random patterns and for the three game formations plus random extras. Dashed line: classical limit α ≈ 0.138. Points pool several patterns per network, so no confidence interval is drawn (the patterns of one network are not independent).
- **Fig. 2 — Basin of attraction.** Probability that the network returns to the same formation (overlap ≥ 0.8, no order given) after the hit flips k neurons near the impact point, for increasing noise accumulated in W. Dashed line: the "Error" hit of the game (k = 38). 1500 trials per point (500 per formation).
- **Fig. 3 — Forgetting point.** Probability that an intact formation is still retrieved as noise accumulates in W. Dashed line: the game's forgetting limit (WEAR.zero = 0.062). 1500 trials per point.
- **Fig. 4 — Adversary comparison (preregistered replication).** Player win rate with 95% Wilson intervals, 1000 matches per cell, seeds 5000–5999. Lower is better for the commander. Below the dashed line: profiles with no habit the commander can exploit by choosing the threat type (controls).
- **Fig. 5 — Learning curve.** Errors per impact by time window, replication data. The shaded window is the opening, where every commander draws at random. In the mirror habit, the fixed-Bow commander is noisy because it hits the habit only by chance.
