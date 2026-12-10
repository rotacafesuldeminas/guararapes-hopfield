// Experimento 6: o que limita o LVQ? (docs/artigo/preregistro-exp6.md)
// R1: o controle do TIPO basta para explorar o hábito? (oráculo contra sorteio)
// R2: a informação do vetor de situação limita o LVQ? (LVQ com o tipo anterior e a visibilidade no impacto contra o LVQ do jogo)
// R3: um modelo com a informação certa aprende o hábito em 120 s? (tabela por contexto contra o bandido)
// Análise e decisões fixadas ANTES de rodar; nada aqui muda depois de ver os dados.
// Uso: node tools/experimento-contexto.js [partidas] [pasta] [primeira semente]   (padrão 2000, experimentos/contexto, 70000)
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
import { bandido, fixoArco } from './lib/comandantes.js';
import { oraculo, tabelaContexto, trocaSempre, estende } from './lib/comandantes-contexto.js';

const GAMES = +process.argv[2] || 2000, OUT = process.argv[3] || 'experimentos/contexto', SEED0 = +process.argv[4] || 70000;
const ALL = { ...PERFIS, trocaLeve: trocaNaMataLeve(0.27) };
const BOTS = ['fracoArco', 'espelho', 'trocaLeve'];

const lvqCommander = seed => {
  const lvq = new LVQ({ classes: 3, dim: DIM, rng: makeRng(seed * 31 + 3), ...LVQ_CFG, perClass: 3 });
  return { choose: (x, spec, rng, explore) => chooseType(lvq, x, spec, rng, explore), learn: (x, type, grade) => lvq.train(x, type, grade) };
};
const lvqEstendido = seed => {
  const lvq = new LVQ({ classes: 3, dim: DIM + 4, rng: makeRng(seed * 31 + 3), ...LVQ_CFG, perClass: 3 });
  const ext = new WeakMap();   // o jogo devolve a mesma instância de x em learn()
  return {
    choose: (x, spec, rng, explore) => { const y = estende(x, spec); ext.set(x, y); return chooseType(lvq, y, spec, rng, explore); },
    learn: (x, type, grade) => { const y = ext.get(x); if (y) lvq.train(y, type, grade); }
  };
};
const CMDS = {
  sorteio: { label: 'Sorteio', game: () => ({ lvq: false }) },
  bandido: { label: 'Bandido', game: () => ({ commander: bandido() }) },
  lvq3: { label: 'LVQ do jogo', game: seed => ({ commander: lvqCommander(seed) }) },
  lvqExt: { label: 'LVQ com tipo anterior e visibilidade no impacto', game: seed => ({ commander: lvqEstendido(seed) }) },
  tabela: { label: 'Tabela por contexto', game: () => ({ commander: tabelaContexto() }) },
  oraculo: { label: 'Regra informada (conhece o hábito)', game: (seed, bot) => ({ commander: oraculo(bot) }) },
  trocaSempre: { label: 'Sempre trocar de tipo', game: () => ({ commander: trocaSempre() }) },
  fixoArco: { label: 'Sempre Arco', game: () => ({ commander: fixoArco() }) }
};

