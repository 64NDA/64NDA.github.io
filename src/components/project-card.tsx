import Image from "next/image";
import type { Project } from "@/content/types";

// Home page project card (Figma "Project card v2", 332 × 314): cover, title, tagline,
// headline number, status. Links to the project's first link (GitHub) until project pages
// exist (roadmap 5); the "log · N entries" footer waits for the Log (roadmap 4).

const STATUS_MARK: Record<Project["status"], string> = { active: "●", finished: "✓" };

export function ProjectCard({ project }: { project: Project }) {
  const { title, tagline, metrics, status, links, cover } = project;
  const metric = metrics[0];
  const href = links[0]?.href;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col overflow-hidden rounded-md bg-surface transition-colors hover:bg-border/60"
    >
      {/* Diagram covers show just this block until a diagram component exists. */}
      <div className="relative aspect-[2/1] bg-border">
        {"src" in cover && (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1024px) 332px, 100vw"
            className="object-cover object-top"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-body font-semibold group-hover:text-accent">{title}</h3>
        <p className="text-small text-muted">{tagline}</p>

        {metric && (
          <p className="mt-1 font-mono text-small text-highlight">
            {metric.value} {metric.label}
          </p>
        )}

        <p className="mt-auto pt-3 font-mono text-small text-accent">
          {STATUS_MARK[status]} {status}
        </p>
      </div>
    </a>
  );
}
