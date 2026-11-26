# ponto. — edição do dia

Protótipo de jornal diário pessoal: atualidades (tecnologia, política, futebol, curiosidade), trilhas de aprendizado e uma música do mundo.

Baseado no layout do Figma Make `ponto.`, com conteúdo da edição de **26 de novembro de 2026** alimentado por fontes públicas.

## O que tem nesta edição

- **Hero:** lançamento do GPT-6.2 Astra e Sol (OpenAI)
- **Tecnologia:** diretrizes do MEC, recomendações da CGU, licenças de chips
- **Política:** ajuste fiscal, jornada 5×2, tensão tarifária (tom neutro)
- **Futebol:** Flamengo campeão do Brasileirão 2026; final da Libertadores (Palmeiras × Estudiantes)
- **Curiosidade:** petricor / geosmina
- **Aprenda hoje:** Finanças, Inglês, Chinês + rodízio (DevOps / IA / Música)
- **Exercício:** aparece em quintas e domingos (revisão do rodízio)
- **Música do dia:** seleção rotativa internacional
- **Versão Zap:** resumo copiável para WhatsApp

## Como rodar

```bash
npm install
npm run dev
```

Abre em [http://127.0.0.1:3847](http://127.0.0.1:3847).

## Atualizar a edição

Edite `src/data/edition.ts` com o conteúdo do dia (notícias, fontes, futebol). As lições de aprendizado e o rodízio ficam em `src/App.tsx` (constantes `dailyLessons`, `cycleLessons`, `musicSelections`).

## Stack

Vite · React 19 · TypeScript · Tailwind CSS 4
