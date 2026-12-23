import Link from "next/link";
import { profile } from "@/content/profile";

// Slim header for pages other than home (the home page has the sidebar instead).
export function PageHeader() {
  return (
    <header className="py-8">
      <Link
        href="/"
        className="group inline-flex items-center gap-2 font-mono text-small uppercase text-muted transition-colors hover:text-foreground"
      >
        <span aria-hidden className="transition-transform group-hover:-translate-x-1">
          ←
        </span>
        {profile.name}
      </Link>
    </header>
  );
}
