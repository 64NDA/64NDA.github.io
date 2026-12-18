import type { Metadata } from "next";
import { JetBrains_Mono, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile, site } from "@/content/profile";
import "./globals.css";

// next/font downloads these at build time and serves them from this site (no request to Google
// from visitors). Each one exposes a CSS variable that globals.css maps to font-serif/sans/mono.
// Choices: docs/design.md.
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Base for every relative URL in metadata (canonical links, preview images later).
  metadataBase: new URL(site.url),
  title: {
    // Pages set their own title ("Writing"); the template turns it into "Writing · Albert Zhou".
    template: `%s · ${profile.name}`,
    default: profile.name,
  },
  description: profile.headline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${sourceSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
