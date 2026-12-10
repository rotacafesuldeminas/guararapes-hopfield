# Pré-registro dos experimentos 6 e 7 (o que limita o LVQ)

Escrito e commitado ANTES de rodar. Nada abaixo muda depois de ver os dados.
Código congelado: o commit que contém este arquivo (`tools/experimento-contexto.js`, `tools/experimento-serie.js`, `tools/lib/comandantes-contexto.js`).
**Posteriores ao desenho dos experimentos 1 a 5**: foram decididos depois de vermos os resultados deles, e são rotulados assim no artigo.

## Por que
A seção 7.2 lista razões plausíveis, não testadas, para o LVQ não superar a tabela por tipo:
1. o comandante só controla o tipo da ameaça, então o vetor de situação tem pouco em que agir;
2. um hábito que depende de duas características exige mais dados do que uma partida de 120 s;
3. o LVQ-1 com taxa decrescente é lento demais (testada no experimento 5: variantes mais rápidas não ajudam).

Ao desenhar estes testes, lendo o código, achamos uma quarta razão que não tínhamos considerado, e que tratamos como candidata (não como resultado):
o hábito dos perfis `espelho` e `trocaLeve` depende de a ameaça exigir uma **troca de formação**, isto é, de o tipo dela diferir do tipo da ameaça anterior, e da visibilidade **no instante do impacto**.
O vetor de situação do jogo (8 características) contém a formação da última ordem, não o tipo da ameaça anterior, e mede a visibilidade no instante em que a ameaça surge, não no do impacto.
4. **o vetor de situação não contém a informação de que o hábito depende.**

## Material congelado
- Rede do jogo: `LVQ_CFG` (3 protótipos por classe; α = max(0,03; 0,3/(1 + n/40))). Nenhuma mudança em `src/`.
- Comandantes (todos com a regra de exploração do jogo; só escolhem entre os tipos permitidos):
  `sorteio`; `bandido` (ε-guloso, taxa suavizada, por tipo); `lvq3` (LVQ do jogo); `lvqExt` (o mesmo LVQ com 4 características a mais: tipo da ameaça anterior em one-hot e visibilidade no impacto, dimensão 12);
  `tabela` (ε-guloso, taxa suavizada, por tipo anterior × visibilidade no impacto, 24 células); `oraculo` (regra informada, abaixo); `trocaSempre` (sempre um tipo diferente do anterior); `fixoArco` (sempre Arco).
- Regra informada (`oraculo`; não é ótima, não é um teto): `fracoArco`: Arco quando o tipo anterior não foi Arco; `espelho`: Arco em mata/fumaça e Cunha em campo aberto, quando o tipo anterior for diferente; `trocaLeve`: em mata/fumaça, um tipo diferente do anterior. Fora desses casos, o sorteio do jogo.
- Perfis: `fracoArco`, `espelho`, `trocaLeve` (0,27 s). Mesmas definições dos experimentos anteriores.
- Medida: vitória do jogador (menor é melhor para o comandante). Diferença de duas proporções independentes, IC de Wald, bilateral, α = 0,05, Holm dentro de cada família.
  (No experimento 7 as partidas 1 e 5 de uma série não são independentes; tratamos como independentes.)

## Experimento 6 (ceilings de informação e de alavanca, uma partida de 120 s)
Sementes 70000 a 71999 (2000 partidas por célula), as mesmas em todas as células. 8 comandantes × 3 perfis = 48000 partidas.
- **R1 (Holm sobre 3 perfis):** `oraculo` − `sorteio` < 0. Registramos, por perfil, se o IC superior fica abaixo de −10 p.p. ("baixou ≥ 10 p.p.").
- **R2 (Holm sobre 2, `espelho` e `trocaLeve`):** `lvqExt` − `lvq3` < 0.
- **R3 (Holm sobre 2, `espelho` e `trocaLeve`):** `tabela` − `bandido` < 0.
- Descritivo, sem inferência: `trocaSempre`, `fixoArco`, `bandido` e `oraculo` contra o sorteio; `lvqExt` − bandido.

## Experimento 7 (mais dados: séries de partidas)
800 séries de 5 partidas seguidas contra o mesmo jogador; o comandante não é reiniciado dentro da série; sementes 80000 a 83999 (série s, partida k: 80000 + 5s + k); perfis `espelho` e `trocaLeve`;
comandantes `sorteio`, `bandido`, `lvq3`, `lvqExt`, `tabela`. Cerca de 270 atualizações do LVQ ao fim de 5 partidas (cerca de 54 por partida, medidas).
- **T1 (Holm sobre 4: `lvq3` e `lvqExt` × `espelho` e `trocaLeve`):** vitória na partida 5 − vitória na partida 1 < 0 ("mais experiência ajuda").
- **T2 (Holm sobre 2):** na partida 5, `lvqExt` − `bandido` < 0.
- Descritivo: `lvq3` − bandido, `tabela` − bandido, bandido − sorteio, na partida 5.

## Regra de decisão
- **R1.** Se a regra informada não baixar ≥ 10 p.p. num perfil **e** `trocaSempre` e `fixoArco` também não, o artigo diz que, para esse perfil, escolher só o tipo dá pouca alavanca (sustenta a razão 1 apenas para esse perfil, sem afirmar que nenhuma política baixa mais: nossas regras não são ótimas). Se alguma delas baixar ≥ 10 p.p., a alavanca basta e a razão 1 não explica o resultado do LVQ nesse perfil.
- **R2 confirmada** num perfil: o vetor do jogo não traz a informação de que o hábito depende (razão 4 sustentada); mudar o vetor seria uma melhoria possível do jogo, decisão do autor. **Não confirmada em nenhum:** a razão 4 não explica o resultado.
- **R3 confirmada:** um modelo com a informação certa aprende o hábito em uma partida, então os dados de 120 s não são a barreira para uma tabela. **Não confirmada:** o hábito é difícil de aprender em 120 s mesmo com a informação certa (favorece a razão 2).
- **T1 confirmada** para um LVQ num perfil: mais dados ajudam esse LVQ (razão 2 sustentada nesse perfil). Nenhuma confirmada: sem evidência de que 5 partidas (cerca de 270 atualizações) ajudem; dizemos que é a faixa testada.
- Resultado de sinal inverso é reportado como tal. Nenhum teste é acrescentado depois dos dados. Nenhuma mudança em `src/` é decidida aqui.
- Contagem: o experimento 6 soma 7 testes com p-valor e o 7 soma 6 (cerca de 93 no artigo, contando o que já havia).

## Como rodar
```
node tools/experimento-contexto.js 2000 experimentos/contexto 70000
node tools/experimento-serie.js 800 experimentos/serie 80000 5
```
