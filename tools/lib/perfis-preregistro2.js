// Perfil definido ANTES de qualquer dado, para a replicação pré-registrada 2 (docs/artigo/preregistro-exp3.md).
import { build } from './perfis-habito.js';
import { segmentAt } from '../../src/game/route.js';

const lowVis = (g, th) => segmentAt(th.t1).hidden || !!th.smoke;

// Hábito de CONTEXTO × TROCA: na mata e na fumaça, troca tarde de formação (0,22 s antes do impacto), seja qual for o tipo.
// Uma tabela de erros por tipo não vê vantagem em nenhum tipo (todos exigem troca na mesma proporção);
// o vetor de situação do LVQ traz a formação pedida e a visibilidade, então pode, em princípio, aprender
// "na mata, mande um tipo diferente da formação atual".
export const PERFIS2 = {
  trocaNaMata: { label: 'Troca tarde de formação na mata/fumaça (qualquer tipo)', make: build({ lead: (g, th) => lowVis(g, th) && g.state.target !== th.type ? 0.22 : Infinity }) }
};
