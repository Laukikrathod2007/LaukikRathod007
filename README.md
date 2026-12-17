# Laukik Rathod · Portfolio

Personal portfolio of Laukik Kishor Rathod, AI engineer and full-stack developer from Pune.
React 19 + TypeScript + Vite 8 + Tailwind CSS 4, with Motion and Lenis for animation and scrolling.

## Run locally

Requires [Bun](https://bun.sh) (the repo ships a `bun.lock`).

```bash
bun install
bun run dev        # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `bun run dev` | Dev server on port 3000 |
| `bun run build` | Production build into `dist/` |
| `bun run preview` | Serve the production build locally |
| `bun run lint` | Type-check with `tsc --noEmit` |
| `node --import tsx --test src/**/*.test.ts` | Run the unit tests |

## Editing content

Almost all copy lives in `src/data/portfolio.ts`: profile, experience, projects, achievements and communities.

- **Resume:** replace `public/Laukik-Rathod-Resume.pdf`. `PROFILE.links.resume` points to it.
- **Project screenshots:** add images to `public/projects/` and list them in that project's `screenshots` array.
- **Brand mark:** `src/components/BrandMark.tsx` (flat SVG, follows the theme colour).
- **Tab icons:** `public/favicon-32.png`, `public/favicon-192.png`, `public/apple-touch-icon.png`.

No API keys or environment variables are needed. The GitHub activity card fetches public data in the browser.
