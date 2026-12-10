// Experimento exploratório: o LVQ aprende mais devagar que o bandido por ter protótipos demais (9 em 8 dimensões)?
// Varia perClass (protótipos por classe) do LVQ, mantendo todo o resto (taxas, exploração, vetor de situação).
// Referências: bandido sem contexto e o LVQ do jogo (perClass = 3). Sementes NOVAS (9000–), distintas das
// do experimento 1, porque esta análise é posterior aos resultados e exploratória.
// Uso: node tools/experimento-prototipos.js [partidas] [pasta de saída] [perfis separados por vírgula] [primeira semente]
import fs from 'node:fs';
import path from 'node:path';
import { createGame, } from '../src/game/battle.js';
import { DT } from '../src/game/bots.js';
import { DUR, LVQ_CFG } from '../src/config.js';
import { LVQ } from '../src/net/lvq.js';
import { DIM, chooseType } from '../src/game/commander.js';
import { makeRng } from '../src/engine/random.js';
import { PERFIS } from './lib/perfis-habito.js';
import { bandido } from './lib/comandantes.js';

const GAMES = +process.argv[2] || 1000, OUT = process.argv[3] || 'experimentos/prototipos';
const BOTS = (process.argv[4] || 'fracoArco,espelho').split(','), SEED0 = +process.argv[5] || 9000;
const PERCLASS = [1, 2, 3, 5, 9];
const WINDOWS = [[0, 20], [20, 40], [40, 60], [60, 80], [80, 100], [100, 120]];
const winOf = t => WINDOWS.findIndex(([a, b]) => t >= a && t < b);

const lvqCommander = (perClass, seed) => {
  const lvq = new LVQ({ classes: 3, dim: DIM, rng: makeRng(seed * 31 + perClass), ...LVQ_CFG, perClass });
  return { choose: (x, spec, rng, explore) => chooseType(lvq, x, spec, rng, explore), learn: (x, type, grade) => lvq.train(x, type, grade) };
};
const CMDS = {
  bandido: { label: 'Bandido', make: () => bandido() },
  ...Object.fromEntries(PERCLASS.map(p => [`lvq${p}`, { label: `LVQ, ${p} protótipo(s) por classe (${3 * p} no total)`, make: seed => lvqCommander(p, seed) }]))
};

function play(bot, cmd, seed) {
  const g = createGame({ seed, commander: CMDS[cmd].make(seed) });
  g.start();
  const act = PERFIS[bot].make(seed), win = WINDOWS.map(() => ({ n: 0, e: 0 }));
  for (let i = 0; i < (DUR + 20) / DT; i++) {
    if (g.state.mode === 'play') act(g);
    g.update(DT);
    for (const ev of g.state.events) if (ev.type === 'impact') { const w = win[Math.min(winOf(ev.t), WINDOWS.length - 1)]; w.n++; if (ev.grade === 'Erro') w.e++; }
    g.state.events.length = 0;
    if (g.state.mode === 'over' || g.state.mode === 'win') break;
  }
  return { win: g.state.mode === 'win', w: win };
}

const wilson = (k, n, z = 1.96) => { const p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [(c - h) / d, (c + h) / d]; };
const phi = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
const diff = (ka, kb, n) => { const pa = ka / n, pb = kb / n, d = pa - pb, se = Math.sqrt(pa * (1 - pa) / n + pb * (1 - pb) / n), pp = (ka + kb) / (2 * n), sep = Math.sqrt(pp * (1 - pp) * 2 / n); return { d, lo: d - 1.96 * se, hi: d + 1.96 * se, p: sep > 0 ? 2 * (1 - phi(Math.abs(d / sep))) : 1 }; };
const pc = x => (100 * x).toFixed(1).replace('.', ',') + '%';
const pp = x => (x >= 0 ? '+' : '−') + Math.abs(100 * x).toFixed(1).replace('.', ',') + ' p.p.';
const pv = p => p < 0.001 ? '< 0,001' : p.toFixed(3).replace('.', ',');

const cells = {};
for (const b of BOTS) for (const c of Object.keys(CMDS)) {
  const ms = []; for (let k = 0; k < GAMES; k++) ms.push(play(b, c, SEED0 + k));
  cells[`${b}|${c}`] = ms; console.error(b.padEnd(10), c.padEnd(8), ms.filter(m => m.win).length + '/' + GAMES);
}
const wins = (b, c) => cells[`${b}|${c}`].filter(m => m.win).length;
const errWin = (b, c, i) => { let n = 0, e = 0; for (const m of cells[`${b}|${c}`]) { n += m.w[i].n; e += m.w[i].e; } return n ? e / n : 0; };
const L = ['# Protótipos por classe do LVQ × aprendizado (exploratório)', '', `${GAMES} partidas por célula, sementes ${SEED0}–${SEED0 + GAMES - 1}, as mesmas em todas as células. Vitória do JOGADOR (menor é melhor para o comandante).`, ''];
for (const b of BOTS) {
  L.push(`## ${PERFIS[b].label}`, '', '| Comandante | Vitória [IC 95%] | Δ − bandido [IC 95%], p | ' + WINDOWS.slice(1).map(w => `erros ${w[0]}–${w[1]} s`).join(' | ') + ' |', '|---|---|---|' + WINDOWS.slice(1).map(() => '---').join('|') + '|');
  for (const c of Object.keys(CMDS)) {
    const k = wins(b, c), ci = wilson(k, GAMES), d = c === 'bandido' ? null : diff(k, wins(b, 'bandido'), GAMES);
    L.push(`| ${CMDS[c].label} | ${pc(k / GAMES)} [${pc(ci[0])}; ${pc(ci[1])}] | ${d ? `${pp(d.d)} [${pp(d.lo)}; ${pp(d.hi)}], p ${pv(d.p)}` : '—'} | ` + WINDOWS.slice(1).map((_, i) => pc(errWin(b, c, i + 1))).join(' | ') + ' |');
  }
  L.push('');
}
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'resumo.md'), L.join('\n') + '\n');
console.log(L.join('\n'));
