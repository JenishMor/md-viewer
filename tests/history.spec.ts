import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { checkpoint, compareLines, parseRevisions, boundHistories } from "../src/lib/revisions";
import { setMarkdown, waitForPageReady, waitForSaved } from "./helpers";

test("history comparison and retention handle malformed and large data", () => {
  expect(parseRevisions([null, { id: "x", content: 12 }, { id: "x", content: "x", createdAt: "y", kind: "manual" }])).toEqual([]);
  expect(compareLines("one\nold\nlast", "one\nnew\nlast")).toEqual([{ kind: "same", text: "one" }, { kind: "removed", text: "old" }, { kind: "added", text: "new" }, { kind: "same", text: "last" }]);
  const large = Array(1000).fill("same").join("\n");
  expect(compareLines(large, large + "\nnew").at(-1)).toEqual({ kind: "added", text: "new" });
  let doc: { content: string; revisions?: ReturnType<typeof parseRevisions> } = { content: "first" };
  doc = checkpoint(doc, "automatic", "1", 100_000);
  expect(checkpoint({ ...doc, content: "second" }, "automatic", "2", 100_001).revisions).toHaveLength(1);
  for (let i = 0; i < 30; i++) doc = checkpoint({ ...doc, content: String(i) }, "manual", String(i), 200_000 + i);
  expect(doc.revisions).toHaveLength(20);
  const bounded = boundHistories([{ revisions: Array.from({ length: 6 }, (_, i) => ({ id: String(i), content: "x".repeat(200_000), createdAt: i, kind: "manual" as const })) }]);
  expect(bounded[0].revisions.map(r => r.id)).toEqual(["4", "5"]);
});

test("compare, restore and reload preserve the draft replaced by restoration", async ({ page }) => {
  await page.goto("/"); await waitForPageReady(page);
  await setMarkdown(page, "# Earlier draft\n\nOriginal body");
  await page.getByRole("button", { name: "Version history", exact: true }).click();
  let dialog = page.getByRole("dialog", { name: "Version history", exact: true });
  await dialog.getByRole("button", { name: "Save current version" }).click();
  await expect(dialog.getByRole("status")).toContainText("Version added");
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await setMarkdown(page, "# Current draft\n\nEdited body"); await waitForSaved(page, "Edited body");
  await page.reload(); await waitForPageReady(page);
  await page.getByRole("button", { name: "Version history", exact: true }).click();
  dialog = page.getByRole("dialog", { name: "Version history", exact: true });
  await expect(dialog.getByLabel("Version comparison")).toContainText("− # Earlier draft");
  await expect(dialog.getByLabel("Version comparison")).toContainText("+ # Current draft");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter(v => ["serious", "critical"].includes(v.impact ?? ""))).toEqual([]);
  await dialog.getByRole("button", { name: "Restore this version", exact: true }).click();
  await dialog.getByRole("button", { name: "Confirm restore", exact: true }).click();
  await expect(dialog.getByRole("status")).toContainText("Version restored");
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await expect(page.locator("textarea").first()).toHaveValue("# Earlier draft\n\nOriginal body");
  await expect.poll(() => page.evaluate(() => {
    const docs = JSON.parse(localStorage.getItem("md-viewer-docs")!);
    return docs[0].revisions.some((r: { content: string }) => r.content.includes("Edited body"));
  })).toBe(true);
  await page.reload(); await waitForPageReady(page);
  await expect(page.locator("textarea").first()).toHaveValue("# Earlier draft\n\nOriginal body");
});

test("quota fallback drops history while saving current work", async ({ page }) => {
  await page.goto("/"); await waitForPageReady(page);
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key: string, value: string) {
      if (key === "md-viewer-docs" && JSON.parse(value).some((d: { revisions?: unknown[] }) => d.revisions?.length)) throw new DOMException("full", "QuotaExceededError");
      return original.call(this, key, value);
    };
  });
  await setMarkdown(page, "Current work survives limited storage");
  await expect(page.locator('[data-save-status="saved"]')).toBeVisible();
  await waitForSaved(page, "Current work survives limited storage");
  await page.getByRole("button", { name: "Version history", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "Version history", exact: true })).toContainText("Earlier versions were removed");
  await page.reload(); await waitForPageReady(page);
  await expect(page.locator("textarea").first()).toHaveValue("Current work survives limited storage");
});

test("recently deleted document and its versions survive a refresh", async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem("seeded-history")) return;
    localStorage.setItem("seeded-history", "1");
    localStorage.setItem("md-viewer-docs", JSON.stringify([{ id: "active", name: "Current", content: "current", updatedAt: Date.now() }]));
    localStorage.setItem("md-viewer-trash", JSON.stringify([{ id: "deleted", name: "Recovered", content: "recovered draft", updatedAt: Date.now(), deletedAt: Date.now(), revisions: [{ id: "version", content: "earlier recovered draft", createdAt: Date.now(), kind: "manual" }] }]));
  });
  await page.goto("/"); await waitForPageReady(page);
  await page.reload(); await waitForPageReady(page);
  await page.getByRole("button", { name: /Documents/ }).first().click();
  await page.getByRole("list", { name: "Recently deleted" }).getByRole("button", { name: "Restore", exact: true }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("md-viewer-docs"))).toContain("earlier recovered draft");
});

test("failed trash persistence is reported rather than marked saved", async ({ page }) => {
  await page.goto("/"); await waitForPageReady(page);
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key: string, value: string) {
      if (key === "md-viewer-trash") throw new DOMException("full", "QuotaExceededError");
      return original.call(this, key, value);
    };
  });
  await setMarkdown(page, "Draft remains visible despite a trash write failure");
  await expect(page.locator('[data-save-status="error"]')).toBeVisible();
  await expect(page.locator("textarea").first()).toHaveValue("Draft remains visible despite a trash write failure");
});
