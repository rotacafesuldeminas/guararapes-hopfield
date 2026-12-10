// Comandantes de referência que VEEM o contexto (experimentos 6 e 7; docs/artigo/preregistro-exp6.md).
// Todos seguem a mesma regra de exploração do LVQ e só escolhem entre os tipos permitidos pelas regras do jogo.
//
// O hábito dos perfis aparece quando a ameaça exige trocar de formação, isto é, quando o tipo dela difere do tipo da
// ameaça anterior (`spec.last`), e em certo contexto (mata/fumaça no instante do impacto). O vetor de situação do jogo
// NÃO contém o tipo da ameaça anterior (só a formação da última ordem) e mede a visibilidade no instante em que a
// ameaça surge, não no do impacto. Estes comandantes usam a informação exata:
//
// - oraculo(perfil): regra informada: conhece o hábito e tenta provocá-lo escolhendo o tipo. NÃO é um teto (não é ótima);
//   é só uma regra que usa a informação certa.
// - trocaSempre: escolhe sempre um tipo diferente do anterior (maximiza as trocas de formação exigidas, sem olhar o contexto).
// - tabelaContexto: bandido ε-guloso com uma tabela por (tipo anterior, mata/fumaça no impacto) × tipo (24 células),
//   taxa de erro suavizada (erros + 1)/(tentativas + 2). Representa o contexto sem ser uma rede.
// - lvqEstendido(...): o LVQ do jogo com 4 características a mais: tipo anterior (one-hot de 3) e visibilidade no impacto.

import { defaultPickType } from '../../src/game/spawner.js';
import { segmentAt } from '../../src/game/route.js';

export const lowVisImpacto = spec => !!(segmentAt(spec.t1).hidden || spec.smoke);
const pickRandom = (spec, rng) => defaultPickType(rng, spec.last, spec.allowed);

const wrap = decide => ({
  choose: (x, spec, rng, explore) => {
    if (rng.next() < explore) return { type: pickRandom(spec, rng), by: 'acaso' };
    return { type: decide(x, spec, rng), by: 'Schkoppe' };
  }
});

// Regras do oráculo: escolher, entre os tipos permitidos, o que provoca a troca no contexto do hábito.
const REGRAS = {
  // Tarda para o Arco (2): escolher Arco quando a ameaça anterior não foi Arco.
  fracoArco: (x, spec, rng) => (spec.allowed.includes(2) && spec.last !== 2 ? 2 : pickRandom(spec, rng)),
  // Mata/fumaça: Arco; campo aberto: Cunha (1). Só se a ameaça anterior não for do mesmo tipo.
  espelho: (x, spec, rng) => {
    const want = lowVisImpacto(spec) ? 2 : 1;
    return spec.allowed.includes(want) && spec.last !== want ? want : pickRandom(spec, rng);
  },
  // Troca tarde na mata/fumaça, qualquer tipo: na mata/fumaça, escolher um tipo diferente do da ameaça anterior.
  trocaLeve: (x, spec, rng) => {
    if (!lowVisImpacto(spec)) return pickRandom(spec, rng);
    const diff = spec.allowed.filter(t => t !== spec.last);
    return diff.length ? diff[rng.int(diff.length)] : pickRandom(spec, rng);
  }
};

export const trocaSempre = () => ({
  ...wrap((x, spec, rng) => { const d = spec.allowed.filter(t => t !== spec.last); return d.length ? d[rng.int(d.length)] : pickRandom(spec, rng); }),
  learn() {}
});

export const oraculo = perfil => {
  if (!REGRAS[perfil]) throw new Error('oráculo sem regra para o perfil ' + perfil);
  return { ...wrap(REGRAS[perfil]), learn() {} };
};

// A tabela guarda a chave de cada ameaça por identidade do vetor x (o jogo devolve o mesmo objeto em learn()).
export const tabelaContexto = () => {
  const n = new Map(), e = new Map(), ctx = new WeakMap();
  const key = (last, lv, t) => (last + 1) * 6 + (lv ? 3 : 0) + t;
  const base = wrap((x, spec) => {
    let best = spec.allowed[0], bv = -1;
    for (const t of spec.allowed) { const k = key(spec.last, lowVisImpacto(spec), t), v = ((e.get(k) || 0) + 1) / ((n.get(k) || 0) + 2); if (v > bv) { bv = v; best = t; } }
    return best;
  });
  return {
    choose: (x, spec, rng, explore) => { ctx.set(x, [spec.last, lowVisImpacto(spec)]); return base.choose(x, spec, rng, explore); },
    learn: (x, type, grade) => { const c = ctx.get(x); if (!c) return; const k = key(c[0], c[1], type); n.set(k, (n.get(k) || 0) + 1); if (grade === 'Erro') e.set(k, (e.get(k) || 0) + 1); }
  };
};

// Vetor estendido: o do jogo (8) + tipo anterior (3, one-hot; zeros no início) + visibilidade no impacto (1).
export const estende = (x, spec) => {
  const y = new Float64Array(x.length + 4);
  y.set(x);
  if (spec.last >= 0) y[x.length + spec.last] = 1;
  y[x.length + 3] = lowVisImpacto(spec) ? 1 : 0;
  return y;
};
