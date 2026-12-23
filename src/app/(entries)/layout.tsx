import { PageHeader } from "@/components/page-header";

// Layout for single entries (logs, notes, writing). "(entries)" is a route group: the
// brackets keep it out of the URL, so these pages share this layout and home doesn't.
// Reading width as the home page's main column (docs/design.md, "Layout").
export default function EntriesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[728px] px-6">
      <PageHeader />
      <main className="pb-18 pt-6">{children}</main>
    </div>
  );
}
