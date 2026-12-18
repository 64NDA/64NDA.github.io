# 2. Content model: three tiers, Markdown posts, a build-time renderer

- Status: accepted; routes, custom-element syntax and project case studies amended by [ADR 0003](0003-obsidian-log-and-project-pages.md)
- Date: 2026-12-17
- Deciders: Albert Zhou

## Context

The site is becoming two things at once: a resume, and a place to write about my experiences, projects and ideas in more depth than a resume allows. The same experience shows up in several places (a resume bullet, a line on the home page, a full write-up), and I don't want to maintain copies of it by hand. Content should be written once and every page (and later the resume PDF) generated from it.

Long-form writing also needs a format that is pleasant to write in and stays readable outside this site, while the site should still be able to show rich content: images with captions, callouts, diagrams, interactive charts, embedded demos.

## Decision

**Three tiers of detail, each with exactly one home:**

| Tier | Purpose | Lives in | Shown on |
|---|---|---|---|
| Resume line | terse, quantified bullets | `src/content/experience.ts` (`highlights`) | /resume, resume PDF |
| Web entry | short summary and key facts | `src/content/experience.ts` (`summary`), `src/content/projects.ts` | home page |
| Post | the full story: why, how, what I learned | `src/content/posts/<slug>/index.md` | /blog/&lt;slug&gt; |

- Experience and project entries link to their post with an optional `post` field (the post's slug).
- **Project case studies are posts** tagged `project`. `projects.ts` keeps only what a project card needs. There is no separate `/projects/[slug]` page type.

**Posts are plain Markdown**, one folder per post with its images beside it:

```
src/content/posts/owai/
  index.md        ← frontmatter: title, date, summary, tags, draft?
  killfeed.webp
```

**A renderer turns posts into pages at build time** (`src/lib/markdown/`). The Markdown files never change; the renderer gets richer:

1. `gray-matter` reads the frontmatter, which is validated. A missing or wrong field fails the build.
2. `unified` with `remark-parse`, `remark-gfm` and `remark-directive` parses the Markdown.
3. Small plugins of our own adjust it (for example rewriting `./killfeed.webp` to its published path).
4. `remark-rehype` and `hast-util-to-jsx-runtime` turn it into React, using a **components map**: each Markdown element or directive maps to one React component.

**Custom elements are directives**, a plain-text Markdown extension: `:::note … :::`, `::figure[caption]{src=./x.webp}`, `::project{slug=owai}`. Unknown directives fail the build. Data for richer components sits next to the post (`::chart{data=./results.json}`). Components can be interactive client components ("islands"); heavy ones are loaded lazily.

## Consequences

Good:
- Write once, show everywhere: fixing a fact in `experience.ts` updates the home page, the resume page and the PDF.
- Posts stay portable plain text, readable in VS Code, Obsidian or on GitHub; editors that don't know directives just show them as text.
- New kinds of content (a video, a chart, a live demo) are added by registering one component; existing posts are untouched and every post benefits from improvements to the renderer.
- Mistakes (bad frontmatter, misspelled directive) are caught at build time, before deploy.

Costs and limits:
- Each new kind of element needs a component registered in the site first; a post can't define one-off code inline.
- Directive attributes are plain strings, so structured data must live in a separate file next to the post.
- More moving parts than writing JSX pages by hand: a parsing pipeline, an image copy step, and tests to keep them honest.
- No server: live demos of Python projects need precomputed data, an external host, or in-browser Python.

## Alternatives considered

- **MDX** (Markdown with JSX components inline): most flexible, but the files stop being plain Markdown, and a typo in JSX breaks the build in confusing ways. Kept as an escape hatch for an individual post that really needs one-off code; it can reuse the same components map.
- **Posts as TypeScript data** (like `projects.ts`): consistent with the rest of the content, but long prose in string literals is unpleasant to write.
- **Separate project pages** (`/projects/[slug]` from structured fields, as in v1): two systems for long-form content that overlap; folded into posts instead.
- **A headless CMS**: unnecessary for one author, and adds an external service.
