// Experimento 2: a rede de Hopfield do jogo — capacidade, bacia de atração e efeito da ordem.
//
// Estudo A (capacidade): rede de 100 neurônios, regra de Hebb. Padrões aleatórios (verificação da
//   implementação contra o limite clássico ≈ 0,138·N) e as 3 formações táticas do jogo acrescidas
//   de padrões extras (formações estruturadas e correlacionadas × padrões aleatórios).
//   Também o censo de atratores: para onde vão estados aleatórios (formação, inversa, mistura, outra).
// Estudo B (bacia de atração): do estado de uma formação, k neurônios invertidos (dano localizado como
//   no jogo × ruído uniforme) e desgaste dos pesos W (ruído RMS). Mede a chance de a rede voltar à
//   mesma formação e a de colapsar (parar sem nenhuma formação com m ≥ 0,8: a derrota do jogo).
//   Compara o ponto de esquecimento com WEAR.zero.
// Estudo C (ordem): de uma formação danificada, a ordem (viés λ) para OUTRA formação. Mede a chance de
//   chegar ao alvo e o tempo até m ≥ 0,9, para comparar com BIAS_TIME e MIN_SWITCH_GAP.
//
// Uso: node tools/experimento-hopfield.js [repetições] [pasta de saída]   (padrão 300, experimentos/hopfield)

import fs from 'node:fs';
import path from 'node:path';
import { HopfieldNet } from '../src/net/hopfield.js';
import { PATTERNS, N, SIDE } from '../src/net/formations.js';
import { pickNear, HIT_SIGMA, hitRow } from '../src/game/battle.js';
import { makeRng } from '../src/engine/random.js';
import { LAMBDA, BIAS_TIME, UPDATES_PER_S, WEAR, COLLAPSE_M, MIN_SWITCH_GAP, DMG } from '../src/config.js';

const REP = +process.argv[2] || 300;
const OUT = process.argv[3] || 'experimentos/hopfield';
const FORM = ['linha de tiro', 'cunha de assalto', 'ordem dispersa'];

// ---------- utilidades ----------
const overlap = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s / a.length; };
const wilson = (k, n, z = 1.96) => {
  const p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
  return [Math.max(0, (c - h) / d), Math.min(1, (c + h) / d)];
};
const pc = x => (100 * x).toFixed(0).replace('.', ',') + '%';
const pcci = (k, n) => { const ci = wilson(k, n); return `${pc(k / n)} [${pc(ci[0])}; ${pc(ci[1])}]`; };
// IC 95% por bootstrap sobre REDES (aglomerados): os padrões testados numa mesma rede não são independentes.
const clusterCI = (counts, per, B = 2000) => {
  const R = makeRng(4242), n = counts.length, ps = [];
  for (let b = 0; b < B; b++) { let t = 0; for (let i = 0; i < n; i++) t += counts[R.int(n)]; ps.push(t / (n * per)); }
  ps.sort((x, y) => x - y);
  return [ps[Math.floor(0.025 * B)], ps[Math.floor(0.975 * B)]];
};
const pcclu = (counts, per) => { const k = counts.reduce((a, b) => a + b, 0), ci = clusterCI(counts, per); return `${pc(k / (counts.length * per))} [${pc(ci[0])}; ${pc(ci[1])}]`; };
const quant = (a, q) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
const randomPattern = rng => Int8Array.from({ length: N }, () => (rng.next() < 0.5 ? 1 : -1));
const settle = (net, max = 30) => { for (let s = 0; s < max && !net.isStable(1); s++) net.sweep(); return net.isStable(1); };
// Sobreposição máxima com as formações do jogo e qual delas (m com sinal).
function bestOf(v, P) { let b = -1, k = -1, w = 1; for (let i = 0; i < P.length; i++) { const m = overlap(v, P[i]); if (m > b) { b = m; k = i; } w = Math.min(w, m); } return { best: b, k, worst: w }; }
function classify(v, P) {
  for (let k = 0; k < P.length; k++) { const m = overlap(v, P[k]); if (m === 1) return `formação ${k}`; if (m === -1) return `inversa ${k}`; }
  for (const s0 of [1, -1]) for (const s1 of [1, -1]) for (const s2 of [1, -1]) {
    let eq = true;
    for (let i = 0; i < v.length && eq; i++) { const x = s0 * P[0][i] + s1 * P[1][i] + s2 * P[2][i]; if (x !== 0 && Math.sign(x) !== v[i]) eq = false; }
    if (eq) return 'mistura';
  }
  return 'outra';
}
// Dano como no jogo: n neurônios invertidos perto de um impacto (tipo do inimigo sorteado).
function gameDamage(n, rng) {
  const type = rng.int(3), row = hitRow(type, rng), col = 1 + rng.int(8);
  return pickNear(row, col, HIT_SIGMA[type], n, rng);
}
const uniformDamage = (n, rng) => rng.shuffle(N).slice(0, n);
// Desgaste com ruído RMS alvo nos pesos (uma única aplicação gaussiana simétrica).
const wear = (net, rms) => { if (rms > 0) net.addWeightNoise(rms); };

