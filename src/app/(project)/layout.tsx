import { PageHeader } from "@/components/page-header";

// Layout for project pages. Its own route group because these are 1040px wide with two
// columns, while (entries) is a single reading column; the brackets keep both out of the URL,
// so /projects/<p>/ lives here and /projects/<p>/log/<id>/ in (entries).
export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1088px] px-6">
      <PageHeader back={{ label: "Projects", href: "/#projects" }} />
      <main className="pb-18 pt-4">{children}</main>
    </div>
  );
}
