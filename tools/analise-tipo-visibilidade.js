// A visibilidade reduzida (mata/fumaça) está correlacionada com o tipo da ameaça nas regras de ritmo?
// Se estiver, uma tabela de erros por tipo (o "bandido") captura parte dos hábitos de contexto do experimento 1.
// Joga N partidas com o comandante sorteio e um jogador sem hábito (erra10); registra cada ameaça uma vez.
// Uso: node tools/analise-tipo-visibilidade.js [partidas] [primeira semente] [pasta de saída]
import fs from 'node:fs';
import { createGame } from '../src/game/battle.js';
import { DT } from '../src/game/bots.js';
import { DUR } from '../src/config.js';
import { PERFIS } from './lib/perfis-habito.js';
import { segmentAt } from '../src/game/route.js';

const N = +process.argv[2] || 500, S0 = +process.argv[3] || 1000, OUT = process.argv[4] || 'experimentos/tipo-visibilidade';
const NOME = ['Linha', 'Cunha', 'Arco'];   // índice do tipo = ordem de formação (2 = Arco)
const tab = [[0, 0], [0, 0], [0, 0]];   // [tipo][baixa visibilidade?]
for (let seed = S0; seed < S0 + N; seed++) {
  const g = createGame({ seed, lvq: false });
  g.start();
  const act = PERFIS.erra10.make(seed), seen = new Set();
  for (let i = 0; i < (DUR + 20) / DT; i++) {
    if (g.state.mode === 'play') act(g);
    for (const th of g.state.threats) if (!seen.has(th.t1)) {
      seen.add(th.t1);
      const low = segmentAt(th.t1).hidden || !!th.smoke;
      tab[th.type][low ? 1 : 0]++;
    }
    g.update(DT);
    g.state.events.length = 0;
    if (g.state.mode === 'over' || g.state.mode === 'win') break;
  }
}
const tot = tab.flat().reduce((a, b) => a + b, 0), rowN = tab.map(r => r[0] + r[1]), lowN = tab.reduce((a, r) => a + r[1], 0);
let chi = 0;
for (let t = 0; t < 3; t++) for (let v = 0; v < 2; v++) { const e = rowN[t] * (v ? lowN : tot - lowN) / tot; chi += (tab[t][v] - e) ** 2 / e; }
const L = [`# Tipo × visibilidade reduzida (${N} partidas, sementes ${S0}–${S0 + N - 1}, sorteio, jogador erra10)`, '',
  '| Tipo | Ameaças | Com visibilidade reduzida |', '|---|---|---|',
  ...tab.map((r, t) => `| ${NOME[t]} | ${rowN[t]} | ${(100 * r[1] / rowN[t]).toFixed(1)}% (${r[1]}) |`),
  `| Todas | ${tot} | ${(100 * lowN / tot).toFixed(1)}% |`, '',
  `Qui-quadrado (2 g.l.) = ${chi.toFixed(1)}; V de Cramér = ${Math.sqrt(chi / tot).toFixed(3)}. (Ameaças de uma mesma partida não são independentes; use como medida de tamanho, não como p.)`];
// Fração das ameaças que caem no hábito do espelho (Arco com visibilidade reduzida, Cunha em campo aberto), por tipo.
const weak = [0, tab[1][0] / rowN[1], tab[2][1] / rowN[2]];
L.push('', '### Parcela de ameaças que cai no hábito do perfil `espelho`, por tipo', '', '| Tipo | Parcela no hábito |', '|---|---|', ...[1, 2].map(t => `| ${NOME[t]} | ${(100 * weak[t]).toFixed(1)}% |`),
  '', 'Se as duas parcelas diferem, uma tabela por tipo já captura parte do hábito.');
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(`${OUT}/resumo.md`, L.join('\n') + '\n');
console.log(L.join('\n'));
