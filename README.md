# ponto. — daily digest (site estático)

Jornal diário pessoal: atualidades, aprendizado e música do dia.  
Site **estático** (Vite) pronto para **GitHub Pages** — sem servidor ligado 24h.

## Link no celular (GitHub Pages)

Depois do deploy:

**https://augsutodc.github.io/daily-digest/**

## Rodar local

```bash
npm install
npm run dev
```

## Build estático

```bash
npm run build
```

Artefatos em `dist/`. O workflow `.github/workflows/deploy-pages.yml` publica automaticamente a cada push em `main`.

## Atualizar a edição do dia

Edite `src/data/edition.ts` e faça push em `main`. O Actions reconstrói o site.

## Stack

Vite · React 19 · TypeScript · Tailwind CSS 4 · GitHub Pages
