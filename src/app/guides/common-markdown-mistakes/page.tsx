import { editorialDate } from "@/lib/editorial";
import { GuideArticle } from "@/components/guide-article";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { Layout } from "@/components/layout";
import Link from "next/link";

const updated = editorialDate("/guides/common-markdown-mistakes");

const title = "Common Markdown Mistakes and Fixes with Examples";
const description =
  "Fix Markdown headings, list indentation, broken links and special characters with before-and-after examples. Learn why code gets cut off in PDF exports.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/guides/common-markdown-mistakes",
  type: "article",
});

export default function CommonMarkdownMistakesGuide() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description,
        author: {
          "@type": "Person",
          name: "Jenish Mor",
          url: "https://www.mdviewer.in/about",
          sameAs: ["https://github.com/JenishMor"],
        },
        publisher: {
          "@type": "Organization",
          name: "MDViewer",
          url: "https://www.mdviewer.in",
          logo: {
            "@type": "ImageObject",
            url: "https://www.mdviewer.in/md-logo.png",
          },
        },
        dateModified: updated,
        mainEntityOfPage: "https://www.mdviewer.in/guides/common-markdown-mistakes",
        image: "https://www.mdviewer.in/md-logo.png",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.mdviewer.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: "https://www.mdviewer.in/guides",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Common Mistakes",
            item: "https://www.mdviewer.in/guides/common-markdown-mistakes",
          },
        ],
      },
    ],
  };

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GuideArticle updated={updated} className="max-w-4xl mx-auto py-12 px-4 space-y-12 w-full min-w-0 break-words">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/guides"
            className="hover:text-foreground transition-colors"
          >
            Guides
          </Link>
          <span>/</span>
          <span className="text-foreground">Common Mistakes</span>
        </nav>

        {/* Header */}
        <header className="space-y-6 border-b pb-10">
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-sm font-medium">
              Troubleshooting
            </span>

          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            If your Markdown looks wrong, compare the source, the preview and
            the exported file. Start with the first place where they differ.
            Test one change at a time in a copy of your document.
          </p>
        </header>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold">See how one missing space changes a heading</h2>
          <p className="leading-relaxed text-muted-foreground">Paste these two lines into the editor. They look almost identical in a source review. Inspect the preview and compare the two elements.</p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-sm"><code>{"##Release notes\n\n## Release notes"}</code></pre>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border p-4">
              <strong>Before · paragraph</strong>
              <p className="mt-2">##Release notes</p>
              <code>{"<p>##Release notes</p>"}</code>
            </div>
            <div className="rounded-xl border p-4">
              <strong>After · heading</strong>
              <p className="mt-2 text-xl font-bold">Release notes</p>
              <code>{"<h2>Release notes</h2>"}</code>
            </div>
          </div>
          <p className="leading-relaxed text-muted-foreground">The first line begins with two literal hash marks because the opening sequence needs a space or tab before the heading text. The second creates a level-two heading. Making the first line bold would change its appearance while leaving it out of a heading-based table of contents.</p>
          <p className="leading-relaxed text-muted-foreground">If neither line becomes a heading, look above them for an opening code fence. Close the fence on its own line and check again. Inside a code block both strings are supposed to stay literal.</p>
          <Link className="inline-block text-primary underline" href="/markdown-to-html">Check the paragraph and heading tags</Link>
        </section>

        {/* Mistakes List */}
        <section className="space-y-10">
          {/* Mistake 1 */}
          <div className="space-y-4 pb-8 border-b">
            <div className="flex gap-4 items-start">
              <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0 font-bold text-red-600 dark:text-red-400">
                1
              </div>
              <div className="space-y-3 flex-1">
                <h2 className="text-2xl font-bold">When two paragraphs run together</h2>
                <p className="text-muted-foreground">
                  A single newline usually leaves both lines in one paragraph.
                  To make two paragraphs, separate them with an empty line.
                </p>
                <div className="grid lg:grid-cols-2 gap-4">
                  <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4 border border-red-200 dark:border-red-800">
                    <div className="text-xs font-medium text-red-800 dark:text-red-200 mb-2">
                      ❌ INCORRECT
                    </div>
                    <div className="font-mono text-sm">
                      <pre className="whitespace-pre-wrap">{"Install the app.\nRun the tests."}</pre>
                    </div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-4 border border-green-200 dark:border-green-800">
                    <div className="text-xs font-medium text-green-800 dark:text-green-200 mb-2">
                      ✅ CORRECT
                    </div>
                    <div className="font-mono text-sm">
                      <pre className="whitespace-pre-wrap">{"Install the app.\n\nRun the tests."}</pre>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-3 text-sm">
                  <strong className="text-blue-800 dark:text-blue-200">
                    💡 Rule of thumb:
                  </strong>{" "}
                  <span className="text-blue-700 dark:text-blue-300">
                    Add a blank line before and after headings, lists, code
                    blocks, and blockquotes.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mistake 2 */}
          <div className="space-y-4 pb-8 border-b">
            <div className="flex gap-4 items-start">
              <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0 font-bold text-red-600 dark:text-red-400">
                2
              </div>
              <div className="space-y-3 flex-1">
                <h2 className="text-2xl font-bold">
                  Missing Space After Hash for Headings
                </h2>
                <p className="text-muted-foreground">
                  Headings require a space between the hash symbol(s) and the
                  text. Without it, many parsers won't recognize it as a
                  heading.
                </p>
                <div className="grid lg:grid-cols-2 gap-4">
                  <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4 border border-red-200 dark:border-red-800">
                    <div className="text-xs font-medium text-red-800 dark:text-red-200 mb-2">
                      ❌ INCORRECT
                    </div>
                    <div className="font-mono text-sm">#This is a heading</div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Renders as: #This is a heading
                    </div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-4 border border-green-200 dark:border-green-800">
                    <div className="text-xs font-medium text-green-800 dark:text-green-200 mb-2">
                      ✅ CORRECT
                    </div>
                    <div className="font-mono text-sm"># This is a heading</div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Renders as:{" "}
                      <span className="font-bold text-lg">
                        This is a heading
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mistake 3 */}
          <div className="space-y-4 pb-8 border-b">
            <div className="flex gap-4 items-start">
              <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0 font-bold text-red-600 dark:text-red-400">
                3
              </div>
              <div className="space-y-3 flex-1">
                <h2 className="text-2xl font-bold">
                  Inconsistent List Indentation
                </h2>
                <p className="text-muted-foreground">
                  Align the child marker with the first letter of the parent
                  text. For <code>- Item</code> use two spaces. For{" "}
                  <code>10. Item</code> use four. Use spaces so you can see
                  where each level starts.
                </p>
                <div className="grid lg:grid-cols-2 gap-4">
                  <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4 border border-red-200 dark:border-red-800">
                    <div className="text-xs font-medium text-red-800 dark:text-red-200 mb-2">
                      ❌ INCORRECT
                    </div>
                    <div className="font-mono text-sm">
                      <div>- Item 1</div>
                      <div>&nbsp;- Sub-item (1 space)</div>
                      <div>&nbsp;&nbsp;&nbsp;- Another (3 spaces)</div>
                    </div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-4 border border-green-200 dark:border-green-800">
                    <div className="text-xs font-medium text-green-800 dark:text-green-200 mb-2">
                      ✅ CORRECT
                    </div>
                    <div className="font-mono text-sm">
                      <div>- Item 1</div>
                      <div>&nbsp;&nbsp;- Sub-item (2 spaces)</div>
                      <div>&nbsp;&nbsp;&nbsp;&nbsp;- Nested (4 spaces)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mistake 4 */}
          <div className="space-y-4 pb-8 border-b">
            <div className="flex gap-4 items-start">
              <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0 font-bold text-red-600 dark:text-red-400">
                4
              </div>
              <div className="space-y-3 flex-1">
                <h2 className="text-2xl font-bold">Wrong Link Syntax Order</h2>
                <p className="text-muted-foreground">
                  Link syntax is [text](url), with square brackets first. Many
                  beginners swap the order or forget which type of bracket to
                  use.
                </p>
                <div className="grid lg:grid-cols-2 gap-4">
                  <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4 border border-red-200 dark:border-red-800">
                    <div className="text-xs font-medium text-red-800 dark:text-red-200 mb-2">
                      ❌ INCORRECT
                    </div>
                    <div className="font-mono text-sm space-y-1">
                      <div>(Click here)[https://example.com]</div>
                      <div>[Click here] (https://example.com)</div>
                    </div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-4 border border-green-200 dark:border-green-800">
                    <div className="text-xs font-medium text-green-800 dark:text-green-200 mb-2">
                      ✅ CORRECT
                    </div>
                    <div className="font-mono text-sm">
                      [Click here](https://example.com)
                    </div>
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-3 text-sm">
                  <strong className="text-blue-800 dark:text-blue-200">
                    💡 Memory trick:
                  </strong>{" "}
                  <span className="text-blue-700 dark:text-blue-300">
                    "Text comes first, then the parenthetical URL" — or think of
                    it as [label](destination).
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mistake 5 */}
          <div className="space-y-4 pb-8 border-b">
            <div className="flex gap-4 items-start">
              <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0 font-bold text-red-600 dark:text-red-400">
                5
              </div>
              <div className="space-y-3 flex-1">
                <h2 className="text-2xl font-bold">
                  Not Escaping Special Characters
                </h2>
                <p className="text-muted-foreground">
                  If asterisks turn text italic, put a backslash before each
                  asterisk to show it literally. For a whole expression, wrap
                  it in backticks instead. Inside inline code, backslashes
                  remain visible.
                </p>
                <div className="grid lg:grid-cols-2 gap-4">
                  <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4 border border-red-200 dark:border-red-800">
                    <div className="text-xs font-medium text-red-800 dark:text-red-200 mb-2">
                      ITALIC TEXT
                    </div>
                    <div className="font-mono text-sm">
                      Use *asterisks* for emphasis
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Renders as: Use <em>asterisks</em> for emphasis
                    </div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-4 border border-green-200 dark:border-green-800">
                    <div className="text-xs font-medium text-green-800 dark:text-green-200 mb-2">
                      LITERAL ASTERISKS
                    </div>
                    <div className="font-mono text-sm">
                      Use \*asterisks\* for emphasis
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Renders as: Use *asterisks* for emphasis
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mistake 6 */}
          <div className="space-y-4 pb-8 border-b">
            <div className="flex gap-4 items-start">
              <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0 font-bold text-red-600 dark:text-red-400">
                6
              </div>
              <div className="space-y-3 flex-1">
                <h2 className="text-2xl font-bold">
                  Why code blocks lack syntax highlighting
                </h2>
                <p className="text-muted-foreground">
                  While code blocks work without a language, adding the language
                  enables syntax highlighting and makes code much more readable.
                </p>
                <div className="grid lg:grid-cols-2 gap-4">
                  <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4 border border-red-200 dark:border-red-800">
                    <div className="text-xs font-medium text-red-800 dark:text-red-200 mb-2">
                      ❌ LESS READABLE
                    </div>
                    <div className="font-mono text-sm">
                      <div>```</div>
                      <div>function hello()</div>
                      <div>```</div>
                    </div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-4 border border-green-200 dark:border-green-800">
                    <div className="text-xs font-medium text-green-800 dark:text-green-200 mb-2">
                      ✅ MUCH BETTER
                    </div>
                    <div className="font-mono text-sm">
                      <div>```javascript</div>
                      <div>function hello()</div>
                      <div>```</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mistake 7 */}
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0 font-bold text-red-600 dark:text-red-400">
                7
              </div>
              <div className="space-y-3 flex-1">
                <h2 className="text-2xl font-bold">
                  Trailing Spaces vs. Line Breaks
                </h2>
                <p className="text-muted-foreground">
                  In standard Markdown, a single newline doesn't create a new
                  line in the output. You need two spaces at the end of a line,
                  or a blank line for a new paragraph.
                </p>
                <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                  <div className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
                    Different Markdown flavors handle this differently:
                  </div>
                  <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
                    <li>
                      • <strong>GitHub:</strong> Comments can preserve single newlines that a README treats as soft breaks
                    </li>
                    <li>
                      • <strong>Standard Markdown:</strong> Need two trailing
                      spaces or blank line
                    </li>
                    <li>
                      • <strong>CommonMark:</strong> Need backslash or two
                      spaces for hard break
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Why does my Markdown look different after editing or exporting?</h2>
          <h3 className="text-xl font-semibold">Why is the preview not updating?</h3>
          <p>
            In a new document, type <code>## Test</code> on its own line in the{" "}
            <Link href="/" className="text-primary underline">Markdown editor</Link>.
            If that heading renders, copy the affected paragraph into the test
            document. If it works there, check the original for an unclosed
            code fence or extra indentation above the paragraph. Download a
            .md backup before reloading if edits appear to be missing.
          </p>
          <h3 className="text-xl font-semibold">Why does my table appear as plain text?</h3>
          <p>
            Leave a blank line above the table. Give the header and separator
            the same number of cells. In this example the backslash keeps
            the pipe inside the first cell.
          </p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-sm"><code>{"| Choice | Meaning |\n| --- | --- |\n| A \\| B | Either option |"}</code></pre>
          <p>
            If the pipes still appear, check whether your destination supports{" "}
            <Link href="/guides/markdown-tables-guide" className="text-primary underline">GitHub-style Markdown tables</Link>.
          </p>
          <h3 className="text-xl font-semibold">Why does the PDF cut off code blocks?</h3>
          <p>
            Compare the longest line in the browser with the print preview.
            A scrollable code block can extend past the printable area.
            Try landscape orientation or reduce the print scale. Check the
            right edge of each page before saving. Avoid inserting line
            breaks into commands that readers need to copy.
          </p>
          <h3 className="text-xl font-semibold">Why are special characters missing from the PDF?</h3>
          <p>
            If a symbol such as Ω appears in the preview but becomes a box
            in the PDF, test a one-line document containing that symbol.
            Try a print font with the required glyph if your exporter allows
            it. If the source already shows the replacement character (U+FFFD), reopen the original with the
            correct text encoding before exporting again.
          </p>
        </section>

        {/* Quick Reference */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Quick Reference: Common Fixes</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 font-semibold">Problem</th>
                  <th className="text-left p-4 font-semibold">Solution</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4">Heading not rendering</td>
                  <td className="p-4">
                    Add a space after # and check for an open code fence
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">List items merging</td>
                  <td className="p-4">
                    Add blank line before list, use consistent spacing
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Link not clickable</td>
                  <td className="p-4">
                    Use [text](url) with no gap. Use https:// for external sites
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Code block not formatted</td>
                  <td className="p-4">
                    Close the opening fence. A language label is optional
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Punctuation triggers formatting</td>
                  <td className="p-4">Escape with backslash: \* \_ \#</td>
                </tr>
                <tr>
                  <td className="p-4">Text running together</td>
                  <td className="p-4">Add blank lines between sections</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 rounded-3xl p-8 md:p-12 border border-red-200 dark:border-red-800 text-center space-y-6">
          <h2 className="text-3xl font-bold">Practice Makes Perfect</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Use MDViewer to experiment with Markdown syntax and see instant
            previews. It's the fastest way to learn correct formatting.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-base font-medium text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
            >
              Open Editor
            </Link>
            <Link
              href="/markdown-tutorial"
              className="inline-flex h-12 items-center justify-center rounded-xl border-2 border-border px-8 text-base font-medium shadow transition-all hover:bg-accent hover:shadow-lg"
            >
              Learn Markdown
            </Link>
          </div>
        </section>

        {/* Related Guides */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Related Guides</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/markdown-tutorial"
              className="group p-6 bg-card rounded-2xl border hover:shadow-lg transition-all"
            >
              <h3 className="font-bold group-hover:text-primary transition-colors">
                Complete Markdown Tutorial &rarr;
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                Learn the fundamentals of Markdown from scratch with our
                comprehensive beginner guide.
              </p>
            </Link>
            <Link
              href="/guides/github-flavored-markdown"
              className="group p-6 bg-card rounded-2xl border hover:shadow-lg transition-all"
            >
              <h3 className="font-bold group-hover:text-primary transition-colors">
                GitHub Flavored Markdown Guide &rarr;
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                Master GFM features like tables, task lists, and syntax
                highlighting.
              </p>
            </Link>
          </div>
        </section>
        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Debug a broken document without losing the source</h2>
          <p className="text-muted-foreground leading-relaxed">When several sections suddenly look like code, inspect the opening fence above the first broken section. A missing closing fence can consume everything that follows. Duplicate the document before experimenting, then reduce the failing section to a heading, a paragraph, and the smallest structure that still fails. Restore surrounding lines gradually so you can identify which change alters the parse.</p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4"><code>{"1. Open the document.\n\n   Keep this paragraph inside the first item.\n\n2. Inspect the preview.\n\n```js\nconsole.log('The fence closes below');\n```\n\n## The next section"}</code></pre>
          <p className="text-muted-foreground leading-relaxed">This sample tests two boundaries: an indented continuation paragraph belongs to the first list item, while the final heading belongs outside the code block. If your result differs, look for tabs, nonbreaking spaces copied from a word processor, or an earlier unclosed construct. Retyping only the suspicious whitespace is often more informative than rewriting the whole document.</p>
          <p className="text-muted-foreground leading-relaxed">Separate syntax problems from unsupported extensions. A chartjs fence shown as code on another platform may be valid Markdown with no chart renderer available. A styled HTML warning that loses its colors may have passed through a sanitizer. Neither problem is fixed by adding more blank lines. Compare the generated structure and the destination's supported features before changing the source.</p>
          <p className="text-muted-foreground leading-relaxed">For a useful bug report, include a minimal public sample, the expected output, the observed result, and the destination platform. Remove private content while keeping the syntax that reproduces the failure. State whether the problem occurs in the main preview, raw HTML converter, or downloaded export, because those workflows intentionally handle specialized blocks differently.</p>
          <p className="text-muted-foreground leading-relaxed">Finish by testing the corrected sample in the actual publishing destination. Keep the original Markdown as an independent backup and avoid clearing browser storage during ordinary rendering troubleshooting. The <Link href="/guides/troubleshooting-markdown-rendering-differences" className="text-primary underline">cross-platform troubleshooting guide</Link> explains parser, sanitizer, and stylesheet differences; the <Link href="/guides/markdown-security-xss-html-sanitization" className="text-primary underline">security guide</Link> explains why some raw HTML is deliberately removed.</p>
        </section>
      </GuideArticle>
    </Layout>
  );
}
