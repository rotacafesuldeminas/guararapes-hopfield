// Experimento 1: o comandante LVQ (Schkoppe) descobre o hábito de um jogador?
//
// Desenho: 5 perfis de jogador × 4 comandantes × N sementes (as mesmas em todas as células).
//   Perfis (tools/lib/perfis-habito.js): 4 com hábito (tipo Arco, tipo Cunha, visibilidade, pânico) + 1 controle.
//   Comandantes (tools/lib/comandantes.js): sorteio (sem LVQ), fixo Arco, bandido sem contexto, LVQ.
// H1: o LVQ reduz a vitória dos perfis com hábito e não muda a do controle.
// H2: o LVQ supera o bandido sem contexto onde o hábito depende do contexto (mata, pânico).
// Família primária de testes: LVQ − sorteio nos 5 perfis (correção de Holm).
//
// Uso: node tools/experimento-lvq.js [partidas por célula] [pasta de saída] [perfis|todos] [primeira semente]   (padrão 1000, experimentos/lvq, todos, 1000)

import fs from 'node:fs';
import path from 'node:path';
import { createGame } from '../src/game/battle.js';
import { DT } from '../src/game/bots.js';
import { DUR } from '../src/config.js';
import { PERFIS } from './lib/perfis-habito.js';
import { COMANDANTES } from './lib/comandantes.js';

const GAMES = +process.argv[2] || 1000;
const OUT = process.argv[3] || 'experimentos/lvq';
const SEED0 = +process.argv[5] || 1000;   // 4º argumento (opcional): primeira semente
// 3º argumento (opcional): perfis separados por vírgula (ou 'todos').
const BOTS = process.argv[4] && process.argv[4] !== 'todos' ? process.argv[4].split(',') : Object.keys(PERFIS), CMDS = Object.keys(COMANDANTES);
const WINDOWS = [[0, 20], [20, 40], [40, 60], [60, 80], [80, 100], [100, 120]];
const winOf = t => WINDOWS.findIndex(([a, b]) => t >= a && t < b);

// Uma partida completa; acumula contagens por janela de tempo (impactos, erros) e por quem escolheu.
function play(bot, cmd, seed) {
  const g = createGame({ seed, ...COMANDANTES[cmd].game() });
  g.start();
  const act = PERFIS[bot].make(seed);
  const win = WINDOWS.map(() => ({ n: 0, e: 0, ns: 0, es: 0, arco: 0 }));   // ns/es: escolhidos pelo comandante
  for (let i = 0; i < (DUR + 20) / DT; i++) {
    if (g.state.mode === 'play') act(g);
    g.update(DT);
    for (const ev of g.state.events) if (ev.type === 'impact') {
      const w = win[Math.min(winOf(ev.t), WINDOWS.length - 1)];
      w.n++; if (ev.grade === 'Erro') w.e++;
      if (ev.by === 'Schkoppe') { w.ns++; if (ev.grade === 'Erro') w.es++; if (ev.enemy === 2) w.arco++; }
    }
    g.state.events.length = 0;
    if (g.state.mode === 'over' || g.state.mode === 'win') break;
  }
  const s = g.state;
  return { win: s.mode === 'win', t: s.t, loss: s.loss || '', win_: win };
}

// ---------- estatística ----------
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
function wilson(k, n, z = 1.96) {
  const p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
  return [(c - h) / d, (c + h) / d];
}
function phi(z) {   // Φ(z), Abramowitz–Stegun
  const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}
const pTwo = z => 2 * (1 - phi(Math.abs(z)));
// Diferença de proporções independentes (a − b): estimativa, IC95% e p (z com variância combinada).
function diffProp(ka, na, kb, nb) {
  const pa = ka / na, pb = kb / nb, d = pa - pb, se = Math.sqrt(pa * (1 - pa) / na + pb * (1 - pb) / nb);
  const pp = (ka + kb) / (na + nb), sep = Math.sqrt(pp * (1 - pp) * (1 / na + 1 / nb));
  return { d, lo: d - 1.96 * se, hi: d + 1.96 * se, p: sep > 0 ? pTwo(d / sep) : 1 };
}
// Holm–Bonferroni: p ajustados na ordem original.
function holm(ps) {
  const idx = ps.map((p, i) => [p, i]).sort((a, b) => a[0] - b[0]), out = Array(ps.length);
  let run = 0;
  idx.forEach(([p, i], r) => { run = Math.max(run, Math.min(1, p * (ps.length - r))); out[i] = run; });
  return out;
}
const pc = x => (100 * x).toFixed(1).replace('.', ',') + '%';
const pp = x => (x >= 0 ? '+' : '−') + Math.abs(100 * x).toFixed(1).replace('.', ',') + ' p.p.';
const pv = p => p < 0.001 ? '< 0,001' : p.toFixed(3).replace('.', ',');

