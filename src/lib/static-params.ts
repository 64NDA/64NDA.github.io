// A static export can't build a dynamic route with no pages: Next stops with
// `Page "/notes/[id]" is missing "generateStaticParams()"` when the list is empty. Until a
// folder has its first entry, its route builds one placeholder page that shows the 404.

export const PLACEHOLDER = "_";

/** The route's params, or a single placeholder when there are none yet. */
export function orPlaceholder<P extends Record<string, string>>(params: P[], placeholder: P): P[] {
  return params.length > 0 ? params : [placeholder];
}
