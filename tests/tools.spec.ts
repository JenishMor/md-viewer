import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { parseTablePaste } from "../src/lib/table-builder";
import { pasteInto, setMarkdown, waitForPageReady } from "./helpers";

test("CSV handles quotes, embedded delimiters and invalid imports", async ({ page }) => {
  expect(parseTablePaste('Name,Notes\n"A, B","one\ttwo"\nC,"said ""hello"""')).toEqual([["Name", "Notes"], ["A, B", "one\ttwo"], ["C", 'said "hello"']]);
  await page.goto("/markdown-table-generator");
  await page.getByText("Import CSV or tab-separated data", { exact: true }).click();
  const input = page.getByLabel("Data to replace the table");
  await input.fill('Name,Notes\n"A, B","line one\nline two"');
  await page.getByRole("button", { name: "Replace table with imported data" }).click();
  await expect(page.getByLabel("Row 1 column 1", { exact: true })).toHaveValue("A, B");
  await expect(page.getByLabel("Table preview").locator("td").last()).toHaveText("line one line two");
  const output = await page.getByLabel("Generated Markdown").inputValue();
  for (const value of ['a,b\n"unfinished', "a".repeat(501), Array(13).fill("x").join(","), Array(53).fill("x").join("\n")]) {
    await input.fill(value);
    await page.getByRole("button", { name: "Replace table with imported data" }).click();
    await expect(page.getByLabel("Generated Markdown")).toHaveValue(output);
  }
});

test("spreadsheet paste, literal punctuation, alignment and download", async ({ page }) => {
  await page.goto("/markdown-table-generator");
  const literal = 'a|b \\ **bold** [link](https://example.com) <script>x</script> &copy;';
  await pasteInto(page, 'input[aria-label="Heading 1"]', { text: `Name\tNotes\nExample\t${literal}` });
  await page.getByLabel("Column 2 alignment", { exact: true }).selectOption("right");
  const preview = page.getByLabel("Table preview");
  await expect(preview.locator("tbody tr").first().locator("td").nth(1)).toHaveText(literal);
  await expect(preview.locator("strong, script")).toHaveCount(0);
  // GFM renderers may autolink bare URLs even in otherwise literal cell text.
  await expect(preview.getByRole("link")).toHaveAttribute("href", "https://example.com");
  await expect(page.getByLabel("Generated Markdown")).toContainText("---:");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download Markdown", exact: true }).click();
  expect((await download).suggestedFilename()).toBe("table.md");
  for (const value of [String.raw`C:\temp\|file`, "🙂 café | 日本語", "<img src=x onerror=alert(1)>"]) {
    await page.getByLabel("Row 1 column 2", { exact: true }).fill(value);
    await expect(preview.locator("tbody tr").first().locator("td").nth(1)).toHaveText(value);
  }
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter(v => ["serious", "critical"].includes(v.impact ?? ""))).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("tool handoff adds a new document and never places content in the URL", async ({ page }) => {
  await page.goto("/"); await waitForPageReady(page);
  await setMarkdown(page, "Keep this existing draft");
  // Navigate before the autosave debounce: client navigation must flush on unmount.
  await page.locator('a[href="/markdown-table-generator"]').first().evaluate(element => (element as HTMLAnchorElement).click());
  await page.getByLabel("Heading 1", { exact: true }).fill("Private table heading");
  await page.getByRole("button", { name: "Open in editor", exact: true }).click();
  await waitForPageReady(page);
  await expect(page.locator("textarea").first()).toContainText("Private table heading");
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(() => page.evaluate(() => localStorage.getItem("md-viewer-docs"))).toContain("Keep this existing draft");
  expect(await page.evaluate(() => sessionStorage.getItem("md-viewer-tool-handoff"))).toBeNull();
  await page.reload(); await waitForPageReady(page);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("md-viewer-docs")!).length)).toBe(2);
});

test("PDF prints the current rendered content with selected page settings", async ({ page }, testInfo) => {
  await page.addInitScript(() => {
    const original = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, "contentWindow")!;
    Object.defineProperty(HTMLIFrameElement.prototype, "contentWindow", { ...original, get() {
      const frameWindow = original.get!.call(this) as Window | null;
      if (frameWindow) frameWindow.print = () => { (window as unknown as { printed: string }).printed = frameWindow.document.documentElement.outerHTML; };
      return frameWindow;
    } });
  });
  await page.goto("/markdown-to-pdf");
  await page.getByLabel("Markdown source", { exact: true }).fill("# Final printable draft\n\n| Name | Value |\n| --- | ---: |\n| Test | 42 |\n\n$x^2$\n\n```mermaid\nflowchart LR\n A-->B\n```");
  await page.getByRole("combobox").nth(0).selectOption("Letter");
  await page.getByRole("combobox").nth(1).selectOption("landscape");
  await page.getByRole("combobox").nth(2).selectOption("narrow");
  await page.getByRole("button", { name: "Print / Save as PDF", exact: true }).click();
  await expect(page.locator('p[role="status"]')).toContainText("Choose Save as PDF", { timeout: 20_000 });
  const html = await page.evaluate(() => (window as unknown as { printed: string }).printed);
  expect(html).toContain("Final printable draft"); expect(html).toContain("size: letter landscape; margin: 10mm");
  expect(html).toContain("katex"); expect(html).toContain("<svg"); expect(html).not.toContain("Project brief</h1>");
  if (testInfo.project.name === "chromium") {
    const printPage = await page.context().newPage();
    await printPage.setContent(html);
    const pdf = await printPage.pdf({ preferCSSPageSize: true });
    expect(pdf.subarray(0, 4).toString()).toBe("%PDF");
    expect(pdf.length).toBeGreaterThan(5000);
    expect(pdf.toString("latin1")).toMatch(/\/MediaBox\s*\[0 0 792 612\]/);
    await testInfo.attach("rendered-document.pdf", { body: pdf, contentType: "application/pdf" });
    await printPage.close();
  }
});

test("PDF rejects invalid files and preview errors, and stays within the viewport", async ({ page }) => {
  await page.goto("/markdown-to-pdf");
  const source = page.getByLabel("Markdown source", { exact: true });
  await source.fill("# Keep this text");
  await page.getByLabel("Open a Markdown file", { exact: true }).setInputFiles({ name: "bad.exe", mimeType: "application/octet-stream", buffer: Buffer.from("not markdown") });
  await expect(source).toHaveValue("# Keep this text");
  await expect(page.getByRole("status")).toContainText("current text is unchanged");
  await source.fill("```mermaid\nthis is not valid diagram syntax\n```");
  await page.getByRole("button", { name: "Print / Save as PDF", exact: true }).click();
  await expect(page.locator('p[role="status"]')).toContainText("Fix the preview errors", { timeout: 20_000 });
  await expect(page.locator("iframe")).toHaveCount(0);
  await source.fill("");
  await expect(page.getByRole("button", { name: "Print / Save as PDF", exact: true })).toBeDisabled();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter(v => ["serious", "critical"].includes(v.impact ?? ""))).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
