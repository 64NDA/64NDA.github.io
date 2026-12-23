import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { excerpt, Markdown } from "./markdown";

const html = (source: string) => renderToStaticMarkup(Markdown({ source }));

test("GitHub-flavoured Markdown renders, including nested lists", () => {
  const out = html("## Head\n\n- a\n  - b\n\n| x | y |\n|---|---|\n| 1 | 2 |\n\n```\ncode\n```\n\n`inline`");
  for (const tag of ["<h2", "<ul", "<table", "<pre", "<code"]) expect(out).toContain(tag);
  expect(out).toMatch(/<ul[^>]*>[\s\S]*<ul/);
});

test("raw HTML is dropped", () => {
  expect(html("<script>x()</script>\n\nok")).not.toContain("<script");
});

test("web links open a new tab; site links don't", () => {
  const out = html("[a](https://x.org) [b](/notes/)");
  expect(out).toMatch(/href="https:\/\/x.org"[^>]*target="_blank"/);
  expect(out).not.toMatch(/href="\/notes\/"[^>]*target/);
});

test("excerpt is the first paragraph as plain text", () => {
  expect(excerpt("## Heading\n\nSome **bold** and [a link](/x)\nwrapped.\n\nSecond paragraph.")).toBe(
    "Some bold and a link wrapped.",
  );
  expect(excerpt("- only a list")).toBe("");
});
