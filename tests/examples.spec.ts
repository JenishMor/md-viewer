import { test, expect } from "@playwright/test";
import { MARKDOWN_EXAMPLES } from "../src/lib/examples";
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
  ["/guides/mermaid-diagrams-in-markdown", "Open a Mermaid example in MDViewer", "mermaid-math"],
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
      await expect(preview.getByRole("heading", { name: "Request flow", exact: true })).toBeVisible();
      const diagram = preview.locator("[data-mermaid-block]");
      await diagram.scrollIntoViewIfNeeded();
      await expect(diagram.locator("[data-mermaid-svg] svg")).toBeVisible({ timeout: 20000 });
      await expect(preview.locator(".katex")).toHaveCount(3);
      await expect(preview.locator("[data-block-error]")).toHaveCount(0);
    }
    await page.locator('[data-tab-name="Untitled"]').click();
    await expect(page.locator("textarea")).toHaveValue("# Keep my work");
  });
}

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
