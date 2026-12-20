import type { Metadata } from "next";
import { profile } from "@/content/profile";

// Stopgap: v1 had a /resume/ page, so this sends old links to the PDF until the real
// /resume page is generated from the content (roadmap 8). A static site can't send an HTTP
// redirect, so it uses a meta refresh (React hoists <meta> into <head>), with a link as fallback.
export const metadata: Metadata = {
  title: "Resume",
  robots: { index: false },
};

export default function Resume() {
  return (
    <main className="mx-auto max-w-[680px] px-6 py-18">
      <meta httpEquiv="refresh" content={`0; url=${profile.resumePdf}`} />
      <p className="text-body">
        <a href={profile.resumePdf} className="text-accent hover:underline">
          Resume (PDF)
        </a>
      </p>
    </main>
  );
}
