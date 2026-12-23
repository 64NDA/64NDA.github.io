import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { getProjectLogs, getWriteup, type DatedEntry } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { excerpt, Markdown } from "@/lib/markdown";

// /projects/<project>/ (Figma "Project page · NBA Match Predictor"): status, title, tagline,
// metric tiles and cover; then the write-up beside the project's log, links and stack.

export function generateStaticParams() {
  return projects.map((p) => ({ project: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[project]">): Promise<Metadata> {
  const project = getProject((await params).project);
  return project ? { title: project.title, description: project.summary } : {};
}

const STATUS_MARK: Record<Project["status"], string> = { active: "●", finished: "✓" };

export default async function ProjectPage({ params }: PageProps<"/projects/[project]">) {
  const project = getProject((await params).project);
  if (!project) notFound();
  const writeup = getWriteup(project.slug);
  const logs = getProjectLogs(project.slug);

  return (
    <article>
      <header>
        <p className="font-mono text-small text-muted">
          <span className="text-accent">
            {STATUS_MARK[project.status]} {project.status}
          </span>
          <span className="ml-3">
            {project.period} · {project.role}
          </span>
        </p>
        <h1 className="mt-3.5 font-serif text-display font-semibold">{project.title}</h1>
        <p className="mt-3.5 max-w-[700px] text-body text-muted">{project.tagline}</p>

        {project.metrics.length > 0 && (
          <ul className="mt-6 grid max-w-[722px] gap-4 sm:grid-cols-3">
            {project.metrics.slice(0, 3).map((m) => (
              <li key={m.label} className="rounded-md bg-surface p-5">
                <p className="font-serif text-h1 font-semibold text-highlight">{m.value}</p>
                <p className="mt-0.5 text-small text-muted">{m.label}</p>
              </li>
            ))}
          </ul>
        )}
      </header>

      {project.cover && (
        <div className="mt-10 overflow-hidden rounded-md bg-border">
          <Wide src={project.cover.src} alt={project.cover.alt} preload />
        </div>
      )}

      <div className="mt-10 gap-16 lg:grid lg:grid-cols-[minmax(0,640px)_336px]">
        <div>
          {writeup ? <Markdown source={writeup} /> : <p className="text-body">{project.summary}</p>}

          {project.gallery?.map((img) => (
            <figure key={img.src} className="mt-10">
              <div className="overflow-hidden rounded-md bg-border">
                <Wide src={img.src} alt={img.alt} />
              </div>
              {img.caption && <figcaption className="mt-2 text-small text-muted">{img.caption}</figcaption>}
            </figure>
          ))}
        </div>

        <aside className="mt-12 flex flex-col gap-9 lg:mt-0">
          {logs.length > 0 && <ProjectLog project={project.slug} logs={logs} />}

          <section aria-labelledby="links-heading">
            <SideHeading id="links-heading">Links</SideHeading>
            <ul className="mt-2.5 flex flex-col gap-2.5 text-small">
              {project.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-accent hover:underline"
                    {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  >
                    {l.label} →
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="stack-heading">
            <SideHeading id="stack-heading">Stack</SideHeading>
            <p className="mt-2.5 text-small text-muted">{project.stack.join(" · ")}</p>
          </section>
        </aside>
      </div>
    </article>
  );
}

/** Full-width image at its own aspect ratio (no cropping), since screenshots differ in shape. */
function Wide({ src, alt, preload }: { src: string; alt: string; preload?: boolean }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={0}
      height={0}
      sizes="(min-width: 1088px) 1040px, 100vw"
      className="h-auto w-full"
      preload={preload}
    />
  );
}

function SideHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-mono text-small uppercase text-muted">
      {children}
    </h2>
  );
}

/** The project's logs on a rail, newest first, each linking to its page. */
function ProjectLog({ project, logs }: { project: string; logs: DatedEntry[] }) {
  return (
    <section aria-labelledby="log-heading">
      <SideHeading id="log-heading">
        Log <span className="normal-case">· newest first</span>
      </SideHeading>
      <ol className="mt-3.5">
        {logs.map((log, i) => (
          <li key={log.id} className="relative pb-4 pl-6 last:pb-0">
            <span aria-hidden className="absolute top-1.5 left-0 size-2.5 rounded-full bg-accent" />
            {i < logs.length - 1 && (
              <span aria-hidden className="absolute top-4 bottom-0 left-[4.25px] w-[1.5px] bg-border" />
            )}
            <Link href={`/projects/${project}/log/${log.id}/`} className="group block">
              <time dateTime={log.date.toISOString().slice(0, 10)} className="font-mono text-small text-muted">
                {formatDay(log.date)}
              </time>
              <p className="mt-0.5 line-clamp-2 text-small group-hover:text-accent">
                {log.title ?? excerpt(log.body)}
              </p>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
