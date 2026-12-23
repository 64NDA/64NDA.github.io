import { toJsxRuntime, type Components } from "hast-util-to-jsx-runtime";
import type { ComponentProps } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

// Markdown → React at build time (ADR 0002): parse to a Markdown tree, add GitHub-flavoured
// extras (tables, task lists, strikethrough), turn it into an HTML tree, then into React elements
// styled by the map below. A Server Component: it runs during `next build` and sends no JS.
// Raw HTML inside the Markdown is dropped (remark-rehype's default), so entries are Markdown only.

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkRehype);

/** One place for how every Markdown element looks, from the design tokens in globals.css. */
const components: Partial<Components> = {
  // The page shows the entry's title; a `#` inside the body is styled as a section heading.
  h1: (props) => <h2 className="mt-10 font-serif text-h2 font-semibold first:mt-0" {...props} />,
  h2: (props) => <h2 className="mt-10 font-serif text-h2 font-semibold first:mt-0" {...props} />,
  h3: (props) => <h3 className="mt-8 text-h3 font-semibold first:mt-0" {...props} />,
  h4: (props) => <h4 className="mt-6 text-body font-semibold first:mt-0" {...props} />,
  p: (props) => <p className="mt-4 first:mt-0" {...props} />,
  a: ({ href = "", ...props }: ComponentProps<"a">) => (
    <a
      href={href}
      className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
      // Web links open in a new tab; links within the site and mailto: don't.
      {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
      {...props}
    />
  ),
  // Nested lists sit closer and use a hollow marker.
  ul: (props) => <ul className="mt-4 list-disc pl-6 first:mt-0 [&_ul]:mt-1 [&_ul]:list-[circle]" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal pl-6 first:mt-0 [&_ol]:mt-1" {...props} />,
  li: (props) => <li className="mt-1 pl-1 marker:text-muted" {...props} />,
  blockquote: (props) => (
    <blockquote className="mt-4 border-l-2 border-highlight pl-4 text-muted first:mt-0" {...props} />
  ),
  hr: (props) => <hr className="my-8 border-border" {...props} />,
  // Inline code. Code blocks are <pre><code>; `pre` below resets this style for them.
  code: (props) => <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.875em]" {...props} />,
  pre: (props) => (
    <pre
      className="mt-4 overflow-x-auto rounded-md bg-surface p-4 font-mono text-small leading-relaxed first:mt-0 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[1em]"
      {...props}
    />
  ),
  // Wide tables scroll sideways on small screens instead of widening the page.
  table: (props) => (
    <div className="mt-4 overflow-x-auto first:mt-0">
      <table className="w-full border-collapse text-small" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b border-border py-2 pr-4 text-left font-semibold" {...props} />,
  td: (props) => <td className="border-b border-border py-2 pr-4 align-top" {...props} />,
};

type TextNode = { type: string; value?: string; children?: TextNode[] };

function plainText(node: TextNode): string {
  return node.value ?? (node.children ?? []).map(plainText).join("");
}

/** The first paragraph as plain text (formatting and links dropped), for streams. */
export function excerpt(source: string): string {
  const tree: TextNode = processor.parse(source);
  const first = tree.children?.find((n) => n.type === "paragraph");
  return first ? plainText(first).replace(/\s+/g, " ").trim() : "";
}

/** Render one entry's Markdown body. */
export function Markdown({ source }: { source: string }) {
  const tree = processor.runSync(processor.parse(source));
  return <div className="text-body">{toJsxRuntime(tree, { Fragment, jsx, jsxs, components })}</div>;
}
