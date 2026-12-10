# Esqueleto do artigo (alvo: Entertainment Computing, Elsevier)

Estado: rascunho de estrutura. Nada aqui foi escrito como texto final. O artigo será submetido em inglês.
Antes de escrever: ler as diretrizes para autores da revista e confirmar quartil e escopo na JCR (Portal CAPES).
Reserva: IEEE Latin America Transactions. Versão curta possível no SBGames.

## Título provisório
A game whose troop is a Hopfield network: associative-memory mechanics and a learning adversary (LVQ)

## Mensagem central (uma frase)
Conceitos de redes neurais (Hebb, energia, atratores, falsas memórias, capacidade) viraram mecânicas de jogo
com parâmetros calibrados pela análise da rede, e um comandante inimigo baseado em LVQ adapta a dificuldade
ao hábito do jogador.

## Contribuições que os dados sustentam
| # | Afirmação | Evidência | Força |
|---|---|---|---|
| C1 | Mapeamento conceito → mecânica (soldado = neurônio, formação = memória, golpe = ruído, derrota = falsa memória/esquecimento) | Projeto do jogo, `src/net`, `src/game` | Design, sem teste empírico |
| C2 | Os parâmetros do jogo têm respaldo na teoria: `WEAR.zero` = 0,062 cai no joelho da curva de esquecimento (99% a 0,050; 80% a 0,062; 52% a 0,070); o golpe "Erro" (38 neurônios) fica logo dentro da bacia (79% de retorno sem desgaste); 0,35 s de convergência da ordem cabe em `MIN_SWITCH_GAP` = 0,8 s | `experimentos/hopfield/` | Boa, reprodutível |
| C3 | A implementação reproduz o limite clássico de Hebb (α ≈ 0,14) | `experimentos/hopfield/capacidade.csv` | Verificação, não novidade |
| C4 | O LVQ explora hábitos ligados ao tipo da ameaça: −22 e −20 p.p. de vitória do jogador (Arco, Cunha), replicado com sementes novas (p Holm < 0,001); efeito nulo ou pequeno nos controles | `experimentos/lvq/`, `experimentos/lvq-replicacao/` | Forte, mas o bandido sem contexto faz igual ou melhor |
| C5 | Com hábito invertido pelo contexto (`espelho`) o LVQ derruba o jogador em 17 p.p. sobre o sorteio, mas **a vantagem sobre o bandido não se replicou**: −5,3 p.p. nas sementes originais (p = 0,017), −3,3 p.p. na replicação pré-registrada (p = 0,139, P2 não confirmada) | `experimentos/lvq-contexto/`, `experimentos/lvq-replicacao/`, `preregistro-exp1.md` | Não sustentada. Reportar como resultado negativo |

## Estrutura
1. **Introduction.** Jogos como veículo de redes neurais; lacuna: jogos educativos de IA costumam ilustrar a rede, não deixar que ela seja a mecânica. Contribuições C1 a C5.
2. **Background.** Hopfield (regra de Hebb, energia, atratores, capacidade); LVQ-1; ajuste dinâmico de dificuldade. Referências a levantar e verificar: Hopfield (1982), Kohonen (LVQ), livro-texto da disciplina (Silva, Spatti e Flauzino), literatura de DDA em jogos.
3. **Game design.** Tema (Batalha dos Guararapes, 1648), ritmo e rampa de dificuldade, formações como memórias, ordem como termo externo, ruído dos golpes, desgaste de W, derrotas. Tabela conceito → mecânica. Fatos históricos só os já usados no jogo e marcados como verificados; o resto fica pendente.
4. **The adversary.** Vetor de situação (8 características), LVQ-1 com taxa decrescente e exploração, "lição aprendida".
5. **Network analysis (experimento 2).** Capacidade, censo de atratores, bacia, esquecimento, resposta à ordem. Figuras: capacidade × α; bacia × k por desgaste; esquecimento × RMS com `WEAR.zero` marcado.
6. **Adversary evaluation (experimento 1).** Perfis com hábito, linhas de base (sorteio, fixo Arco, bandido), curva de aprendizado. Figuras: taxa de vitória por perfil e comandante; erro por janela de tempo.
7. **Discussion.** O que o LVQ acrescenta sobre uma tabela por tipo (nada que a replicação sustente; em Arco, o bandido sem contexto chega a ser melhor, p Holm = 0,025); lição de desenho: o comandante só escolhe o tipo, então hábitos sem relação com o tipo não são exploráveis.
8. **Limitations.** Sem avaliação com jogadores humanos; perfis de jogador são bots, três deles desenhados por nós; a vantagem do LVQ sobre o bandido não se replicou (P2); a margem de equivalência de ±4 p.p. do pré-registro era estreita demais para 1000 partidas (nenhum controle foi declarado equivalente, e `descuidadoMata` ficou em +4,1 p.p., p = 0,033, p Holm = 0,100); ICs do estudo de capacidade subestimados (padrões dentro da mesma rede não são independentes); raio da bacia só em passos de 5 a 10 neurônios.
9. **Conclusion e trabalho futuro.** Estudo com jogadores (exige comitê de ética), mais perfis pré-especificados, mais formações.

## Pendências antes de escrever
- [x] Pré-especificar os perfis de hábito e repetir com outro conjunto de sementes (feito: `preregistro-exp1.md`, sementes 5000–5999; P2 não confirmada).
- [ ] Corrigir os ICs do estudo A (agrupar por rede) ou removê-los.
- [x] Medir a bacia em passos de 1 neurônio perto de k = 38 a 55 (feito: seção B2 de `experimentos/hopfield/resumo.md`).
- [x] Gerar as figuras a partir dos CSV de `experimentos/` (`node tools/figuras-artigo.mjs en|pt`, saída em `docs/artigo/figuras/`).
- [ ] Conferir se Entertainment Computing exige avaliação com usuários para artigos de jogo.
- [ ] Levantar e verificar as referências (não citar nada de memória).
- [ ] Combinar autoria e orientação com o professor da disciplina.
- [ ] Confirmar fatos históricos usados no texto com fonte.

## Como reproduzir
```
node tools/experimento-lvq.js 1000 experimentos/lvq fracoArco,fracoCunha,descuidadoMata,panico,erra10
node tools/experimento-lvq.js 1000 experimentos/lvq-contexto arcoNaMata,espelho,erra10
node tools/experimento-lvq.js 1000 experimentos/lvq-replicacao todos 5000
node tools/figuras-artigo.mjs en
node tools/experimento-hopfield.js 500 experimentos/hopfield
```
Semente fixa; cada rodada leva de 3 a 15 minutos.
