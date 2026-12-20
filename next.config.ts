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
