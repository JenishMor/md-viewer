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
