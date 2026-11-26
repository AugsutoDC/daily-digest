# Automação diária — ponto. (09h)

Atualiza a edição do site estático e publica no GitHub Pages sem servidor ligado.

## Como criar no Cursor

1. Abra [cursor.com/automations](https://cursor.com/automations) (ou `/automate` no chat).
2. Trigger: **Scheduled**
3. Cron (horário de Brasília):

```text
CRON_TZ=America/Sao_Paulo 0 9 * * *
```

4. Repository: **AugsutoDC/daily-digest** (branch `main`)
5. Cole o prompt abaixo em Instructions.
6. Salve e ative.

> Automações cobram uso de Cloud Agent. Confira o pricing da sua conta.

## Prompt da automação

```text
Você atualiza a edição diária do jornal "ponto." neste repositório.

## Objetivo
Pesquisar notícias reais do dia e atualizar `src/data/edition.ts` (e, se necessário, lições em `src/App.tsx`). Depois commit + push em `main` para o GitHub Pages republicar sozinho.

## Data
Use a data de hoje no fuso America/Sao_Paulo.
- `editionMeta.date`: YYYY-MM-DD
- `editionMeta.label`: ex. "Sexta, 27 nov"
- Incremente `editionMeta.number` em +1 em relação ao valor atual no arquivo.

## Conteúdo obrigatório (tom neutro em política)
1. **Hero** — 1 destaque do dia (tech OU política mais importante), com:
   - title, context, whyItMatters, sourceLabel, sourceUrl reais
2. **Tecnologia** — 3 bullets diferentes do hero, com fontes
3. **Política** — BR + mundo, fatos sem partido/opinião, tags BR/MUNDO
4. **Futebol** — Brasileirão Série A (tabela topo + destaque + próximo jogo relevante), dados reais e links (CBF/ge)
5. **Curiosidade** — 1 curiosidade global (nova ou antiga), com fonte
6. Atualize `zapSummaryLines` para refletir o dia

## Aprendizado
Mantenha a estrutura de Finanças / Inglês / Chinês diários + rodízio (Programação/DevOps, IA, Música).
Se fizer sentido, avance 1 lição nova por tema do rodízio do dia (sem reescrever tudo).
Exercício já aparece automaticamente em qui/dom via `reviewDay`.

## Música
A rotação em `musicSelections` / `editionDay` já escolhe a faixa; não force Tim Bernardes todo dia.

## Regras
- Prefira fontes primárias/oficiais (gov.br, CBF, agências, veículos estabelecidos).
- Não invente placares nem números: se não achar dado confiável, diga isso no texto e linke a fonte.
- Não altere o layout/CSS além do necessário para o conteúdo.
- Ao terminar: `git add`, commit descritivo (ex. "Edição 030 — 27 nov 2026"), `git push` para `origin`/`github` na branch `main`.
- Responda no final com: data da edição, 4 bullets do dia, URL https://augsutodc.github.io/daily-digest/
```

## Verificar se rodou

- Histórico da Automação em cursor.com/automations  
- Actions: https://github.com/AugsutoDC/daily-digest/actions  
- Site: https://augsutodc.github.io/daily-digest/
