import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site to `out/` for GitHub Pages (no server). See ADR 0001.
  output: "export",
  // GitHub Pages serves `/resume/index.html` for `/resume/`, so emit folders, not `resume.html`.
  trailingSlash: true,
  // The built-in image optimizer needs a server; serve images from `public/` as they are.
  images: { unoptimized: true },
  // The scaffold's `cacheComponents` and `partialPrefetching` were removed: Next 16.5
  // refuses them with `output: "export"` (they need a server).
  experimental: {
    // Don't persist Turbopack's dev cache to `.next/dev/cache`: the repo sits on a USB SSD that
    // drops out under the heavy cache I/O, and a stale cache once served an old globals.css.
    // Costs slower dev-server restarts only.
    turbopackFileSystemCacheForDev: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
