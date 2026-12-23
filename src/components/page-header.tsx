import Link from "next/link";
import { profile } from "@/content/profile";

// Slim header for pages other than home (the home page has the sidebar instead).
// Default: "← Albert Zhou" back to home. With `back` (project pages, as in Figma's
// "Project page"): "← Projects" on the left and the name on the right.
export function PageHeader({ back }: { back?: { label: string; href: string } }) {
  const link = back ?? { label: profile.name, href: "/" };
  return (
    <header className="flex items-center justify-between py-8 font-mono text-small uppercase text-muted">
      <Link href={link.href} className="group inline-flex items-center gap-2 transition-colors hover:text-foreground">
        <span aria-hidden className="transition-transform group-hover:-translate-x-1">
          ←
        </span>
        {link.label}
      </Link>
      {back && (
        <Link href="/" className="transition-colors hover:text-foreground">
          {profile.name}
        </Link>
      )}
    </header>
  );
}
