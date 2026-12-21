export const DEFAULT_AUTHOR = {
  name: "MDViewer Editorial Team",
  role: "Product documentation",
  bio: "Practical documentation for MDViewer's Markdown editor, rendering pipeline, and export workflows. Maintained in the open-source project led by Jenish Mor.",
  url: "/about",
};

export const CONTENT_UPDATED = "2026-12-05";

export function readingMinutes(text: string) {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).filter(Boolean).length / 200));
}

const revisedPaths = new Set([
  "/",
  "/markdown-to-html",
  "/guides/readme-best-practices",
  "/guides/technical-documentation",
  "/guides/markdown-for-bloggers",
  "/guides/github-flavored-markdown",
  "/guides/common-markdown-mistakes",
]);

export function editorialDate(path: string) {
  return revisedPaths.has(path) ? "2026-12-21" : CONTENT_UPDATED;
}
