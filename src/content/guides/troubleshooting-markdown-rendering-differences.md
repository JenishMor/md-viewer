{"title":"Troubleshoot Markdown Rendering Differences","description":"Compare a recorded MDViewer preview, visual-editor round trip and HTML conversion using downloadable source and outputs, then diagnose destination differences.","category":"Syntax and troubleshooting","published":"2026-12-05","updated":"2026-12-11"}
---
When a Markdown document looks right in one application and wrong in another, the source is not necessarily corrupt. The applications may implement different syntax extensions, HTML policies, identifier rules, or styles. A productive investigation separates those layers instead of repeatedly changing punctuation until one preview happens to look acceptable.

MDViewer supports CommonMark-style parsing with GFM features and additional rendering for Mermaid, KaTeX, and validated Chart.js blocks. GitHub, GitLab, and static-site generators have their own configurations and extensions. This guide gives you a repeatable troubleshooting method that starts with a minimal sample and ends with a documented compatibility decision.

## Compare one source across MDViewer workflows

Start with the [downloadable rendering fixture](/guide-examples/2026-12-11/rendering-review.md). It contains a GFM table, checked and unchecked tasks, strikethrough, a Mermaid flowchart and inline math. We ran this exact document through the public MDViewer editor and converter on 11 December 2026, using Chromium 143.0.7499.4, light theme and a 1440 × 1000 viewport. These are observations from that environment, not a test of GitHub, GitLab or any CMS.

| Workflow | What we observed | Evidence |
| --- | --- | --- |
| Main preview, then HTML export | Mermaid became SVG; the equation was typeset; the GFM table remained a table | [Actual editor HTML](/guide-examples/2026-12-11/rendering-review.html) |
| Switch Markdown → Visual → Markdown without editing | The returned Markdown was byte-for-byte identical for this fixture, including the diagram fence and math source | [Returned Markdown](/guide-examples/2026-12-11/rendering-review-visual-roundtrip.md) |
| Raw Markdown to HTML converter, default settings | GFM table became HTML; Mermaid remained fenced code; math was not typeset | [Actual converter HTML fragment](/guide-examples/2026-12-11/rendering-review-converter.html) |

