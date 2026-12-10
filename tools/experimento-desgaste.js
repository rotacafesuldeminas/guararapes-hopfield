// Quantos erros levam ao limite de desgaste (WEAR.zero), com a regra real de impact() em src/game/battle.js.
// Cenários: só erros; erro com um Perfeito a cada p impactos; erro com Bons intercalados.
// Uso: node tools/experimento-desgaste.js [repetições] [pasta de saída]
import fs from 'node:fs';
import { HopfieldNet } from '../src/net/hopfield.js';
import { PATTERNS } from '../src/net/formations.js';
import { makeRng } from '../src/engine/random.js';
import { WEAR } from '../src/config.js';

const REP = +process.argv[2] || 2000;
const OUT = process.argv[3] || 'experimentos/desgaste';
const MAX = 120;

// seq(i) devolve a nota do i-ésimo impacto. Conta os Erros até integrity() <= 0.
function run(seed, seq) {
  const net = new HopfieldNet(PATTERNS, makeRng(seed), WEAR.zero);
  let erros = 0;
  for (let i = 0; i < MAX; i++) {
    const g = seq(i);
    if (g === 'P') net.healWeights(WEAR.heal);
    else if (g === 'B') net.addWeightNoise(WEAR.bom);
    else { erros++; net.addWeightNoise(WEAR.erro); }
    if (net.integrity() <= 0) return { erros, impactos: i + 1 };
  }
  return { erros: Infinity, impactos: MAX };
}
const stat = xs => {
  const f = xs.filter(Number.isFinite).sort((a, b) => a - b), n = xs.length;
  const q = p => f[Math.min(f.length - 1, Math.floor(p * f.length))];
  return { nunca: n - f.length, media: f.reduce((a, b) => a + b, 0) / (f.length || 1), min: f[0], p5: q(.05), mediana: q(.5), p95: q(.95), max: f[f.length - 1] };
};
const cenarios = {
  'só erros': () => 'E',
  'E, E, ..., depois P a cada 2 (E P)': i => i % 2 ? 'P' : 'E',
  'EE P (2 erros, 1 Perfeito)': i => i % 3 === 2 ? 'P' : 'E',
  'EEE P': i => i % 4 === 3 ? 'P' : 'E',
  'EEEE P': i => i % 5 === 4 ? 'P' : 'E',
  'EEEEE P': i => i % 6 === 5 ? 'P' : 'E',
  'E com B (EB)': i => i % 2 ? 'B' : 'E',
  'Bons seguidos (sem erro)': () => 'B',
  'EBBBB P (1 erro, 4 bons, 1 perfeito)': i => ['E','B','B','B','B','P'][i % 6],
};
const out = {};
for (const [nome, seq] of Object.entries(cenarios)) {
  const r = Array.from({ length: REP }, (_, s) => run(s + 1, seq));
  out[nome] = { erros: stat(r.map(x => x.erros)), impactos: stat(r.map(x => x.impactos)) };
  const e = out[nome].erros;
  console.log(nome.padEnd(42), 'erros até zerar: média', e.media.toFixed(2), '| min', e.min, 'p5', e.p5, 'med', e.mediana, 'p95', e.p95, 'max', e.max, '| nunca:', e.nunca);
}
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(`${OUT}/desgaste.json`, JSON.stringify({ WEAR, REP, out }, null, 1));
