import { profile } from "@/content/profile";

// Home page shell: sticky 300px sidebar + 680px main column (docs/design.md, "Layout").
// 300 + 60 gap + 680 = 1040px, the site's content width. Below lg the sidebar stacks on top.
// The main column may shrink (minmax) so the two columns fit at exactly lg (1024px) too.
export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1088px] px-6 lg:grid lg:grid-cols-[300px_minmax(0,680px)] lg:gap-15">
      {/* Placeholder until the Sidebar component (next step). */}
      <aside className="py-16 lg:sticky lg:top-0 lg:max-h-screen lg:self-start lg:overflow-y-auto">
        <h1 className="font-serif text-h1 font-semibold">{profile.name}</h1>
        <p className="mt-3 text-body text-muted">{profile.headline}</p>
      </aside>

      <main className="pb-16 lg:py-16">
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
