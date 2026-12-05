{"title":"Convert Word and Google Docs to Markdown","description":"Convert formatted clipboard content to Markdown in MDViewer, repair lists and tables, preserve links, and understand what document formatting cannot survive.","category":"Engineering workflows","published":"2026-12-05","updated":"2026-12-05"}
---
Moving a document from Word or Google Docs into Markdown is a translation between different models. A word processor stores visual layout and document features; Markdown primarily describes text structure. A reliable conversion preserves headings, paragraphs, lists, links, and simple tables while making deliberate decisions about features that have no portable Markdown equivalent.

MDViewer can convert rich clipboard content when you paste into the editor. It does not directly parse an uploaded DOCX file. Start by opening the document in its original application, selecting the relevant content, and copying it. This guide shows how to inspect that conversion, repair the common problems, and produce a Markdown source that remains maintainable after the first successful preview.

## Prepare the source document

Before copying, use real heading styles instead of manually enlarging text. A visually large paragraph is not necessarily a heading in the clipboard HTML. Likewise, use the application's actual list feature rather than typing a bullet character at the start of every line. Structural source formatting gives the converter better information than a document assembled from visual approximations.

Accept or resolve tracked changes in a separate working copy if they should not appear in the output. Review comments, headers, footers, page numbers, and text boxes separately; selecting the document body may not capture them in a meaningful order. Preserve the original file so you can compare the converted text against a stable reference rather than an evolving source.

For confidential material, check your organization's handling rules before using any browser tool. MDViewer's ordinary clipboard conversion runs locally, but optional AI actions send selected text for remote processing, and external images can create network requests. Local conversion is a useful property, not a substitute for a broader decision about which documents belong in which environment.

## Paste a small representative sample

Start with one heading, one paragraph, a list, a link, and a small table. This reveals the source application's clipboard behavior without requiring you to inspect fifty pages of output. In Markdown mode, paste the copied content and inspect both the generated source and the preview. In Visual mode, examine the structure before converting back to Markdown.

```markdown
# Release checklist

This release updates the [installation guide](https://example.com/install).

1. Review the migration notes.
2. Test the documented commands.
3. Publish the release summary.

| Owner | Task |
| --- | --- |
| Documentation | Update examples |
| Engineering | Verify migration |
```

This is the kind of clean target structure you want, not an exact prediction of every clipboard conversion. The heading should become a heading, the list should remain ordered, and the link should retain its destination. If everything arrives as plain text, the source application or browser may not have supplied rich HTML. Try copying from the document body rather than a preview pane or protected view.

## Repair headings, spacing, and lists

Use one top-level title and a coherent hierarchy beneath it. A section followed immediately by a fourth-level heading often reflects visual formatting decisions rather than meaningful structure. Correct the hierarchy based on the document's organization, then inspect the preview. Do not add empty headings just to create spacing; use paragraph boundaries and let the destination's stylesheet handle presentation.

Lists need particular attention after conversion. A numbered list can become several disconnected lists if blank paragraphs or indentation are introduced. Nested items should belong to the intended parent. Place continuation paragraphs under the list item with appropriate indentation, and check whether a code block is inside the item or outside the list entirely.

Search for decorative bullet characters, repeated spaces, and runs of blank lines. These often indicate content that looked structured in the source but was not represented structurally. Replace manual bullet paragraphs with actual Markdown list markers. Avoid fixing alignment with spaces: proportional fonts, narrow screens, and a different renderer will make that alignment unreliable.

## Simplify tables and handle images explicitly

Portable Markdown tables work best for short, rectangular data. Merged cells, nested tables, and multi-paragraph content do not map neatly to GFM table syntax. If a source table relies on those features, redesign it as a simple table plus explanatory sections. A conversion that visually resembles the original but is impossible to maintain is not a successful long-term result.

Escape literal pipe characters inside table cells, and verify that the separator row has the same number of columns as the header. Keep code samples outside wide tables when possible. The [table guide](/guides/markdown-tables-guide) explains alignment and common parsing issues. For large comparisons, consider several smaller tables with clear headings instead of one horizontally sprawling grid.

Images require a separate audit. A clipboard may contain a remote URL, an embedded representation, or a reference that is meaningful only inside the source application. Do not assume copying text also created a durable image asset. Use an approved image location, write useful alternative text, and test the destination URL from the environment where readers will view the document.

## Preserve meaning when formatting disappears

Markdown will not reproduce page margins, print headers, decorative fonts, or exact line breaks from the word processor. Decide which of those features carry meaning. A colored warning box may need a labelled blockquote; a side note may become a footnote; a page-based reference such as “see page 7” may need a section link instead.

```markdown
> **Warning:** Export a backup before clearing browser storage.

For retention details, see [Storage limits](#storage-limits).

## Storage limits

Keep an exported copy of important documents.
```

The warning remains understandable without color. However, heading-link generation varies by platform, so test the fragment link in the destination. MDViewer's preview is useful for checking structure, but it is not a guarantee that another renderer creates identical heading identifiers. Use the [rendering differences guide](/guides/troubleshooting-markdown-rendering-differences) when the final platform behaves differently.

## Compare source and output systematically

Review the converted document in sections. Check that no paragraph vanished between a table and a heading, that emphasized text still conveys the intended qualification, and that hyperlinks point to the correct destination rather than their visible label alone. Pay special attention to code: smart quotes and typographic dashes can turn a command that looks reasonable into one that fails.

Keep commands in fenced code blocks with an appropriate language label. If the source used screenshots of code, replace them with actual text when you have permission and can verify accuracy. Readers should be able to copy commands, search them, and use assistive technology to inspect them. Test important commands in the intended environment rather than assuming conversion preserved every character.

Avoid repeated round trips through multiple editors. Each conversion may normalize whitespace, escape punctuation, or discard unsupported structures. Once the Markdown version is reviewed, make it the source for future edits. If a word-processor version remains authoritative, document that relationship and treat generated Markdown as a derived artifact with a repeatable conversion procedure.

## Export and hand off the result

Download the Markdown source and inspect it in a plain-text editor. Then test it in the actual publishing platform. MDViewer's HTML export is useful for a reading copy, while the [HTML converter](/markdown-to-html) is useful when a CMS expects semantic HTML. The two outputs have different styling and specialized-rendering behavior, so choose based on the destination rather than the file extension alone.

Record any deliberate losses, such as replaced merged cells or omitted comments, in the handoff note. That gives the reviewer a focused checklist instead of making them discover every difference from scratch. Keep both the original document and the reviewed Markdown until the migration is accepted. Browser autosave is convenient working storage, but it should not be the only surviving copy of an important conversion.