![The rendering fixture's flowchart, showing Source connected to Destination in the main preview](/guide-examples/2026-12-11/rendering-review-diagram-1.png)

Repeat the comparison with the example button above. First inspect the diagram and equation in the main preview. Switch to **Visual**, inspect the document, then return to **Markdown** and compare the source. Finally paste the original fixture into the [raw HTML converter](/markdown-to-html) and inspect its HTML output. The [captured visual-editor view](/guide-examples/2026-12-11/rendering-review-visual.png) uses a taller 1440 × 1600 viewport to include the document. Mermaid is presented there as an editable code block; it is rendered in the main preview. This recorded state is not a promise that visual editing implements every preview extension.

The unchanged round trip is deliberately a narrow claim: we switched modes without making edits. It does not prove lossless editing of arbitrary raw HTML, nested structures or every extension. Keep the original source before experimenting with richer documents. The [recorded checks and hashes](/guide-examples/2026-12-11/results.json) identify the fixture and returned file so this comparison can be repeated rather than relying on an impression that two previews look similar.

This example distinguishes a missing rendering layer from damaged source. A visible `language-mermaid` code block in converter HTML is expected: that converter does not execute Mermaid. Dollar-delimited math remaining ordinary text is also expected there. Use the main-editor export when you need those rendered results. If you are comparing a third-party destination, record its parser configuration and inspect its own output; our MDViewer comparison does not establish that destination's behavior.

## Identify which layer is different

First classify the symptom. Literal syntax in the output often points to parsing or extension support. Missing HTML attributes can indicate sanitization. Correct structure with different spacing may be a stylesheet issue. A diagram that appears as code may simply lack a dedicated renderer. A link that points to the wrong section may involve heading identifiers rather than link syntax.

Write down the exact source, the expected behavior, the destination, and the observed result. Include the relevant renderer or build version when you can identify it. “Markdown is broken” gives a maintainer little to reproduce; “this table becomes a paragraph when the separator row is removed” describes a concrete input and outcome.

Preserve the original document before experimenting. In MDViewer, duplicate the document or download the source. Reduce the problem in a working copy so you can distinguish a real fix from an accidental deletion of surrounding content. A minimal reproduction is useful both for your own diagnosis and for a clear issue report.

## Reduce the input to a compatibility sample

Start with a short sample containing only the failing structure and enough surrounding text to reveal its context:

```markdown
## Example section

| Name | Status |
| --- | --- |
| Parser | Ready |

- [ ] Review the result

~~Deprecated wording~~
```

If the table fails, check the separator row and column structure first. If the task list or strikethrough remains literal, check whether the destination enables GFM-style extensions. If all three work in isolation, restore preceding content gradually. An unclosed code fence or raw HTML block earlier in the document can affect a later section that looks correct on its own.

Use the [CommonMark specification](https://spec.commonmark.org/) and [GFM specification](https://github.github.com/gfm/) to distinguish core syntax from extensions. Specifications help explain parser behavior, but a hosted platform can add features or restrictions beyond them. The actual destination's documentation and configuration remain part of the investigation.

## Check whitespace, lists, and code fences

Blank lines and indentation carry structure. A paragraph after a list item may belong inside the list or begin outside it depending on indentation. A fenced code block nested in a list needs to align with that list's content. Tabs and copied nonbreaking spaces can make source that looks aligned behave differently from what you expect.

Check opening and closing fences, especially when documenting Markdown itself. To show an example containing triple backticks, use a longer surrounding fence. Otherwise, the inner closing fence can end the teaching example early and cause the remainder of the page to be parsed as ordinary content. This is a common problem in tutorials that quote other Markdown documents.

For line breaks, distinguish a new line in the source from a new paragraph. Some platforms preserve soft line breaks differently. Use blank lines for paragraphs and explicit supported line-break syntax only when the document actually needs it. Do not add trailing spaces everywhere as a visual patch; that makes source maintenance harder and may still differ in another tool.

## Separate extensions from portable Markdown

Mermaid, math, and Chart.js rendering are additional capabilities. A renderer that does not recognize a `mermaid` or `chartjs` fence may correctly display it as code. The source has survived; the specialized presentation layer is absent. Decide whether the destination should install an approved renderer, receive an exported image, or use a textual explanation instead.

GitHub-style alerts, wiki links, custom containers, and site-generator directives also vary. MDViewer does not promise to interpret every extension from every platform. When portability matters, use standard links, ordinary headings, and labelled blockquotes. Keep a small compatibility fixture for any extension your project deliberately relies on.

Consult the destination's documentation, such as [GitLab Flavored Markdown](https://docs.gitlab.com/user/markdown/) or your static-site generator's parser configuration. Do not assume two products use the same feature set because both describe themselves as supporting Markdown. Even similar syntax can differ in edge cases or enabled options.

## Inspect HTML sanitation and identifiers

Raw HTML can be removed or altered by a sanitizer. Scripts, event handlers, styles, forms, or embedded frames may not survive a platform's policy. If an element disappears, inspect the generated HTML and the documented allow-list before concluding that the Markdown parser failed. Do not disable sanitation merely to make a copied fragment look like its original source.

Heading identifiers are another common mismatch. Platforms can normalize punctuation, repeated headings, Unicode characters, and explicit IDs differently. A link to `#installation` may work, while a link derived from a complex heading fails. Use simple, stable section names where possible and test fragment links after changing titles or moving content.

Footnotes can also involve generated IDs and back-references. MDViewer's main preview includes handling for sanitizer-prefixed footnote identifiers. A separate converter or downstream sanitizer may process them differently. Verify actual navigation in the final output; a visible superscript alone does not prove that the reference and return link are connected correctly.

## Distinguish content from visual styling

If the output contains the correct heading, table, and code elements but looks different, inspect styling rather than rewriting the source. A CMS may supply narrow content widths, different line heights, or no syntax-highlighting theme. Semantic HTML from MDViewer's converter intentionally relies on the destination's styles unless you add your own.

Long URLs, unbroken identifiers, and wide tables can overflow even when the Markdown is valid. Shorten visible link text, move long code samples out of table cells, and test narrow screens. A site-level stylesheet may need appropriate overflow handling, but content structure can often reduce the problem without specialized CSS.

Do not use screenshots as the only comparison evidence. Copy the smallest failing source and inspect generated HTML where possible. A screenshot shows the symptom but not whether an element is missing, hidden, or styled unexpectedly. Combining source, output structure, and a screenshot gives a maintainer a much clearer reproduction.

## Choose and document a compatibility policy

After identifying the cause, decide whether to change the source, configure the destination, or provide a different artifact. For a repository README, portable source may be the priority. For a technical report with diagrams and equations, a checked PDF plus editable Markdown may be more useful. There is no single output that preserves every interactive feature across all readers.

Record the supported renderer and essential extensions in your project's documentation conventions. Add a small fixture to the review process when a parser or sanitizer changes. Test representative content rather than only an empty page or a simple heading. The goal is to catch meaningful regressions without turning every editorial change into an exhaustive platform audit.

Use the [security guide](/guides/markdown-security-xss-html-sanitization) when raw HTML is involved, the [footnote and callout guide](/guides/markdown-footnotes-task-lists-callouts) for extension boundaries, and the [export guide](/guides/export-markdown-to-pdf-and-html) for reading snapshots. A clear compatibility decision is more maintainable than accumulating unexplained punctuation workarounds in the source.
