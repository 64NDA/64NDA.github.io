import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryArticle } from "@/components/entry-article";
import { getNote, getNotes } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { orPlaceholder, PLACEHOLDER } from "@/lib/static-params";

// /notes/<id>/: one page per note, written at build time.
export function generateStaticParams() {
  return orPlaceholder(
    getNotes().map((e) => ({ id: e.id })),
    { id: PLACEHOLDER },
  );
}

export async function generateMetadata({ params }: PageProps<"/notes/[id]">): Promise<Metadata> {
  const entry = getNote((await params).id);
  return entry ? { title: entry.title ?? `Note, ${formatDay(entry.date)}` } : {};
}

export default async function NotePage({ params }: PageProps<"/notes/[id]">) {
  const entry = getNote((await params).id);
  if (!entry) notFound();
  return <EntryArticle entry={{ kind: "note", ...entry }} />;
}
