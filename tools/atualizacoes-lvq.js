// Mede quantas atualizações o LVQ do jogo faz por partida (apoio à seção 6.2.3 do artigo).
// Posterior ao pré-registro do experimento 5: mede o regime em que a taxa α(n) opera.
// Uso: node tools/atualizacoes-lvq.js [partidas por perfil] [pasta] [primeira semente]   (padrão 100, experimentos/lvq-taxa, 50000)
import fs from 'node:fs';
import path from 'node:path';
import { createGame } from '../src/game/battle.js';
import { DT } from '../src/game/bots.js';
import { DUR } from '../src/config.js';
import { PERFIS } from './lib/perfis-habito.js';
import { trocaNaMataLeve } from './lib/perfis-preregistro3.js';

const GAMES = +process.argv[2] || 100, OUT = process.argv[3] || 'experimentos/lvq-taxa', SEED0 = +process.argv[4] || 50000;
const ALL = { ...PERFIS, trocaLeve: trocaNaMataLeve(0.27) };
const rows = ['perfil,semente,vitoria,atualizacoes'];
const byBot = {};
for (const b of ['fracoArco', 'espelho', 'trocaLeve']) {
  byBot[b] = [];
  for (let s = SEED0; s < SEED0 + GAMES; s++) {
    const g = createGame({ seed: s, lvq: true }); g.start();
    const act = ALL[b].make(s);
    for (let i = 0; i < (DUR + 20) / DT; i++) {
      if (g.state.mode === 'play') act(g);
      g.update(DT); g.state.events.length = 0;
      if (g.state.mode === 'over' || g.state.mode === 'win') break;
    }
    rows.push([b, s, +(g.state.mode === 'win'), g.lvq.updates].join(','));
    byBot[b].push(g.lvq.updates);
  }
}
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'atualizacoes.csv'), rows.join('\n') + '\n');
const q = (a, p) => { const x = [...a].sort((m, n) => m - n); return x[Math.min(x.length - 1, Math.floor(p * x.length))]; };
for (const [b, a] of Object.entries(byBot)) console.log(b.padEnd(10), 'min', Math.min(...a), 'mediana', q(a, 0.5), 'p95', q(a, 0.95), 'max', Math.max(...a));
const all = Object.values(byBot).flat();
console.log('todos     ', 'min', Math.min(...all), 'mediana', q(all, 0.5), 'p95', q(all, 0.95), 'max', Math.max(...all), '| n =', all.length);
