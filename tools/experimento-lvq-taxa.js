// Experimento 5: sensibilidade do LVQ à taxa de aprendizado (docs/artigo/preregistro-exp5.md).
// Etapa 1: varredura descritiva de 7 variantes da taxa + o valor do jogo, contra sorteio e bandido, em 3 perfis.
// Etapa 2: confirmação, em sementes novas, da variante escolhida pela regra pré-registrada.
// Análise e decisões fixadas ANTES de rodar; nada aqui muda depois de ver os dados.
// Uso: node tools/experimento-lvq-taxa.js 1 [partidas] [pasta] [primeira semente]        (padrão 2000, experimentos/lvq-taxa, 50000)
//      node tools/experimento-lvq-taxa.js 2 [partidas] [pasta] [primeira semente] <variante>   (padrão 3000, experimentos/lvq-taxa2, 60000)
import fs from 'node:fs';
import path from 'node:path';
import { createGame } from '../src/game/battle.js';
import { DT } from '../src/game/bots.js';
import { DUR, LVQ_CFG } from '../src/config.js';
import { LVQ } from '../src/net/lvq.js';
import { DIM, chooseType } from '../src/game/commander.js';
import { makeRng } from '../src/engine/random.js';
import { PERFIS } from './lib/perfis-habito.js';
import { trocaNaMataLeve } from './lib/perfis-preregistro3.js';
import { bandido } from './lib/comandantes.js';

const STAGE = +process.argv[2] || 1;
const GAMES = +process.argv[3] || (STAGE === 1 ? 2000 : 3000);
const OUT = process.argv[4] || (STAGE === 1 ? 'experimentos/lvq-taxa' : 'experimentos/lvq-taxa2');
const SEED0 = +process.argv[5] || (STAGE === 1 ? 50000 : 60000);
const CHOSEN = process.argv[6];
const ALL = { ...PERFIS, trocaLeve: trocaNaMataLeve(0.27) };
const BOTS = ['fracoArco', 'espelho', 'trocaLeve'];

// Variantes da taxa α(n) = max(lrMin, lr0 / (1 + n / decay)); todas com 3 protótipos por classe (a rede do jogo).
const VARIANTS = {
  base:    { lr0: 0.3,  lrMin: 0.03, decay: 40,  label: 'jogo (0,3; 0,03; 40)' },
  kohonen: { lr0: 0.02, lrMin: 0.01, decay: 40,  label: 'Kohonen (0,02; 0,01; 40)' },
  lr0baixo:{ lr0: 0.1,  lrMin: 0.03, decay: 40,  label: 'lr0 0,1' },
  lr0alto: { lr0: 0.6,  lrMin: 0.03, decay: 40,  label: 'lr0 0,6' },
  minBaixo:{ lr0: 0.3,  lrMin: 0.01, decay: 40,  label: 'piso 0,01' },
  minAlto: { lr0: 0.3,  lrMin: 0.1,  decay: 40,  label: 'piso 0,1' },
  rapido:  { lr0: 0.3,  lrMin: 0.03, decay: 10,  label: 'decaimento 10' },
  lento:   { lr0: 0.3,  lrMin: 0.03, decay: 160, label: 'decaimento 160' }
};
const lvqCommander = (v, seed) => {
  const lvq = new LVQ({ classes: 3, dim: DIM, rng: makeRng(seed * 31 + 3), ...LVQ_CFG, perClass: 3, ...VARIANTS[v] });
  return { choose: (x, spec, rng, explore) => chooseType(lvq, x, spec, rng, explore), learn: (x, type, grade) => lvq.train(x, type, grade) };
};
const CMDS = { sorteio: { label: 'Sorteio', game: () => ({ lvq: false }) }, bandido: { label: 'Bandido', game: () => ({ commander: bandido() }) } };
const VARS = STAGE === 1 ? Object.keys(VARIANTS) : ['base', CHOSEN];
if (STAGE === 2 && !(CHOSEN in VARIANTS && CHOSEN !== 'base')) { console.error('Etapa 2 exige uma variante diferente de base: ' + Object.keys(VARIANTS).join(', ')); process.exit(1); }
for (const v of VARS) CMDS[v] = { label: 'LVQ ' + VARIANTS[v].label, game: seed => ({ commander: lvqCommander(v, seed) }) };

function play(bot, cmd, seed) {
  const g = createGame({ seed, ...CMDS[cmd].game(seed) });
  g.start();
  const act = ALL[bot].make(seed);
  for (let i = 0; i < (DUR + 20) / DT; i++) {
    if (g.state.mode === 'play') act(g);
    g.update(DT);
    g.state.events.length = 0;
    if (g.state.mode === 'over' || g.state.mode === 'win') break;
  }
  return g.state.mode === 'win';
}

// ---------- estatística ----------
const wilson = (k, n, z = 1.96) => { const p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [(c - h) / d, (c + h) / d]; };
const phi = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
const diff = (ka, kb, n) => { const pa = ka / n, pb = kb / n, d = pa - pb, se = Math.sqrt(pa * (1 - pa) / n + pb * (1 - pb) / n), pp = (ka + kb) / (2 * n), sep = Math.sqrt(pp * (1 - pp) * 2 / n); return { d, lo: d - 1.96 * se, hi: d + 1.96 * se, p: sep > 0 ? 2 * (1 - phi(Math.abs(d / sep))) : 1 }; };
const holm = ps => { const idx = ps.map((p, i) => [p, i]).sort((a, b) => a[0] - b[0]), out = Array(ps.length); let run = 0; idx.forEach(([p, i], r) => { run = Math.max(run, Math.min(1, p * (ps.length - r))); out[i] = run; }); return out; };
const pc = x => (100 * x).toFixed(1).replace('.', ',') + '%';
const pp = x => (x >= 0 ? '+' : '−') + Math.abs(100 * x).toFixed(1).replace('.', ',') + ' p.p.';
const pv = p => p < 0.001 ? '< 0,001' : p.toFixed(3).replace('.', ',');
const fmt = r => `${pp(r.d)} [${pp(r.lo)}; ${pp(r.hi)}]`;

