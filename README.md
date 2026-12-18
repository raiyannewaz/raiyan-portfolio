# raiyan.dev portfolio

Built from the Stitch mock (`portfolio.html`) using the mock's exact markup, Tailwind tokens and custom CSS.

## Just open it
Open `index.html` in a browser (or VS Code Live Server). No build needed; `css/styles.css` is already compiled.

## Structure
- `index.html` / `project.html` — generated pages (don't edit by hand)
- `src/partials/` — one file per section: `header, hero, about, academics, projects, research, syslog, tools, contact, footer, cursor`
- `src/pages/project.html` — the "under construction" page body
- `src/input.css` — Tailwind entry + the mock's custom CSS + cursor styles
- `tailwind.config.js` — colours, spacing, fonts copied from the mock
- `js/` — `nav, terminal, particles, reveal, cursor, project` (one job per file)

## Editing
```
npm install
npm run build     # re-assembles the pages and recompiles Tailwind
```
Edit a file in `src/partials/`, run the build, done.

## Before publishing
- Project card images are still the Stitch-hosted URLs from the mock and may expire. Save them into `assets/` and update `src/partials/projects.html`.
- Replace the placeholder email / GitHub / LinkedIn / resume links in `src/partials/contact.html`.
