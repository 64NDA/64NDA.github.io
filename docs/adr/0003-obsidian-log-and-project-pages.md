# 3. Obsidian as the writing source, a Log, and project pages

- Status: accepted; routes, entry types and file layout amended by [ADR 0004](0004-content-folders.md)
- Date: 2026-12-18
- Deciders: Albert Zhou
- Amends: [ADR 0002](0002-content-model.md) (routes, custom-element syntax, where project case studies live)

## Context

ADR 0002 set up three content tiers with long-form posts as plain Markdown under `/blog`, case studies folded into posts, and custom elements written as directives (`:::note`, `::figure`).

Since then, two things became clear while designing the site:

1. I write everything (notes, lecture notes, essays, project progress) in an Obsidian vault. Copying notes into the repo by hand would mean the site falls out of date. The vault should be the writing source, and publishing should be a reviewed step, not a manual copy.
2. The writing is looser than "blog posts": short progress logs on projects, essays, and notes. Projects deserve their own pages with an optional, informal log; old projects won't have one.

## Decision

**Routes**
- `/log` replaces `/blog`: one stream of entries, each with `type: log | essay | note`, newest first. Every entry has its own page at `/log/<slug>`. Short logs are shown in full in streams; essays and notes show a summary and link through.
- `/projects/<slug>` pages return: the card data from `projects.ts` (title, tagline, metrics, links, cover, status) plus a write-up from the project's Markdown note, and an optional log made of all entries with `project: <slug>`.

**Obsidian is the writing source**
- A note is published only if its frontmatter says `publish: true`. Other fields: `type`, `date`, `summary`, optional `project`.
- A **sync step** copies published notes and the images they embed into `src/content/` on a branch and opens a pull request. It starts as a script in this repo (`npm run sync-vault -- <vault path>`); later an agent can run the same script on a schedule. The agent only orchestrates; the logic stays in the repo.
- **The pull request is the gate.** CI builds it; nothing is public until I merge. The script refuses anything without `publish: true`, so the rest of the vault never leaves my machine.

**Obsidian syntax first in the renderer**
- The renderer (ADR 0002's unified pipeline) supports Obsidian's own syntax so a note looks the same in Obsidian and on the site: callouts (`> [!note]`), wikilinks (`[[Other note]]`, linked if that note is published, plain text otherwise), and image embeds (`![[image.png]]`).
- Directives (`::chart{…}`, `::demo{…}`) remain only for elements Obsidian has no syntax for.

Unchanged from ADR 0002: the three tiers, typed data as the single source for the home page and resume, Markdown rendered to React at build time through a components map, build failures on bad frontmatter.

## Consequences

Good:
- Writing happens where I already write; publishing is one reviewed PR, which also leaves a history of what went public when.
- Old projects need nothing new: a write-up is enough, the log is optional.
- Obsidian syntax means no second dialect to remember for everyday elements.

Costs and limits:
- A sync script to build and maintain (path rewriting, attachment copying, wikilink resolution).
- Obsidian syntax plugins for the renderer (callouts, wikilinks, embeds) must be chosen and tested; some may need small plugins of our own.
- Notes written for myself may need editing before publishing; the PR review is where that happens.

## Alternatives considered

- **Write posts directly in the repo**: simplest, but duplicates writing and drifts from the vault.
- **Obsidian Publish** (Obsidian's hosted service): paid, and the site would no longer be this codebase.
- **Make the whole vault a git repo synced by CI**: risks publishing private notes and couples the site to the vault's structure; the opt-in script plus PR review is safer.
- **Keep directives for callouts**: works, but they don't render in Obsidian, so notes would look wrong while writing them.
