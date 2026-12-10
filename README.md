# Julio Blay — portfolio

Next.js 16 (App Router), Tailwind CSS 4, TypeScript. Static: every page is prerendered.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint && npm run typecheck
```

## Edit content

- `src/content/site.ts` — name, hero, about, contact, links, client logos.
- `src/content/projects.ts` — the five case studies. Each section is a list of blocks
  (`p`, `list`, `image`, `imagePair`, `stats`, `cards`); see `src/content/types.ts`.
- Images live in `public/images/<project>/`.

`tier` controls where a project appears on the home page: `featured` (large card),
`selected` (two-column cards) or `earlier` (list rows).

## Deploy

Import the repository on Vercel (no settings needed). Once the site has its own domain,
set `NEXT_PUBLIC_SITE_URL` (e.g. `https://julioblay.com`) so metadata, sitemap and robots
use it.
