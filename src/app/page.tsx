import { ProjectCard } from "@/components/project-card";
import { Sidebar } from "@/components/sidebar";
import { projects } from "@/content/projects";

// Home page shell: 300px sidebar + 680px main column (docs/design.md, "Layout"),
// 80px apart and 72px from the top, as in the Figma frame. Below lg the sidebar stacks on top.
// Not sticky: with the timeline the sidebar is about a screen tall, and a sticky element taller
// than the window either gets cut off or scrolls on its own. "Scroll, then stick" needs a little
// client JS to measure it; left for later polish.
// The main column may shrink (minmax) so the two columns fit at exactly lg (1024px) too.
export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1108px] px-6 lg:grid lg:grid-cols-[300px_minmax(0,680px)] lg:gap-20">
      <aside className="py-18">
        <Sidebar />
      </aside>

      <main className="pb-18 lg:py-18">
        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="font-serif text-h2 font-semibold">
            Projects
          </h2>
          <ul className="mt-5 grid gap-x-4 gap-y-5 sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.slug} className="flex">
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
