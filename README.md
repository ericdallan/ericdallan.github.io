# Subagja Eric Dallan — Technical Portfolio & CV

Interactive multi-page technical portfolio built with React, TypeScript, Vite, Tailwind CSS v4, and shadcn/ui — deployed live at **https://ericdallan.github.io/**.

## Structure

- `/` — Overview (role summary, career spec strip, quick entry cards, 1-click **Print / PDF CV**)
- `/experience` — LinkedIn-verified work history & technical stack
- `/enterprise` & `/enterprise/:slug` — 5 NDA-safe PT Niramas Utama enterprise case studies (`E1`–`E5`) + interactive **CAR Workflow Simulator** on `E1`
- `/commercial` & `/commercial/:slug` — Live demos (**MerchStudio 2D/3D**, **SmartPOS Hybrid**, **Sistem Keuangan Keluarga**, **Website Iklan JMRB**, **Footballnesia**, **SIBKAT Cianjur GIS Portal**, `inni Akun Digi`, `inni POS`, Company Profile) & 11 architecture case studies (`01`–`11`) + interactive **POS Sync Lock Simulator** on `01`
- `/analyst` — System analysis, UML/ERD & Figma blueprints
- `/arcade` — 10 interactive minigames split into **Work Simulations** (`Ops Dispatch`, `SAP 40-Char`, `Audit Catch`) and **Classic Arcade** (`Penalty / Free Kick`, `Goalkeeper POV`, `Basketball`, `Duck Hunt`, `Pixel RPG`, `Bug Hopper`, `Snake`)
- `/contact` — Direct channels with one-click email copy

Includes `EN`/`ID` bilingual switching, Dark/Light themes, `Ctrl+K` Command Palette, persistent Lo-Fi & YouTube playlist player, and ATS A4 PDF printing.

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
