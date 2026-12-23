import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { projects } from "@/content/projects";

// Writing on the site (ADR 0004). The folder says what a file is, so frontmatter stays small:
//
//   src/content/projects/<project>/writeup.md            the project's write-up     (no frontmatter)
//   src/content/projects/<project>/log/<YYYY-MM-DD>.md   progress log on a project  (dated)
//   src/content/notes/<YYYY-MM-DD>.md                    short published thought    (dated)
//   src/content/writing/<slug>.md                        titled piece, short or long
//
// A second dated entry on one day takes a suffix: 2026-12-20-2.md. Read at build time only;
// nothing here reaches the browser.

const CONTENT_DIR = path.join(process.cwd(), "src/content");
const projectSlugs = projects.map((p) => p.slug);

const DATED_FILENAME = /^(\d{4}-\d{2}-\d{2})(?:-\d+)?$/;
const WRITING_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const projectSlug = z.string().refine((slug) => projectSlugs.includes(slug), {
  message: `must be a project slug from projects.ts (${projectSlugs.join(", ")})`,
});

/** Logs and notes: nothing required. Unknown keys (Obsidian's `tags`, `publish`, ...) are ignored. */
const datedSchema = z.object({
  title: z.string().min(1).optional(),
  draft: z.boolean().optional(),
});

const writingSchema = z.object({
  title: z.string().min(1),
  // YAML reads `date: 2026-11-28` as a Date (midnight UTC); a quoted date is coerced.
  date: z.coerce.date(),
  summary: z.string().min(1).optional(),
  project: projectSlug.optional(),
  tags: z.array(z.string()).optional(),
  draft: z.boolean().optional(),
});

export type DatedEntry = z.infer<typeof datedSchema> & {
  /** The filename without `.md`, e.g. "2026-12-20" or "2026-12-20-2". Also its URL segment. */
  id: string;
  /** From the filename, midnight UTC (formatDay in dates.ts formats it in UTC). */
  date: Date;
  body: string;
};

export type WritingEntry = z.infer<typeof writingSchema> & { slug: string; body: string };

export type StreamItem =
  | ({ kind: "log"; project: string } & DatedEntry)
  | ({ kind: "note" } & DatedEntry)
  | ({ kind: "writing" } & WritingEntry);

/** A project's page. */
export function projectHref(project: string): string {
  return `/projects/${project}/`;
}

/**
 * What's behind a project card (docs/design.md): its log if it has one, else its write-up,
 * else only the summary. Pure, so it's tested without files.
 */
export function cardBacking({ logs, hasWriteup }: { logs: number; hasWriteup: boolean }): string {
  if (logs > 0) return `log · ${logs} ${logs === 1 ? "entry" : "entries"}`;
  return hasWriteup ? "write-up" : "summary";
}

/** The page an item lives on. Trailing slash: the site is exported with `trailingSlash: true`. */
export function entryHref(item: StreamItem): string {
  switch (item.kind) {
    case "log":
      return `/projects/${item.project}/log/${item.id}/`;
    case "note":
      return `/notes/${item.id}/`;
    case "writing":
      return `/writing/${item.slug}/`;
  }
}

