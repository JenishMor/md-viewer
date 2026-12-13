{"title":"Export Markdown to PDF and Standalone HTML","description":"Reproduce a tested MDViewer export with downloadable Markdown, actual HTML and PDF outputs, chart screenshots, and documented portability limits.","category":"Privacy and portability","published":"2026-12-05","updated":"2026-12-11"}
---
An export is a snapshot for a particular reader and environment. Markdown is usually the best editable source, HTML is useful for browser reading, and PDF preserves a checked page layout. Choosing among them starts with what the recipient needs to do. Someone reviewing source changes needs a different artifact from someone printing a meeting handout.

MDViewer offers a main-editor export workflow and a separate Markdown to HTML converter. They share a source format but produce different results. This guide explains those differences, shows a small export test document, and gives you a practical way to catch missing assets, clipped tables, and incomplete specialized blocks before distributing the output.

## Reproduce our export check

On 11 December 2026, we checked the public MDViewer editor with a small release report containing a table, task list, Mermaid flowchart, equation and bar chart. The numbers are invented sample data. Download the [exact Markdown source](/guide-examples/2026-12-11/export-review.md), [actual editor HTML export](/guide-examples/2026-12-11/export-review.html), and [reference PDF](/guide-examples/2026-12-11/export-review.pdf). These are outputs of a recorded run, rather than mockups of what an export should look like.

