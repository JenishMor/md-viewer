import { expect, test } from "@playwright/test";

test("home navigation loads secondary routes on demand", async ({ page, isMobile }, info) => {
  const secondary = ["/about", "/contact", "/guides", "/markdown-tutorial"];
  const early = new Set<string>();
  page.on("request", request => {
    const url = new URL(request.url());
    if (secondary.includes(url.pathname) && request.headers().rsc === "1") {
      early.add(url.pathname);
    }
  });

  await page.goto("/");
  await expect(page.getByRole("textbox", { name: "Markdown editor", exact: true })).toBeVisible();
  await page.waitForLoadState("networkidle");
  const stats = await page.evaluate(() => {
    const entries = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
    const scripts = entries.filter(e => new URL(e.name).pathname.endsWith(".js"));
    return {
      scripts: scripts.length,
      encodedBytes: scripts.reduce((n, e) => n + e.encodedBodySize, 0),
      routeBytes: entries.filter(e => new URL(e.name).searchParams.has("_rsc"))
        .reduce((n, e) => n + e.encodedBodySize, 0),
    };
  });
  console.log("Cold home", info.project.name, JSON.stringify(stats), [...early]);

  expect([...early]).toEqual([]);

  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  const nav = page.getByRole("navigation", { name: isMobile ? "Mobile navigation" : "Main navigation" });
  await nav.getByRole("link", { name: "Guides", exact: true }).click();
  await expect(page).toHaveURL(/\/guides$/);
  await expect(page.locator("h1").first()).toBeVisible();
});