// ---------- execução ----------
const cells = {};   // `${bot}|${cmd}` -> partidas
for (const bot of BOTS) for (const cmd of CMDS) {
  const matches = [];
  for (let k = 0; k < GAMES; k++) matches.push({ bot, cmd, seed: SEED0 + k, ...play(bot, cmd, SEED0 + k) });
  cells[`${bot}|${cmd}`] = matches;
  console.error(`${bot.padEnd(15)} ${cmd.padEnd(9)} ${matches.filter(m => m.win).length}/${GAMES}`);
}

fs.mkdirSync(OUT, { recursive: true });
const rows = Object.values(cells).flat();
fs.writeFileSync(path.join(OUT, 'partidas.csv'),
  'perfil,comandante,semente,vitoria,tempo_s,derrota\n' + rows.map(m => [m.bot, m.cmd, m.seed, +m.win, m.t.toFixed(2), m.loss].join(',')).join('\n') + '\n');
const agg = (bot, cmd, i, f) => cells[`${bot}|${cmd}`].reduce((a, m) => a + m.win_[i][f], 0);
fs.writeFileSync(path.join(OUT, 'janelas.csv'),
  'perfil,comandante,janela,impactos,erros,impactos_escolhidos_comandante,erros_escolhidos_comandante,arcos_escolhidos_comandante\n' +
  BOTS.flatMap(b => CMDS.flatMap(c => WINDOWS.map((w, i) => [b, c, `${w[0]}-${w[1]}`, agg(b, c, i, 'n'), agg(b, c, i, 'e'), agg(b, c, i, 'ns'), agg(b, c, i, 'es'), agg(b, c, i, 'arco')].join(',')))).join('\n') + '\n');

// ---------- resumo ----------
const wins = (bot, cmd) => cells[`${bot}|${cmd}`].filter(m => m.win).length;
const errs = (bot, cmd) => { let n = 0, e = 0; WINDOWS.forEach((_, i) => { n += agg(bot, cmd, i, 'n'); e += agg(bot, cmd, i, 'e'); }); return [e, n]; };
const L = ['# Experimento 1 — LVQ como comandante adaptativo', '',
  `${GAMES} partidas por célula, sementes ${SEED0}–${SEED0 + GAMES - 1} (as mesmas em todas as células). ${BOTS.length} perfis × ${CMDS.length} comandantes.`, '',
  '## Taxa de vitória [IC 95% de Wilson]', '', '| Perfil | ' + CMDS.map(c => COMANDANTES[c].label).join(' | ') + ' |', '|---|' + CMDS.map(() => '---').join('|') + '|'];
for (const b of BOTS) L.push(`| ${PERFIS[b].label} | ` + CMDS.map(c => { const k = wins(b, c), ci = wilson(k, GAMES); return `${pc(k / GAMES)} [${pc(ci[0])}; ${pc(ci[1])}]`; }).join(' | ') + ' |');

// Família primária: LVQ − sorteio, vitória.
const prim = BOTS.map(b => diffProp(wins(b, 'lvq'), GAMES, wins(b, 'sorteio'), GAMES));
const adj = holm(prim.map(r => r.p));
L.push('', '## H1 — efeito do LVQ sobre o sorteio (família primária, p ajustado por Holm)', '',
  '| Perfil | Δ vitória [IC 95%] | p | p (Holm) | Δ erros por impacto [IC 95%] | p |', '|---|---|---|---|---|---|');
BOTS.forEach((b, i) => {
  const [el, nl] = errs(b, 'lvq'), [es, ns] = errs(b, 'sorteio'), e = diffProp(el, nl, es, ns), r = prim[i];
  L.push(`| ${PERFIS[b].label} | ${pp(r.d)} [${pp(r.lo)}; ${pp(r.hi)}] | ${pv(r.p)} | ${pv(adj[i])} | ${pp(e.d)} [${pp(e.lo)}; ${pp(e.hi)}] | ${pv(e.p)} |`);
});

L.push('', '## H2 — LVQ contra as linhas de base (Δ vitória do LVQ, [IC 95%], p)', '', '| Perfil | LVQ − bandido sem contexto | LVQ − fixo Arco |', '|---|---|---|');
for (const b of BOTS) {
  const f = c => { const r = diffProp(wins(b, 'lvq'), GAMES, wins(b, c), GAMES); return `${pp(r.d)} [${pp(r.lo)}; ${pp(r.hi)}], p ${pv(r.p)}`; };
  L.push(`| ${PERFIS[b].label} | ${f('bandido')} | ${f('fixoArco')} |`);
}

