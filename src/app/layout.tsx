import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile, site } from "@/content/profile";
import "./globals.css";

// next/font downloads these at build time and serves them from this site (no request to Google
// from visitors). Each one exposes a CSS variable that globals.css maps to Tailwind's font-sans/mono.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
