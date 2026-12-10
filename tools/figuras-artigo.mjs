// Figuras do artigo (SVG) a partir dos CSV de experimentos/. Sem dependências.
// Uso: node tools/figuras-artigo.mjs [en|pt] [pasta de saída]   (padrão en, docs/artigo/figuras)
// Cores: slots 1–3 da paleta categórica de referência (azul, laranja, aqua; validados juntos em modo claro),
// cinza neutro para o sorteio (linha de base). Toda série tem também marcador/traço próprio e rótulo.

import fs from 'node:fs';
import path from 'node:path';

const LANG = process.argv[2] === 'pt' ? 'pt' : 'en';
const OUT = process.argv[3] || 'docs/artigo/figuras';
const E = 'experimentos';

// ---------- textos ----------
const T = {
  en: {
    fig1x: 'Load α = P / N (stored patterns per neuron)', fig1y: 'Stored patterns that are fixed points',
    fig1a: 'Random patterns', fig1b: 'Game formations + random extras', fig1c: 'classical limit α ≈ 0.138',
    fig2x: 'Neurons flipped by the hit (k)', fig2y: 'Network returns to the same formation',
    fig2l: 'W noise (RMS)', fig2lim: 'game limit', fig2err: 'Error hit (38)',
    fig3x: 'Noise accumulated in the weights W (RMS)', fig3y: 'Intact formation still retrieved', fig3lim: 'WEAR.zero = 0.062 (game limit)',
    fig4x: 'Player win rate (95% Wilson interval) — lower is better for the commander',
    cmd: { sorteio: 'Random draw', fixoArco: 'Fixed Bow', bandido: 'Context-free bandit', lvq: 'LVQ (Schkoppe)' },
    prof: {
      fracoArco: 'Late on Bow switch', fracoCunha: 'Late on Wedge switch', arcoNaMata: 'Late on Bow, only in forest/smoke',
      espelho: 'Mirror: Bow late in forest/smoke, Wedge late in open', descuidadoMata: 'Careless in forest/smoke (control)',
      panico: 'Panics when memory is worn (control)', erra10: 'Random 10% errors (control)'
    },
    fig5x: 'Time window of the battle (s)', fig5y: 'Errors per impact', fig5t: { fracoArco: 'Late on Bow switch', espelho: 'Mirror habit' },
    fig5note: '0–20 s: all commanders draw at random'
  },
  pt: {
    fig1x: 'Carga α = P / N (padrões guardados por neurônio)', fig1y: 'Padrões guardados que são pontos fixos',
    fig1a: 'Padrões aleatórios', fig1b: 'Formações do jogo + extras aleatórios', fig1c: 'limite clássico α ≈ 0,138',
    fig2x: 'Neurônios invertidos pelo golpe (k)', fig2y: 'A rede volta à mesma formação',
    fig2l: 'Ruído em W (RMS)', fig2lim: 'limite do jogo', fig2err: 'Golpe Erro (38)',
    fig3x: 'Ruído acumulado nos pesos W (RMS)', fig3y: 'Formação intacta ainda recuperada', fig3lim: 'WEAR.zero = 0,062 (limite do jogo)',
    fig4x: 'Taxa de vitória do jogador (IC 95% de Wilson) — menor é melhor para o comandante',
    cmd: { sorteio: 'Sorteio', fixoArco: 'Fixo Arco', bandido: 'Bandido sem contexto', lvq: 'LVQ (Schkoppe)' },
    prof: {
      fracoArco: 'Troca tarde para o Arco', fracoCunha: 'Troca tarde para a Cunha', arcoNaMata: 'Arco tarde, só na mata/fumaça',
      espelho: 'Espelho: Arco tarde na mata/fumaça, Cunha tarde em campo aberto', descuidadoMata: 'Descuidado na mata/fumaça (controle)',
      panico: 'Pânico com a memória desgastada (controle)', erra10: 'Erra 10% ao acaso (controle)'
    },
    fig5x: 'Janela de tempo da batalha (s)', fig5y: 'Erros por impacto', fig5t: { fracoArco: 'Troca tarde para o Arco', espelho: 'Hábito espelho' },
    fig5note: '0–20 s: todos os comandantes sorteiam'
  }
}[LANG];
const num = (x, d = 0) => (LANG === 'pt' ? String(+x.toFixed(d)).replace('.', ',') : String(+x.toFixed(d)));
const pct = x => num(100 * x) + '%';

