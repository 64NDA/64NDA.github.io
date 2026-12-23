import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import { cardBacking, getProjectLogs, getWriteup, projectHref } from "@/lib/content";

// Home page project card (Figma "Project card v2", 332 × 314): cover, title, tagline,
// headline number; footer with status and what's behind the card. Links to the project page.

const STATUS_MARK: Record<Project["status"], string> = { active: "●", finished: "✓" };

export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, tagline, metrics, status, cover } = project;
  const metric = metrics[0];
  const backing = cardBacking({ logs: getProjectLogs(slug).length, hasWriteup: getWriteup(slug) !== undefined });

  return (
    <Link
      href={projectHref(slug)}
      className="group flex flex-col overflow-hidden rounded-md bg-surface transition-colors hover:bg-border/60"
    >
      {/* Projects without a screenshot yet show just this block. */}
      <div className="relative aspect-[2/1] bg-border">
        {cover && (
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

        <p className="mt-auto flex justify-between gap-3 pt-3 font-mono text-small">
          <span className="text-accent">
            {STATUS_MARK[status]} {status}
          </span>
          <span className="text-muted">{backing}</span>
        </p>
      </div>
    </Link>
  );
}
