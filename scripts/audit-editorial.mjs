import fs from "node:fs";
import { unified } from "unified";
import rehypeParse from "rehype-parse";

const base = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const parser = unified().use(rehypeParse);
function find(node, predicate) {
  if (predicate(node)) return node;
  for (const child of node.children || []) { const match = find(child, predicate); if (match) return match; }
}
function text(node) {
  if (["script", "style", "nav", "aside"].includes(node.tagName)) return "";
  return node.type === "text" ? node.value : (node.children || []).map(text).join(" ");
}
const slugs = [
  ...fs.readdirSync("src/app/guides", { withFileTypes: true }).filter(d => d.isDirectory() && d.name !== "[slug]").map(d => d.name),
  ...fs.readdirSync("src/content/guides").filter(n => n.endsWith(".md")).map(n => n.slice(0, -3)),
];
for (const slug of slugs) {
  const response = await fetch(`${base}/guides/${slug}`);
  if (!response.ok) throw new Error(`${slug}: HTTP ${response.status}`);
  const article = find(parser.parse(await response.text()), n => n.tagName === "article");
  if (!article) throw new Error(`${slug}: no initial HTML article`);
  const count = text(article).trim().split(/\s+/).length;
  console.log(`${count}\t${slug}`);
  if (count < 800) process.exitCode = 1;
}
