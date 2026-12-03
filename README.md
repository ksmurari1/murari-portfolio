# Murari K — Portfolio (Astro)

Static site. Dark glowing hero with a "report canvas" showcase, warm editorial sections, case-study drill-through pages, light/dark toggle.

## Run (Windows PowerShell, Node 22+)
```
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs ./dist (upload to any static host)
```

## Edit content
All copy lives in `src/data/portfolio.ts`, mirroring the content master (.docx). Components never hold profile text.
- Show an email: set `links.email` to your address (hidden by default).
- Confirm `links.linkedin` before publishing.
- Add a certification section only after you have a verified credential.
- Change the brand colour: `--accent` in `src/styles/global.css`.
- Set your final domain in `astro.config.mjs` (`site`).

## Structure
- `src/pages/index.astro` — home; `src/pages/work/[slug].astro` — one page per case study
- `src/components/*` — one file per section
- `src/scripts/` — filters, tabs, count-up, theme toggle, hero particle field
