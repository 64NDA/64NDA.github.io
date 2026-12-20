import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { projects } from "@/content/projects";

// The Log (ADR 0003): progress logs on a project (one per milestone, not per change), essays
// and notes. One Markdown file per entry at src/content/log/<slug>/index.md, a folder
// each so images can sit beside it later. Read at build time only; nothing here reaches the browser.

const LOG_DIR = path.join(process.cwd(), "src/content/log");
const projectSlugs = projects.map((p) => p.slug);

/**
 * The frontmatter every entry must have. Unknown keys (Obsidian's `tags`, `publish`, ...) are
 * ignored; a missing or wrong field fails the build with a message naming the file.
 */
export const frontmatterSchema = z.object({
  title: z.string().min(1),
  // YAML reads `date: 2026-11-28` as a Date (midnight UTC); a quoted date is coerced.
  date: z.coerce.date(),
  type: z.enum(["log", "essay", "note"]),
  summary: z.string().min(1),
  project: z
    .string()
    .refine((slug) => projectSlugs.includes(slug), {
      message: `must be a project slug from projects.ts (${projectSlugs.join(", ")})`,
    })
    .optional(),
  draft: z.boolean().optional(),
})
  // Logs are progress on a project; essays and notes may stand alone.
  .refine((d) => d.type !== "log" || d.project !== undefined, {
    message: "a log entry must name its project",
    path: ["project"],
  });

export type LogEntry = z.infer<typeof frontmatterSchema> & {
  slug: string;
  /** The Markdown after the frontmatter. */
  body: string;
};

/** Parse one entry's file. Pure, so tests can call it without touching the disk. */
export function parseEntry(slug: string, text: string): LogEntry {
  const { data, content } = matter(text);
  const result = frontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Bad frontmatter in src/content/log/${slug}/index.md:\n${z.prettifyError(result.error)}`);
  }
  return { ...result.data, slug, body: content.trim() };
}

/** Every published entry, newest first. Drafts are left out. */
export function getEntries(): LogEntry[] {
  if (!fs.existsSync(LOG_DIR)) return [];
  return fs
    .readdirSync(LOG_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => parseEntry(d.name, fs.readFileSync(path.join(LOG_DIR, d.name, "index.md"), "utf8")))
    .filter((e) => !e.draft)
    .sort((a, b) => b.date.getTime() - a.date.getTime() || a.slug.localeCompare(b.slug));
}

export function getEntry(slug: string): LogEntry | undefined {
  return getEntries().find((e) => e.slug === slug);
}
