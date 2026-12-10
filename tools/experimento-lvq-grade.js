// Experimento 8: interação entre ganho inicial e decaimento da taxa do LVQ (docs/artigo/preregistro-exp8.md).
// Etapa 1: grade 4 (lr0) × 3 (decaimento), piso fixo em 0,03, contra sorteio e bandido, em 2 perfis; descritiva.
// Etapa 2: confirmação, em sementes novas, da célula escolhida pela regra pré-registrada.
// Análise e decisões fixadas ANTES de rodar; nada aqui muda depois de ver os dados.
// Uso: node tools/experimento-lvq-grade.js 1 [partidas] [pasta] [primeira semente]        (padrão 1500, experimentos/lvq-grade, 90000)
//      node tools/experimento-lvq-grade.js 2 [partidas] [pasta] [primeira semente] <célula>   (padrão 3000, experimentos/lvq-grade2, 92000; célula = lr0_decaimento, ex. 0.6_10)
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
const GAMES = +process.argv[3] || (STAGE === 1 ? 1500 : 3000);
const OUT = process.argv[4] || (STAGE === 1 ? 'experimentos/lvq-grade' : 'experimentos/lvq-grade2');
const SEED0 = +process.argv[5] || (STAGE === 1 ? 90000 : 92000);
const CHOSEN = process.argv[6];
const ALL = { ...PERFIS, trocaLeve: trocaNaMataLeve(0.27) };
const BOTS = ['fracoArco', 'espelho'];

// Grade: α(n) = max(0,03, lr0/(1 + n/d)); todas com 3 protótipos por classe (a rede do jogo).
const LR0 = [0.1, 0.3, 0.6, 1.0], DEC = [10, 40, 160];
const VARIANTS = {};
for (const lr0 of LR0) for (const decay of DEC) VARIANTS[`${lr0}_${decay}`] = { lr0, lrMin: 0.03, decay, label: `lr0 ${lr0}, decaimento ${decay}` };
const BASE = '0.3_40';
const lvqCommander = (v, seed) => {
  const lvq = new LVQ({ classes: 3, dim: DIM, rng: makeRng(seed * 31 + 3), ...LVQ_CFG, perClass: 3, ...VARIANTS[v] });
  return { choose: (x, spec, rng, explore) => chooseType(lvq, x, spec, rng, explore), learn: (x, type, grade) => lvq.train(x, type, grade) };
};
const CMDS = { sorteio: { label: 'Sorteio', game: () => ({ lvq: false }) }, bandido: { label: 'Bandido', game: () => ({ commander: bandido() }) } };
const VARS = STAGE === 1 ? Object.keys(VARIANTS) : [BASE, CHOSEN];
if (STAGE === 2 && !(CHOSEN in VARIANTS && CHOSEN !== BASE)) { console.error('Etapa 2 exige uma célula diferente de ' + BASE + ': ' + Object.keys(VARIANTS).join(', ')); process.exit(1); }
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

const L = [`# Experimento 8, etapa ${STAGE} — interação entre ganho inicial e decaimento (pré-registrado)`, '', `${GAMES} partidas por célula, sementes ${SEED0}–${SEED0 + GAMES - 1}, as mesmas em todas as células. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.`, '',
  '## Taxa de vitória do jogador [IC 95% de Wilson]', '', '| Comandante | ' + BOTS.map(b => ALL[b].label).join(' | ') + ' | Média dos 3 perfis |', '|---|' + BOTS.map(() => '---').join('|') + '|---|'];
const mean = c => BOTS.reduce((s, b) => s + wins(b, c) / GAMES, 0) / BOTS.length;
for (const c of Object.keys(CMDS)) L.push(`| ${CMDS[c].label} | ` + BOTS.map(b => { const k = wins(b, c), ci = wilson(k, GAMES); return `${pc(k / GAMES)} [${pc(ci[0])}; ${pc(ci[1])}]`; }).join(' | ') + ` | ${pc(mean(c))} |`);

