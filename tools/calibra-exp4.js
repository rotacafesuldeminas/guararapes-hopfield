// Calibração do perfil do experimento 4, SÓ com o comandante sorteio (nenhuma comparação entre comandantes).
// Mede, para cada antecedência candidato, a vitória do jogador e a parcela de ameaças "no hábito" por tipo
// (visibilidade reduzida E formação pedida diferente do tipo): se as parcelas diferem, uma tabela por tipo já ganha informação.
// Uso: node tools/calibra-exp4.js [partidas] [primeira semente] [antecedências separados por vírgula]
import { createGame } from '../src/game/battle.js';
import { DT } from '../src/game/bots.js';
import { DUR } from '../src/config.js';
import { segmentAt } from '../src/game/route.js';
import { trocaNaMataLeve } from './lib/perfis-preregistro3.js';

const N = +process.argv[2] || 300, S0 = +process.argv[3] || 40000;
const LEADS = (process.argv[4] || '0.28,0.34,0.40,0.50,0.60').split(',').map(Number);
const NOME = ['Linha', 'Cunha', 'Arco'];
for (const lead of LEADS) {
  const prof = trocaNaMataLeve(lead);
  let wins = 0; const tot = [0, 0, 0], hab = [0, 0, 0];
  for (let seed = S0; seed < S0 + N; seed++) {
    const g = createGame({ seed, lvq: false });
    g.start();
    const act = prof.make(seed), seen = new Set();
    for (let i = 0; i < (DUR + 20) / DT; i++) {
      if (g.state.mode === 'play') act(g);
      for (const th of g.state.threats) if (!seen.has(th.t1)) {
        seen.add(th.t1); tot[th.type]++;
        if ((segmentAt(th.t1).hidden || !!th.smoke) && g.state.target !== th.type) hab[th.type]++;
      }
      g.update(DT);
      g.state.events.length = 0;
      if (g.state.mode === 'over' || g.state.mode === 'win') break;
    }
    wins += g.state.mode === 'win';
  }
  const sh = hab.map((h, t) => 100 * h / tot[t]);
  console.log(`antecedência ${lead} s: vitória do jogador ${(100 * wins / N).toFixed(1)}% (${wins}/${N}); parcela no hábito: ` + NOME.map((n, t) => `${n} ${sh[t].toFixed(1)}%`).join(', ') + `; amplitude ${(Math.max(...sh) - Math.min(...sh)).toFixed(1)} p.p.`);
}
