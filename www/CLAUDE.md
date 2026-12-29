# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

The NÍTIDA DIGITAL studio website, built with Astro (static output). The homepage runs Conway's Game of Life as quiet background texture behind the hero.

The current design comes from the 2026 redesign:
- Design handoff: `../design_handoff_nitida_redesign/` (README with tokens and type scale, plus the HTML mockups).
- Implementation spec: `docs/redesign-spec.md`. Where the spec and the handoff README differ, the spec wins.

Phase 1 (Home, Services, Works, About, Contact) is built. Phase 2 (case study pages at `works/[slug]`, an SVG logo, a care plans page) is not.

## Architecture

- **src/components/Layout.astro**: shell for every page, taking these props:
  - `title`
  - `description`: meta description.
  - `active`: current nav item.
  - `cta`: `project`, which shows "START A PROJECT", or `contact`, which shows "CONTACT".
  - `stageHeader`: set on Home only. The page then renders `<Header>` itself, inside the life stage.
  - Layout also imports `src/styles/global.scss` and renders the footer on every page.
  - Layout also emits Open Graph / Twitter tags on every page: `og:title` and `og:description` come from the props, `og:image` is always `public/og-image.png` (the lime logo at 2x on `--blue`, 1200×630). The URLs are absolute because `site` is set in `astro.config.mjs`.