if (STAGE === 1) {
  // Tabela em grade: média dos 2 perfis da vitória do jogador; e resíduo do modelo aditivo (interação).
  const M2 = {}; for (const lr0 of LR0) for (const d of DEC) M2[`${lr0}_${d}`] = mean(`${lr0}_${d}`);
  const rowM = lr0 => DEC.reduce((a, d) => a + M2[`${lr0}_${d}`], 0) / DEC.length, colM = d => LR0.reduce((a, l) => a + M2[`${l}_${d}`], 0) / LR0.length;
  const grand = Object.values(M2).reduce((a, v) => a + v, 0) / Object.keys(M2).length;
  L.push('', '## Grade: média dos 2 perfis da vitória do jogador (descritivo)', '', '| lr0 \\ decaimento | ' + DEC.join(' | ') + ' |', '|---|' + DEC.map(() => '---').join('|') + '|');
  for (const lr0 of LR0) L.push(`| ${lr0} | ` + DEC.map(d => pc(M2[`${lr0}_${d}`])).join(' | ') + ' |');
  L.push('', '## Interação: resíduo do modelo aditivo (célula − linha − coluna + média geral; descritivo)', '', '| lr0 \\ decaimento | ' + DEC.join(' | ') + ' |', '|---|' + DEC.map(() => '---').join('|') + '|');
  for (const lr0 of LR0) L.push(`| ${lr0} | ` + DEC.map(d => pp(M2[`${lr0}_${d}`] - rowM(lr0) - colM(d) + grand)).join(' | ') + ' |');
  L.push('', '## Cada célula contra o valor do jogo e contra o bandido (descritivo; sem p-valor, sem inferência)', '', '| Célula | Δ vs jogo, ' + BOTS.map(b => ALL[b].label).join(' | Δ vs jogo, ') + ' | Média Δ vs jogo | Média Δ vs bandido |', '|---|' + BOTS.map(() => '---').join('|') + '|---|---|');
  for (const v of VARS.filter(x => x !== BASE)) {
    const dj = BOTS.map(b => D(b, v, BASE)), mj = dj.reduce((s, r) => s + r.d, 0) / BOTS.length;
    const mb = BOTS.reduce((s, b) => s + D(b, v, 'bandido').d, 0) / BOTS.length;
    L.push(`| ${VARIANTS[v].label} | ` + dj.map(fmt).join(' | ') + ` | ${pp(mj)} | ${pp(mb)} |`);
  }
  // Regra pré-registrada de escolha: menor média de vitória do jogador; só vale se a média for ≥ 3 p.p. menor que a do jogo.
  const ranked = VARS.filter(v => v !== BASE).sort((a, b) => mean(a) - mean(b)), best = ranked[0], gain = mean(BASE) - mean(best);
  L.push('', '## Regra de escolha para a etapa 2', '', `Melhor célula (menor média de vitória do jogador): **${best}** (${VARIANTS[best].label}), ${pp(-gain)} em relação ao jogo.`,
    gain >= 0.03 ? `Ganho ≥ 3 p.p.: **rodar a etapa 2 com \`${best}\`**.` : 'Ganho < 3 p.p.: **etapa 2 não é rodada**; o artigo diz que nenhuma célula da grade mexeu na vitória do jogador em 3 p.p. ou mais.');
} else {
  const T = [['A1', 'fracoArco', CHOSEN, BASE], ['A2', 'espelho', CHOSEN, BASE], ['B1', 'fracoArco', CHOSEN, 'bandido'], ['B2', 'espelho', CHOSEN, 'bandido']];
  for (const [fam, ids] of [['A: célula − jogo (Holm sobre 2)', [0, 1]], ['B: célula − bandido (Holm sobre 2)', [2, 3]]]) {
    const rs = ids.map(i => D(T[i][1], T[i][2], T[i][3])), ph = holm(rs.map(r => r.p));
    L.push('', `## Família ${fam}`, '', '| Teste | Perfil | Δ [IC 95%] | p | p (Holm) | Resultado |', '|---|---|---|---|---|---|');
    ids.forEach((i, j) => L.push(`| ${T[i][0]} | ${ALL[T[i][1]].label} | ${fmt(rs[j])} | ${pv(rs[j].p)} | ${pv(ph[j])} | ${ph[j] < 0.05 ? (rs[j].d < 0 ? '**confirmada** (variante melhor)' : '**inverso** (célula pior)') : 'não confirmada'} |`));
  }
}
fs.writeFileSync(path.join(OUT, 'resumo.md'), L.join('\n') + '\n');
console.log(L.join('\n'));
