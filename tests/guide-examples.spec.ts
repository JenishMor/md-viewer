import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { previewArticle, setMarkdown, waitForPageReady } from "./helpers";

function blocks(slug: string, language: string) {
  const source = readFileSync(`src/content/guides/${slug}.md`, "utf8");
  return [...source.matchAll(new RegExp("```" + language + "\\n([\\s\\S]*?)\\n```", "g"))].map(m => m[1]);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await waitForPageReady(page);
});

for (const [index, source] of [...blocks("mermaid-diagrams-in-markdown", "mermaid"), ...blocks("technical-rfcs-engineering-docs-markdown", "mermaid")].entries()) {
  test(`published Mermaid example ${index + 1} renders without errors`, async ({ page }) => {
    await setMarkdown(page, "```mermaid\n" + source + "\n```");
    await expect(previewArticle(page).locator("[data-mermaid-svg] svg")).toHaveCount(1, { timeout: 20000 });
    await expect(previewArticle(page).locator("[data-block-error]")).toHaveCount(0);
  });
}

test("published chart uses accepted options and renders", async ({ page }) => {
  await setMarkdown(page, "```chartjs\n" + blocks("chartjs-data-visualizations-markdown", "chartjs")[0] + "\n```");
  await expect(previewArticle(page).locator("canvas[data-rendered]")).toHaveCount(1, { timeout: 15000 });
  await expect(previewArticle(page).locator("[data-block-error]")).toHaveCount(0);
});

test("published math examples render with KaTeX", async ({ page }) => {
  await setMarkdown(page, blocks("katex-math-equations-markdown", "markdown").join("\n\n"));
  await expect(previewArticle(page).locator(".katex")).toHaveCount(7, { timeout: 15000 });
  await expect(previewArticle(page).locator(".katex-error")).toHaveCount(0);
});
