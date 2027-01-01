import { expect, test } from "@playwright/test";

test("header and footer share a versioned, cacheable logo", async ({ page, request }) => {
  await page.goto("/");
  const header = page.locator('header img[alt="MDViewer"]').first();
  const footer = page.locator('footer img[alt="MDViewer"]').first();
  await expect(header).toBeVisible();
  await footer.scrollIntoViewIfNeeded();
  for (const logo of [header, footer]) {
    await logo.evaluate((image: HTMLImageElement) => image.decode());
  }
  const url = await header.evaluate((image: HTMLImageElement) => image.currentSrc);
  expect(await footer.evaluate((image: HTMLImageElement) => image.currentSrc)).toBe(url);
  const source = new URL(url).searchParams.get("url");
  expect(source).toMatch(/^\/_next\/static\/.*md-logo\.[\w-]+\.png$/);
  const response = await request.get(url, { headers: { Accept: "image/avif,image/webp" } });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^image\/(avif|webp)/);
  console.log("Optimized logo", url, response.headers()["cache-control"], (await response.body()).length);
  expect(response.headers()["cache-control"]).toContain("immutable");
});
