import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryArticle } from "@/components/entry-article";
import { getWriting, getWritingEntry } from "@/lib/content";
import { orPlaceholder, PLACEHOLDER } from "@/lib/static-params";

// /writing/<slug>/: one page per piece of writing, written at build time.
export function generateStaticParams() {
  return orPlaceholder(
    getWriting().map((e) => ({ slug: e.slug })),
    { slug: PLACEHOLDER },
  );
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const entry = getWritingEntry((await params).slug);
  return entry ? { title: entry.title, description: entry.summary } : {};
}

export default async function WritingPage({ params }: PageProps<"/writing/[slug]">) {
  const entry = getWritingEntry((await params).slug);
  if (!entry) notFound();
  return <EntryArticle entry={{ kind: "writing", ...entry }} />;
}