const log = [], T0 = Date.now();
const tick = s => console.error(`[${((Date.now() - T0) / 1000).toFixed(0)} s] ${s}`);
const csvs = {};
const csv = (name, header, rows) => { csvs[name] = header + '\n' + rows.map(r => r.join(',')).join('\n') + '\n'; };
const L = ['# Experimento 2 — rede de Hopfield do jogo', '', `N = ${N} neurônios (${SIDE}×${SIDE}), regra de Hebb, ${REP} repetições por célula; semente fixa.`, ''];

// ================= Estudo A: capacidade =================
{
  const Ps = [1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 20, 25];
  const NOISE = 10, rows = [], tab = [];
  const study = (label, makePatterns, P) => {
    const rng = makeRng(1000 + P * 17 + label.length);
    let fixed = 0, rec = 0, tested = 0, per = 0; const fixedBy = [], recBy = [];
    for (let r = 0; r < REP; r++) {
      const pats = makePatterns(P, rng), net = new HopfieldNet(pats, rng, 1);
      const n = Math.min(pats.length, label === 'formações+aleatórios' ? 3 : 6);   // padrões testados por rede
      per = n; let fN = 0, rN = 0;
      for (let q = 0; q < n; q++) {
        net.reset(pats[q]); net.sweep(); const stay = overlap(net.v, pats[q]) === 1;
        net.reset(pats[q]); net.flip(uniformDamage(NOISE, rng)); settle(net); const ok = overlap(net.v, pats[q]) >= 0.95;
        fixed += stay; rec += ok; tested++; fN += stay; rN += ok;
      }
      fixedBy.push(fN); recBy.push(rN);
    }
    return { fixed, rec, tested, per, fixedBy, recBy };
  };
  const rand = (P, rng) => Array.from({ length: P }, () => randomPattern(rng));
  const form = (P, rng) => [...PATTERNS, ...Array.from({ length: Math.max(0, P - 3) }, () => randomPattern(rng))];
  for (const P of Ps) {
    const a = study('aleatórios', rand, P);
    const b = P >= 3 ? study('formações+aleatórios', form, P) : null;
    rows.push(['aleatórios', P, a.fixed, a.rec, a.tested]);
    if (b) rows.push(['formações+aleatórios', P, b.fixed, b.rec, b.tested]);
    tab.push(`| ${P} | ${(P / N).toFixed(2).replace('.', ',')} | ${pcclu(a.fixedBy, a.per)} | ${pcclu(a.recBy, a.per)} | ${b ? pcclu(b.fixedBy, b.per) : '—'} | ${b ? pcclu(b.recBy, b.per) : '—'} |`);
    tick(`A P=${P}`);
  }
  csv('capacidade.csv', 'tipo,P,pontos_fixos,recuperados,testados', rows);
  L.push('## A. Capacidade', '', `Padrões aleatórios (±1, p = 0,5) conferem o limite clássico de Hebb, α = P/N ≈ 0,138 (P ≈ ${Math.round(0.138 * N)}). "Recuperado": a partir de ${NOISE} neurônios invertidos ao acaso, a rede para com m ≥ 0,95. Para "formações + aleatórios" só as 3 formações do jogo são testadas. Os padrões testados numa mesma rede não são independentes: os ICs de 95% são bootstrap sobre as ${REP} redes (2000 reamostragens), não Wilson sobre os padrões.`, '',
    '| P | α = P/N | Aleatórios: ponto fixo | Aleatórios: recuperado | Formações+extras: ponto fixo | Formações+extras: recuperado |', '|---|---|---|---|---|---|', ...tab);

  // Censo de atratores a partir de estados aleatórios (P = 3, as formações do jogo).
  const rng = makeRng(77), census = {}, M = REP * 10;
  const net = new HopfieldNet(PATTERNS, rng, 1);
  for (let t = 0; t < M; t++) { net.reset(randomPattern(rng)); settle(net, 40); const c = classify(net.v, PATTERNS); census[c] = (census[c] || 0) + 1; }
  const keys = Object.keys(census).sort();
  csv('censo.csv', 'atrator,contagem,total', keys.map(k => [k, census[k], M]));
  L.push('', '### Para onde vão estados aleatórios (as 3 formações do jogo, sem ordem)', '', '| Atrator | Fração [IC 95%] |', '|---|---|', ...keys.map(k => `| ${k} | ${pcci(census[k], M)} |`));
  const cross = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => overlap(PATTERNS[a], PATTERNS[b]));
  L.push('', `Sobreposição entre formações (linha–cunha, linha–dispersa, cunha–dispersa): ${cross.map(x => x.toFixed(2).replace('.', ',')).join(' · ')}. Fração de soldados: ${PATTERNS.map(p => pc(p.reduce((s, x) => s + (x > 0), 0) / N)).join(' · ')}.`);
}

