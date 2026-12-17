# 1. Stack: Next.js + TypeScript + Tailwind, static export to GitHub Pages

- Status: accepted
- Date: 2026-12-17
- Deciders: Albert Zhou

## Context

The first version of this site (tag `v1-original`) was mostly generated in one go. It works, but I can't explain most of it, so I can't safely change it. I'm rebuilding it from an empty project, one piece at a time, so that I understand every file.

The site is my personal site: a home page, project pages and a resume. Everything on it is known at build time. It is hosted on GitHub Pages as a user site (`64nda.github.io`), so it is served from the domain root and there is no server: only static files.

The rebuild has two goals: get the site back, and learn the tools that are common in industry web development today. A tool that is a little heavier than the site needs is acceptable if learning it is part of the point.

## Decision

- **Framework: Next.js (App Router)** with `output: "export"`, so `next build` writes plain HTML/CSS/JS to `out/`.
- **Language: TypeScript** in strict mode. Site content stays as typed data in `src/content/*.ts` (kept from v1), checked against `src/content/types.ts`.
- **Styling: Tailwind CSS**, set up the way `create-next-app` sets it up.
- **Linting: ESLint** with the Next.js config, as generated.
- **Package manager: npm**, with the lockfile committed. **Node 24**, pinned in `.nvmrc` so local and CI use the same version.
- **Hosting: GitHub Pages**, deployed by a GitHub Actions workflow on pushes to `main`. Pull requests run lint, typecheck and build but don't deploy.
- **Starting point:** a fresh `create-next-app`, with its defaults kept unless there is a reason to change them. Each change gets its own branch and pull request.

## Consequences

Good:
- One of the most widely used React setups, so documentation, examples and answers are easy to find, and the skills carry over to other projects.
- TypeScript catches content mistakes (a missing field in a project entry) at build time.
- Static files on GitHub Pages: free, nothing to keep running.

Costs and limits:
- A static export rules out every Next.js feature that needs a server: API routes, server actions, middleware, on-demand revalidation and the built-in image optimizer (`images: { unoptimized: true }`). Dynamic routes such as `/projects/[slug]` must list their pages up front with `generateStaticParams`.
- GitHub Pages serves `/resume/` as `/resume/index.html`, so the config needs `trailingSlash: true`.
- Next.js is more framework than a content site strictly needs, and it changes quickly: major versions can move or rename APIs, so upgrades need reading the release notes.

## Alternatives considered

- **Astro**: arguably the better fit for a mostly static content site (less JavaScript sent to the browser by default). Not chosen because the goal includes learning the React/Next.js stack.
- **Vite + React (single-page app)**: simpler build, but pages are rendered in the browser, which is worse for search engines and link previews, and routing is extra work.
- **Plain HTML/CSS, or a static site generator like Hugo**: the least to learn and maintain, but teaches less of the stack I want to learn.
- **Hosting on Vercel**: would allow server features, but adds a second service; GitHub Pages is enough for a site with no server-side needs.