- **src/components/Header.astro / Footer.astro**: shared header (with a mobile menu at 640px and below) and footer.
- **src/components/ContactForm.astro**: the EmailJS enquiry form and its script, shared by Contact (full) and Home (`short`, no needs chips). EmailJS loads on first focus in the form. One per page (fixed ids). Styles in `_contact.scss`.
- **src/components/RecentWork.astro**: Home's Recent work section (styles in `_home.scss`). Shows works with a `highlight` number, lowest first: the first gets the big card, the rest go two per row, so an odd total looks best. Independent of the /works `order`; needs `image` and `link`.
- **src/pages/**:
  - `index.astro`: Home, the life stage (full viewport; the empty space around the hero is intentional, it's where the game shows), then Recent work and a short contact form. The game's canvas is `position: fixed` at `z-index: -1`, so content scrolls over it; don't give `.home-stage` or `.recent` a background.
  - `services.astro`
  - `works.astro`: card grid, no filters (removed 2026-09-25); each card has `id={slug}` for `/works#slug` links.
  - `about.astro`
  - `contact.astro`: EmailJS form (name, email, needs chips, project text; timeline/budget removed 2026-09-25).
  - `hosting.astro`: Cloudways affiliate page, kept live but not in the nav.
  - `qrn.astro`: WhatsApp redirect.
  - `privacy.astro`: privacy notice, copied from maumarketing.pt/en/privacy (same controller). Linked from the footer's legal line. Differences from MAU: the form's needs are listed, and GA retention is 2 months (GA default). Update it whenever a tracker, form provider or host changes.
- **src/content/works/*.md**: portfolio entries. The schema is in `src/content/config.ts`: `title`, `subtitle`, `description`, `technologies`, `services` (the filter keys wordpress/shopify/seo/brand/apps), `order`, `image`, `backgroundPosition`, `link`, `highlight` (home page). Entries sort by `order` ascending, and negative numbers are allowed.
- **src/data/services.ts**: the seven services and the contact form's "needs" list (ends with "Other"). Each card shows its own `kind` tag (CREATE, SELL, RUN…; no numbers). `title` may contain `<br>` to balance titles on two lines (rendered with `set:html`). `proof` links to a Works card by slug, or is `null`, which hides the proof row.
- **src/lib/media.ts**: `twoXSrc()` finds `<name>@2x.<ext>` next to a `/media` image to build a 2x srcset.
- **src/styles/**: SCSS compiled by Astro through `sass`.
  - `global.scss` pulls in `_tokens`, `_base`, `_buttons`, `_header`, `_footer`, plus one partial per page (`_home`, `_services`, `_works`, `_about`, `_contact`, `_privacy`, `_consent`).
  - Page styles belong in their own partial, not in global.scss.
- **public/life.js**: the Game of Life engine and control tray.
  - Two `Uint8Array` buffers, 10px cells, B3/S23 with wraparound edges, 13% random seed, 240ms per generation.
  - It reseeds only when the width changes, because mobile URL-bar height changes would otherwise flash the grid.
  - It starts paused under reduced motion and pauses while the tab is hidden.
  - Tray: an MS speed input and SPAWN GLIDER (no pause button) (10–1000, default 240; applied live on `input`).
  - Spawned gliders are lime and stay lime (Immigration colouring: survivors keep their colour, a newborn takes its parents' majority colour). They spawn in the top 10–45% of the stage, clear of the hero.
  - Loaded as `/life.js?v=<build time>` from `index.astro`, because `public/` files aren't hashed and a stale cached copy breaks the page.
- **public/app.js**: stub loaded only by the pre-2026 homepage; if a browser still has that page cached, it refreshes it once. Delete a few months after the 2026-09-25 launch.
- **public/media/**: work screenshots at 900×517, with optional `@2x` versions at 1800×1033.

## Design rules

- The page ground is flat `--blue` everywhere; there is no gradient.
- Text on blue is always `--ink`. Never put white text directly on the blue.
- Game of Life cells (`--cell`) are always lighter than the ground.
- Lime (`--lime`) is used only for actions and for accents on dark panels.
- Fonts: Instrument Sans for prose and headings; Fira Code, uppercase and tracked, for nav, eyebrows, buttons and meta. Form field labels are the exception: sentence-case Instrument Sans, white, for readability.
- Every CTA goes to `/contact`. Labels are `START A PROJECT` or `CONTACT`, except the Services MORE card, which uses `ASK ABOUT IT` (an invitation to talk, not a project start). No tickets and no call booking.
- `--paper` and `--radius-6` are reserved for the phase 2 case studies.
- `_tokens.scss` also keeps a legacy variable block because `hosting.astro`'s scoped styles still use it. Don't remove it while that page exists.

## Copy

- The brand name is always uppercase: NÍTIDA.
- Prefer subject-less phrasing over "we do…"; plain, with a little wit. Avoid slogan-y lines and "X, not Y" constructions.
- No reply-time promises on Contact.

## Development Commands

```bash
npm run dev        # dev server (http://localhost:4321)
npm run build      # production build to dist/
npm run preview    # preview the build
```

## Analytics (GA4, G-2JX2904MC2)

- The tag loads from `src/components/ConsentBanner.astro` (ported from maumarketing.pt), only after the visitor clicks Accept, and only in production builds (`import.meta.env.PROD`); `npm run dev` sends nothing. The choice is in `localStorage` (`nitida-consent`); Decline clears `_ga*` cookies. The footer's "Cookies" button (`[data-consent-open]`) reopens the banner. Styles in `_consent.scss`.
- All event calls use `window.gtag?.()`, so they're dropped until consent.
- Custom events:
  - `cta_click` (`cta_location`: header/footer/page, `cta_text`): any `a[href="/contact"]`, via a delegated listener in `Layout.astro`.
  - `contact_click` (`method: email`, `cta_location`): `mailto:` links, same listener.
  - `life_control` (`control`: `open_tray` / `spawn_glider` / `set_speed` with `value`): `public/life.js` tray.
  - `generate_lead` (`method: contact_form`, `form_location`: contact/home): EmailJS success in `ContactForm.astro`.
- No Consent Mode: without consent, GA gets nothing at all (not even cookieless pings).

## Technical Notes

- The contact form keeps the existing EmailJS service and template IDs, and sends through `emailjs.send()`:
  - `subject`: "Project enquiry", followed by the ticked needs.
  - `message`: the project text followed by the needs, timeline and budget.
  - Don't submit it during testing: every submit sends a real email to info@nitida.pt.
- The Astro dev server's content cache can go stale after bulk edits to `src/content/`, and pages then show 0 works or return 500. Restarting the dev server fixes it.
- Work images use `?v=<build time>` for cache-busting and `loading="lazy"`. Full-page headless screenshots will show blank cards below the fold unless the page is scrolled first.