// ================= Estudo B: bacia de atração =================
{
  const Ks = [0, 5, 10, 15, 20, 25, 30, 38, 45, 55, 65], WEARS = [0, 0.02, 0.04, WEAR.zero, 0.09], rows = [];
  const res = {};   // `${modo}|${w}|${k}` -> { same, collapse, n }
  for (const mode of ['jogo', 'uniforme']) for (const w of WEARS) {
    const rng = makeRng(5000 + (mode === 'jogo' ? 0 : 1) * 31 + Math.round(w * 1000));
    const net = new HopfieldNet(PATTERNS, rng, WEAR.zero);
    for (const k of Ks) {
      const c = { same: 0, collapse: 0, n: 0, byF: [0, 0, 0], nF: [0, 0, 0] };
      for (let r = 0; r < REP; r++) for (let f = 0; f < 3; f++) {
        net.reset(PATTERNS[f]); wear(net, w);
        net.flip((mode === 'jogo' ? gameDamage : uniformDamage)(k, rng)); settle(net);
        const stable = net.isStable(1), b = bestOf(net.v, PATTERNS);
        const same = overlap(net.v, PATTERNS[f]) >= COLLAPSE_M;
        c.n++; c.nF[f]++; if (same) { c.same++; c.byF[f]++; }
        if (stable && b.best < COLLAPSE_M) c.collapse++;
      }
      res[`${mode}|${w}|${k}`] = c;
      rows.push([mode, w, k, c.same, c.collapse, c.n, ...c.byF, ...c.nF]);
    }
    tick(`B ${mode} desgaste ${w}`);
  }
  csv('bacia.csv', 'dano,desgaste_rms,k,volta_mesma,colapso,total,volta_f0,volta_f1,volta_f2,n_f0,n_f1,n_f2', rows);
  const cell = (m, w, k) => { const c = res[`${m}|${w}|${k}`]; return pcci(c.same, c.n); };
  L.push('', '## B. Bacia de atração', '', 'Chance de a rede voltar à MESMA formação (m ≥ 0,8, sem ordem) depois de k neurônios invertidos. Dano "jogo" = localizado perto do impacto, como no jogo (golpe Bom = 8, Erro = 38).', '');
  for (const mode of ['jogo', 'uniforme']) {
    L.push(`### Dano ${mode === 'jogo' ? 'localizado (jogo)' : 'uniforme'} — chance de voltar à mesma formação`, '', '| k | ' + WEARS.map(w => `W ruído RMS ${w.toFixed(3).replace('.', ',')}${w === WEAR.zero ? ' (limite do jogo)' : ''}`).join(' | ') + ' |', '|---|' + WEARS.map(() => '---').join('|') + '|');
    for (const k of Ks) L.push(`| ${k} | ` + WEARS.map(w => cell(mode, w, k)).join(' | ') + ' |');
    L.push('');
  }
  // Raio da bacia: menor k em que a chance cai abaixo de 50%, por formação (sem desgaste).
  L.push('### Raio da bacia por formação (menor k com chance de voltar < 50%, sem desgaste)', '', '| Formação | Dano localizado | Dano uniforme |', '|---|---|---|');
  const radius = (mode, f) => { for (const k of Ks) { const rows2 = rows.filter(r => r[0] === mode && r[1] === 0 && r[2] === k)[0]; if (rows2[6 + f] / rows2[9 + f] < 0.5) return k; } return `> ${Ks[Ks.length - 1]}`; };
  for (let f = 0; f < 3; f++) L.push(`| ${FORM[f]} | ${radius('jogo', f)} | ${radius('uniforme', f)} |`);
  L.push('', '### Colapso (derrota por falsa memória ou inversa) com o golpe Erro do jogo (k = 38), dano localizado', '', '| Desgaste (RMS) | Colapso [IC 95%] | Volta à mesma [IC 95%] |', '|---|---|---|');
  for (const w of WEARS) { const c = res[`jogo|${w}|38`]; L.push(`| ${w.toFixed(3).replace('.', ',')} | ${pcci(c.collapse, c.n)} | ${pcci(c.same, c.n)} |`); }
  // Ponto de esquecimento: formação intacta (k = 0) sob desgaste crescente.
  const rng = makeRng(9100), net = new HopfieldNet(PATTERNS, rng, WEAR.zero), fine = [0, 0.02, 0.04, 0.05, 0.062, 0.07, 0.08, 0.09, 0.11, 0.14], fr = [];
  for (const w of fine) {
    let ok = 0, n = 0;
    for (let r = 0; r < REP; r++) for (let f = 0; f < 3; f++) { net.reset(PATTERNS[f]); wear(net, w); settle(net); ok += overlap(net.v, PATTERNS[f]) >= COLLAPSE_M; n++; }
    fr.push([w, ok, n]);
  }
  csv('esquecimento.csv', 'desgaste_rms,formacao_se_mantem,total', fr);
  L.push('', '### Ponto de esquecimento: formação intacta (k = 0) só com desgaste de W', '', `No jogo, a memória é dada como apagada em RMS = ${WEAR.zero} (WEAR.zero).`, '', '| Desgaste (RMS) | Formação se mantém [IC 95%] |', '|---|---|', ...fr.map(([w, ok, n]) => `| ${w.toFixed(3).replace('.', ',')} | ${pcci(ok, n)} |`));
}

