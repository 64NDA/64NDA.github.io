import type { StreamItem } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { Markdown } from "@/lib/markdown";
import { getProject } from "@/content/projects";

// One entry's own page, shared by logs, notes and writing: date, pill and project on one line,
// then the title (or the date, for an untitled log or note), then the body.

// Outlined pills as in Figma's Log section: logs in accent, notes and writing in highlight.
const PILL: Record<StreamItem["kind"], string> = {
  log: "border-accent text-accent",
  note: "border-highlight text-highlight",
  writing: "border-highlight text-highlight",
};

export function EntryArticle({ entry }: { entry: StreamItem }) {
  const day = formatDay(entry.date);
  const project = "project" in entry && entry.project ? getProject(entry.project) : undefined;

  return (
    <article>
      <p className="flex flex-wrap items-center gap-3 font-mono text-small text-muted">
        <time dateTime={entry.date.toISOString().slice(0, 10)}>{day}</time>
        <span className={`rounded-full border px-2 leading-5 ${PILL[entry.kind]}`}>{entry.kind}</span>
        {/* Plain text until project pages exist (roadmap 5); then it links to /projects/<slug>/. */}
        {project && <span>→ {project.title}</span>}
      </p>

      <h1 className="mt-4 font-serif text-h1 font-semibold">{entry.title ?? day}</h1>
      {entry.kind === "writing" && entry.summary && (
        <p className="mt-3 text-body text-muted">{entry.summary}</p>
      )}

      <div className="mt-10">
        <Markdown source={entry.body} />
      </div>
    </article>
  );
}
