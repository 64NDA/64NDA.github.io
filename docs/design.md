# Design

The visual foundations of the site. The source of truth for the values is `src/app/globals.css`; this page explains them. The prototype lives in Figma ("64nda.github.io: design foundations", frames **Home v2**, **Home v2 · dark**, **Project page**).

## Direction

Minimal and calm, with a little warmth: cool blue-greys carry the page, and one warm colour marks small details. No decoration for its own sake. Inspired by the feel of personal sites like maggieappleton.com, without copying any of them.

## Colour: "Dusk & peach"

Seven roles, each with a light and a dark value. The site is always dark for now; the light values are kept in `globals.css` under `:root[data-theme="light"]` for the theme toggle (roadmap step 12).

| Role | Light | Dark | Used for |
|---|---|---|---|
| `background` | `#F7F9FA` | `#1F2632` | Page |
| `surface` | `#EEF3F6` | `#293241` | Cards, callouts, metric tiles |
| `foreground` | `#293241` | `#E8EEF2` | Body text and headings |
| `muted` | `#5B6577` | `#A3AFBF` | Dates, captions, secondary text |
| `border` | `#DCE4EA` | `#364154` | Card outlines, dividers, timeline rails |
| `accent` | `#3D5A80` | `#98C1D9` | Links, active state, work entries |
| `highlight` | `#D9674D` | `#EE8A70` | Small details only: metrics, tags, milestones, education entries |

Rule of thumb: **links are `accent`, never `highlight`.** The warm colour stays rare so it keeps meaning something.

Source palettes: dusk blue `#3D5A80`, powder blue `#98C1D9`, light cyan `#E0FBFC`, burnt peach `#EE6C4D`, jet black `#293241`.

## Type

| Role | Font | Size / line height |
|---|---|---|
| Display (name, project title) | Source Serif 4, semibold | 48px / 1.1 |
| Heading 1 | Source Serif 4, semibold | 36px / 1.15 |
| Heading 2 | Source Serif 4, semibold | 24px / 1.25 |
| Heading 3 | Source Sans 3, semibold | 18px / 1.4 |
| Body | Source Sans 3 | 17px / 1.65 |
| Small | Source Sans 3 | 14px / 1.5 |
| Mono (dates, metrics, nav labels) | JetBrains Mono | 14px / 1.5 |

All three are free Google Fonts, self-hosted at build time by `next/font` (visitors never contact Google).

## Layout

- **Home:** two columns. A **sidebar** (name, one line, nav: Projects / Log / Resume, links, timeline) and a **main column** (project cards, then the latest Log entries). The sidebar scrolls with the page for now; making it stick once its bottom is in view is later polish.
- **Timeline** (sidebar): drawn to scale, two tracks set by hand per entry (`track` in the content): long-term positions (degrees, long jobs) on the left, short-term ones (internships) on the right, so overlapping periods are visible. Colour by kind: education `highlight`, industry filled `accent`, research outlined `accent`. Year gridlines and a "now" marker; no legend. Built from `experience.ts` and `education` in `profile.ts`.
- **Project cards:** cover image, title, tagline, one headline number (`highlight`), footer with status (`● active` / `✓ finished`) and what's behind the card (`log · 12 entries`, `write-up`, `summary`). The whole card links to the project page.
- **Project page** (`/projects/<slug>/`, 1040px): "← Projects" header; status and dates, title, tagline, up to three metric tiles, cover at its own aspect ratio (none if the project has no screenshot); then the write-up (640px, from `writeup.md`, the summary if there is none) with the gallery under it, and a side column (336px) with the log on a rail (only if the project has logs), links and stack. The side column drops below the write-up on small screens.
- **Writing stream** (home, under Projects): logs, notes and writing mixed, newest first, each with a pill (`log` / `note` / `writing`). Each shows a two-line excerpt (writing: its summary; otherwise the first paragraph) and "Read →"; the full text is on the entry's own page. Untitled logs are headed by their project's name, untitled notes by their text. All entries for now; the latest few plus an index page once it grows. The sidebar's Log links to `#log`. What goes where: see [Writing](#writing).
- Content width: 1040px for single-column pages, sidebar 300px + main 680px on the home page. On small screens the sidebar stacks above the main column.

## Writing

The folder says what a file is ([ADR 0004](adr/0004-content-folders.md)).

| I'm writing… | File | Needs |
|---|---|---|
| Progress on a project | `src/content/projects/<project>/log/<YYYY-MM-DD>.md` | nothing (`title` optional) |
| The project as a whole | `src/content/projects/<project>/writeup.md` | nothing |
| A quick thought | `src/content/notes/<YYYY-MM-DD>.md` | nothing (`title` optional) |
| A piece, short or long | `src/content/writing/<slug>.md` | `title`, `date` (`summary`, `project`, `tags` optional) |

Two on one day: `2026-12-20-2.md`. `draft: true` keeps any entry off the site. Images sit next to the file. A log is one per milestone or chunk of work, not one per change.

## Components (Figma ↔ code)

| Figma | Code (planned) |
|---|---|
| Colour variables `Light/*`, `Dark/*` | CSS variables in `globals.css` |
| Text styles | `--text-*` sizes in `globals.css`, `--font-*` families |
| Project card v2 | `src/components/project-card.tsx` |
| Timeline (sidebar) | `src/components/timeline.tsx` |
| Sidebar | `src/components/sidebar.tsx` (home page) |
| Page header | `src/components/page-header.tsx` (entry and project pages) |
| Project page | `src/app/(project)/projects/[project]/page.tsx` |
