import { expect, test } from "@playwright/test";

test("templates load on first open, insert Markdown and reopen from the palette", async ({ page }, info) => {
  const catalogRequests: Promise<boolean>[] = [];
  page.on("response", response => {
    if (response.request().resourceType() === "script" && response.url().includes("/_next/static/")) {
      catalogRequests.push(response.text().then(body => body.includes("Setup and install steps")));
    }
  });

  await page.goto("/");
  const editor = page.getByRole("textbox", { name: "Markdown editor", exact: true });
  await expect(editor).toBeVisible();
  await page.waitForLoadState("networkidle");
  const resources = await page.evaluate(() => {
    const entries = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
    const scripts = entries.filter(e => new URL(e.name).pathname.endsWith(".js"));
    return {
      scripts: scripts.length,
      encodedBytes: scripts.reduce((n, e) => n + e.encodedBodySize, 0),
      largest: scripts.sort((a,b) => b.encodedBodySize - a.encodedBodySize).slice(0, 5)
        .map(e => [new URL(e.name).pathname.split("/").pop(), e.encodedBodySize]),
      routeRequests: entries.filter(e => new URL(e.name).searchParams.has("_rsc"))
        .map(e => new URL(e.name).pathname),
    };
  });
  console.log("Homepage", info.project.name, JSON.stringify(resources));
  expect(await Promise.all(catalogRequests)).not.toContain(true);

  await page.getByRole("button", { name: "Templates", exact: true }).click();
  const search = page.getByPlaceholder("Search templates...");
  await search.fill("Installation");
  expect(await Promise.all(catalogRequests)).toContain(true);
  await page.getByRole("button", { name: /Installation Setup and install steps/ }).click();
  await expect(editor).toHaveValue(/npm install my-project/);
  await expect(search).toBeHidden();

  await page.keyboard.press("Control+p");
  await page.getByPlaceholder("Type a command...").fill("Open Templates");
  await page.getByText("Open Templates", { exact: true }).click();
  await expect(search).toHaveValue("");
  await page.getByTitle("Close", { exact: true }).filter({ visible: true }).first().click();
  await expect(search).toBeHidden();
});
