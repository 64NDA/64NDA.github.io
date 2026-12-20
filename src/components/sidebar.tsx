import { Timeline } from "@/components/timeline";
import { profile } from "@/content/profile";

// Home page sidebar (Figma "Home v2 · dark", "Sidebar (sticky)"): who, nav, links, timeline.
// Plain <a> throughout: #projects is on this page, the resume is a PDF, and /log/ doesn't
// exist yet (roadmap 4); switch Log to next/link when it does.
const nav = [
  { label: "Projects", href: "#projects" },
  { label: "Log", href: "/log/" },
  // Until /resume exists (roadmap 8).
  { label: "Resume", href: profile.resumePdf },
];

export function Sidebar() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-h1 font-semibold">{profile.name}</h1>
        <p className="mt-2.5 text-body text-muted">{profile.headline}</p>
      </div>

      <nav aria-label="Main">
        <ul className="flex flex-col gap-3">
          {nav.map((item) => (
            <li key={item.href}>
              {/* On hover the rule widens and turns highlight: Figma's look for the current section. */}
              <a
                href={item.href}
                className="group flex items-center gap-3 font-mono text-small uppercase text-muted transition-colors hover:text-foreground"
              >
                <span
                  aria-hidden
                  className="h-[1.5px] w-5 bg-current transition-all group-hover:w-10 group-hover:bg-highlight"
                />
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="flex flex-wrap gap-x-4.5 gap-y-2 text-small">
        {profile.links.map((link) => {
          // mailto: links open the mail app; only web links get a new tab.
          const external = link.href.startsWith("http");
          return (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-accent hover:underline"
                {...(external && { target: "_blank", rel: "noreferrer" })}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>

      <hr className="border-border" />

      <Timeline />
    </div>
  );
}