// ================= Estudo B2: bacia em passos de 1 neurônio (k = 36 a 56), sem desgaste =================
{
  const rows = [], tab = [];
  const stats = {};
  for (const mode of ['jogo', 'uniforme']) {
    const rng = makeRng(8800 + (mode === 'jogo' ? 0 : 1)), net = new HopfieldNet(PATTERNS, rng, WEAR.zero);
    for (let k = 36; k <= 56; k++) {
      let same = 0, n = 0; const byF = [0, 0, 0];
      for (let r = 0; r < REP; r++) for (let f = 0; f < 3; f++) {
        net.reset(PATTERNS[f]); net.flip((mode === 'jogo' ? gameDamage : uniformDamage)(k, rng)); settle(net);
        const ok = overlap(net.v, PATTERNS[f]) >= COLLAPSE_M; n++; if (ok) { same++; byF[f]++; }
      }
      stats[`${mode}|${k}`] = { same, n };
      rows.push([mode, k, same, n, ...byF]);
    }
    tick(`B2 ${mode}`);
  }
  csv('bacia-fina.csv', 'dano,k,volta_mesma,total,volta_f0,volta_f1,volta_f2', rows);
  for (let k = 36; k <= 56; k++) tab.push(`| ${k} | ${pcci(stats[`jogo|${k}`].same, stats[`jogo|${k}`].n)} | ${pcci(stats[`uniforme|${k}`].same, stats[`uniforme|${k}`].n)} |`);
  const half = mode => { for (let k = 36; k <= 56; k++) if (stats[`${mode}|${k}`].same / stats[`${mode}|${k}`].n < 0.5) return k; return '> 56'; };
  L.push('', '### B2. Bacia em passos de 1 neurônio (sem desgaste)', '', `Menor k com chance de voltar < 50%: localizado ${half('jogo')}, uniforme ${half('uniforme')}. (Golpe Erro do jogo: k = 38.)`, '', '| k | Dano localizado [IC 95%] | Dano uniforme [IC 95%] |', '|---|---|---|', ...tab);
}

