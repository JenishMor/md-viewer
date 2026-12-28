import { GuideArticle } from "@/components/guide-article";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { Layout } from "@/components/layout";
import Link from "next/link";

const title = "Markdown vs Rich Text and Plain Text (.md, .rtf, .txt)";
const description =
  "Compare Markdown, rich text and plain text with one formatting example. Learn when to use MD, RTF or TXT and what changes when you convert a document.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/guides/markdown-vs-rich-text",
  type: "article",
});

export default function MarkdownVsRichTextGuide() {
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
        dateModified: "2026-12-05",
        mainEntityOfPage: "https://www.mdviewer.in/guides/markdown-vs-rich-text",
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
            name: "Markdown vs. Rich Text",
            item: "https://www.mdviewer.in/guides/markdown-vs-rich-text",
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
      <GuideArticle className="max-w-4xl mx-auto py-12 px-4 space-y-12 w-full min-w-0 break-words">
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
          <span className="text-foreground">Markdown vs. Rich Text</span>
        </nav>

        {/* Header */}
        <header className="space-y-6 border-b pb-10">
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
              Fundamentals
            </span>

          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Markdown uses plain text markers for structure. Rich text stores
            formatting alongside the words. Choose Markdown for a README,
            plain text for a simple log, or a rich text document when the
            reader needs to edit fonts and page layout.
          </p>
        </header>

        {/* Introduction */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">
            What is the difference between Markdown, TXT and RTF?
          </h2>
          <p>Imagine sending a deadline to a teammate. Try this line in the{" "}
            <Link href="/" className="text-primary underline">Markdown editor</Link>.
          </p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4"><code>Send the draft by **Friday**.</code></pre>
          <ul className="list-disc space-y-3 pl-6">
            <li><strong>Plain text (.txt).</strong> A basic text editor shows the four asterisks exactly as typed.</li>
            <li><strong>Markdown (.md).</strong> The file contains the same characters. A Markdown preview shows “Send the draft by <strong>Friday</strong>.”</li>
            <li><strong>Rich Text Format (.rtf).</strong> Type the sentence without asterisks, select Friday and apply bold. An RTF editor saves formatting instructions with the text.</li>
          </ul>
          <p>
            Rich text is a broad category. RTF is one specific file format.
            A Word document saved as <code>.docx</code> can also hold rich text.
          </p>
        </section>

        {/* Comparison Table */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Quick Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 font-semibold">Aspect</th>
                  <th className="text-left p-4 font-semibold">Markdown</th>
                  <th className="text-left p-4 font-semibold">
                    Rich Text (Word/Docs)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-medium">File Format</td>
                  <td className="p-4">Plain text (.md, .txt)</td>
                  <td className="p-4">RTF, DOCX or ODT</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-medium">Portability</td>
                  <td className="p-4 text-green-600 dark:text-green-400">
                    Excellent — opens anywhere
                  </td>
                  <td className="p-4 text-amber-600 dark:text-amber-400">
                    Limited — needs compatible software
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-medium">Version Control</td>
                  <td className="p-4 text-green-600 dark:text-green-400">
                    Line-by-line Git diffs
                  </td>
                  <td className="p-4 text-red-600 dark:text-red-400">
                    Use document comparison or revision history
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-medium">Learning Curve</td>
                  <td className="p-4 text-amber-600 dark:text-amber-400">
                    Requires learning syntax
                  </td>
                  <td className="p-4 text-green-600 dark:text-green-400">
                    Intuitive WYSIWYG
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-medium">Complex Layouts</td>
                  <td className="p-4 text-red-600 dark:text-red-400">
                    Limited
                  </td>
                  <td className="p-4 text-green-600 dark:text-green-400">
                    Powerful — columns, graphics, etc.
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-medium">Formatting controls</td>
                  <td className="p-4 text-green-600 dark:text-green-400">
                    Typed markers or visual tools
                  </td>
                  <td className="p-4 text-amber-600 dark:text-amber-400">
                    Shortcuts, menus or toolbars
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-medium">Long-term access</td>
                  <td className="p-4 text-green-600 dark:text-green-400">
                    Source readable in a text editor
                  </td>
                  <td className="p-4 text-amber-600 dark:text-amber-400">
                    Depends on software support
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-medium">Collaboration</td>
                  <td className="p-4 text-green-600 dark:text-green-400">
                    Git-based workflows
                  </td>
                  <td className="p-4 text-green-600 dark:text-green-400">
                    Real-time co-editing (Docs)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Markdown Advantages */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Why Choose Markdown?</h2>
          <div className="grid gap-6">
            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 text-2xl">
                📁
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Portability & Longevity</h3>
                <p className="text-muted-foreground">
                  A text editor can open a Markdown file even if the original
                  writing app is gone. Keep linked images with the file so
                  readers can still see them.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="h-12 w-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center shrink-0 text-2xl">
                🔄
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Version Control Friendly</h3>
                <p className="text-muted-foreground">
                  Because Markdown is plain text, it works perfectly with Git
                  and other version control systems. You can see exactly what
                  changed between versions, collaborate on documentation through
                  pull requests, and track edits over time with precision.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="h-12 w-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center shrink-0 text-2xl">
                ⚡
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Focus & Speed</h3>
                <p className="text-muted-foreground">
                  Once you learn the syntax, Markdown lets you format text
                  without taking your hands off the keyboard. No hunting through
                  menus or clicking buttons. You enter a "flow state" where
                  writing and formatting happen in one fluid motion.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="h-12 w-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0 text-2xl">
                🌐
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Sharing across platforms</h3>
                <p className="text-muted-foreground">
                  GitHub and other tools support different Markdown extensions.
                  Check tables, task lists and diagrams in the destination
                  before publishing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Rich Text Advantages */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">When Rich Text Wins</h2>
          <div className="grid gap-6">
            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="h-12 w-12 rounded-xl bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center shrink-0 text-2xl">
                🎨
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Complex Visual Layouts</h3>
                <p className="text-muted-foreground">
                  For documents requiring precise visual control—multi-column
                  layouts, wrapped images, complex tables with merged cells,
                  custom fonts—rich text editors provide capabilities that
                  Markdown simply can't match.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="h-12 w-12 rounded-xl bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center shrink-0 text-2xl">
                👥
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">
                  Non-Technical Collaboration
                </h3>
                <p className="text-muted-foreground">
                  When working with stakeholders who aren't developers, rich
                  text editors like Google Docs offer real-time collaboration,
                  commenting, and track changes that everyone can use without
                  learning new tools.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="h-12 w-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0 text-2xl">
                🖨️
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Print-Ready Documents</h3>
                <p className="text-muted-foreground">
                  For formal documents like contracts, reports, or manuscripts
                  that need precise page layout, headers/footers, and
                  professional printing, word processors remain the standard
                  tool.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Use Case Recommendations */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Which Should You Use?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-green-50 dark:bg-green-950/30 rounded-2xl border border-green-200 dark:border-green-800">
              <h3 className="font-bold text-lg mb-4 text-green-900 dark:text-green-100">
                ✅ Use Markdown For:
              </h3>
              <ul className="space-y-2 text-sm text-green-800 dark:text-green-200">
                <li>• README files and project documentation</li>
                <li>• Technical documentation</li>
                <li>• Blog posts (especially for dev blogs)</li>
                <li>• Note-taking (Obsidian, Notion, etc.)</li>
                <li>• Knowledge bases and wikis</li>
                <li>• API documentation</li>
                <li>• Static site content (Hugo, Jekyll, etc.)</li>
                <li>• Anything stored in Git</li>
              </ul>
            </div>
            <div className="p-6 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-200 dark:border-blue-800">
              <h3 className="font-bold text-lg mb-4 text-blue-900 dark:text-blue-100">
                📄 Use Rich Text For:
              </h3>
              <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                <li>• Formal business documents</li>
                <li>• Collaborative documents with non-tech teams</li>
                <li>• Resumes and cover letters</li>
                <li>• Marketing materials and brochures</li>
                <li>• Academic papers (with specific formatting)</li>
                <li>• Print-ready documents</li>
                <li>• Documents requiring track changes</li>
                <li>• Complex layouts with graphics</li>
              </ul>
            </div>
          </div>
        </section>

        {/* The Hybrid Approach */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">The Best of Both Worlds</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4">
            <p>
              Many professionals adopt a hybrid approach: write in Markdown for
              speed and portability, then convert to other formats when needed.
              Tools like <strong>Pandoc</strong> can convert Markdown to Word,
              PDF, HTML, and dozens of other formats.
            </p>
            <p>
              Platforms like <strong>Notion</strong> and{" "}
              <strong>Obsidian</strong> bridge both worlds—they offer
              rich-text-like editing while storing content in Markdown format
              behind the scenes. This gives you the benefits of both approaches.
            </p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-xl p-6">
            <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-2">
              💡 Pro Tip
            </h3>
            <p className="text-purple-800 dark:text-purple-200">
              Even if your final output is a Word document, consider writing
              your first draft in Markdown. The distraction-free environment
              often leads to better, faster writing. Convert to rich text only
              for final formatting and layout.
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-3xl font-bold">Editing and conversion FAQ</h2>
          <h3 className="text-xl font-semibold">How does a Markdown editor differ from a text editor?</h3>
          <p>Both can edit the same .md file. A Markdown editor typically adds
            syntax highlighting, a formatted preview or both. A plain text
            editor is enough to change the wording.</p>
          <h3 className="text-xl font-semibold">Can I rename a .txt file to .md?</h3>
          <p>Yes, if it contains plain text. Renaming leaves the contents intact.
            Check lines starting with a hash or a dash in the preview because
            they may turn into headings or lists.</p>
          <h3 className="text-xl font-semibold">How do I convert RTF to Markdown?</h3>
          <p>Open the RTF file in a compatible word processor. Copy a formatted
            paragraph into MDViewer and check the resulting Markdown before
            pasting the rest. Keep the original for colors, margins and other
            styling that Markdown cannot reliably preserve. Renaming an RTF
            file leaves its formatting codes in place.</p>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-3xl p-8 md:p-12 border border-purple-200 dark:border-purple-800 text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to Try Markdown?</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Experience the speed and simplicity of Markdown writing with our
            free online editor. No signup required.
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
          <h2 className="text-2xl font-bold">Continue Reading</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/markdown-tutorial"
              className="group p-6 bg-card rounded-2xl border hover:shadow-lg transition-all"
            >
              <h3 className="font-bold group-hover:text-primary transition-colors">
                Learn Markdown Basics →
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                Our comprehensive tutorial for beginners.
              </p>
            </Link>
            <Link
              href="/guides/markdown-for-bloggers"
              className="group p-6 bg-card rounded-2xl border hover:shadow-lg transition-all"
            >
              <h3 className="font-bold group-hover:text-primary transition-colors">
                Markdown for Bloggers →
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                How content creators use Markdown for faster writing.
              </p>
            </Link>
          </div>
        </section>
        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Test the round trip with your actual document</h2>
          <p className="text-muted-foreground leading-relaxed">Before choosing a format for a team, test a representative document rather than a paragraph with bold text. Include a nested list, a table, an image, a code sample, and any equation or diagram your work needs. Copy it into MDViewer, inspect the Markdown source, and export it to the destination where readers will consume it.</p>
          <p className="text-muted-foreground leading-relaxed">Record which structures survive and which need deliberate redesign. A merged table cell may become a simpler table; a colored sidebar may become a labelled blockquote; a page-number reference may become a section link. These are editorial decisions, not merely formatting defects. If exact print layout is essential, preserving a word-processor source may be more practical than reconstructing it from Markdown.</p>
          <p className="text-muted-foreground leading-relaxed">MDViewer's Visual mode offers a convenient editing interface, but no visual editor should be assumed to preserve every extension during repeated conversion. Keep a downloaded source before experimenting with diagram-heavy documents. Choose one authoritative source for future edits so corrections do not diverge between a rich-text copy, Markdown file, and published page.</p>
          <p className="text-muted-foreground leading-relaxed">Use the <Link href="/guides/convert-word-google-docs-to-markdown" className="text-primary underline">Word and Google Docs conversion guide</Link> for a structured migration. If your needs include large manuals and extensive references, compare <Link href="/guides/markdown-vs-asciidoc-vs-restructuredtext" className="text-primary underline">Markdown, AsciiDoc, and reStructuredText</Link> using the same sample and publishing requirements.</p>
        </section>
      </GuideArticle>
    </Layout>
  );
}
