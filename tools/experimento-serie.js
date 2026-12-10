// Experimento 7: o LVQ precisa de mais dados do que uma partida de 120 s? (docs/artigo/preregistro-exp6.md)
// Séries de M partidas seguidas contra o mesmo jogador (perfil); o comandante NÃO é reiniciado entre as partidas da série,
// de modo que a partida k começa com a experiência das k−1 anteriores. A regra de exploração é a do jogo em cada partida.
// Análise e decisões fixadas ANTES de rodar; nada aqui muda depois de ver os dados.
// Uso: node tools/experimento-serie.js [séries] [pasta] [primeira semente] [partidas por série]   (padrão 800, experimentos/serie, 80000, 5)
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
import { tabelaContexto, estende } from './lib/comandantes-contexto.js';

const SERIES = +process.argv[2] || 800, OUT = process.argv[3] || 'experimentos/serie', SEED0 = +process.argv[4] || 80000, M = +process.argv[5] || 5;
const ALL = { ...PERFIS, trocaLeve: trocaNaMataLeve(0.27) };
const BOTS = ['espelho', 'trocaLeve'];

const lvqCommander = seed => {
  const lvq = new LVQ({ classes: 3, dim: DIM, rng: makeRng(seed * 31 + 3), ...LVQ_CFG, perClass: 3 });
  return { choose: (x, spec, rng, explore) => chooseType(lvq, x, spec, rng, explore), learn: (x, type, grade) => lvq.train(x, type, grade) };
};
const lvqEstendido = seed => {
  const lvq = new LVQ({ classes: 3, dim: DIM + 4, rng: makeRng(seed * 31 + 3), ...LVQ_CFG, perClass: 3 });
  const ext = new WeakMap();
  return {
    choose: (x, spec, rng, explore) => { const y = estende(x, spec); ext.set(x, y); return chooseType(lvq, y, spec, rng, explore); },
    learn: (x, type, grade) => { const y = ext.get(x); if (y) lvq.train(y, type, grade); }
  };
};
// make(seedDaSerie) devolve as opções de createGame para UMA partida da série (o comandante é criado uma vez por série).
const CMDS = {
  sorteio: { label: 'Sorteio', series: () => () => ({ lvq: false }) },
  bandido: { label: 'Bandido', series: () => { const c = bandido(); return () => ({ commander: c }); } },
  lvq3: { label: 'LVQ do jogo', series: seed => { const c = lvqCommander(seed); return () => ({ commander: c }); } },
  lvqExt: { label: 'LVQ com tipo anterior e visibilidade no impacto', series: seed => { const c = lvqEstendido(seed); return () => ({ commander: c }); } },
  tabela: { label: 'Tabela por contexto', series: () => { const c = tabelaContexto(); return () => ({ commander: c }); } }
};

function play(bot, opts, seed) {
  const g = createGame({ seed, ...opts });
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
// cells[`${perfil}|${cmd}`][s][k] = vitória do jogador na partida k+1 da série s
const cells = {};
for (const b of BOTS) for (const c of Object.keys(CMDS)) {
  const rows = [];
  for (let s = 0; s < SERIES; s++) {
    const mk = CMDS[c].series(SEED0 + s * M), r = [];
    for (let k = 0; k < M; k++) r.push(play(b, mk(), SEED0 + s * M + k));
    rows.push(r);
  }
  cells[`${b}|${c}`] = rows; console.error(b.padEnd(10), c.padEnd(8), rows.map(r => r.filter(Boolean).length).reduce((a, v) => a + v, 0) + '/' + SERIES * M);
}
const wins = (b, c, k) => cells[`${b}|${c}`].filter(r => r[k]).length;
const D = (b, ca, ka, cb, kb) => diff(wins(b, ca, ka), wins(b, cb, kb), SERIES);

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'partidas.csv'), 'perfil,comandante,serie,partida,semente,vitoria\n' + Object.entries(cells).flatMap(([key, rows]) => { const [b, c] = key.split('|'); return rows.flatMap((r, s) => r.map((w, k) => [b, c, s, k + 1, SEED0 + s * M + k, +w].join(','))); }).join('\n') + '\n');

