import Link from "next/link";
import { getProject } from "@/content/projects";
import { entryHref, projectHref, type StreamItem } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { excerpt } from "@/lib/markdown";

// One row of the home page's writing stream (Figma "Home v2 · dark", "Log stream"): the date
// in a column of its own, then pill and title, a two-line excerpt, the project, "Read →".
// The full text is on the entry's own page.

// Outlined pills: logs in accent, notes and writing in highlight.
const PILL: Record<StreamItem["kind"], string> = {
  log: "border-accent text-accent",
  note: "border-highlight text-highlight",
  writing: "border-highlight text-highlight",
};

export function Pill({ kind }: { kind: StreamItem["kind"] }) {
  return <span className={`rounded-full border px-2 font-mono text-small leading-5 ${PILL[kind]}`}>{kind}</span>;
}

export function StreamItemRow({ item }: { item: StreamItem }) {
  const href = entryHref(item);
  const day = formatDay(item.date);
  const text = (item.kind === "writing" && item.summary) || excerpt(item.body);
  const project = "project" in item && item.project ? getProject(item.project) : undefined;
  // Untitled entries: a log is headed by its project's name (so it isn't shown twice below);
  // a note has no heading, and its excerpt reads as the text itself.
  const heading = item.title ?? (item.kind === "log" ? project?.title : undefined);
  const projectLine = project && heading !== project.title;

  return (
    <article className="flex gap-5 border-t border-border py-4">
      <time dateTime={item.date.toISOString().slice(0, 10)} className="w-16 shrink-0 pt-0.5 font-mono text-small text-muted">
        {day}
      </time>
      <div className="min-w-0 flex-1">
        <h3 className="flex flex-wrap items-center gap-2.5">
          <Pill kind={item.kind} />
          {heading && (
            <Link href={href} className="text-body font-semibold hover:text-accent">
              {heading}
            </Link>
          )}
        </h3>
        {text && (
          <p className={`mt-1 line-clamp-2 text-small ${heading ? "text-muted" : "text-foreground"}`}>{text}</p>
        )}
        <p className="mt-1 flex flex-wrap gap-x-4 text-small">
          {projectLine && (
            <Link href={projectHref(project.slug)} className="text-muted hover:text-accent">
              → {project.title}
            </Link>
          )}
          <Link href={href} className="text-accent hover:underline">
            Read →
          </Link>
        </p>
      </div>
    </article>
  );
}
