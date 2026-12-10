// Perfis de jogador com um HÁBITO (uma fraqueza que depende de uma característica da situação).
// Servem ao experimento do comandante LVQ. Cada perfil joga bem, salvo no hábito.
// Os hábitos usam características diferentes do vetor de situação do LVQ:
//   tipo da ameaça (arco, cunha), visibilidade reduzida (mata/fumaça) e integridade da memória.

import { makeRng } from '../../src/engine/random.js';
import { segmentAt } from '../../src/game/route.js';

// wrong(g, th): chance de apertar a tecla errada nesta ameaça.
// lead(g, th): antecedência (s) com que aperta a tecla; Infinity = assim que a ameaça surge.
export function build({ wrong = () => 0, lead = () => Infinity }) {
  return seed => {
    const rng = makeRng(seed * 7919 + 17);
    const seen = new Map();   // ameaça (pelo instante de impacto) -> tecla decidida
    return g => {
      const s = g.state;
      let th = null;
      for (const x of s.threats) if (!th || x.t1 < th.t1) th = x;
      if (!th) return;
      if (!seen.has(th.t1)) seen.set(th.t1, rng.next() < wrong(g, th) ? (th.type + 1 + rng.int(2)) % 3 : th.type);
      const key = seen.get(th.t1);
      if (s.t < th.t1 - lead(g, th)) return;
      if (s.target !== key) g.giveOrder(key);
    };
  };
}

const lowVis = (g, th) => segmentAt(th.t1).hidden || !!th.smoke;
const needsSwitchTo = type => (g, th) => th.type === type && g.state.target !== type;

export const PERFIS = {
  // Hábito de TIPO: troca tarde para o Arco (ordem dispersa).
  fracoArco: { label: 'Troca tarde para o Arco', make: build({ lead: (g, th) => needsSwitchTo(2)(g, th) ? 0.22 : Infinity }) },
  // Hábito de TIPO: troca tarde para a cunha de assalto.
  fracoCunha: { label: 'Troca tarde para a Cunha', make: build({ lead: (g, th) => needsSwitchTo(1)(g, th) ? 0.22 : Infinity }) },
  // Hábito de CONTEXTO: descuidado na mata e na fumaça (aperta quase em cima do impacto).
  descuidadoMata: { label: 'Descuidado na mata e na fumaça', make: build({ lead: (g, th) => lowVis(g, th) ? 0.27 : Infinity }) },
  // Hábito de ESTADO: perde a cabeça quando a memória da tropa está desgastada.
  panico: { label: 'Entra em pânico com a memória desgastada', make: build({ wrong: g => g.state.integrity < 0.7 ? 0.3 : 0.03 }) },
  // Hábito de TIPO × CONTEXTO: troca tarde para o Arco, mas só na mata e na fumaça.
  arcoNaMata: { label: 'Troca tarde para o Arco, só na mata/fumaça', make: build({ lead: (g, th) => lowVis(g, th) && needsSwitchTo(2)(g, th) ? 0.22 : Infinity }) },
  // Hábito invertido pelo contexto: na mata/fumaça tarda para o Arco; em campo aberto, para a Cunha.
  // Sem olhar a situação, nenhum tipo é mais fraco que o outro (só o contexto decide).
  espelho: { label: 'Arco na mata/fumaça, Cunha em campo aberto', make: build({ lead: (g, th) => (lowVis(g, th) ? needsSwitchTo(2)(g, th) : needsSwitchTo(1)(g, th)) ? 0.22 : Infinity }) },
  // Controle: erra ao acaso, sem hábito.
  erra10: { label: 'Erra 10% ao acaso (controle)', make: build({ wrong: () => 0.10 }) }
};