const L = ['# Experimento 7 — séries de partidas: o LVQ precisa de mais dados? (pré-registrado)', '', `${SERIES} séries de ${M} partidas por perfil e comandante; sementes ${SEED0}–${SEED0 + SERIES * M - 1}, as mesmas em todos os comandantes; o comandante não é reiniciado dentro da série. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.`];
for (const b of BOTS) {
  L.push('', `## ${ALL[b].label}: vitória do jogador por número da partida na série [IC 95% de Wilson]`, '', '| Comandante | ' + Array.from({ length: M }, (_, k) => `Partida ${k + 1}`).join(' | ') + ' |', '|---|' + Array.from({ length: M }, () => '---').join('|') + '|');
  for (const c of Object.keys(CMDS)) L.push(`| ${CMDS[c].label} | ` + Array.from({ length: M }, (_, k) => { const w = wins(b, c, k), ci = wilson(w, SERIES); return `${pc(w / SERIES)} [${pc(ci[0])}; ${pc(ci[1])}]`; }).join(' | ') + ' |');
}
// T1 (Holm sobre 4): mais experiência ajuda? Partida M − partida 1, para os dois LVQ nos dois perfis.
const T1 = [['espelho', 'lvq3'], ['trocaLeve', 'lvq3'], ['espelho', 'lvqExt'], ['trocaLeve', 'lvqExt']];
const t1 = T1.map(([b, c]) => D(b, c, M - 1, c, 0)), h1 = holm(t1.map(r => r.p));
L.push('', `## T1: mais experiência ajuda? Partida ${M} − partida 1 (Holm sobre 4, Δ < 0 = ajuda)`, '', '| Perfil | Comandante | Δ [IC 95%] | p | p (Holm) | Resultado |', '|---|---|---|---|---|---|');
T1.forEach(([b, c], i) => L.push(`| ${ALL[b].label} | ${CMDS[c].label} | ${fmt(t1[i])} | ${pv(t1[i].p)} | ${pv(h1[i])} | ${h1[i] < 0.05 ? (t1[i].d < 0 ? '**confirmada**' : '**inverso**') : 'não confirmada'} |`));
// T2 (Holm sobre 2): com a experiência acumulada, o LVQ estendido supera o bandido na última partida?
const T2 = ['espelho', 'trocaLeve'];
const t2 = T2.map(b => D(b, 'lvqExt', M - 1, 'bandido', M - 1)), h2 = holm(t2.map(r => r.p));
L.push('', `## T2: na partida ${M}, o LVQ estendido supera o bandido? (Holm sobre 2)`, '', '| Perfil | Δ [IC 95%] | p | p (Holm) | Resultado |', '|---|---|---|---|---|');
T2.forEach((b, i) => L.push(`| ${ALL[b].label} | ${fmt(t2[i])} | ${pv(t2[i].p)} | ${pv(h2[i])} | ${h2[i] < 0.05 ? (t2[i].d < 0 ? '**confirmada**' : '**inverso**') : 'não confirmada'} |`));
L.push('', `## Descritivo (sem inferência): partida ${M}`, '', '| Perfil | LVQ do jogo − bandido | LVQ estendido − bandido | Tabela − bandido | Bandido − sorteio |', '|---|---|---|---|---|');
for (const b of BOTS) L.push(`| ${ALL[b].label} | ${fmt(D(b, 'lvq3', M - 1, 'bandido', M - 1))} | ${fmt(D(b, 'lvqExt', M - 1, 'bandido', M - 1))} | ${fmt(D(b, 'tabela', M - 1, 'bandido', M - 1))} | ${fmt(D(b, 'bandido', M - 1, 'sorteio', M - 1))} |`);
fs.writeFileSync(path.join(OUT, 'resumo.md'), L.join('\n') + '\n');
console.log(L.join('\n'));
