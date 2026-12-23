import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryArticle } from "@/components/entry-article";
import { getProject, projects } from "@/content/projects";
import { getProjectLog, getProjectLogs } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { orPlaceholder, PLACEHOLDER } from "@/lib/static-params";

// /projects/<project>/log/<id>/: one page per log, written at build time.
export function generateStaticParams() {
  const params = projects.flatMap((p) => getProjectLogs(p.slug).map((e) => ({ project: p.slug, id: e.id })));
  return orPlaceholder(params, { project: PLACEHOLDER, id: PLACEHOLDER });
}

async function load({ params }: PageProps<"/projects/[project]/log/[id]">) {
  const { project, id } = await params;
  const info = getProject(project);
  const entry = info && getProjectLog(project, id);
  return info && entry ? { info, entry } : undefined;
}

export async function generateMetadata(props: PageProps<"/projects/[project]/log/[id]">): Promise<Metadata> {
  const found = await load(props);
  if (!found) return {};
  const { info, entry } = found;
  return { title: `${entry.title ?? formatDay(entry.date)} · ${info.title} log` };
}

export default async function ProjectLogPage(props: PageProps<"/projects/[project]/log/[id]">) {
  const found = await load(props);
  if (!found) notFound();
  return <EntryArticle entry={{ kind: "log", project: found.info.slug, ...found.entry }} />;
}