function play(bot, cmd, seed) {
  const g = createGame({ seed, ...CMDS[cmd].game(seed, bot) });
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

const L = ['# Experimento 6 — o que limita o LVQ? (pré-registrado)', '', `${GAMES} partidas por célula, sementes ${SEED0}–${SEED0 + GAMES - 1}, as mesmas em todas as células. Vitória do JOGADOR: menor é melhor para o comandante. Δ = primeiro − segundo.`, '',
  '## Taxa de vitória do jogador [IC 95% de Wilson]', '', '| Comandante | ' + BOTS.map(b => ALL[b].label).join(' | ') + ' |', '|---|' + BOTS.map(() => '---').join('|') + '|'];
for (const c of Object.keys(CMDS)) L.push(`| ${CMDS[c].label} | ` + BOTS.map(b => { const k = wins(b, c), ci = wilson(k, GAMES); return `${pc(k / GAMES)} [${pc(ci[0])}; ${pc(ci[1])}]`; }).join(' | ') + ' |');

// R1 (Holm sobre 3): oráculo − sorteio. "Suficiente" se o limite superior do IC ficar abaixo de −10 p.p.
const r1 = BOTS.map(b => D(b, 'oraculo', 'sorteio')), h1 = holm(r1.map(r => r.p));
L.push('', '## R1: a regra informada baixa a vitória do jogador em 10 p.p. só escolhendo o tipo? Regra informada − sorteio (Holm sobre 3)', '', '| Perfil | Δ [IC 95%] | p | p (Holm) | Baixou ≥ 10 p.p. (IC superior < −10 p.p. e Holm < 0,05)? |', '|---|---|---|---|---|');
BOTS.forEach((b, i) => L.push(`| ${ALL[b].label} | ${fmt(r1[i])} | ${pv(r1[i].p)} | ${pv(h1[i])} | ${h1[i] < 0.05 && r1[i].hi < -0.10 ? 'sim' : 'não'} |`));

// R2 (Holm sobre 2): LVQ estendido − LVQ do jogo; R3 (Holm sobre 2): tabela por contexto − bandido (perfis de contexto).
const CTX = ['espelho', 'trocaLeve'];
const r2 = CTX.map(b => D(b, 'lvqExt', 'lvq3')), h2 = holm(r2.map(r => r.p));
const r3 = CTX.map(b => D(b, 'tabela', 'bandido')), h3 = holm(r3.map(r => r.p));
const res = (r, h) => h < 0.05 ? (r.d < 0 ? '**confirmada**' : '**inverso**') : 'não confirmada';
L.push('', '## R2: a informação do vetor limita o LVQ? LVQ estendido − LVQ do jogo (Holm sobre 2)', '', '| Perfil | Δ [IC 95%] | p | p (Holm) | Resultado |', '|---|---|---|---|---|');
CTX.forEach((b, i) => L.push(`| ${ALL[b].label} | ${fmt(r2[i])} | ${pv(r2[i].p)} | ${pv(h2[i])} | ${res(r2[i], h2[i])} |`));
L.push('', '## R3: um modelo com a informação certa aprende o hábito em 120 s? Tabela por contexto − bandido (Holm sobre 2)', '', '| Perfil | Δ [IC 95%] | p | p (Holm) | Resultado |', '|---|---|---|---|---|');
CTX.forEach((b, i) => L.push(`| ${ALL[b].label} | ${fmt(r3[i])} | ${pv(r3[i].p)} | ${pv(h3[i])} | ${res(r3[i], h3[i])} |`));

L.push('', '## Descritivo (sem inferência): outras regras que só escolhem o tipo, contra o sorteio', '', '| Perfil | Sempre trocar − sorteio | Sempre Arco − sorteio | Bandido − sorteio | Regra informada − sorteio |', '|---|---|---|---|---|');
for (const b of BOTS) L.push(`| ${ALL[b].label} | ${fmt(D(b, 'trocaSempre', 'sorteio'))} | ${fmt(D(b, 'fixoArco', 'sorteio'))} | ${fmt(D(b, 'bandido', 'sorteio'))} | ${fmt(D(b, 'oraculo', 'sorteio'))} |`);
L.push('', '## Descritivo (sem inferência): regra informada contra os demais', '', '| Perfil | Regra informada − bandido | Regra informada − LVQ do jogo | Regra informada − LVQ estendido | Regra informada − tabela | LVQ estendido − bandido |', '|---|---|---|---|---|---|');
for (const b of BOTS) L.push(`| ${ALL[b].label} | ${fmt(D(b, 'oraculo', 'bandido'))} | ${fmt(D(b, 'oraculo', 'lvq3'))} | ${fmt(D(b, 'oraculo', 'lvqExt'))} | ${fmt(D(b, 'oraculo', 'tabela'))} | ${fmt(D(b, 'lvqExt', 'bandido'))} |`);
fs.writeFileSync(path.join(OUT, 'resumo.md'), L.join('\n') + '\n');
console.log(L.join('\n'));
