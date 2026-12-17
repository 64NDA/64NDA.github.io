import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-3xl flex-wrap gap-x-6 gap-y-2 px-6 py-10 text-sm opacity-70">
      {profile.links.map((link) => {
        // mailto: links open the mail app; only web links get a new tab.
        const external = link.href.startsWith("http");
        return (
          <a
            key={link.href}
            href={link.href}
            className="hover:opacity-100"
            {...(external && { target: "_blank", rel: "noreferrer" })}
          >
            {link.label}
          </a>
        );
      })}
    </footer>
  );
}
