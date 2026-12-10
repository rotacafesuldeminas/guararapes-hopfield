# Exigências da Entertainment Computing (Guide for authors, lido em 10/12/2026)

Fonte: https://www.sciencedirect.com/journal/entertainment-computing/publish/guide-for-authors (ISSN 1875-9521; na página: CiteScore 5.1, Impact Factor 2.4; checar o quartil JCR em fonte própria).

## Ética e humanos
- "Studies in humans": pesquisa com humanos, dados ou material biológico exige conformidade legal, aprovação de comitê institucional e consentimento informado. **Nosso estudo não tem participantes humanos** (jogadores simulados): não se aplica aprovação ética. O manuscrito traz uma declaração dizendo isso. Um estudo futuro com jogadores precisará de comitê de ética.
- **Declaração de uso de IA generativa obrigatória no envio** (os autores respondem por tudo). Rascunho em `pagina-titulo.md`; usamos Claude Code, então precisa ser declarado.
- Declaração de interesses conflitantes, fontes de financiamento, autoria (mudanças de autoria só antes da aceitação, conforme a política da Elsevier).

## Revisão e formato
- **Revisão duplo-anônima:** página de título (autores, afiliações, agradecimentos, endereço completo do autor de correspondência, interesses) em arquivo separado; o manuscrito não pode ter nomes, afiliações, agradecimentos nem URL que identifique (o repositório no texto deve ser anônimo). Feito: `artigo.md` e `pagina-titulo.md`.
- Sem limite de palavras. Coluna única, **linhas numeradas**, seções numeradas (1, 1.1, 1.1.1), referências cruzadas pelo número.
- **Resumo ≤ 250 palavras** (propósito, procedimento, resultados com significância, conclusões; sem citações). Feito (checar contagem no `artigo.md`).
- **Palavras-chave:** 1 a 6, em inglês, sem expressões com "and"/"of".
- **Highlights obrigatórios:** arquivo separado com "highlights" no nome, 3 a 5 itens, até 85 caracteres cada. Feito: `highlights.md`.
- Resumo gráfico: opcional. Figuras: arquivos-fonte exigidos.
- **Dados de pesquisa, opção C:** depositar os dados em repositório e informar o link no envio; se não for possível, declarar o motivo. Plano: repositório MIT (seção 9, item 4), com `experimentos/` e `tools/`.
- Preprint: permitido (SSRN gratuito opcional; não conta como publicação prévia).
- Escopo: jogos de computador, métodos e ferramentas para entretenimento, empírico/técnico/estudo de caso. Um estudo sem humanos é aceitável, mas o texto não deve prometer nada sobre experiência do jogador (já não promete).

## Pendente
- Montar a lista de referências no estilo da revista (a partir de `referencias.md`).
- Contagem do resumo final, numeração de linhas na geração do arquivo de envio (Word/LaTeX).
- Autores: sobrenomes, e-mail, endereço completo, ORCID.