// ---------- cores ----------
const INK = '#191919', INK2 = '#5c5c5c', GRID = '#e6e6e6', AXIS = '#9c9c9c';
const BLUE = '#257de0', ORANGE = '#f47230', AQUA = '#00b894', GRAY = '#8a8a8a';
const CMD_STYLE = {   // cor + forma + traço: a identidade nunca depende só da cor
  sorteio: { c: GRAY, m: 'diamond', dash: '2 3' },
  fixoArco: { c: ORANGE, m: 'square', dash: '6 3' },
  bandido: { c: AQUA, m: 'triangle', dash: '1 0' },
  lvq: { c: BLUE, m: 'circle', dash: '1 0' }
};
const BLUES = ['#a9cdf2', '#6fa8e8', '#257de0', '#1a5cb0', '#123f78'];   // rampa sequencial (desgaste crescente)

// ---------- dados ----------
const read = f => { const [h, ...rows] = fs.readFileSync(path.join(E, f), 'utf8').trim().split('\n'); const k = h.split(','); return rows.map(r => Object.fromEntries(r.split(',').map((v, i) => [k[i], isNaN(+v) || v === '' ? v : +v]))); };
const wilson = (k, n, z = 1.96) => { const p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [(c - h) / d, (c + h) / d]; };

// ---------- primitivas SVG ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const FONT = `font-family="Helvetica, Arial, sans-serif"`;
const txt = (x, y, s, { size = 12, fill = INK2, anchor = 'start', weight = 400, rot = 0 } = {}) =>
  `<text x="${x}" y="${y}" ${FONT} font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${esc(s)}</text>`;
const marker = (shape, x, y, c, r = 4.5) => {
  const st = `fill="${c}" stroke="#fff" stroke-width="1.5"`;
  if (shape === 'square') return `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" ${st}/>`;
  if (shape === 'triangle') return `<path d="M${x},${y - r - 1} L${x + r + 1},${y + r} L${x - r - 1},${y + r} Z" ${st}/>`;
  if (shape === 'diamond') return `<path d="M${x},${y - r - 1} L${x + r + 1},${y} L${x},${y + r + 1} L${x - r - 1},${y} Z" ${st}/>`;
  return `<circle cx="${x}" cy="${y}" r="${r}" ${st}/>`;
};
const linear = (d0, d1, r0, r1) => v => r0 + (v - d0) / (d1 - d0) * (r1 - r0);
const svg = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>\n`;

// Quadro de eixos: devolve { sx, sy, frame } com grade horizontal recessiva.
function frame({ w, h, m, x0, x1, y0, y1, xt, yt, xl, yl, xfmt = v => num(v, 2), yfmt = v => pct(v) }) {
  const sx = linear(x0, x1, m.l, w - m.r), sy = linear(y0, y1, h - m.b, m.t);
  let s = '';
  for (const v of yt) s += `<line x1="${m.l}" x2="${w - m.r}" y1="${sy(v)}" y2="${sy(v)}" stroke="${GRID}" stroke-width="1"/>` + txt(m.l - 8, sy(v) + 4, yfmt(v), { size: 11, anchor: 'end' });
  s += `<line x1="${m.l}" x2="${w - m.r}" y1="${h - m.b}" y2="${h - m.b}" stroke="${AXIS}" stroke-width="1"/>`;
  for (const v of xt) s += `<line x1="${sx(v)}" x2="${sx(v)}" y1="${h - m.b}" y2="${h - m.b + 4}" stroke="${AXIS}"/>` + txt(sx(v), h - m.b + 18, xfmt(v), { size: 11, anchor: 'middle' });
  s += txt((m.l + w - m.r) / 2, h - 10, xl, { size: 12, anchor: 'middle', fill: INK });
  s += txt(16, (m.t + h - m.b) / 2, yl, { size: 12, anchor: 'middle', fill: INK, rot: -90 });
  return { sx, sy, s };
}
const poly = (pts, c, { dash = '1 0', w = 2 } = {}) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash === '1 0' ? 'none' : dash}" stroke-linejoin="round" stroke-linecap="round"/>`;
const legendRow = (x, y, items) => items.map(([label, c, shape, dash], i) => {
  const yy = y + i * 20;
  return `<line x1="${x}" x2="${x + 24}" y1="${yy}" y2="${yy}" stroke="${c}" stroke-width="2" stroke-dasharray="${dash && dash !== '1 0' ? dash : 'none'}"/>` + marker(shape, x + 12, yy, c, 4) + txt(x + 32, yy + 4, label, { size: 12, fill: INK });
}).join('');

