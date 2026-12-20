import { Sidebar } from "@/components/sidebar";

// Home page shell: sticky 300px sidebar + 680px main column (docs/design.md, "Layout"),
// 80px apart and 72px from the top, as in the Figma frame. Below lg the sidebar stacks on top.
// The main column may shrink (minmax) so the two columns fit at exactly lg (1024px) too.
export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1108px] px-6 lg:grid lg:grid-cols-[300px_minmax(0,680px)] lg:gap-20">
      <aside className="py-18 lg:sticky lg:top-0 lg:max-h-screen lg:self-start lg:overflow-y-auto">
        <Sidebar />
      </aside>

      <main className="pb-18 lg:py-18">
        {/* Placeholder until the project cards. */}
        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="font-serif text-h2 font-semibold">
            Projects
          </h2>
        </section>
      </main>
    </div>
  );
}