// ================= Estudo C: ordem =================
{
  const WEARS = [0, 0.03, WEAR.zero], Ks = [0, DMG.bom, DMG.erro, 55], rows = [], steps = BIAS_TIME * UPDATES_PER_S, tab = [], tt = [];
  for (const w of WEARS) for (const k of Ks) {
    const rng = makeRng(8000 + Math.round(w * 1000) + k), net = new HopfieldNet(PATTERNS, rng, WEAR.zero);
    let hit = 0, n = 0, wrongF = 0; const times = [];
    for (let r = 0; r < REP; r++) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) {
      if (a === b) continue;
      // Tempo até m ≥ 0,9 com a ordem sempre ativa (até 2 s).
      net.reset(PATTERNS[a]); wear(net, w); net.flip(gameDamage(k, rng)); net.setBias(PATTERNS[b], LAMBDA);
      let t = -1; for (let s = 1; s <= 2 * UPDATES_PER_S; s++) { net.step(); if (overlap(net.v, PATTERNS[b]) >= 0.9) { t = s; break; } }
      times.push(t < 0 ? Infinity : t / UPDATES_PER_S);
      // A ordem dura BIAS_TIME e é solta; depois a rede assenta sozinha.
      net.reset(PATTERNS[a]); wear(net, w); net.flip(gameDamage(k, rng)); net.setBias(PATTERNS[b], LAMBDA);
      for (let s = 0; s < steps; s++) net.step();
      net.clearBias(); settle(net);
      const ok = overlap(net.v, PATTERNS[b]) >= COLLAPSE_M; hit += ok; n++;
      if (!ok) { const bb = bestOf(net.v, PATTERNS); if (bb.best < COLLAPSE_M) wrongF++; }
    }
    const fin = times.filter(Number.isFinite);
    rows.push([w, k, hit, wrongF, n, fin.length]);
    tab.push(`| ${w.toFixed(3).replace('.', ',')} | ${k} | ${pcci(hit, n)} | ${pcci(wrongF, n)} |`);
    tt.push(`| ${w.toFixed(3).replace('.', ',')} | ${k} | ${fin.length ? quant(fin, 0.5).toFixed(2).replace('.', ',') : '—'} s | ${fin.length ? quant(fin, 0.9).toFixed(2).replace('.', ',') : '—'} s | ${pc(fin.length / times.length)} |`);
    tick(`C desgaste ${w} k=${k}`);
  }
  csv('ordem.csv', 'desgaste_rms,k,chega_ao_alvo,colapso,total,chegou_em_2s', rows);
  L.push('', '## C. Efeito da ordem', '', `Da formação a (danificada por k neurônios, dano localizado) para a formação b ≠ a. Ordem com λ = ${LAMBDA} durante ${BIAS_TIME} s (= ${steps} atualizações), depois solta; a rede assenta sozinha. "Chega ao alvo": m(b) ≥ ${COLLAPSE_M}. "Colapso": para sem formação alguma com m ≥ ${COLLAPSE_M}.`, '',
    '| Desgaste (RMS) | k | Chega ao alvo [IC 95%] | Colapso [IC 95%] |', '|---|---|---|---|', ...tab,
    '', `### Tempo para m ≥ 0,9 com a ordem ativa (referência: BIAS_TIME = ${BIAS_TIME} s, MIN_SWITCH_GAP = ${MIN_SWITCH_GAP} s)`, '',
    '| Desgaste (RMS) | k | Mediana | Percentil 90 | Chegou em ≤ 2 s |', '|---|---|---|---|---|', ...tt);
}

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'resumo.md'), L.join('\n') + '\n');
for (const [name, text] of Object.entries(csvs)) fs.writeFileSync(path.join(OUT, name), text);
tick('pronto');
console.log(L.join('\n'));
