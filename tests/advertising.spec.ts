import { test, expect, type Page } from "@playwright/test";
import LZString from "lz-string";
import { setMarkdown, waitForPageReady } from "./helpers";

const AD_HOST = /(^|\.)(googlesyndication\.com|doubleclick\.net|googleadservices\.com)$/;

const AD_ELEMENTS = 'script[src*="adsbygoogle"], ins.adsbygoogle, iframe[src*="doubleclick"]';

function trackAdRequests(page: Page) {
  const requests: string[] = [];
  page.on("request", req => {
    if (AD_HOST.test(new URL(req.url()).hostname)) requests.push(req.url());
  });
  return requests;
}

for (const route of ["/markdown-to-html", "/contact", "/privacy-policy", "/terms-of-service"]) {
  test(`no ads on ${route}`, async ({ page }) => {
    const adRequests = trackAdRequests(page);
    expect((await page.goto(route))?.status()).toBe(200);
    await page.waitForLoadState("networkidle");
    await expect(page.locator(AD_ELEMENTS)).toHaveCount(0);
    expect(adRequests).toEqual([]);
  });
}

test("shared documents and empty editors remain ad-free", async ({ page }) => {
  const adRequests = trackAdRequests(page);
  const source = "# Shared draft";
  await page.goto(`/#lz=${LZString.compressToEncodedURIComponent(source)}`);
  await waitForPageReady(page);
  await expect(page.locator("textarea").first()).toHaveValue(source);
  await page.waitForLoadState("networkidle");
  await expect(page.locator(AD_ELEMENTS)).toHaveCount(0);
  await setMarkdown(page, "");
  await expect(page.locator("textarea").first()).toHaveValue("");
  await page.waitForLoadState("networkidle");
  await expect(page.locator(AD_ELEMENTS)).toHaveCount(0);
  expect(adRequests).toEqual([]);
});

// Exercise hydrated pages and client navigation: HTML-only checks miss the old
// lazyOnload script, which requested ads even on the shared 404 layout.
test("ad serving stays paused on public pages and errors while verification remains", async ({ page, request }) => {
  const adRequests = trackAdRequests(page);

  for (const route of ["/", "/guides/readme-best-practices", "/unknown-ad-audit-page", "/guides/unknown-ad-audit-guide"]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(route.includes("unknown-ad-audit") ? 404 : 200);
    await page.waitForLoadState("networkidle");
    await expect(page.locator('meta[name="google-adsense-account"]')).toHaveAttribute(
      "content", "ca-pub-8617635656002994",
    );
    await expect(page.locator(AD_ELEMENTS)).toHaveCount(0);
  }

  // Return from the 404 through a Next Link, then navigate to editorial content.
  await page.getByRole("link", { name: "MDViewer Home", exact: true }).click();
  await expect(page.locator("textarea")).toBeVisible();
  await page.getByRole("link", { name: "All Guides", exact: true }).click();
  await expect(page).toHaveURL(/\/guides$/);
  await page.waitForLoadState("networkidle");
  expect(adRequests).toEqual([]);
  await expect(page.locator(AD_ELEMENTS)).toHaveCount(0);

  const adsTxt = await request.get("/ads.txt");
  expect(adsTxt.ok()).toBeTruthy();
  expect(await adsTxt.text()).toContain("google.com, pub-8617635656002994, DIRECT, f08c47fec0942fa0");
});
