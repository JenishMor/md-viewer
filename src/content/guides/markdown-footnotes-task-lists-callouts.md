{"title":"Markdown Footnotes, Task Lists and Callouts","description":"Use footnotes, checklists, blockquotes, and portable callouts in MDViewer while preserving meaning across GitHub-style renderers and exported documents.","category":"Syntax and troubleshooting","published":"2026-12-05","updated":"2026-12-05"}
---
Footnotes, task lists, and callouts help readers distinguish the main explanation from supporting detail, unfinished work, and cautions. They are useful only when their meaning survives the renderer. A warning that depends entirely on a colored box can become ambiguous in a plain-text view, while a checklist without a completion criterion can look organized without telling anyone what to do.

MDViewer supports footnotes and task lists through its Markdown pipeline, and ordinary blockquotes provide a portable foundation for labelled notes. Platform-specific alert syntax may render differently elsewhere. This guide uses a release checklist as a running example and explains both the source syntax and the review questions that make these structures useful.

## Put supporting detail in a footnote

A footnote lets you keep a qualification nearby without interrupting the sentence that introduces a result. Use a stable descriptive identifier rather than renumbering references manually as you edit:

```markdown
The export was checked in a desktop browser.[^export-check]

[^export-check]: The check covered headings, tables, and a diagram.
    Mobile print behavior was not part of this check.
```

The preview should show a reference in the paragraph and a note later in the document. The definition identifier connects the two; it is not necessarily the number displayed to the reader. Keep the reference and definition spelling identical. If a note remains literal text, check the colon after the definition marker and whether an earlier unclosed code fence swallowed the source.

Use footnotes for genuinely secondary information. A critical safety condition or a required prerequisite belongs in the main flow, not behind a small reference. Readers scanning a checklist may skip notes, so do not hide a required migration step there. Footnotes are also a poor substitute for clear link text when the only purpose is to point to a readily named source.

## Keep multiline notes structurally clear

Indent continuation content so it belongs to the footnote definition. A blank line followed by an unindented paragraph can end the note and create ordinary body text. When a note contains a list or code sample, inspect both source and preview to ensure the nested structure appears where you intended.

Avoid reusing one identifier for unrelated notes. Repeating a reference to the same definition can be useful, but duplicate definitions make maintenance confusing and can produce renderer-dependent results. Descriptive names such as `export-check` or `sampling-method` communicate intent better than a sequence that must be reorganized after every edit.

Test footnote navigation in the final output. Renderers can generate different identifiers and back-reference labels, and a downstream sanitizer may change them. A document can look correct while its footnote links fail. This is especially relevant when copying generated HTML into another platform that applies its own cleanup rules.

## Write task lists with observable completion

Task lists use an unchecked or checked marker after a list bullet:

```markdown
## Release review

- [ ] Open the downloaded HTML in a fresh tab.
- [ ] Check the PDF for clipped tables.
- [x] Verify the support link points to the contact page.
```

The preview should show checkboxes rather than the literal bracket characters. Leave a space inside an unchecked marker and a space after the closing bracket. A marker without the surrounding list syntax may remain ordinary text. Nested checklists need consistent indentation so the hierarchy is clear.

Write tasks that someone can verify. “Improve documentation” is a goal, while “Verify every installation command in the supported environment” is a reviewable task. If a task requires evidence, link the result in your project workflow. A checked box records a claim of completion; it does not independently prove that a test or review happened.

## Understand editing and export behavior

MDViewer can support task interaction in the editor preview, but exported reading copies should be treated as snapshots. HTML export makes task checkboxes read-only, so a recipient is not editing your source by clicking a downloaded checkbox. Keep the Markdown file as the editable version and distribute a new snapshot when status changes.

If you import a checklist into another platform, verify whether checkboxes are interactive, static, or simply rendered as text. A repository issue tracker may attach workflow meaning to a checklist that a static Markdown page does not. Do not assume that task completion in one system synchronizes with a local document or another exported copy.

For long-running work, use a task tracker as the operational source of truth and use Markdown to explain context or capture a review snapshot. This avoids competing checklists with different statuses. Include a date or version when a document intentionally records the state of a release at one moment.

## Use portable labelled blockquotes

A standard blockquote is a reliable foundation for a note that still makes sense without special styling:

```markdown
> **Note:** Charts become static images in the editor's HTML export.

> **Warning:** Export important documents before clearing site data.

> **Tip:** Split a wide diagram before printing it on portrait paper.
```

The label carries meaning even if the destination uses a plain border and no color. Keep the first sentence direct and make the action or consequence clear. Use warnings for meaningful risks, not for every minor preference. Too many equally prominent boxes make it difficult for a reader to identify the genuinely consequential one.

To continue a blockquote across paragraphs, preserve the quote marker on the intervening line. Without it, the renderer may end the quote. If a list belongs inside a callout, quote the list lines consistently and inspect the result on a narrow screen. Deeply nested quotes and lists are often harder to read than a short labelled section.

## Treat platform-specific alerts as extensions

Some platforms recognize a marker such as `[!NOTE]` at the start of a blockquote and apply special alert styling. That behavior is not part of every Markdown renderer. In MDViewer, do not depend on such a marker becoming a dedicated colored alert component; use the plain labelled form when portability matters.

```markdown
> [!NOTE]
> This syntax may receive special styling on some platforms.
```

If your final destination explicitly supports this syntax, test it there and document that dependency. The [GitHub formatting documentation](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting) describes GitHub-specific behavior, while the [rendering differences guide](/guides/troubleshooting-markdown-rendering-differences) explains how to isolate extension mismatches.

Do not simulate alerts with raw HTML that depends on inline styles surviving sanitization. MDViewer removes unsupported HTML constructs to maintain its rendering boundary, and a destination platform may remove even more. A semantically clear blockquote is easier to maintain than a decorative fragment whose meaning disappears when its styling is stripped.

## Review the combined document

Read the main text without opening footnotes and ask whether it still contains all required actions. Then read only the checklist and callouts. Can a reviewer understand what must happen before release and what could go wrong? Finally, follow every note reference and inspect the exported document to ensure navigation and structure remain intact.

Use the [RFC guide](/guides/technical-rfcs-engineering-docs-markdown) for decision-oriented checklists and the [export guide](/guides/export-markdown-to-pdf-and-html) for snapshot behavior. Keep the source concise enough that these supporting structures clarify the document rather than competing with it. Good formatting gives each kind of information a clear role and makes that role visible even outside the original preview.
