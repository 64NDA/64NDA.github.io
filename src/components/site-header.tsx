import Link from "next/link";
import { profile } from "@/content/profile";

// The #projects section (roadmap 2), Blog and Resume pages (roadmap 4 and 8) arrive in later steps.
const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "Blog", href: "/blog/" },
  { label: "Resume", href: "/resume/" },
];

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-6">
      <Link href="/" className="font-semibold">
        {profile.name}
      </Link>
      <nav className="flex gap-6 text-sm">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="opacity-70 hover:opacity-100">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
