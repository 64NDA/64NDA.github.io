import { describe, expect, test } from "vitest";
import { projects } from "@/content/projects";
import {
  cardBacking,
  entryHref,
  getStream,
  getWriteup,
  parseDated,
  parseWriteup,
  parseWriting,
} from "./content";

describe("parseDated (logs and notes)", () => {
  test("the date comes from the filename; frontmatter is optional", () => {
    const e = parseDated("x/2026-12-20.md", "2026-12-20", "Just a body.");
    expect(e.date.toISOString()).toBe("2026-12-20T00:00:00.000Z");
    expect(e.title).toBeUndefined();
    expect(e.body).toBe("Just a body.");
  });

  test("a second entry on one day takes a suffix", () => {
    const e = parseDated("x/2026-12-20-2.md", "2026-12-20-2", "---\ntitle: Second\n---\nbody");
    expect(e).toMatchObject({ id: "2026-12-20-2", title: "Second" });
  });

  test("bad filenames fail and name the file", () => {
    expect(() => parseDated("src/content/notes/notadate.md", "notadate", "hi")).toThrow(/notadate\.md.*YYYY-MM-DD/);
    // new Date would roll Feb 30 over to March; it must be rejected instead.
    expect(() => parseDated("x/2026-02-30.md", "2026-02-30", "hi")).toThrow(/Bad filename/);
  });

  test("drafts are marked; unknown keys like Obsidian's are ignored", () => {
    const e = parseDated("x/2026-12-20.md", "2026-12-20", "---\ndraft: true\npublish: false\ntags: [a]\n---\nx");
    expect(e.draft).toBe(true);
  });
});

describe("parseWriting", () => {
  const ok = "---\ntitle: A piece\ndate: 2026-12-01\n---\nBody";

  test("a valid piece", () => {
    expect(parseWriting("w/a-piece.md", "a-piece", ok)).toMatchObject({ slug: "a-piece", title: "A piece" });
  });

  test("needs a lowercase, hyphenated slug", () => {
    expect(() => parseWriting("w/My Essay.md", "My Essay", ok)).toThrow(/lowercase with hyphens/);
  });

  test("needs a title and a date, and a real project", () => {
    expect(() => parseWriting("w/a.md", "a", "---\ndate: 2026-12-01\n---\n")).toThrow(/title/);
    expect(() => parseWriting("w/a.md", "a", "---\ntitle: A\n---\n")).toThrow(/date/);
    expect(() => parseWriting("w/a.md", "a", `---\ntitle: A\ndate: 2026-12-01\nproject: nope\n---\n`)).toThrow(
      /project slug/,
    );
  });
});

describe("write-ups", () => {
  test("plain Markdown, trimmed", () => {
    expect(parseWriteup("w.md", "\n## The problem\n\nText.\n\n")).toBe("## The problem\n\nText.");
  });

  test("frontmatter is refused, naming the file", () => {
    expect(() => parseWriteup("src/content/projects/owai/writeup.md", "---\ntitle: x\n---\nText")).toThrow(
      /owai\/writeup\.md has frontmatter/,
    );
  });

  test("unknown projects fail", () => {
    expect(() => getWriteup("nope")).toThrow(/Unknown project/);
  });

  test("every real project's write-up loads", () => {
    for (const p of projects) expect(() => getWriteup(p.slug)).not.toThrow();
  });
});

test("what's behind a project card", () => {
  expect(cardBacking({ logs: 1, hasWriteup: true })).toBe("log · 1 entry");
  expect(cardBacking({ logs: 12, hasWriteup: false })).toBe("log · 12 entries");
  expect(cardBacking({ logs: 0, hasWriteup: true })).toBe("write-up");
  expect(cardBacking({ logs: 0, hasWriteup: false })).toBe("summary");
});

test("all real content loads, and every item has a page URL", () => {
  // Guards the repo's own entries: a bad file fails here as well as in the build.
  for (const item of getStream()) {
    expect(entryHref(item)).toMatch(/^\/(projects\/[a-z0-9-]+\/log|notes|writing)\/[\w-]+\/$/);
  }
});
