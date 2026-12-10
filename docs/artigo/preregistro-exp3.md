# Pré-registro do experimento 3 (LVQ pequeno × bandido)

Escrito e commitado ANTES de rodar o experimento. Nada abaixo muda depois de ver os dados. O código congelado é o do commit que contém este arquivo
(`tools/experimento-lvq-pequeno.js`, `tools/lib/perfis-preregistro2.js`; `build` passou a ser exportado em `tools/lib/perfis-habito.js`, sem mudar comportamento).

## Por que
Uma análise exploratória e pós-hoc (`experimentos/prototipos/`, sementes 9000–9999) achou que, no perfil `espelho`, o LVQ com 1 protótipo por classe
vence o bandido por 7,9 p.p. (p < 0,001), e que o ganho some com 3 ou mais por classe. Isso não foi previsto. Este experimento testa se o achado se repete,
com sementes novas, com um segundo perfil de contexto definido antes dos dados e com amostra maior.

## Material congelado
- Sementes: 20000 a 21999 (2000 partidas por célula). As anteriores foram 1000–1999, 5000–5999 e 9000–9999; sem sobreposição. As mesmas sementes em todas as células.
- Comandantes: sorteio; bandido sem contexto; **LVQ pequeno** (1 protótipo por classe, 3 no total); **LVQ do jogo** (3 por classe, 9 no total). Taxas, exploração e vetor de situação iguais aos do jogo.
- Perfis (4): `espelho` (já existente); `fracoArco` (já existente, hábito de tipo); `erra10` (controle); **`trocaNaMata`** (novo, definido aqui).
- `trocaNaMata`: na mata ou na fumaça, aperta 0,22 s antes do impacto sempre que a formação pedida for diferente do tipo da ameaça; fora da mata, aperta assim que a ameaça surge.
  Por quê: uma tabela de erros por tipo não enxerga fraqueza em nenhum tipo (todos exigem troca na mesma proporção), mas o vetor de situação traz a formação pedida e a visibilidade,
  então o LVQ pode, em tese, aprender "na mata, mande um tipo diferente da formação atual". Não sabemos se aprende. Nenhuma partida desse perfil foi jogada antes da execução (só 3 partidas de teste de fumaça com sementes 99000, descartadas).
- Medida: vitória do jogador (menor é melhor para o comandante). Diferença de duas proporções independentes, IC de Wald, bilateral, α = 0,05, Holm dentro de cada família.

## Hipóteses
**Família primária (Holm sobre 4 testes)**
- **E1.** `espelho`: LVQ pequeno − bandido < 0 (replica o achado exploratório).
- **E2.** `trocaNaMata`: LVQ pequeno − bandido < 0.
- **E3.** `trocaNaMata`: LVQ do jogo − bandido < 0.
- **E4.** `espelho`: LVQ pequeno − LVQ do jogo < 0.

**Família secundária (Holm sobre 2 testes): hábito de tipo.** `fracoArco`: LVQ pequeno − bandido e LVQ do jogo − bandido. Resultado esperado, pela evidência anterior: ≥ 0 (o bandido é igual ou melhor).

**Controle (equivalência).** `erra10`: o IC 95% de (cada LVQ − sorteio) fica dentro de ±5 p.p. A margem é ±5 (e não ±4 como no experimento 1) porque 2000 partidas por célula dão
meia-largura do IC da diferença de cerca de 3 p.p.

## Regra de decisão
- E1 confirmada (p Holm < 0,05, Δ < 0): o artigo pode dizer que um LVQ pequeno supera a tabela por tipo em hábito de contexto, com a ressalva de que a configuração foi escolhida depois de uma análise exploratória, e a configuração do jogo (3 por classe) não tem essa vantagem se E4 e E3 não confirmarem.
- E1 não confirmada: o achado exploratório é reportado como não replicado. O artigo mantém a conclusão de que o LVQ não supera a tabela por tipo.
- E2 e E3 dizem se a vantagem aparece quando o hábito não pode ser capturado por uma tabela por tipo. Se E2 e E3 não forem confirmadas, o artigo diz que não encontramos situação em que o vetor de situação ajude.
- Resultado com sinal inverso (comandante da frente pior, p Holm < 0,05) é reportado como tal.
- Em qualquer caso, todos os conjuntos de sementes são reportados e nenhum teste é acrescentado depois dos dados. A decisão de mudar `perClass` no jogo (`src/config.js`) é do autor e só será tomada depois deste resultado.

## Fora do pré-registro (descritivo)
Efeito de cada comandante sobre o sorteio; curvas de erro por janela de tempo.

## Como rodar
```
node tools/experimento-lvq-pequeno.js 2000 experimentos/lvq-pequeno 20000
```
