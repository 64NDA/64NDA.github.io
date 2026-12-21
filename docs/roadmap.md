# Roadmap

A living list: reorder, add or drop items as the site evolves. Each item is one branch and one pull request. Rows are in the order they'll be built; numbers stay fixed because code comments refer to them ("roadmap 4"). Decisions behind it: [ADR 0001 (stack)](adr/0001-stack.md), [ADR 0002 (content model)](adr/0002-content-model.md), [ADR 0003 (Obsidian, Log, project pages)](adr/0003-obsidian-log-and-project-pages.md), [ADR 0004 (content folders)](adr/0004-content-folders.md). Visual design: [design.md](design.md).

## Goal

A personal site that is both a resume and a place to write: typed content data is the single source of truth for the home page, the web resume and the resume PDF; writing happens in an Obsidian vault and reaches the site as reviewed pull requests, rendered with rich, sometimes interactive, elements.

## Done

| # | Branch | What |
|---|---|---|
| 0 | `docs/plan` | Roadmap and ADR 0002 |
| 1 | `feat/layout` | `layout.tsx` metadata from `profile`, header and footer, template assets removed, AZ favicon |
| 1b | `design/foundations` | Design prototyped in Figma; `docs/design.md`; ADR 0003; colours (Dusk & peach, light and dark) and fonts (Source Serif 4 / Source Sans 3 / JetBrains Mono) in `globals.css` and `layout.tsx` |
| 2 | `feat/home` | Home page per design: sidebar (name, nav, links, two-track timeline to scale, server-rendered), project cards; always dark; bare root layout, header/footer removed; `track`, `timeline`, `timelineLabel` and `status` in the content |
| 3 | `chore/deploy-on-push` | Deploy on every push to `main` and monthly (v1 site replaced); `/resume/` redirects to the PDF and the Log nav item is hidden until their pages exist |

## Next

| # | Branch | What |
|---|---|---|
| 4 | `feat/log` | Content folders (ADR 0004) and `src/lib/content.ts`; Markdown renderer basics; pages for each log, note and piece of writing (`/projects/[p]/log/[id]`, `/notes/[id]`, `/writing/[slug]`); drafts excluded; entries written by hand in the repo for now; first Vitest tests; writing stream on the home page; brings back the Log nav item |
| 5 | `feat/project-pages` | `/projects/[slug]`: card data + `writeup.md` + the project's logs; slim `Project` type, move OWAI and NBA case studies into write-ups; cards link to their page (restores v1's project URLs) |
| 8 | `feat/resume-page` | First: content dates as `{ year, month }` instead of `"Jun 2025"` (typos caught by `tsc` at the exact line; drops `parseMonth`). Then `/resume` generated from the same data, with a print stylesheet; replaces the `/resume/` redirect |
| 9 | `feat/resume-pdf` | CI prints `/resume` to PDF with Playwright, replacing the hand-exported PDF |
| 6 | `feat/obsidian-syntax` | Callouts, wikilinks, image embeds (images next to notes, copied at build); figures with captions |
| 7 | `feat/vault-sync` | `npm run sync-vault`: copy `publish: true` notes and their images from the vault's matching folders (same tree as `src/content/`) to a branch and open a PR; later run by an agent |
| 10 | `feat/seo` | Per-page metadata, sitemap, robots.txt, RSS feed for the writing stream |
| 11 | `feat/og-image` | Generated link-preview card |
| 12 | `feat/theme-toggle` | Light/dark switch (the site is always dark until then; light values wait in `globals.css`) |
| 13 | `feat/interactive` | First interactive elements: `::chart` from data next to a note, `::demo` embed |

## Later / ideas

- Live project demos, each in its own repo with GitHub Pages (served at `64nda.github.io/<repo>/`), embedded with `::demo`.
- Timeline hover details; compressing older years as it grows.
- Home sidebar "scroll, then stick": sticky once its bottom is in view (needs a little client JS to measure it).
- Site-wide visual polish: motion, transitions.
- 404 page, internal link checker, Prettier, end-to-end tests.

## Open questions

- Does the generated resume PDF replace the tailored Word resume used for applications, or live alongside it?
- National Grid ESO is left off the home timeline; keep it in `experience.ts` for the resume or drop it?

## How each step is done

1. `git switch main && git pull && git switch -c <branch>`
2. Build in small steps; review each change (Agent Flow, Nogic Diff Board, `npm run dev`).
3. Commit, push, open a pull request; squash-merge once the `build` check is green.
4. Delete the branch locally (`git branch -D <branch>` after merge) and refresh the code map.