// Análise pré-registrada (docs/artigo/preregistro-exp1.md): só roda se os perfis estiverem na grade.
const HAB = ['fracoArco', 'fracoCunha', 'arcoNaMata', 'espelho'].filter(b => BOTS.includes(b));
const CTRL = ['erra10', 'descuidadoMata', 'panico'].filter(b => BOTS.includes(b));
if (HAB.length) {
  const fmt = r => `${pp(r.d)} [${pp(r.lo)}; ${pp(r.hi)}]`;
  const p1 = HAB.map(b => diffProp(wins(b, 'lvq'), GAMES, wins(b, 'sorteio'), GAMES)), p1a = holm(p1.map(r => r.p));
  L.push('', '## Análise pré-registrada', '', '### P1 — LVQ − sorteio, perfis com hábito (Holm sobre ' + HAB.length + ' testes)', '', '| Perfil | Δ vitória [IC 95%] | p | p (Holm) |', '|---|---|---|---|');
  HAB.forEach((b, i) => L.push(`| ${PERFIS[b].label} | ${fmt(p1[i])} | ${pv(p1[i].p)} | ${pv(p1a[i])} |`));
  if (HAB.includes('espelho')) { const r = diffProp(wins('espelho', 'lvq'), GAMES, wins('espelho', 'bandido'), GAMES);
    L.push('', `### P2 — espelho: LVQ − bandido sem contexto (teste primário único)`, '', `${fmt(r)}, p = ${pv(r.p)}. ${r.p < 0.05 && r.d < 0 ? '**Confirmada.**' : '**Não confirmada.**'}`); }
  const sec = HAB.filter(b => b !== 'espelho'), p3 = sec.map(b => diffProp(wins(b, 'lvq'), GAMES, wins(b, 'bandido'), GAMES)), p3a = holm(p3.map(r => r.p));
  L.push('', `### P3 — LVQ − bandido sem contexto, demais perfis com hábito (Holm sobre ${sec.length} testes)`, '', '| Perfil | Δ vitória [IC 95%] | p | p (Holm) |', '|---|---|---|---|');
  sec.forEach((b, i) => L.push(`| ${PERFIS[b].label} | ${fmt(p3[i])} | ${pv(p3[i].p)} | ${pv(p3a[i])} |`));
  L.push('', '### P4 — controles: o IC 95% de (LVQ − sorteio) cabe em ±4 p.p.?', '', '| Perfil | Δ vitória [IC 95%] | Equivalente? |', '|---|---|---|');
  for (const b of CTRL) { const r = diffProp(wins(b, 'lvq'), GAMES, wins(b, 'sorteio'), GAMES); L.push(`| ${PERFIS[b].label} | ${fmt(r)} | ${r.lo > -0.04 && r.hi < 0.04 ? 'sim' : 'não'} |`); }
}

L.push('', '## Curva de aprendizado: erros por impacto, por janela de tempo', '',
  'Janela 0–20 s é o Boqueirão (todos os comandantes sorteiam). Menor é melhor para o jogador; o comandante quer MAIS erros.', '',
  '| Perfil | Comandante | ' + WINDOWS.map(w => `${w[0]}–${w[1]} s`).join(' | ') + ' |', '|---|---|' + WINDOWS.map(() => '---').join('|') + '|');
for (const b of BOTS) for (const c of CMDS) L.push(`| ${PERFIS[b].label} | ${COMANDANTES[c].label} | ` + WINDOWS.map((_, i) => { const n = agg(b, c, i, 'n'); return n ? pc(agg(b, c, i, 'e') / n) : '—'; }).join(' | ') + ' |');

L.push('', '## Só as ameaças escolhidas pelo comandante (não as sorteadas): erros por impacto e parcela de Arco', '',
  '| Perfil | Comandante | ' + WINDOWS.slice(1).map(w => `${w[0]}–${w[1]} s`).join(' | ') + ' |', '|---|---|' + WINDOWS.slice(1).map(() => '---').join('|') + '|');
for (const b of BOTS) for (const c of ['bandido', 'lvq']) L.push(`| ${PERFIS[b].label} | ${COMANDANTES[c].label} | ` + WINDOWS.slice(1).map((_, j) => { const i = j + 1, n = agg(b, c, i, 'ns'); return n ? `${pc(agg(b, c, i, 'es') / n)} erro · ${pc(agg(b, c, i, 'arco') / n)} Arco` : '—'; }).join(' | ') + ' |');

L.push('', '## Tempo até a derrota (só partidas perdidas; NÃO comparar entre comandantes: viés de sobrevivência)', '', '| Perfil | ' + CMDS.map(c => COMANDANTES[c].label).join(' | ') + ' |', '|---|' + CMDS.map(() => '---').join('|') + '|');
for (const b of BOTS) L.push(`| ${PERFIS[b].label} | ` + CMDS.map(c => { const ts = cells[`${b}|${c}`].filter(m => !m.win).map(m => m.t); return ts.length ? `${ts.length} derrotas, ${mean(ts).toFixed(0)} s` : '0 derrotas'; }).join(' | ') + ' |');
fs.writeFileSync(path.join(OUT, 'resumo.md'), L.join('\n') + '\n');
console.log(L.join('\n'));
