# Rascunho da seção 9 (em inglês): conclusão e trabalho futuro

---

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

## Pontos a decidir ou conferir
- Decidido pelo autor em 10/12/2026: cortar Kohonen e ART do trabalho futuro (feito); publicar o repositório com licença MIT (o item 4 já diz isso, com a URL por preencher). **Falta**: criar o `LICENSE` (precisa do nome dos detentores do copyright, que depende da autoria), publicar o repositório e só então preencher a URL. Antes de publicar, conferir que o repositório não contém nada que não deva ficar público (ex.: o PDF do livro-texto, fora do repo; notas de estudo).
- A frase "enough Perfects postpone it" reflete a seção 5.4 (um Perfeito a cada 2 erros adia a derrota para 16–80 erros ou além de 120 impactos).
- A conclusão não repete a lista de contribuições da introdução; escrever a introdução (seção 1) depois para casar as duas.
