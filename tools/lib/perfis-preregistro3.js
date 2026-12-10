// Perfil do experimento 4 (docs/artigo/preregistro-exp4.md): como `trocaNaMata`, mas com antecedência ajustável (segundos antes do impacto em que a tecla é apertada; menor = mais tarde)
// (o de 0,22 s do experimento 3 era letal: o jogador vencia ~5% das partidas com qualquer comandante).
import { build } from './perfis-habito.js';
import { segmentAt } from '../../src/game/route.js';

const lowVis = (g, th) => segmentAt(th.t1).hidden || !!th.smoke;
export const trocaNaMataLeve = lead => ({
  label: `Troca tarde de formação na mata/fumaça, antecedência ${lead} s (qualquer tipo)`,
  make: build({ lead: (g, th) => lowVis(g, th) && g.state.target !== th.type ? lead : Infinity })
});
