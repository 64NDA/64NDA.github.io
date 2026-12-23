import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Unit tests for src/lib (npm test; CI runs them on every PR). `.mts` so it loads as ESM
// (package.json has no "type": "module"). Node environment: everything
// tested here runs at build time on the server, not in the browser.
// On Windows, a lowercase drive letter in the working directory (c:\ instead of C:\, as some
// VS Code terminals start) makes Vitest load itself twice and fail with "failed to find the
// current suite". Say so plainly instead.
if (/^[a-z]:/.test(process.cwd())) {
  throw new Error(`Run tests from ${process.cwd()[0].toUpperCase()}${process.cwd().slice(1)} (uppercase drive letter).`);
}

export default defineConfig({
  resolve: {
    // Same `@/` → src/ alias as tsconfig.json's `paths`.
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