// ---------- execução ----------
const cells = {};
for (const b of BOTS) for (const c of Object.keys(CMDS)) {
  const ms = []; for (let k = 0; k < GAMES; k++) ms.push(play(b, c, SEED0 + k));
  cells[`${b}|${c}`] = ms; console.error(b.padEnd(10), c.padEnd(9), ms.filter(Boolean).length + '/' + GAMES);
}
const wins = (b, c) => cells[`${b}|${c}`].filter(Boolean).length;
const D = (b, ca, cb) => diff(wins(b, ca), wins(b, cb), GAMES);

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'partidas.csv'), 'perfil,comandante,semente,vitoria\n' + Object.entries(cells).flatMap(([k, ms]) => { const [b, c] = k.split('|'); return ms.map((m, i) => [b, c, SEED0 + i, +m].join(',')); }).join('\n') + '\n');

const L = [`# Experimento 5, etapa ${STAGE} — taxa de aprendizado do LVQ (pré-registrado)`, '', `${GAMES} partidas por célula, sementes ${SEED0}–${SEED0 + GAMES - 1}, as mesmas em todas as células. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.`, '',
  '## Taxa de vitória do jogador [IC 95% de Wilson]', '', '| Comandante | ' + BOTS.map(b => ALL[b].label).join(' | ') + ' | Média dos 3 perfis |', '|---|' + BOTS.map(() => '---').join('|') + '|---|'];
const mean = c => BOTS.reduce((s, b) => s + wins(b, c) / GAMES, 0) / BOTS.length;
for (const c of Object.keys(CMDS)) L.push(`| ${CMDS[c].label} | ` + BOTS.map(b => { const k = wins(b, c), ci = wilson(k, GAMES); return `${pc(k / GAMES)} [${pc(ci[0])}; ${pc(ci[1])}]`; }).join(' | ') + ` | ${pc(mean(c))} |`);

if (STAGE === 1) {
  L.push('', '## Variante contra o valor do jogo e contra o bandido (descritivo; sem p-valor, sem inferência)', '', '| Variante | Δ vs jogo, ' + BOTS.map(b => ALL[b].label).join(' | Δ vs jogo, ') + ' | Média Δ vs jogo | Média Δ vs bandido |', '|---|' + BOTS.map(() => '---').join('|') + '|---|---|');
  for (const v of VARS.filter(x => x !== 'base')) {
    const dj = BOTS.map(b => D(b, v, 'base')), mj = dj.reduce((s, r) => s + r.d, 0) / BOTS.length;
    const mb = BOTS.reduce((s, b) => s + D(b, v, 'bandido').d, 0) / BOTS.length;
    L.push(`| ${VARIANTS[v].label} | ` + dj.map(fmt).join(' | ') + ` | ${pp(mj)} | ${pp(mb)} |`);
  }
  // Regra pré-registrada de escolha: menor média de vitória do jogador; só vale se a média for ≥ 3 p.p. menor que a do jogo.
  const ranked = VARS.filter(v => v !== 'base').sort((a, b) => mean(a) - mean(b)), best = ranked[0], gain = mean('base') - mean(best);
  L.push('', '## Regra de escolha para a etapa 2', '', `Melhor variante (menor média de vitória do jogador): **${best}** (${VARIANTS[best].label}), ${pp(-gain)} em relação ao jogo.`,
    gain >= 0.03 ? `Ganho ≥ 3 p.p.: **rodar a etapa 2 com \`${best}\`**.` : 'Ganho < 3 p.p.: **etapa 2 não é rodada**; o artigo diz que nenhuma variante testada mexeu na vitória do jogador em 3 p.p. ou mais.');
} else {
  const T = [['A1', 'fracoArco', CHOSEN, 'base'], ['A2', 'espelho', CHOSEN, 'base'], ['A3', 'trocaLeve', CHOSEN, 'base'], ['B1', 'fracoArco', CHOSEN, 'bandido'], ['B2', 'espelho', CHOSEN, 'bandido'], ['B3', 'trocaLeve', CHOSEN, 'bandido']];
  for (const [fam, ids] of [['A: variante − jogo (Holm sobre 3)', [0, 1, 2]], ['B: variante − bandido (Holm sobre 3)', [3, 4, 5]]]) {
    const rs = ids.map(i => D(T[i][1], T[i][2], T[i][3])), ph = holm(rs.map(r => r.p));
    L.push('', `## Família ${fam}`, '', '| Teste | Perfil | Δ [IC 95%] | p | p (Holm) | Resultado |', '|---|---|---|---|---|---|');
    ids.forEach((i, j) => L.push(`| ${T[i][0]} | ${ALL[T[i][1]].label} | ${fmt(rs[j])} | ${pv(rs[j].p)} | ${pv(ph[j])} | ${ph[j] < 0.05 ? (rs[j].d < 0 ? '**confirmada** (variante melhor)' : '**inverso** (variante pior)') : 'não confirmada'} |`));
  }
}
fs.writeFileSync(path.join(OUT, 'resumo.md'), L.join('\n') + '\n');
console.log(L.join('\n'));
