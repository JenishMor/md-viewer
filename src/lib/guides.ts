import fs from "node:fs";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import type { Root, RootContent } from "mdast";

export type Guide = { slug: string; title: string; description: string; category: string; published: string; updated: string; body: string };

// Read only repository-owned editorial files. User input never becomes a file path.
export function getGuides(): Guide[] {
  const directory = path.join(process.cwd(), "src/content/guides");
  return fs.readdirSync(directory).filter(name => name.endsWith(".md")).map(name => {
    const source = fs.readFileSync(path.join(directory, name), "utf8").replace(/\r\n/g, "\n");
    const boundary = source.indexOf("\n---\n");
    if (boundary < 0) throw new Error(`Missing guide metadata: ${name}`);
    const meta = JSON.parse(source.slice(0, boundary)) as Omit<Guide, "slug" | "body">;
    for (const key of ["title", "description", "category", "published", "updated"] as const) {
      if (!meta[key]) throw new Error(`Missing ${key}: ${name}`);
    }
    return { ...meta, slug: name.slice(0, -3), body: source.slice(boundary + 5).trim() };
  }).sort((a, b) => a.title.localeCompare(b.title));
}

export function headingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

export function guideHeadings(body: string) {
  const tree = unified().use(remarkParse).parse(body) as Root;
  function plain(node: RootContent): string {
    if ("value" in node) return node.value;
    return "children" in node ? node.children.map(child => plain(child as RootContent)).join("") : "";
  }
  return tree.children.filter(node => node.type === "heading" && node.depth === 2).map(node => {
    const title = plain(node);
    return { title, id: headingId(title) };
  });
}
