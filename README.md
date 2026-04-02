# Portfolio

Personal developer portfolio: a single-page site with a neo-brutalist visual style (bold borders, offset shadows, bright accents), smooth scroll sections, and Framer Motion animations.

## Stack

- **React 19** + **TypeScript**
- **Vite 6** for dev and production builds
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** for hero, reveals, and micro-interactions

## Prerequisites

- Node.js 20+ (or current LTS) and npm

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Scripts

| Command        | Description                          |
|----------------|--------------------------------------|
| `npm run dev`  | Start the dev server with HMR        |
| `npm run build`| Type-check and build to `dist/`      |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint                           |

## Editing content

Most copy and structured data live in **`src/content.ts`**:

- `jobs` — experience (company, role, period, location, bullets)
- `projects` — featured work cards
- `education` — degrees and diplomas
- `stackGroups` — skills / tech groupings

Section layout, hero, and styling are assembled in **`src/App.tsx`**. Shared motion timing lives in **`src/motion/variants.ts`**.

## Fonts

Web fonts are loaded in **`index.html`** (Archivo Black and Familjen Grotesk).

## Deploying

`npm run build` outputs static assets in **`dist/`**. Host that folder on any static host (Netlify, Vercel, GitHub Pages, S3, etc.).

## License

Private project; all rights reserved unless you choose otherwise.