const figs = {};


// IC 95% da capacidade (bootstrap sobre redes) a partir da tabela A de hopfield/resumo.md; col = índice da coluna "ponto fixo"
function icCapacidade(col) {
  const t = fs.readFileSync(path.join(E, 'hopfield/resumo.md'), 'utf8').split('## B.')[0].split('\n').filter(l => /^\| \d+ \|/.test(l));
  const out = [];
  for (const l of t) {
    const c = l.split('|').map(x => x.trim()).filter(Boolean), m = /(\d+(?:,\d+)?)% \[(\d+(?:,\d+)?)%; (\d+(?:,\d+)?)%\]/.exec(c[col] || '');
    if (m) out.push({ P: +c[0], lo: +m[2].replace(',', '.') / 100, hi: +m[3].replace(',', '.') / 100 });
  }
  return out;
}
// ---------- Figura 1: capacidade ----------
{
  const rows = read('hopfield/capacidade.csv'), w = 640, h = 380, m = { l: 64, r: 24, t: 24, b: 58 };
  const f = frame({ w, h, m, x0: 0, x1: 0.26, y0: 0, y1: 1, xt: [0, 0.05, 0.1, 0.15, 0.2, 0.25], yt: [0, 0.25, 0.5, 0.75, 1], xl: T.fig1x, yl: T.fig1y });
  let s = f.s;
  s += `<line x1="${f.sx(0.138)}" x2="${f.sx(0.138)}" y1="${m.t}" y2="${h - m.b}" stroke="${AXIS}" stroke-dasharray="4 4"/>` + txt(f.sx(0.138) + 6, m.t + 12, T.fig1c, { size: 11 });
  for (const [tipo, c, shape, dash] of [['aleatórios', BLUE, 'circle', '1 0'], ['formações+aleatórios', ORANGE, 'square', '6 3']]) {
    const pts = rows.filter(r => r.tipo === tipo).map(r => [f.sx(r.P / 100), f.sy(r.pontos_fixos / r.testados)]);
    // faixa do IC 95% (bootstrap sobre as 500 redes), lida da tabela de hopfield/resumo.md
    const ic = icCapacidade(tipo === 'aleatórios' ? 2 : 4);
    if (ic.length) {
      const up = ic.map(r => [f.sx(r.P / 100), f.sy(r.hi)]), lo = ic.map(r => [f.sx(r.P / 100), f.sy(r.lo)]).reverse();
      s += `<polygon points="${[...up, ...lo].map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="${c}" fill-opacity="0.15" stroke="none"/>`;
    }
    s += poly(pts, c, { dash }) + pts.map(p => marker(shape, p[0], p[1], c, 3.5)).join('');
  }
  s += legendRow(m.l + 24, h - m.b - 70, [[T.fig1a, BLUE, 'circle', '1 0'], [T.fig1b, ORANGE, 'square', '6 3']]);
  figs['fig1-capacidade'] = svg(w, h, s, T.fig1y);
}

