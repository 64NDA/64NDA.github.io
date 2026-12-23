# 4. Content folders decide what a piece of writing is

- Status: accepted
- Date: 2026-12-21
- Deciders: Albert Zhou
- Amends: [ADR 0003](0003-obsidian-log-and-project-pages.md) (routes, entry types, file layout)

## Context

ADR 0003 put all writing in one `/log` stream: one folder per entry (`log/<slug>/index.md`), with frontmatter saying what it is (`type: log | essay | note`) and which project it belongs to. Writing the first entry showed three problems:

- Every entry needed a title, a type and a project, even a two-line progress update.
- The category lived in a field, so a typo (or a careless script) produced a valid-looking but wrong entry.
- In Obsidian every note was called `index`, which breaks wikilinks (roadmap 6).

Writing should be easy to find and edit, and simple enough that a script or a small model (vault sync, roadmap 7) can put a file in the right place without mistakes.

## Decision

**The folder says what a file is.**

```
src/content/
  projects/<project>/writeup.md           the project's write-up, rewritten over time
  projects/<project>/log/<YYYY-MM-DD>.md  progress logs
  notes/<YYYY-MM-DD>.md                   short published thoughts
  writing/<slug>.md                       titled pieces, short or long
```

- **Logs and notes** are named by date (a second one on a day: `2026-12-20-2.md`). No frontmatter is required; `title` and `draft` are optional. An untitled entry shows its date as the heading.
- **Writing** is named by a slug in lowercase with hyphens. It needs `title` and `date`; `summary`, `project`, `tags` and `draft` are optional.
- **Write-ups** have no frontmatter; the card data stays in `projects.ts`.
- Notes and writing are separate folders because I decide "quick thought" or "piece" before I start.
- Images sit next to the file. The vault uses the same tree, so syncing is a copy.

**Routes:** `/projects/<project>/log/<id>/`, `/notes/<id>/` and `/writing/<slug>/`, one page per entry. The project page (roadmap 5) shows the write-up and the project's logs. The home page shows one stream of logs, notes and writing, newest first, with a pill (`log` / `note` / `writing`) taken from the folder.

**Loader:** `src/lib/content.ts`. A bad date, a bad slug, missing writing frontmatter or an unknown project folder fails the build and names the file.

Unchanged from ADR 0003: Obsidian is the writing source, `publish: true` and a reviewed pull request are the gate, and Obsidian syntax comes first in the renderer.

## Consequences

Good:
- A two-line log is just two lines in a dated file.
- One rule per kind, which a person, a script or a small model can follow: progress on a project → its `log/`; the project as a whole → `writeup.md`; a quick thought → `notes/`; a piece → `writing/`.
- Unique note names in Obsidian; the folder layout mirrors the vault.

Costs and limits:
- Moving a note into writing (or the reverse) means moving and renaming the file, which changes its URL.
- Date-named files are ambiguous as wikilinks (`[[2026-12-20]]`); logs and notes are rarely linked to.
- No index page per kind yet; the home stream is the index for now.

## Alternatives considered

- **One folder with `kind` and `project` in frontmatter**: one place for everything, but more fields to get right and nothing in the path to check them against.
- **Writing only, short or long decided by word count**: no choice to make, but an entry could change how it's shown after a small edit, and intent can't be computed.
- **Keep `<slug>/index.md`**: clean URLs, but every Obsidian note is called "index".
