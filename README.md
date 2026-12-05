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
- **Share**: Opt-in share links that carry the document in the URL fragment, and copy-ready output for blog platforms.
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
  programme-policy rejection without a detailed category. Authenticated browser
  inspection subsequently confirmed the same general rejection. Both Sites
  and Privacy & messaging routes redirect to onboarding in this account, so
  those settings are not currently accessible there.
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
4. Inspect AdSense's current site issue details and Privacy & messaging settings.
   Confirm the appropriate certified consent-management configuration before
   personalized ads are served in the EEA, UK, or Switzerland. A privacy-policy
   paragraph is not a consent implementation. This account setting was not
   inspectable from the repository.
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
The initial validation preceded authenticated dashboard access. The follow-up
below records the subsequently verified access, findings, and deployment state.

### Authenticated follow-up audit (December 5, 2026)

Chrome DevTools access is now connected with the owner's explicit permission.
The GitHub CLI account has READ permission, but the browser and repository SSH
identity authenticate as the owner. PR #24 is open; its Playwright, Vercel, and
Vercel Preview Comments checks passed. Production merge was blocked by automatic
approval review pending explicit authorization to merge and deploy; it has not
been performed. AdSense has not been resubmitted.

Search Console's three-month report (September 4–December 3) shows approximately
2.74k clicks, 163k impressions, 1.7% CTR, and average position 8.6. These are
site-wide aggregates, not rankings for a specific keyword. Query examples:

| Query | Clicks | Impressions |
| --- | ---: | ---: |
| mdviewer | 2,527 | 7,021 |
| md viewer | 46 | 4,777 |
| markdown viewer | 6 | 99 |
| md viewer online | 5 | 985 |
| online markdown viewer | 2 | 145 |

The November 30 indexing report shows 15 indexed URLs and 8 excluded URLs:
5 redirects, one 404, one crawled but unindexed, and one discovered but
unindexed. The 404 example is `/cdn-cgi/l/email-protection`; Cloudflare's email
obfuscation setting is enabled. The crawled but unindexed example is
`/opengraph-image`, an image endpoint rather than a missing article. The
discovered but unindexed article is `/guides/technical-documentation`, with
validation already started on November 1. Do not treat all exclusions as lost
editorial pages or request indexing for an image endpoint.

The existing canonical sitemap reports Success, was last read December 2, and
contains 16 discovered pages. Search Console reports no manual actions and no
security issues. Cloudflare Bot Fight Mode and AI Labyrinth are disabled;
Rocket Loader was also disabled on inspection. No Cloudflare settings were
changed during this follow-up. There is no evidence here establishing that a
Cloudflare block caused the AdSense rejection.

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
