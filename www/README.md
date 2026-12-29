# nitida.pt

The NÍTIDA DIGITAL studio website, built with Astro and SCSS.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where things live

| What | Where |
|---|---|
| Design tokens (colours, fonts, radii) | `src/styles/_tokens.scss` |
| Shared styles (base, buttons, header, footer) | `src/styles/_*.scss` |
| Page styles | `src/styles/_home.scss`, `_services.scss`, `_works.scss`, `_about.scss`, `_contact.scss` |
| Languages: URLs and shared strings | `src/i18n/index.ts` |
| Page content, both languages | `src/views/*.astro` (`src/pages/` only wraps them) |
| Services copy and contact "needs" list | `src/data/services.ts` |
| Portfolio entries | `src/content/works/*.md` (schema in `src/content/config.ts`) |
| Contact form (Contact and Home) | `src/components/ContactForm.astro` |
| Home Recent work section | `src/components/RecentWork.astro` |
| Work screenshots | `public/media/` (900×517, plus optional `@2x` at 1800×1033) |
| Game of Life | `public/life.js` |
| Redesign spec | `docs/redesign-spec.md` |
| Design handoff | `../design_handoff_nitida_redesign/` |

## Adding a work

1. Add `src/content/works/<slug>.md` with `title`, `subtitle`, `description`, `technologies`, `services` (any of `wordpress`, `shopify`, `seo`, `brand`, `apps`), `order`, `image`, `backgroundPosition` and `link: [url, label]`, plus a `pt:` block with the Portuguese `subtitle` and `description` (required).
2. Put a 900×517 screenshot in `public/media/`. For sharp high-DPI display, also add `<name>@2x.webp` at 1800×1033.
3. To show it on the home page, add `highlight: <number>`. The lowest number gets the big card; remove the line to take it out.

## Version history

| Date | Change |
|---|---|
| 2026-09-22 | Redesign phase 1: flat blue system, new Home, Services, Works (with filters), About and Contact pages, SCSS design system. CINCA added to works. |
| 2026-11-24 | Godwit (own WordPress plugin, live on WordPress.org) added to works, first in the grid. |
| 2026-11-24 | Dame Más Gasolina (own web app) added to works, second after Godwit. |
| 2026-12-02 | Bombeiros Voluntários de Viana do Castelo (ahbvvc.com, WordPress) added to works, first in the grid. |
| 2026-12-02 | Está Marcado (own booking platform) added to works, second after AHBVVC. |
| 2026-12-29 | Home: Recent work section below the hero (Está Marcado, Godwit, AHBVVC), driven by the new `highlight` field. |
| 2026-12-29 | Home: Game of Life is a fixed background; short contact form after Recent work, sharing `ContactForm.astro` with the Contact page. |
| 2026-12-29 | Portuguese version under `/pt/`, with a PT/EN switch in the header. |
| 2026-12-29 | `/sitemap.xml` (both languages) and canonical tags. |
