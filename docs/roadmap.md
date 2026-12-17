# Roadmap

A living list: reorder, add or drop items as the site evolves. Each item is one branch and one pull request. Decisions behind it: [ADR 0001 (stack)](adr/0001-stack.md), [ADR 0002 (content model)](adr/0002-content-model.md).

## Goal

A personal site that is both a resume and a place to write: typed content data is the single source of truth for the home page, the web resume and the resume PDF, and long-form posts are plain Markdown that the site renders with rich, sometimes interactive, elements.

## Steps

| # | Branch | What |
|---|---|---|
| 0 | `docs/plan` | This roadmap and ADR 0002 |
| 1 | `feat/layout` | Real `layout.tsx` (metadata from `profile`), tidy fonts, base styles, header nav (Projects / Blog / Resume) and footer; remove template assets, real favicon |
| 1b | `design/foundations` | Pick a visual direction (reference sites), then colours (background, text, muted, one accent; light and dark) as theme variables in `globals.css`, a type scale and spacing; record the choices in `docs/design.md` |
| 2 | `feat/home` | Home page sections from `src/content`: intro, experience, project cards, publications, education and skills, contact |
| 3 | `chore/deploy-on-push` | Deploy on every push to `main` instead of manually (replaces the v1 site that is live now; can wait until after step 6) |
| 4 | `feat/blog` | Markdown renderer basics, `/blog` index with tag filter, `/blog/[slug]`, drafts excluded, sample post, first Vitest tests |
| 5 | `feat/post-images` | Images next to posts, copy step, figures with captions, lazy loading |
| 6 | `feat/directives` | `note`, `figure`, `project`, `diagram` elements; unknown directives fail the build |
| 7 | `content/case-studies` | Move the OWAI and NBA case studies from `projects.ts` into posts; link cards and experience entries to their posts |
| 8 | `feat/resume-page` | `/resume` generated from the same data, with a print stylesheet |
| 9 | `feat/resume-pdf` | CI prints `/resume` to PDF with Playwright, replacing the hand-exported PDF |
| 10 | `feat/seo` | Per-page metadata, sitemap (including posts), robots.txt, RSS feed for the blog |
| 11 | `feat/og-image` | Generated link-preview card |
| 12 | `feat/theme-toggle` | Manual dark-mode switch |
| 13 | `feat/interactive` | First interactive elements: `::chart` from data next to a post, `::demo` embed |

## Later / ideas

- More elements: video, callout variants.
- Live project demos, each in its own repo with GitHub Pages (served at `64nda.github.io/<repo>/`), embedded with `::demo`.
- Site-wide visual polish: motion, transitions, typography.
- 404 page, internal link checker, Prettier, end-to-end tests.

## Open questions

- Does the generated resume PDF replace the tailored Word resume used for applications, or live alongside it?

## How each step is done

1. `git switch main && git pull && git switch -c <branch>`
2. Build in small steps; review each change (Agent Flow, Nogic Diff Board, `npm run dev`).
3. Commit, push, open a pull request; squash-merge once the `build` check is green.
4. Delete the branch locally (`git branch -D <branch>` after merge) and refresh the code map.
