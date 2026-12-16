# Subagja Eric Dallan — Technical Portfolio & CV

Interactive multi-page technical portfolio built with React, TypeScript, Vite, Tailwind CSS v4, and shadcn/ui.

## Structure

- `/` — Overview (role summary, career timeline snapshot, key metrics, quick jump to case studies)
- `/experience` — Work history & technical stack
- `/enterprise` & `/enterprise/:slug` — NDA-safe enterprise case studies (`E1`–`E5`)
- `/commercial` & `/commercial/:slug` — Live demos & commercial software case studies (`01`–`05`)
- `/analyst` — System analysis, SDLC & enterprise architecture portfolio
- `/contact` — Direct channels & availability

Supports English / Indonesian (`EN` / `ID`) language switching and Dark / Light themes.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Deployment

Pushes to `main` automatically build `dist/` and deploy to GitHub Pages via `.github/workflows/deploy-pages.yml`.
