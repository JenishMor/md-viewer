import { test, expect } from "@playwright/test";
import { readdirSync } from "node:fs";

const newSlugs = readdirSync("src/content/guides").filter(n => n.endsWith(".md")).map(n => n.slice(0, -3));
const legacySlugs = readdirSync("src/app/guides", { withFileTypes: true }).filter(n => n.isDirectory() && n.name !== "[slug]").map(n => n.name);

test.describe("Server-rendered editorial content", () => {
  test.use({ javaScriptEnabled: false });
  for (const slug of [...legacySlugs, ...newSlugs]) {
    test(`${slug} has readable content and working contents links without JavaScript`, async ({ page }) => {
      await page.goto(`/guides/${slug}`);
      const article = page.locator("main article").first();
      await expect(article.locator("h1")).toHaveCount(1);
      await expect(article.getByLabel("About this guide")).toBeVisible();
      const text = await article.innerText();
      expect(text.split(/\s+/).length).toBeGreaterThanOrEqual(newSlugs.includes(slug) ? 1000 : 800);
      const toc = article.getByRole("navigation", { name: "Table of contents" });
      await expect(toc).toBeVisible();
      for (const href of await toc.locator("a").evaluateAll(nodes => nodes.map(n => n.getAttribute("href")))) {
        expect(href).toMatch(/^#/);
        await expect(page.locator(`[id="${href!.slice(1)}"]`)).toHaveCount(1);
      }
      const ids = await article.locator("[id]").evaluateAll(nodes => nodes.map(n => n.id));
      expect(new Set(ids).size).toBe(ids.length);
      const width = await page.evaluate(() => ({ content: document.documentElement.scrollWidth, viewport: innerWidth }));
      expect(width.content).toBeLessThanOrEqual(width.viewport + 1);
    });
  }
  test("both tools expose workflows and ten FAQs in initial HTML", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Try a Markdown file with a real review checklist" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Does optional AI assistance stay on my device?" })).toBeVisible();
    await expect(page.getByText("Open the table example", { exact: true })).toBeVisible();
    await expect(page.getByText("Move release notes into a CMS")).toHaveCount(0);
    await page.goto("/markdown-to-html");
    await expect(page.getByText("Move release notes into a CMS")).toBeVisible();
    await expect(page.getByText("Open the table example", { exact: true })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Convert a release checklist and inspect its HTML" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Which export should I use for diagrams and equations?" })).toBeVisible();
  });
  test("guide index links to the complete collection", async ({ page }) => {
    await page.goto("/guides");
    for (const slug of [...legacySlugs, ...newSlugs]) await expect(page.locator(`main a[href="/guides/${slug}"]`).first()).toBeVisible();
  });
});

for (const [slug, sample] of [
  ["github-flavored-markdown", "reader@example.com"],
  ["readme-best-practices", "[Report a bug](https://github.com/username/project-name/issues/new)"],
]) {
  test(`${slug} keeps examples intact through hydration`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(`/guides/${slug}`);
    expect(response?.status()).toBe(200);
    // Check the HTML served before hydration, including Cloudflare's rewrite markers.
    const html = (await response!.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    expect(html).not.toMatch(/__cf_email__|cdn-cgi\/l\/email-protection|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
    await page.waitForLoadState("networkidle");
    await expect(page.locator("main article").first()).toContainText(sample);
    expect(errors.filter(message => /hydration|hydrating|React error #418/i.test(message))).toEqual([]);
  });
}
