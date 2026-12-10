// Comandantes de comparação (linhas de base) para o experimento do LVQ.
// Todos seguem a mesma regra de exploração do LVQ (aleatório no Boqueirão, depois cai) e só
// escolhem entre os tipos permitidos pelas regras de jogabilidade.

import { defaultPickType } from '../../src/game/spawner.js';

const pick = (spec, rng, explore, best) => {
  if (rng.next() < explore) return { type: defaultPickType(rng, spec.last, spec.allowed), by: 'acaso' };
  return { type: best(), by: 'Schkoppe' };
};

// Ingênuo: sempre o Arco (quando permitido).
export const fixoArco = () => ({
  choose: (x, spec, rng, explore) => pick(spec, rng, explore, () => spec.allowed.includes(2) ? 2 : spec.allowed[rng.int(spec.allowed.length)]),
  learn() {}
});

// Bandido sem contexto: escolhe o tipo com maior taxa de erro do jogador até agora (ignora a situação).
export const bandido = () => {
  const n = [0, 0, 0], e = [0, 0, 0];
  return {
    choose: (x, spec, rng, explore) => pick(spec, rng, explore, () => {
      let best = spec.allowed[0], bv = -1;
      for (const c of spec.allowed) { const v = (e[c] + 1) / (n[c] + 2); if (v > bv) { bv = v; best = c; } }
      return best;
    }),
    learn: (x, type, grade) => { n[type]++; if (grade === 'Erro') e[type]++; }
  };
};

export const COMANDANTES = {
  sorteio: { label: 'Sorteio (sem LVQ)', game: () => ({ lvq: false }) },
  fixoArco: { label: 'Fixo: sempre Arco', game: () => ({ commander: fixoArco() }) },
  bandido: { label: 'Bandido sem contexto', game: () => ({ commander: bandido() }) },
  lvq: { label: 'LVQ (Schkoppe)', game: () => ({ lvq: true }) }
};