function parseFrontmatter<T extends z.ZodType>(schema: T, file: string, text: string) {
  const { data, content } = matter(text);
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Bad frontmatter in ${file}:\n${z.prettifyError(result.error)}`);
  }
  return { data: result.data as z.infer<T>, body: content.trim() };
}

/** Parse one log or note. Pure (text in, entry out), so tests can call it without the disk. */
export function parseDated(file: string, id: string, text: string): DatedEntry {
  const match = DATED_FILENAME.exec(id);
  const date = match ? new Date(`${match[1]}T00:00:00Z`) : undefined;
  // `new Date` rolls 2026-02-30 over to March, so check the date comes back unchanged.
  if (!match || !date || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== match[1]) {
    throw new Error(`Bad filename ${file}: name logs and notes by date, YYYY-MM-DD.md (or YYYY-MM-DD-2.md)`);
  }
  const { data, body } = parseFrontmatter(datedSchema, file, text);
  return { ...data, id, date, body };
}

/** Parse one piece of writing. Pure, like parseDated. */
export function parseWriting(file: string, slug: string, text: string): WritingEntry {
  if (!WRITING_SLUG.test(slug)) {
    throw new Error(`Bad filename ${file}: name writing in lowercase with hyphens, e.g. why-log-loss.md`);
  }
  const { data, body } = parseFrontmatter(writingSchema, file, text);
  return { ...data, slug, body };
}

/** The `.md` files in a content folder as [relative path, name without .md, text]. Missing folder: none. */
function readFolder(dir: string): [file: string, name: string, text: string][] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full, { withFileTypes: true })
    .filter((f) => f.isFile() && f.name.endsWith(".md"))
    .map((f) => [
      `src/content/${dir}/${f.name}`,
      f.name.slice(0, -".md".length),
      fs.readFileSync(path.join(full, f.name), "utf8"),
    ]);
}

/** Newest first; on the same date, the later id (…-2) first. */
function byNewest(a: { date: Date; id?: string; slug?: string }, b: { date: Date; id?: string; slug?: string }) {
  return b.date.getTime() - a.date.getTime() || (b.id ?? b.slug ?? "").localeCompare(a.id ?? a.slug ?? "");
}

function getDated(dir: string): DatedEntry[] {
  return readFolder(dir)
    .map(([file, id, text]) => parseDated(file, id, text))
    .filter((e) => !e.draft)
    .sort(byNewest);
}

/** A project's logs, newest first. Drafts are left out. */
export function getProjectLogs(project: string): DatedEntry[] {
  if (!projectSlugs.includes(project)) throw new Error(`Unknown project "${project}"`);
  return getDated(`projects/${project}/log`);
}

export function getProjectLog(project: string, id: string): DatedEntry | undefined {
  return getProjectLogs(project).find((e) => e.id === id);
}

export function getNotes(): DatedEntry[] {
  return getDated("notes");
}

export function getNote(id: string): DatedEntry | undefined {
  return getNotes().find((e) => e.id === id);
}

export function getWriting(): WritingEntry[] {
  return readFolder("writing")
    .map(([file, slug, text]) => parseWriting(file, slug, text))
    .filter((e) => !e.draft)
    .sort(byNewest);
}

export function getWritingEntry(slug: string): WritingEntry | undefined {
  return getWriting().find((e) => e.slug === slug);
}

/**
 * A project's write-up (src/content/projects/<project>/writeup.md), or undefined if it has none.
 * Write-ups have no frontmatter (ADR 0004): the card data lives in projects.ts.
 */
export function getWriteup(project: string): string | undefined {
  if (!projectSlugs.includes(project)) throw new Error(`Unknown project "${project}"`);
  const file = path.join(CONTENT_DIR, "projects", project, "writeup.md");
  if (!fs.existsSync(file)) return undefined;
  return parseWriteup(`src/content/projects/${project}/writeup.md`, fs.readFileSync(file, "utf8"));
}

/** Parse a write-up's text. Pure, like parseDated. */
export function parseWriteup(file: string, text: string): string {
  if (matter.test(text)) {
    throw new Error(`${file} has frontmatter; write-ups don't take any (the card data is in projects.ts)`);
  }
  return text.trim();
}

/** Every log, note and piece of writing, newest first, each tagged with its kind (the pill). */
export function getStream(): StreamItem[] {
  // A misspelt project folder (projects/webiste/) would otherwise be skipped without a word.
  const projectsDir = path.join(CONTENT_DIR, "projects");
  if (fs.existsSync(projectsDir)) {
    for (const d of fs.readdirSync(projectsDir, { withFileTypes: true })) {
      if (d.isDirectory() && !projectSlugs.includes(d.name)) {
        throw new Error(`src/content/projects/${d.name}/ is not a project slug from projects.ts (${projectSlugs.join(", ")})`);
      }
    }
  }

  const items: StreamItem[] = [
    ...projectSlugs.flatMap((project) =>
      getProjectLogs(project).map((e) => ({ kind: "log" as const, project, ...e })),
    ),
    ...getNotes().map((e) => ({ kind: "note" as const, ...e })),
    ...getWriting().map((e) => ({ kind: "writing" as const, ...e })),
  ];
  return items.sort(byNewest);
}
