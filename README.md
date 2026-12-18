# MD Viewer

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A free, open-source, and online tool to view and edit Markdown files with a real-time preview.

**Live at: [mdviewer.in](https://www.mdviewer.in)**

![MD Viewer Screenshot](https://www.mdviewer.in/logo.png) 

## Key Features

- **Live Preview**: See your rendered Markdown as you type; rendering yields to typing on large documents.
- **Markdown and Visual modes**: Edit the source, or format visually (TipTap) without writing syntax. Unsupported syntax (math, raw HTML, frontmatter, footnotes) is preserved verbatim.
- **GFM Support**: Tables, task lists (clickable in the preview), footnotes, autolinks, strikethrough, and YAML/TOML frontmatter.
- **Mermaid diagrams**: ` ```mermaid ` blocks, lazy-loaded, theme-aware, with zoom and copy-source.
- **Charts**: ` ```chartjs ` blocks with validated JSON (no executable code).
- **Math Formulas**: KaTeX inline (`$…$`) and display (`$$…$$`) math.
- **Paste from Word / Google Docs**: Cleaned and converted to Markdown in the browser.
- **Local documents**: Multiple documents with autosave, rename, duplicate, delete with 30-day recovery, and "clear all local data". Stored in `localStorage` only — not synced or backed up.
- **Import / export**: Open `.md`/`.txt` files, download Markdown or standalone HTML, print to PDF via the browser, copy Markdown or rich HTML.
- **Focused PDF tool** (`/markdown-to-pdf`): File/paste input, rendered preview, A4/Letter, orientation and margin presets. Opens the browser print dialog; the user chooses Save as PDF. Tool drafts are not autosaved.
- **Table generator** (`/markdown-table-generator`): Editable cells, spreadsheet paste, quoted CSV/TSV import, alignment, escaped plain-text output, preview, copy and download. Limits: 50 data rows, 12 columns, 500 characters per cell.
- **Local version history**: Automatic and manual checkpoints, line comparison and restore that first checkpoints the current draft. Up to 20 versions per document, 200,000 characters per version, 500,000 characters/200 versions shared across active and deleted documents. History may be discarded to save current documents when storage is full. Export important backups.
- **Tool handoff**: Open generated content as a new editor document using a one-time session-storage transfer; document text is not placed in the tool URL.
- **Share**: Opt-in share links that carry the document in the URL fragment, and copy-ready output for blog platforms.
- **Try examples**: Homepage and guide examples open as new local documents, preserving existing work. Public links such as `/#example=table-alignment` select bundled samples; they do not include user document content.
- **Sanitized HTML**: Inline HTML is rendered through GitHub's allow-list; scripts and event handlers are removed.
- **Resizable, responsive layout** with editor-only, split and preview-only views, plus light and dark themes.

See the [editor guide](https://www.mdviewer.in/guides/editor-features) for supported syntax and limitations, and the [guide collection](https://www.mdviewer.in/guides) for practical workflows.

## Editorial content and review readiness

The collection contains 8 existing guides and 12 detailed workflow guides. New
articles live in `src/content/guides/*.md`: a JSON metadata object, a `---`
separator, then Markdown. `src/lib/guides.ts` reads repository-owned files at
build time. The dynamic guide route uses `generateStaticParams` with unknown
slugs disabled, so articles ship as complete static HTML. The index and sitemap
discover these files automatically.

Update the author profile in `src/lib/editorial.ts`. New articles use their own
publication and update dates; existing guides show a truthful update date rather
than preserving unsupported pre-launch publication dates. Reading time comes
from content length. Keep dates tied to real changes. The shared guide wrapper
adds server-rendered bylines, section navigation, and related links to legacy
pages. Homepage and converter walkthroughs also render without JavaScript.

### Audit findings (December 5, 2026)

- The public apex domain returned HTTP 308 to `https://www.mdviewer.in/`, which
  returned HTTP 200. Keep the existing www canonical host, as confirmed by the
  site owner. Do not publish apex sitemap URLs while this redirect is active.
- The deployed sitemap contained 16 URLs. `ads.txt` already contained the correct
  publisher entry and did not need replacement. Homepage explanatory content,
  privacy disclosures, legal pages, and author notes already existed.
- History shows guide creation in February 2026, privacy and editorial changes
  in March, mobile text fixes in April, and advanced editor/converter/AI work in
  October and November. Earlier content work did not itself establish approval.
- Five existing guides had fewer than 800 words of article text in this audit.
  They now include concrete workflows, pitfalls, and links to deeper tutorials.
- Some marketing copy overstated local-only behavior despite optional remote
  AI processing. Copy now distinguishes ordinary local editing, AI, remote
  assets, and content-bearing share links. The existing AI privacy disclosure is
  preserved. Sanitized HTML is no longer described as universally safe to embed.
- Gmail access subsequently confirmed eight rejection/action-needed notices.
  The latest was received November 22, 2026 in India and includes a general
  content-quality tip. That tip does not establish an account-specific
  low-value-content finding. The supplied AdSense screenshot shows a general
  programme-policy rejection without a detailed category. Search Console
  metrics remain owner-reported; its private dashboard is not connected.
  These findings are improvement targets, not a verified list of Google's
  internal reasons for rejection.
- Google publishes no fixed 22–25-page approval threshold in its eligibility
  guidance. Word counts are editorial scope checks here, not approval criteria.
  Approval and first-page search rankings cannot be guaranteed.

### Validation

Run `npm run build` and `npm run lint`. With the production server running on
port 3100, run `node scripts/audit-editorial.mjs` to inspect article text in raw
HTML. Set `AUDIT_BASE_URL` to audit another deployment. The Playwright editorial
tests check all 20 guides with JavaScript disabled, contents links, and mobile
overflow. SEO tests discover all new routes; example tests exercise the published
Mermaid, Chart.js, and KaTeX samples in the real editor.

### Deployment and AdSense checklist

1. Deploy the reviewed changes through the repository's production process.
   `vercel.json` currently enables production builds from `main`; local edits
   are not a deployment. Review the new editorial content before publishing.
2. Check the live homepage, converter, all guide URLs, `robots.txt`, `ads.txt`,
   and `https://www.mdviewer.in/sitemap.xml`. Expect 28 canonical sitemap URLs
   and 20 guides, with no guide text dependent on JavaScript.
3. Verify `support@mdviewer.in` receives mail and the deployed EmailJS form works.
   The UI now exposes an email fallback when EmailJS configuration is absent;
   a local build cannot prove delivery to the support mailbox.
4. Ad serving is paused in the application: the global AdSense loader and manual
   slots have been removed, including the sticky-header slot. There is no flag
   that silently re-enables them. The publisher verification meta tag and
   `ads.txt` remain so verification does not depend on running advertisements
   ([Google's verification methods](https://support.google.com/adsense/answer/7584263)).
   Before reintroducing ad code, configure a Google-certified CMP for personalized
   ads in the EEA, UK and Switzerland, verify consent accept/reject/withdrawal
   behavior from those regions, and limit placements to eligible public content.
   Error pages and private editor content must not request ads, including after
   client navigation. Update the privacy policy and regression tests with that
   integration. This release does not install or certify a CMP.
5. Submit or refresh the canonical sitemap in Search Console and use URL
   Inspection to check representative new guides and changed tool pages.
   Request indexing where appropriate; submission does not guarantee indexing,
   and indexing every new URL is not an AdSense approval prerequisite.
6. Once the updated production site is verified and the stated issue is addressed,
   use the site's Request review control in AdSense if it is available. Record
   the submission date and exact status. Do not resubmit an unchanged deployment.
7. For subsequent SEO work, compare non-branded queries by landing page in Search
   Console over comparable periods. Track “markdown viewer”, “md viewer”, and
   related task queries separately from the brand. Improve demonstrated query
   gaps rather than creating duplicate keyword pages or claiming unearned rank.

Primary guidance: [AdSense eligibility](https://support.google.com/adsense/answer/9724),
[advertising privacy disclosures](https://support.google.com/adsense/answer/1348695),
[Google consent requirements](https://support.google.com/adsense/answer/13554116),
and [helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

Local validation on December 5: production build and ESLint passed; the initial
desktop/mobile validation completed with 107 passed and 33 intentionally skipped
duplicate metadata checks. All 20 articles passed the raw-HTML length audit.
The five shortened legacy articles were expanded to at least 800 article words.
PR #24 was subsequently merged and its production deployment was verified on
December 5. The authenticated follow-up audit found ad requests on the 404 page,
unverified regional consent, and inaccurate feature/storage disclosures. This
follow-up removes runtime ad serving while consent setup remains pending and
corrects those disclosures, including Cloudflare's active measurement service.
After deploying it, recheck the live site and the account's issue details before
the owner requests another review. These changes cannot guarantee AdSense approval.

### Reproducible guide examples

The export, Mermaid and rendering-troubleshooting guides link to original source,
actual outputs and screenshots under `public/guide-examples/2026-12-11/`.
`src/content/guide-examples.json` supplies both the editor's bundled examples and
the capture script, avoiding divergent teaching and test inputs.

Run `GUIDE_EXAMPLE_BASE_URL=https://www.mdviewer.in node scripts/capture-guide-examples.mjs`
to capture an explicitly chosen deployment in an isolated Chromium session.
On PowerShell, set `$env:GUIDE_EXAMPLE_BASE_URL='https://www.mdviewer.in'` first.
The script defaults to `http://localhost:3100` and requires an installed Playwright
Chromium browser. It writes a dated directory with a result manifest and artifact
hashes. Review outputs and update the guides' links and recorded conditions before
publishing a new run. Capture is intentionally separate from builds; builds do
not depend on live network access or rewrite historical evidence.

The PDF reference is Chromium automation applied to an actual HTML export, not
a test of the native print dialog. The visual-editor comparison switches modes
without editing; its successful round trip is not a universal fidelity claim.
The published evidence contains synthetic documents only, with no account data.

## Tech Stack

- [Next.js](https://nextjs.org/) - The React Framework for the Web
- [React](https://react.dev/) - A JavaScript library for building user interfaces
- [TypeScript](https://www.typescriptlang.org/) - A typed superset of JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [React Markdown](https://github.com/remarkjs/react-markdown) - For rendering Markdown
- [Lucide React](https://lucide.dev/) - For icons

## Testing & CI/CD

End-to-end tests use [Playwright](https://playwright.dev/) and run against a production build in two projects: Desktop Chrome and a mobile Chrome profile (Pixel 5). They cover Markdown rendering and sanitization, Mermaid and chart blocks, the visual editor and paste conversion, local documents and autosave, import/export, share links, responsive layout, and accessibility checks with axe-core (no critical or serious violations).

```bash
npm install
npx playwright install --with-deps chromium
npm test                # build, start and run all tests
npm run test:ui         # interactive mode
npm run test:report     # open the last HTML report
```

GitHub Actions runs the suite on every pull request to `main` and nightly (`.github/workflows/`).

## Getting Started

To run the project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/JenishMor/md-viewer.git
   cd md-viewer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## AI assist (optional)

AI assist improves, corrects, shortens, explains or formats the selected text (or the whole document) with Google Gemini. It is off unless enabled.

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_AI_ENABLED=true` and `GEMINI_API_KEY` (from [Google AI Studio](https://aistudio.google.com/apikey)).
3. Restart `npm run dev`, or rebuild for production: the flag is read at build time.

How it works:
- The browser calls `POST /api/ai` (`src/app/api/ai/route.ts`) with an action name and the text. Prompts live on the server, and the key never reaches the browser.
- The route checks the request's origin, the user's region (the free tier can't serve the EEA, UK or Switzerland), input size, per-user limits and a site-wide daily budget, then streams the model's answer.
- Text is never stored or logged. Set `UPSTASH_REDIS_REST_URL`/`TOKEN` in production so limits are shared across serverless instances.

Tests mock the model (`tests/ai.spec.ts`), so CI needs no key. See [docs/AI-INTEGRATION-PROPOSAL.md](docs/AI-INTEGRATION-PROPOSAL.md) for the design and roadmap.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
