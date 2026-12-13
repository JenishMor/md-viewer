// Run explicitly after changing a fixture or renderer; never runs during builds.
// Uses an isolated browser, never a signed-in browser profile or private documents.
import { chromium, devices, expect } from '@playwright/test';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const base = process.env.GUIDE_EXAMPLE_BASE_URL || 'http://localhost:3100';
const date = new Date().toISOString().slice(0, 10);
const directory = `public/guide-examples/${date}`;
const fixtures = JSON.parse(await readFile('src/content/guide-examples.json', 'utf8'));
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
const report = { capturedAt: new Date().toISOString(), baseUrl: base, browser: `Chromium ${browser.version()}`, viewport: { width: 1440, height: 1000 }, colorScheme: 'light', scope: 'MDViewer only; no GitHub, GitLab, CMS, Safari, Firefox, or native print-dialog comparison.', fixtures: {}, artifacts: {} };
async function exportHtml(page, file) {
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  const pending = page.waitForEvent('download');
  await page.getByRole('menuitem', { name: /Download HTML/ }).click();
  const download = await pending;
  await download.saveAs(`${directory}/${file}`);
  return readFile(`${directory}/${file}`, 'utf8');
}
try {
  for (const [id, fixture] of Object.entries(fixtures)) {
    const context = await browser.newContext({ viewport: report.viewport, colorScheme: 'light' });
    await context.addInitScript(() => { localStorage.setItem('md-viewer-ai-tip-dismissed', '1'); localStorage.setItem('theme', 'light'); });
    const page = await context.newPage();
    page.setDefaultTimeout(30000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.locator('textarea').first().fill(fixture.markdown);
    const article = page.locator('article.markdown-preview');
    const diagrams = (fixture.markdown.match(/```mermaid/g) || []).length;
    await page.waitForFunction(count => document.querySelectorAll('article.markdown-preview [data-mermaid-svg] svg').length === count, diagrams);
    if (id === 'export-review') await article.locator('canvas[data-rendered]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    // Let layout/ResizeObserver work settle before capturing canvas pixels.
    await page.waitForTimeout(1000);
    await writeFile(`${directory}/${id}.md`, fixture.markdown);
    const html = await exportHtml(page, `${id}.html`);
    if (id !== 'architecture-review') assert.match(html, /<table>/, 'Export retains the source table');
    assert.match(html, /<svg/, 'Export retains rendered diagrams');
    if (id === 'export-review') {
      assert.match(html, /<img src="data:image\/png;base64,/, 'Chart becomes a static image');
      assert.match(html, /katex/, 'Math is typeset');
      await article.locator('canvas').screenshot({ path: `${directory}/export-review-chart.png` });
      const readingCopy = await context.newPage();
      await readingCopy.setContent(html, { waitUntil: 'load' });
      await readingCopy.evaluate(() => document.fonts.ready);
      await readingCopy.pdf({ path: `${directory}/export-review.pdf`, format: 'A4', printBackground: true, margin: { top: '15mm', bottom: '15mm', left: '15mm', right: '15mm' } });
      await readingCopy.screenshot({ path: `${directory}/export-review-reading-copy.png`, fullPage: true });
      report.pdf = { method: 'Playwright page.pdf() from actual exported HTML; not the interactive print dialog', paper: 'A4 portrait', margins: '15mm', backgrounds: true };
      await readingCopy.close();
    }
    for (let i = 0; i < diagrams; i++) {
      await article.locator('[data-mermaid-block]').nth(i).screenshot({ path: `${directory}/${id}-diagram-${i + 1}.png` });
    }
    report.fixtures[id] = { sourceSha256: createHash('sha256').update(fixture.markdown).digest('hex'), diagrams, exportedSvg: true, runtimeErrors: errors };
    assert.deepEqual(errors, [], 'No uncaught browser errors');
    if (id === 'rendering-review') {
      await page.setViewportSize({ width: 1440, height: 1600 });
      await page.locator('[data-toast]').first().waitFor({ state: 'hidden' });
      await page.getByRole('radio', { name: 'Visual', exact: true }).click();
      await page.locator('.ProseMirror').waitFor();
      await page.locator('.ProseMirror').screenshot({ path: `${directory}/rendering-review-visual.png` });
      await page.getByRole('radio', { name: 'Markdown', exact: true }).click();
      const roundTrip = await page.locator('textarea').first().inputValue();
      await writeFile(`${directory}/rendering-review-visual-roundtrip.md`, roundTrip);
      report.fixtures[id].visualRoundTrip = { identicalSource: roundTrip === fixture.markdown, mermaidFencePreserved: roundTrip.includes('```mermaid'), mathSourcePreserved: roundTrip.includes('$a^2 + b^2 = c^2$') };
      report.fixtures[id].visualScreenshotViewport = { width: 1440, height: 1600 };
      await page.setViewportSize(report.viewport);
    }
    if (id === 'architecture-review') {
      await page.locator('textarea').first().fill('```mermaid\nflowchart LR\n  browser -->\n```');
      await article.locator('[data-block-error]').waitFor();
      await article.locator('[data-block-error]').screenshot({ path: `${directory}/architecture-review-error.png` });
      report.fixtures[id].invalidArrowProducesError = true;
    }
    if (id === 'rendering-review' || id === 'export-review') {
      await page.goto(`${base}/markdown-to-html`, { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('button', { name: 'Copy HTML', exact: true })).toBeEnabled();
      await page.locator('textarea').first().fill(fixture.markdown);
      const output = page.getByRole('textbox', { name: 'HTML output' });
      await page.waitForFunction(() => document.querySelector('textarea[aria-label="HTML output"]')?.value.includes('language-mermaid'));
      const fragment = await output.inputValue();
      await writeFile(`${directory}/${id}-converter.html`, fragment);
      report.fixtures[id].converter = { mermaidRemainsCode: fragment.includes('language-mermaid'), noRenderedSvg: !fragment.includes('<svg'), noTypesetMath: !fragment.includes('class="katex'), gfmTable: fragment.includes('<table>') };
      assert.equal(report.fixtures[id].converter.noRenderedSvg, true);
    }
    await context.close();
  }
  const mobile = await browser.newContext({ ...devices['Pixel 5'], colorScheme: 'light' });
  await mobile.addInitScript(() => localStorage.setItem('md-viewer-ai-tip-dismissed', '1'));
  const page = await mobile.newPage();
  await page.goto(base);
  await page.locator('textarea').first().fill(fixtures['export-review'].markdown);
  await page.getByRole('radio', { name: 'Preview only' }).click();
  await page.locator('canvas[data-rendered]').waitFor();
  await page.locator('canvas').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await page.locator('canvas').screenshot({ path: `${directory}/export-review-mobile-chart.png` });
  report.mobile = { emulation: 'Playwright Pixel 5; not a physical phone', pageOverflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth) };
  assert.equal(report.mobile.pageOverflow, false);
  await mobile.close();
  // Hash each output so a reader can match the published artifact to this run.
  const { readdir } = await import('node:fs/promises');
  for (const name of await readdir(directory)) {
    if (name === 'results.json') continue;
    report.artifacts[name] = createHash('sha256').update(await readFile(`${directory}/${name}`)).digest('hex');
  }
  await writeFile(`${directory}/results.json`, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
} finally { await browser.close(); }