// ---------- Figura 2: bacia de atração ----------
{
  const rows = read('hopfield/bacia.csv').filter(r => r.dano === 'jogo'), w = 640, h = 380, m = { l: 64, r: 110, t: 24, b: 58 };
  const wears = [0, 0.02, 0.04, 0.062, 0.09], ks = [...new Set(rows.map(r => r.k))];
  const f = frame({ w, h, m, x0: 0, x1: 65, y0: 0, y1: 1, xt: [0, 10, 20, 30, 38, 45, 55, 65], yt: [0, 0.25, 0.5, 0.75, 1], xl: T.fig2x, yl: T.fig2y, xfmt: v => String(v) });
  let s = f.s;
  wears.forEach((wr, i) => {
    const pts = ks.map(k => { const r = rows.find(q => q.desgaste_rms === wr && q.k === k); return [f.sx(k), f.sy(r.volta_mesma / r.total)]; });
    s += poly(pts, BLUES[i], { w: 2.2 }) + pts.map(p => marker('circle', p[0], p[1], BLUES[i], 3)).join('');
  });
  // Rótulos diretos no fim das curvas que ficam separadas à esquerda; legenda cobre o resto.
  s += txt(w - m.r + 10, m.t + 14, T.fig2l, { size: 11, fill: INK, weight: 600 });
  wears.forEach((wr, i) => { const y = m.t + 34 + i * 20; s += `<line x1="${w - m.r + 10}" x2="${w - m.r + 32}" y1="${y}" y2="${y}" stroke="${BLUES[i]}" stroke-width="2.2"/>` + txt(w - m.r + 38, y + 4, num(wr, 3) + (wr === 0.062 ? ' *' : ''), { size: 11, fill: INK }); });
  s += txt(w - m.r + 10, m.t + 34 + 5 * 20 + 4, '* ' + T.fig2lim, { size: 10 });
  s += `<line x1="${f.sx(38)}" x2="${f.sx(38)}" y1="${m.t}" y2="${h - m.b}" stroke="${AXIS}" stroke-dasharray="4 4"/>` + txt(f.sx(38) + 6, f.sy(0.93), T.fig2err, { size: 11 });
  figs['fig2-bacia'] = svg(w, h, s, T.fig2y);
}

// ---------- Figura 3: ponto de esquecimento ----------
{
  const rows = read('hopfield/esquecimento.csv'), w = 640, h = 360, m = { l: 64, r: 24, t: 24, b: 58 };
  const f = frame({ w, h, m, x0: 0, x1: 0.15, y0: 0, y1: 1, xt: [0, 0.03, 0.06, 0.09, 0.12, 0.15], yt: [0, 0.25, 0.5, 0.75, 1], xl: T.fig3x, yl: T.fig3y, xfmt: v => num(v, 2) });
  let s = f.s;
  s += `<line x1="${f.sx(0.062)}" x2="${f.sx(0.062)}" y1="${m.t}" y2="${h - m.b}" stroke="${AXIS}" stroke-dasharray="4 4"/>` + txt(f.sx(0.062) + 6, m.t + 12, T.fig3lim, { size: 11 });
  const pts = rows.map(r => [f.sx(r.desgaste_rms), f.sy(r.formacao_se_mantem / r.total)]);
  s += poly(pts, BLUE) + pts.map(p => marker('circle', p[0], p[1], BLUE, 3.5)).join('');
  figs['fig3-esquecimento'] = svg(w, h, s, T.fig3y);
}

// ---------- Figura 4: vitória por perfil e comandante (replicação) ----------
{
  const rows = read('lvq-replicacao/partidas.csv'), order = ['fracoArco', 'fracoCunha', 'arcoNaMata', 'espelho', 'descuidadoMata', 'panico', 'erra10'];
  const cmds = ['sorteio', 'fixoArco', 'bandido', 'lvq'], w = 900, rowH = 62, m = { l: 330, r: 30, t: 54, b: 56 }, h = m.t + order.length * rowH + m.b;
  const sx = linear(0.3, 1, m.l, w - m.r);
  let s = '';
  for (const v of [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]) s += `<line x1="${sx(v)}" x2="${sx(v)}" y1="${m.t - 6}" y2="${h - m.b}" stroke="${GRID}"/>` + txt(sx(v), h - m.b + 18, pct(v), { size: 11, anchor: 'middle' });
  s += txt((m.l + w - m.r) / 2, h - 12, T.fig4x, { size: 12, anchor: 'middle', fill: INK });
  s += legendRow(m.l, 18, []);   // (legenda horizontal abaixo)
  cmds.forEach((c, i) => { const x = m.l + i * 140; s += `<line x1="${x}" x2="${x + 22}" y1="22" y2="22" stroke="${CMD_STYLE[c].c}" stroke-width="2"/>` + marker(CMD_STYLE[c].m, x + 11, 22, CMD_STYLE[c].c, 4) + txt(x + 28, 26, T.cmd[c], { size: 11, fill: INK }); });
  order.forEach((p, ri) => {
    const y0 = m.t + ri * rowH + rowH / 2;
    if (ri === 4) s += `<line x1="12" x2="${w - m.r}" y1="${m.t + ri * rowH}" y2="${m.t + ri * rowH}" stroke="${AXIS}" stroke-dasharray="3 3"/>`;
    s += txt(m.l - 12, y0 + 4, T.prof[p], { size: 12, fill: INK, anchor: 'end' });
    cmds.forEach((c, ci) => {
      const ms = rows.filter(r => r.perfil === p && r.comandante === c), k = ms.reduce((a, r) => a + r.vitoria, 0), n = ms.length, [lo, hi] = wilson(k, n), y = y0 + (ci - 1.5) * 11;
      s += `<line x1="${sx(lo)}" x2="${sx(hi)}" y1="${y}" y2="${y}" stroke="${CMD_STYLE[c].c}" stroke-width="2"/>` + marker(CMD_STYLE[c].m, sx(k / n), y, CMD_STYLE[c].c, 3.8);
    });
  });
  figs['fig4-vitoria'] = svg(w, h, s, T.fig4x);
}