The desktop run used Chromium 143.0.7499.4, a 1440 × 1000 viewport and the light theme. A separate Playwright Pixel 5 emulation checked mobile chart rendering and page overflow; it was not a physical-phone test. The [capture results](/guide-examples/2026-12-11/results.json) record the time, tested URL, browser, checks and SHA-256 hashes. The [capture script](https://github.com/JenishMor/md-viewer/blob/main/scripts/capture-guide-examples.mjs) documents how to repeat the run after a renderer change.

| Output we checked | Observed result | Handoff implication |
| --- | --- | --- |
| Main-editor HTML export | Table and task state retained; diagram exported as inline SVG; math typeset; chart converted to PNG | Suitable for a reading copy; chart interaction is absent |
| Raw converter HTML | Table rendered; Mermaid and chart definitions remain code; math is not typeset | Use when the destination supplies its own rendering and styles |
| Reference PDF | Generated from the exported HTML using Chromium automation, A4 portrait, 15 mm margins, backgrounds enabled | A reproducible print reference, not verification of every browser's interactive print dialog |

![Bar chart captured from the tested editor, showing two draft and three reviewed example documents](/guide-examples/2026-12-11/export-review-chart.png)

To repeat the check, open the example above, wait for its diagram and chart to finish, then choose **Export → Download HTML**. Open that file separately and compare the table, checkboxes, diagram, equation and chart with the [captured reading copy](/guide-examples/2026-12-11/export-review-reading-copy.png). For PDF, choose **Export → Print / Save as PDF**, select the same paper and margins, and inspect your own print preview. The supplied PDF was made with Playwright's `page.pdf()` from the exported HTML; it does not demonstrate operation of your operating system's print dialog.

An important limitation survived this successful test: the HTML still references an external KaTeX stylesheet and fonts. It is not a completely offline package. The [converter output](/guide-examples/2026-12-11/export-review-converter.html) also deliberately differs from the editor export. Do not remove a diagram fence because it appears as code in that converter; choose the rendered export when the recipient needs the diagram. This run did not test Safari, Firefox, GitHub, GitLab or a CMS.

## Choose the output based on the handoff

For a focused print workflow, open [Markdown to PDF](/markdown-to-pdf). Paste a document or open a file, choose A4 or Letter, set orientation and margins, and select **Print / Save as PDF**. The tool waits for supported diagrams and charts and asks you to fix preview errors before printing. Check the browser's final page preview, especially equations, remote images and wide tables. Text on that tool page is not autosaved; **Open in editor** transfers it as a new local document if you want to keep working.

Download Markdown when the recipient needs to edit, version, or render the document elsewhere. It preserves the source syntax, including Mermaid and chart definitions, but it does not guarantee that another application supports those extensions. Include a note about required rendering features when they are essential to understanding the document.

Use the main editor's HTML export when the recipient needs a styled reading copy with the current rendered content. Diagrams are included from the preview, and chart canvases are converted to static images. The document includes styling, but external images and KaTeX styling resources can still require network access. “Standalone HTML” describes the page wrapper, not a guarantee that every asset is embedded.

Use PDF when you need a fixed reading or printing snapshot. MDViewer opens a browser print workflow; you choose a PDF destination in that dialog. The final layout depends on browser print behavior, paper settings, and content width. Inspect the print preview rather than assuming it will match the editor's on-screen arrangement exactly.

## Prepare a small export fixture

Before exporting a long report, test the structures it relies on. A small fixture can reveal a problem without forcing you to inspect every page of the final document:

```markdown
# Export review

This document checks a heading, a link, a table, and a task list.

[Documentation](https://example.com/docs)

| Check | Expected result |
| --- | --- |
| Table | Both columns remain readable |
| Link | Destination is preserved |

- [x] Source saved separately
- [ ] Final artifact reviewed
```

Add one Mermaid block, one equation, or one chart if the real document uses those features. Keep the fixture representative rather than exhaustive. A successful paragraph export says little about a wide diagram or a table with long code paths. Save the Markdown source before adjusting layout so you can recover the original structure if an experiment makes it worse.

## Distinguish rendered export from raw conversion

The [Markdown to HTML converter](/markdown-to-html) produces semantic HTML suitable for a destination that supplies its own styles. It can wrap that fragment in a complete HTML document and optionally add syntax-highlighting classes. It does not run Mermaid or Chart.js, and it does not typeset dollar-delimited math in the same way as the main preview.

For example, a Mermaid fence remains a code block in converter output. That can be exactly what you want if the destination has its own diagram renderer, but it is not a rendered diagram image. Similarly, choosing a full HTML wrapper does not automatically add the editor's complete visual styling or turn specialized source blocks into finished graphics.

The main editor exports from rendered preview content. This is the appropriate path when you want the document as it is currently presented, including supported diagrams and math. Choose deliberately instead of comparing the two files and assuming one is broken because they differ. Their purposes are different, and the surrounding destination determines which is useful.

## Wait for specialized blocks and inspect errors

MDViewer defers expensive diagram and chart rendering until needed. Export requests rendering of deferred blocks, including those outside the visible viewport, and waits for completion within a bounded period. This avoids requiring you to manually scroll through every block, but it cannot repair invalid source or guarantee that a resource loads successfully.

If export reports an error or a block contains a rendering failure, fix the source and export again. A failed block can be included as an error message and source text. That preserves diagnostic information but is usually not the artifact you intended to send. Search the downloaded document for error messages and inspect the last specialized block as well as the first.

Charts become PNG images in the exported reading copy. Hover details, animated transitions, and legend interactions are no longer available. Put key values in visible labels or an adjacent table, and include a sentence explaining the finding. See the [chart guide](/guides/chartjs-data-visualizations-markdown) for designing a chart that still communicates without interactivity.

## Make PDF layout readable

Open print preview and check the first page, the widest element, and the final page. Look for headings stranded at the bottom of a page, tables cut off horizontally, and diagrams scaled so small that their labels are unreadable. Try landscape orientation for genuinely wide material, but first consider whether the source would be clearer as two smaller sections.

Code blocks with long lines are a frequent problem. Reformat sample commands when the language permits it, or split explanatory output into shorter excerpts. Do not insert line breaks into a command in a way that changes its meaning without explaining the continuation syntax. A visually neat PDF that contains an unusable command is not an improvement.

For equations, check glyphs and line width after fonts have loaded. For tables, shorten labels and move detailed explanations into surrounding prose. For diagrams, prefer a layout that matches the page shape. These adjustments improve the source document too, because readers on narrow screens face many of the same width constraints as printed pages.

## Audit external resources and portability

Open the downloaded HTML in a fresh browser tab. Confirm that remote images load and that links point to the intended destinations. Relative links that worked inside a repository may resolve differently from a local file. For a distributed document, use appropriate absolute links or package related assets with a documented directory structure.

KaTeX styling in the main-editor HTML export references a CDN stylesheet and fonts. If the reader must work offline, test under offline conditions instead of assuming the cached appearance on your own machine is representative. A PDF checked after resources load can provide a more predictable reading snapshot, while Markdown remains available for future editing.

Review the document's privacy implications before sharing it. External images can generate requests, and a share link can contain the document itself. Exported files may also include information that was visually unobtrusive in the preview. The [local-storage privacy guide](/guides/client-side-local-storage-markdown-privacy) explains why local editing, exporting, and sharing are separate data-handling decisions.

## Keep an editable source and a reviewed snapshot

Name the file so the recipient can identify the document and version. If the artifact belongs to a release or design review, include the relevant version or commit reference in the document itself. File names can change after download, so provenance should not depend entirely on the name chosen by the browser.

Keep the Markdown source alongside the distributed artifact in your approved storage system. If a reviewer finds an error, update the source and regenerate the snapshot instead of editing only the exported HTML. Otherwise, the next export can silently restore the old mistake. Treat generated documents as outputs of a repeatable process.

Before sending, verify the title, links, tables, images, diagrams, equations, and task-list state. Confirm that the recipient understands whether the file is editable source or a reading copy. A short, specific handoff note is more useful than claiming the export will look identical in every application. For destination-specific failures, use the [rendering troubleshooting guide](/guides/troubleshooting-markdown-rendering-differences).
