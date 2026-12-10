// Experimento 4: perfil menos letal (docs/artigo/preregistro-exp4.md).
// LVQ pequeno (1 protótipo por classe) e LVQ do jogo (3 por classe) contra o bandido e o sorteio.
// Análise e decisões fixadas ANTES de rodar; nada aqui muda depois de ver os dados.
// Uso: node tools/experimento-lvq-pequeno.js [partidas] [pasta de saída] [primeira semente]   (padrão 3000, experimentos/lvq-leve, 30000)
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

const GAMES = +process.argv[2] || 3000, OUT = process.argv[3] || 'experimentos/lvq-leve', SEED0 = +process.argv[4] || 30000;
const LEAD = 0.27;   // antecedência escolhida na calibração (tools/calibra-exp4.js, só sorteio)
const ALL = { ...PERFIS, trocaLeve: trocaNaMataLeve(LEAD) };
const BOTS = ['trocaLeve', 'espelho', 'erra10'];
const WINDOWS = [[0, 20], [20, 40], [40, 60], [60, 80], [80, 100], [100, 120]];
const winOf = t => WINDOWS.findIndex(([a, b]) => t >= a && t < b);

const lvqCommander = (perClass, seed) => {
  const lvq = new LVQ({ classes: 3, dim: DIM, rng: makeRng(seed * 31 + perClass), ...LVQ_CFG, perClass });
  return { choose: (x, spec, rng, explore) => chooseType(lvq, x, spec, rng, explore), learn: (x, type, grade) => lvq.train(x, type, grade) };
};
const CMDS = {
  sorteio: { label: 'Sorteio', game: () => ({ lvq: false }) },
  bandido: { label: 'Bandido', game: () => ({ commander: bandido() }) },
  lvq1: { label: 'LVQ pequeno (1 por classe)', game: seed => ({ commander: lvqCommander(1, seed) }) },
  lvq3: { label: 'LVQ do jogo (3 por classe)', game: seed => ({ commander: lvqCommander(3, seed) }) }
};

function play(bot, cmd, seed) {
  const g = createGame({ seed, ...CMDS[cmd].game(seed) });
  g.start();
  const act = ALL[bot].make(seed), win = WINDOWS.map(() => ({ n: 0, e: 0 }));
  for (let i = 0; i < (DUR + 20) / DT; i++) {
    if (g.state.mode === 'play') act(g);
    g.update(DT);
    for (const ev of g.state.events) if (ev.type === 'impact') { const w = win[Math.min(winOf(ev.t), WINDOWS.length - 1)]; w.n++; if (ev.grade === 'Erro') w.e++; }
    g.state.events.length = 0;
    if (g.state.mode === 'over' || g.state.mode === 'win') break;
  }
  return { win: g.state.mode === 'win', w: win };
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
  cells[`${b}|${c}`] = ms; console.error(b.padEnd(12), c.padEnd(8), ms.filter(m => m.win).length + '/' + GAMES);
}
const wins = (b, c) => cells[`${b}|${c}`].filter(m => m.win).length;
const errWin = (b, c, i) => { let n = 0, e = 0; for (const m of cells[`${b}|${c}`]) { n += m.w[i].n; e += m.w[i].e; } return n ? e / n : 0; };
const D = (b, ca, cb) => diff(wins(b, ca), wins(b, cb), GAMES);

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'partidas.csv'), 'perfil,comandante,semente,vitoria\n' + Object.entries(cells).flatMap(([k, ms]) => { const [b, c] = k.split('|'); return ms.map((m, i) => [b, c, SEED0 + i, +m.win].join(',')); }).join('\n') + '\n');

const L = ['# Experimento 4 — perfil menos letal (pré-registrado)', '', `${GAMES} partidas por célula, sementes ${SEED0}–${SEED0 + GAMES - 1}, as mesmas em todas as células. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.`, '',
  '## Taxa de vitória [IC 95% de Wilson]', '', '| Perfil | ' + Object.values(CMDS).map(c => c.label).join(' | ') + ' |', '|---|' + Object.keys(CMDS).map(() => '---').join('|') + '|'];
for (const b of BOTS) L.push(`| ${ALL[b].label} | ` + Object.keys(CMDS).map(c => { const k = wins(b, c), ci = wilson(k, GAMES); return `${pc(k / GAMES)} [${pc(ci[0])}; ${pc(ci[1])}]`; }).join(' | ') + ' |');

