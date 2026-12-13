import { test, expect } from "@playwright/test";
import { MARKDOWN_EXAMPLES } from "../src/lib/examples";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { setMarkdown, waitForPageReady, waitForSaved } from "./helpers";

test("homepage example preserves a draft, opens once and survives reload", async ({ page }) => {
  await page.goto("/");
  await waitForPageReady(page);
  await setMarkdown(page, "# My existing draft");
  await page.getByRole("link", { name: "Try a checklist, table or diagram", exact: true }).click();
  await expect(page.locator("#try-markdown-examples")).toBeInViewport();
  // Exercise the hash handler in an already mounted viewer, including view preferences.
  await page.getByRole("radio", { name: "Visual", exact: true }).click();
  await page.getByRole("radio", { name: "Preview only", exact: true }).click();
  await page.getByRole("link", { name: "Open this checklist in MDViewer", exact: true }).click();
  await expect(page.locator("textarea")).toHaveValue(MARKDOWN_EXAMPLES["release-checklist"].markdown);
  await expect(page.locator('[data-tab-name="Release checklist"]')).toHaveCount(1);
  await expect(page.locator("article.markdown-preview input[type=checkbox]")).toHaveCount(2);
  expect(page.url()).not.toContain("#example=");
  await waitForSaved(page, "My existing draft");
  await page.reload();
  await waitForPageReady(page);
  await expect(page.locator('[data-tab-name="Release checklist"]')).toHaveCount(1);
  await page.locator('[data-tab-name="Untitled"]').click();
  await expect(page.locator("textarea")).toHaveValue("# My existing draft");
});

for (const [route, label, id] of [
  ["/guides/github-flavored-markdown", "Open the GFM example in MDViewer", "gfm-basics"],
  ["/guides/markdown-tables-guide", "Open the table example in MDViewer", "table-alignment"],
  ["/guides/mermaid-diagrams-in-markdown", "Open the architecture review example in MDViewer", "architecture-review"],
  ["/guides/export-markdown-to-pdf-and-html", "Open the export review example in MDViewer", "export-review"],
  ["/guides/troubleshooting-markdown-rendering-differences", "Open the rendering comparison in MDViewer", "rendering-review"],
] as const) {
  test(`${route} opens its example without replacing a saved document`, async ({ page }) => {
    await page.goto("/");
    await waitForPageReady(page);
    await setMarkdown(page, "# Keep my work");
    await waitForSaved(page, "Keep my work");
    await page.goto(route);
    await page.getByRole("link", { name: label, exact: true }).click();
    await expect(page.locator("textarea")).toHaveValue(MARKDOWN_EXAMPLES[id].markdown);
    const preview = page.locator("article.markdown-preview").first();
    if (id === "gfm-basics") {
      await expect(preview.locator("del")).toHaveText("the old instructions");
      await expect(preview.locator("input[type=checkbox]")).toHaveCount(2);
    } else if (id === "table-alignment") {
      await expect(preview.locator("th")).toHaveText(["Item", "Status", "Count"]);
      for (const [index, alignment] of ["left", "center", "right"].entries()) {
        await expect(preview.locator("th").nth(index)).toHaveCSS("text-align", alignment);
      }
    } else {
      // Math plugin loading remounts Markdown blocks; wait before scrolling a diagram.
      await expect(preview).toHaveAttribute("data-preview-ready", "true");
      // The source updates before the deferred preview; do not grab the default
      // document's Mermaid block while the example is still rendering.
      const title = MARKDOWN_EXAMPLES[id].markdown.split("\n")[0].slice(2);
      await expect(preview.getByRole("heading", { name: title, exact: true })).toBeVisible();
      // Math-plugin loading rebuilds the diagram subtree. Wait for readiness
      // before scrolling a diagram so the target is not replaced mid-action.
      await expect(preview).toHaveAttribute("data-preview-ready", "true");
      const count = id === "architecture-review" ? 2 : 1;
      await expect(preview.locator("[data-mermaid-block]")).toHaveCount(count);
      for (let i = 0; i < count; i++) {
        const diagram = preview.locator("[data-mermaid-block]").nth(i);
        await diagram.scrollIntoViewIfNeeded();
        await expect(diagram.locator("[data-mermaid-svg] svg")).toBeVisible({ timeout: 20000 });
      }
      if (id === "export-review") {
        const chart = preview.locator("canvas");
        await chart.scrollIntoViewIfNeeded();
        await expect(chart).toHaveAttribute("data-rendered", "true");
      }
      await expect(preview.locator(".katex")).toHaveCount(id === "architecture-review" ? 0 : id === "export-review" ? 3 : 1);
      await expect(preview.locator("[data-block-error]")).toHaveCount(0);
    }
    await page.locator('[data-tab-name="Untitled"]').click();
    await expect(page.locator("textarea")).toHaveValue("# Keep my work");
  });
}

test("published guide artifacts match the bundled example sources and recorded hashes", () => {
  const directory = "public/guide-examples/2026-12-11";
  const report = JSON.parse(readFileSync(`${directory}/results.json`, "utf8"));
  for (const id of ["export-review", "architecture-review", "rendering-review"] as const) {
    expect(readFileSync(`${directory}/${id}.md`, "utf8")).toBe(MARKDOWN_EXAMPLES[id].markdown);
    expect(createHash("sha256").update(MARKDOWN_EXAMPLES[id].markdown).digest("hex")).toBe(report.fixtures[id].sourceSha256);
  }
  for (const [file, hash] of Object.entries(report.artifacts)) {
    expect(createHash("sha256").update(readFileSync(`${directory}/${file}`)).digest("hex"), file).toBe(hash);
  }
});

test("the three recorded walkthroughs serve every linked download and screenshot", async ({ page, request }) => {
  const assets = new Set<string>();
  for (const slug of ["export-markdown-to-pdf-and-html", "mermaid-diagrams-in-markdown", "troubleshooting-markdown-rendering-differences"]) {
    await page.goto(`/guides/${slug}`);
    const references = await page.locator('main a[href^="/guide-examples/"], main img[src^="/guide-examples/"]').evaluateAll(nodes => nodes.map(node => node.getAttribute("href") || node.getAttribute("src")!));
    expect(references.length).toBeGreaterThan(3);
    references.forEach(path => assets.add(path));
    const images = page.locator('main img[src^="/guide-examples/"]');
    for (const image of await images.all()) {
      await expect(image).toBeVisible();
      expect(await image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
  }
  for (const path of assets) expect((await request.get(path)).ok(), path).toBe(true);
});

test("unknown example IDs leave stored work unchanged", async ({ page }) => {
  await page.goto("/");
  await waitForPageReady(page);
  await setMarkdown(page, "# Keep this draft");
  await waitForSaved(page, "Keep this draft");
  await page.goto("/#example=__proto__");
  await expect(page.locator("textarea")).toHaveValue("# Keep this draft");
  await expect(page.locator("[data-toast]")).toContainText("This example is unavailable");
  await expect(page.locator("[data-tab-name]")).toHaveCount(1);
});