// ---------- Figura 5: curva de aprendizado ----------
{
  const rows = read('lvq-replicacao/janelas.csv'), wins = ['0-20', '20-40', '40-60', '60-80', '80-100', '100-120'], cmds = ['sorteio', 'fixoArco', 'bandido', 'lvq'];
  const w = 960, h = 400, panels = ['fracoArco', 'espelho'], pw = 400, gap = 40, m = { l: 64, t: 44, b: 62 }, left = [m.l, m.l + pw + gap + 20];
  let s = '';
  const yMax = 0.30;
  panels.forEach((p, pi) => {
    const x0 = left[pi], sx = linear(0, 5, x0, x0 + pw - 24), sy = linear(0, yMax, h - m.b, m.t);
    s += txt(x0, m.t - 20, T.fig5t[p], { size: 13, fill: INK, weight: 600 });
    for (const v of [0, 0.1, 0.2, 0.3]) s += `<line x1="${x0}" x2="${x0 + pw - 24}" y1="${sy(v)}" y2="${sy(v)}" stroke="${GRID}"/>` + (pi === 0 ? txt(x0 - 8, sy(v) + 4, pct(v), { size: 11, anchor: 'end' }) : '');
    s += `<line x1="${x0}" x2="${x0 + pw - 24}" y1="${h - m.b}" y2="${h - m.b}" stroke="${AXIS}"/>`;
    wins.forEach((wn, i) => { s += txt(sx(i), h - m.b + 18, wn, { size: 10, anchor: 'middle' }); });
    s += txt(x0 + (pw - 24) / 2, h - 30, T.fig5x, { size: 11, anchor: 'middle', fill: INK });
    s += `<rect x="${sx(0) - 8}" y="${m.t}" width="${sx(1) - sx(0) + 8}" height="${h - m.b - m.t}" fill="#f3f3f3" opacity="0.7"/>`;
    cmds.forEach(c => {
      const pts = wins.map((wn, i) => { const r = rows.find(q => q.perfil === p && q.comandante === c && q.janela === wn); return [sx(i), sy(r.erros / r.impactos)]; });
      s += poly(pts, CMD_STYLE[c].c, { dash: CMD_STYLE[c].dash }) + pts.map(q => marker(CMD_STYLE[c].m, q[0], q[1], CMD_STYLE[c].c, 3.3)).join('');
    });
  });
  s += txt(16, (m.t + h - m.b) / 2, T.fig5y, { size: 12, anchor: 'middle', fill: INK, rot: -90 });
  s += txt(left[0] + 4, m.t + 12, T.fig5note, { size: 10 });
  cmds.forEach((c, i) => { const x = left[0] + i * 150; s += `<line x1="${x}" x2="${x + 22}" y1="${h - 8}" y2="${h - 8}" stroke="${CMD_STYLE[c].c}" stroke-width="2" stroke-dasharray="${CMD_STYLE[c].dash === '1 0' ? 'none' : CMD_STYLE[c].dash}"/>` + marker(CMD_STYLE[c].m, x + 11, h - 8, CMD_STYLE[c].c, 3.8) + txt(x + 28, h - 4, T.cmd[c], { size: 11, fill: INK }); });
  figs['fig5-aprendizado'] = svg(w, h, s, T.fig5y);
}

fs.mkdirSync(OUT, { recursive: true });
for (const [name, text] of Object.entries(figs)) { fs.writeFileSync(path.join(OUT, `${name}.${LANG}.svg`), text); console.log(`${name}.${LANG}.svg`); }