// Verificação de validade do perfil novo (pré-registrada): vitória sob sorteio entre 55% e 85%; bandido não derruba o perfil em mais de 5 p.p.
const vs = wins('trocaLeve', 'sorteio') / GAMES, bs = D('trocaLeve', 'bandido', 'sorteio');
L.push('', '## Verificação de validade do perfil novo', '', `Vitória do jogador sob sorteio: ${pc(vs)} (faixa exigida: 55% a 85%) → ${vs >= 0.55 && vs <= 0.85 ? 'válido' : '**INVÁLIDO: resultado não informativo**'}.`,
  `Bandido − sorteio: ${fmt(bs)} (a premissa é que uma tabela por tipo não enxerga o hábito; falha se o IC ficar abaixo de −5 p.p.) → ${bs.hi < -0.05 ? '**premissa falhou**' : 'premissa mantida'}.`);

// Família primária (Holm sobre 2 testes).
const PRIM = [['trocaLeve', 'lvq1', 'bandido', 'F1'], ['trocaLeve', 'lvq3', 'bandido', 'F2']];
const pr = PRIM.map(([b, a, c]) => D(b, a, c)), pa = holm(pr.map(r => r.p));
L.push('', '## Família primária (Holm sobre 2 testes, bilateral, α = 0,05)', '', '| Teste | Perfil | Contraste (vitória do jogador) | Δ [IC 95%] | p | p (Holm) | Resultado |', '|---|---|---|---|---|---|---|');
PRIM.forEach(([b, a, c, id], i) => L.push(`| ${id} | ${ALL[b].label} | ${CMDS[a].label} − ${CMDS[c].label} | ${fmt(pr[i])} | ${pv(pr[i].p)} | ${pv(pa[i])} | ${pa[i] < 0.05 ? (pr[i].d < 0 ? '**confirmada** (LVQ melhor)' : '**inverso** (LVQ pior)') : 'não confirmada'} |`));

// Secundária: espelho (Holm sobre 2).
const SEC = [['espelho', 'lvq3', 'bandido', 'G1'], ['espelho', 'lvq1', 'lvq3', 'G2']];
const sr = SEC.map(([b, a, c]) => D(b, a, c)), sa = holm(sr.map(r => r.p));
L.push('', '## Família secundária: `espelho` (Holm sobre 2 testes)', '', '| Teste | Contraste | Δ [IC 95%] | p | p (Holm) |', '|---|---|---|---|---|');
SEC.forEach(([b, a, c, id], i) => L.push(`| ${id} | ${CMDS[a].label} − ${CMDS[c].label} | ${fmt(sr[i])} | ${pv(sr[i].p)} | ${pv(sa[i])} |`));

// Efeito sobre o sorteio (descritivo) e controle (equivalência ±5 p.p.).
L.push('', '## Efeito sobre o sorteio (descritivo)', '', '| Perfil | LVQ pequeno − sorteio | LVQ do jogo − sorteio | Bandido − sorteio |', '|---|---|---|---|');
for (const b of ['trocaLeve', 'espelho']) L.push(`| ${ALL[b].label} | ${fmt(D(b, 'lvq1', 'sorteio'))} | ${fmt(D(b, 'lvq3', 'sorteio'))} | ${fmt(D(b, 'bandido', 'sorteio'))} |`);
L.push('', '## Controle (erra10): equivalência a ±5 p.p. em relação ao sorteio', '', '| Contraste | Δ [IC 95%] | Equivalente? |', '|---|---|---|');
for (const c of ['lvq1', 'lvq3', 'bandido']) { const r = D('erra10', c, 'sorteio'); L.push(`| ${CMDS[c].label} − Sorteio | ${fmt(r)} | ${r.lo > -0.05 && r.hi < 0.05 ? 'sim' : 'não'} |`); }

L.push('', '## Curva de aprendizado: erros por impacto (descritivo)', '', '| Perfil | Comandante | ' + WINDOWS.slice(1).map(w => `${w[0]}–${w[1]} s`).join(' | ') + ' |', '|---|---|' + WINDOWS.slice(1).map(() => '---').join('|') + '|');
for (const b of BOTS) for (const c of Object.keys(CMDS)) L.push(`| ${ALL[b].label} | ${CMDS[c].label} | ` + WINDOWS.slice(1).map((_, i) => pc(errWin(b, c, i + 1))).join(' | ') + ' |');
fs.writeFileSync(path.join(OUT, 'resumo.md'), L.join('\n') + '\n');
console.log(L.join('\n'));
