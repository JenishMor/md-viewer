import { test, expect } from "@playwright/test";

const AD_HOST = /(^|\.)(googlesyndication\.com|doubleclick\.net|googleadservices\.com)$/;

// Exercise hydrated pages and client navigation: HTML-only checks miss the old
// lazyOnload script, which requested ads even on the shared 404 layout.
test("ad serving stays paused on public pages and errors while verification remains", async ({ page, request }) => {
  const adRequests: string[] = [];
  page.on("request", req => {
    if (AD_HOST.test(new URL(req.url()).hostname)) adRequests.push(req.url());
  });

  for (const route of ["/", "/guides/readme-best-practices", "/unknown-ad-audit-page", "/guides/unknown-ad-audit-guide"]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(route.includes("unknown-ad-audit") ? 404 : 200);
    await page.waitForLoadState("networkidle");
    await expect(page.locator('meta[name="google-adsense-account"]')).toHaveAttribute(
      "content", "ca-pub-8617635656002994",
    );
    await expect(page.locator('script[src*="adsbygoogle"], ins.adsbygoogle, iframe[src*="doubleclick"]')).toHaveCount(0);
  }

  // Return from the 404 through a Next Link, then navigate to editorial content.
  await page.getByRole("link", { name: "MDViewer Home", exact: true }).click();
  await expect(page.locator("textarea")).toBeVisible();
  await page.getByRole("link", { name: "All Guides", exact: true }).click();
  await expect(page).toHaveURL(/\/guides$/);
  await page.waitForLoadState("networkidle");
  expect(adRequests).toEqual([]);
  await expect(page.locator('script[src*="adsbygoogle"], ins.adsbygoogle')).toHaveCount(0);

  const adsTxt = await request.get("/ads.txt");
  expect(adsTxt.ok()).toBeTruthy();
  expect(await adsTxt.text()).toContain("google.com, pub-8617635656002994, DIRECT, f08c47fec0942fa0");
});
