import { editorialDate } from "@/lib/editorial";
import { GuideArticle } from "@/components/guide-article";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { Layout } from "@/components/layout";
import Link from "next/link";

const updated = editorialDate("/guides/technical-documentation");

export const metadata: Metadata = pageMetadata({
  title: "Writing Technical Documentation in Markdown",
  description:
    "Structure, style and tooling for user guides, API documentation and knowledge bases written in Markdown, with examples you can adapt.",
  path: "/guides/technical-documentation",
  type: "article",
});

export default function TechnicalDocumentationGuide() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: "Creating Technical Documentation with Markdown",
        description:
          "Learn professional techniques for writing user guides, API docs, and knowledge bases using Markdown. Structure, style, and tools that documentation experts use.",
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
        mainEntityOfPage: "https://www.mdviewer.in/guides/technical-documentation",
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
            name: "Technical Documentation",
            item: "https://www.mdviewer.in/guides/technical-documentation",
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
          <span className="text-foreground">Technical Documentation</span>
        </nav>

        {/* Header */}
        <header className="space-y-6 border-b pb-10">
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-sm font-medium">
              Documentation
            </span>

          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Creating Technical Documentation with Markdown
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Great documentation is the difference between a product that
            frustrates users and one that delights them. Learn how to create
            professional technical documentation using Markdown—the same
            approach used by GitHub, Microsoft, and leading tech companies.
          </p>
        </header>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Document a reproducible MDViewer export</h2>
          <p className="leading-relaxed text-muted-foreground">Imagine a teammate needs a release note that can go into the company website. “Export the document” leaves two plausible choices. The editor can produce a styled reading copy, while the converter can supply a fragment for an existing page. Write the acceptance check first. The CMS must receive one level-two heading and a working link without a second page shell.</p>
          <p className="leading-relaxed text-muted-foreground">Open the Markdown to HTML converter, leave Full HTML document off and replace the sample with this fixture.</p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-sm"><code>{"## Version 2.1\n\n[Read the tutorial](https://www.mdviewer.in/markdown-tutorial)"}</code></pre>
          <p className="leading-relaxed text-muted-foreground">Copy HTML and inspect the result in a text editor. Whitespace can vary. Compare the element names, link text and destination with this expected fragment.</p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-sm"><code>{"<h2>Version 2.1</h2>\n<p><a href=\"https://www.mdviewer.in/markdown-tutorial\">Read the tutorial</a></p>"}</code></pre>
          <p className="leading-relaxed text-muted-foreground">Now enable Full HTML document and compare the output. A page wrapper tells the next maintainer exactly which setting to check if a second document appears inside a CMS block. If the fragment looks correct before pasting but the link disappears after saving, compare the saved block with the original fragment before investigating the converter.</p>
          <Link className="inline-block text-primary underline" href="/markdown-to-html">Run the export check</Link>
        </section>

        {/* Why Docs Matter */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Why Documentation Matters</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4">
            <p>
              Documentation is often an afterthought, but it's crucial to the
              success of any software project. In day-to-day engineering work,
              teams spend significant time understanding existing systems, and
              good documentation helps that work move faster. Good
              documentation:
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 bg-card rounded-xl border space-y-2">
              <span className="font-semibold">📉 Reduces support burden</span>
              <p className="text-sm text-muted-foreground">
                Users can self-serve instead of filing tickets
              </p>
            </div>
            <div className="p-5 bg-card rounded-xl border space-y-2">
              <span className="font-semibold">🚀 Accelerates onboarding</span>
              <p className="text-sm text-muted-foreground">
                New team members become productive faster
              </p>
            </div>
            <div className="p-5 bg-card rounded-xl border space-y-2">
              <span className="font-semibold">🎯 Improves adoption</span>
              <p className="text-sm text-muted-foreground">
                Users are more likely to use well-documented features
              </p>
            </div>
            <div className="p-5 bg-card rounded-xl border space-y-2">
              <span className="font-semibold">🔄 Enables scaling</span>
              <p className="text-sm text-muted-foreground">
                Knowledge is shared without endless meetings
              </p>
            </div>
          </div>
        </section>

        {/* Docs-as-Code */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">The "Docs-as-Code" Philosophy</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4">
            <p>
              <strong>Docs-as-Code</strong> is an approach where documentation
              is treated with the same discipline as source code. This means:
            </p>
            <ul className="space-y-2">
              <li>Documentation lives alongside code in version control</li>
              <li>Changes go through pull request reviews</li>
              <li>Continuous integration builds and tests documentation</li>
              <li>Documentation is automatically deployed when merged</li>
            </ul>
            <p>
              Markdown is the foundation of docs-as-code because it's plain text
              (easily diffed), human-readable, and converts cleanly to HTML and
              other formats.
            </p>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
            <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">
              🔧 Popular Docs-as-Code Tools
            </h3>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>
                • <strong>MkDocs</strong> — Python-based, Material theme
              </li>
              <li>
                • <strong>Docusaurus</strong> — React-based, by Meta
              </li>
              <li>
                • <strong>GitBook</strong> — Hosted platform with editor
              </li>
              <li>
                • <strong>VitePress</strong> — Vue-based static site generator
              </li>
              <li>
                • <strong>Sphinx</strong> — Python documentation standard
              </li>
            </ul>
          </div>
        </section>

        {/* Documentation Types */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">
            Types of Technical Documentation
          </h2>
          <div className="space-y-6">
            <div className="p-6 bg-card rounded-2xl border space-y-4">
              <h3 className="text-xl font-bold">📖 Tutorials</h3>
              <p className="text-muted-foreground">
                <strong>Goal:</strong> Help users learn by doing. Tutorials are
                lessons that guide readers through a series of steps to complete
                a project.
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                  <span className="font-semibold text-green-800 dark:text-green-200">
                    ✅ Do:
                  </span>
                  <ul className="mt-2 text-green-700 dark:text-green-300 space-y-1">
                    <li>• Include every step needed</li>
                    <li>• Show expected outcomes</li>
                    <li>• Focus on practical results</li>
                  </ul>
                </div>
                <div className="p-3 bg-red-50 dark:bg-red-950/30 rounded-lg">
                  <span className="font-semibold text-red-800 dark:text-red-200">
                    ❌ Don't:
                  </span>
                  <ul className="mt-2 text-red-700 dark:text-red-300 space-y-1">
                    <li>• Explain concepts in depth</li>
                    <li>• Show multiple ways to do things</li>
                    <li>• Include optional steps</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-6 bg-card rounded-2xl border space-y-4">
              <h3 className="text-xl font-bold">📚 How-To Guides</h3>
              <p className="text-muted-foreground">
                <strong>Goal:</strong> Help users accomplish a specific task.
                Unlike tutorials, how-to guides assume users already understand
                the basics.
              </p>
              <div className="text-sm bg-muted/50 p-4 rounded-lg">
                <strong>Example Topics:</strong> "How to reset your password",
                "How to configure SSO", "How to migrate from v1 to v2"
              </div>
            </div>

            <div className="p-6 bg-card rounded-2xl border space-y-4">
              <h3 className="text-xl font-bold">📋 Reference</h3>
              <p className="text-muted-foreground">
                <strong>Goal:</strong> Provide detailed information about how
                something works. API documentation is the classic example.
              </p>
              <div className="text-sm bg-muted/50 p-4 rounded-lg font-mono">
                <div className="text-xs text-muted-foreground mb-2 font-sans">
                  EXAMPLE API REFERENCE
                </div>
                <div>### `POST /api/users`</div>
                <div className="mt-2">Creates a new user account.</div>
                <div className="mt-2">**Parameters:**</div>
                <div>| Name | Type | Required | Description |</div>
                <div>| --- | --- | --- | --- |</div>
                <div>| email | string | Yes | User's email |</div>
                <div>| name | string | Yes | Display name |</div>
              </div>
            </div>

            <div className="p-6 bg-card rounded-2xl border space-y-4">
              <h3 className="text-xl font-bold">💡 Explanation</h3>
              <p className="text-muted-foreground">
                <strong>Goal:</strong> Help users understand concepts and
                context. Explanations discuss the "why" behind decisions and
                architecture.
              </p>
              <div className="text-sm bg-muted/50 p-4 rounded-lg">
                <strong>Example Topics:</strong> "Understanding authentication",
                "Architecture overview", "Design decisions"
              </div>
            </div>
          </div>
        </section>

        {/* Structure Best Practices */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Structuring Your Documentation</h2>
          <div className="space-y-4">
            <div className="flex gap-4 items-start p-5 bg-card rounded-xl border">
              <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 font-bold text-blue-600 dark:text-blue-400">
                1
              </div>
              <div>
                <h3 className="font-semibold">Start with a Clear Hierarchy</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Use headings consistently. Each page should have one H1.
                  Subsections use H2, H3, etc. Never skip levels.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-5 bg-card rounded-xl border">
              <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 font-bold text-blue-600 dark:text-blue-400">
                2
              </div>
              <div>
                <h3 className="font-semibold">Lead with the Answer</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Put the most important information first. Users scan
                  documentation—make key points visible immediately.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-5 bg-card rounded-xl border">
              <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 font-bold text-blue-600 dark:text-blue-400">
                3
              </div>
              <div>
                <h3 className="font-semibold">Use Consistent Formatting</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Create a style guide: how to format code, when to use
                  admonitions, how to structure examples.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-5 bg-card rounded-xl border">
              <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 font-bold text-blue-600 dark:text-blue-400">
                4
              </div>
              <div>
                <h3 className="font-semibold">Cross-Link Generously</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Connect related concepts. Don't make users search for
                  information that's relevant to what they're reading.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Writing Tips */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">
            Writing Tips for Technical Content
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-green-50 dark:bg-green-950/30 rounded-2xl border border-green-200 dark:border-green-800">
              <h3 className="font-bold text-lg mb-4 text-green-900 dark:text-green-100">
                ✅ Best Practices
              </h3>
              <ul className="space-y-3 text-sm text-green-800 dark:text-green-200">
                <li>
                  • Use active voice ("Click the button" not "The button should
                  be clicked")
                </li>
                <li>• Keep sentences short (aim for 20 words max)</li>
                <li>• Define acronyms on first use</li>
                <li>• Include code examples that work</li>
                <li>• Test your own documentation</li>
                <li>• Update docs when code changes</li>
              </ul>
            </div>
            <div className="p-6 bg-red-50 dark:bg-red-950/30 rounded-2xl border border-red-200 dark:border-red-800">
              <h3 className="font-bold text-lg mb-4 text-red-900 dark:text-red-100">
                ❌ Common Mistakes
              </h3>
              <ul className="space-y-3 text-sm text-red-800 dark:text-red-200">
                <li>• Assuming too much prior knowledge</li>
                <li>• Burying critical information</li>
                <li>• Using jargon without explanation</li>
                <li>• Outdated screenshots and examples</li>
                <li>• Missing error handling in code samples</li>
                <li>• Wall of text without visual breaks</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Markdown Features for Docs */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">
            Markdown Features for Documentation
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p>
              Leverage these Markdown features to make your documentation more
              effective:
            </p>
          </div>
          <div className="space-y-4">
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">
                📋 Task Lists for Prerequisites
              </h3>
              <code className="text-sm bg-muted px-2 py-1 rounded">
                - [x] Node.js 18+ installed
              </code>
            </div>
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">
                📊 Tables for Parameter Reference
              </h3>
              <code className="text-sm bg-muted px-2 py-1 rounded">
                | Param | Type | Description |
              </code>
            </div>
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">
                💻 Fenced Code with Language
              </h3>
              <code className="text-sm bg-muted px-2 py-1 rounded">
                ```javascript
              </code>
            </div>
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">💬 Blockquotes for Notes</h3>
              <code className="text-sm bg-muted px-2 py-1 rounded">
                &gt; **Note:** Important information here
              </code>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 rounded-3xl p-8 md:p-12 border border-orange-200 dark:border-orange-800 text-center space-y-6">
          <h2 className="text-3xl font-bold">Start Writing Better Docs</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Use MDViewer to draft and preview your documentation with instant
            Markdown rendering.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-base font-medium text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
            >
              Open Editor
            </Link>
            <Link
              href="/guides"
              className="inline-flex h-12 items-center justify-center rounded-xl border-2 border-border px-8 text-base font-medium shadow transition-all hover:bg-accent hover:shadow-lg"
            >
              More Guides
            </Link>
          </div>
        </section>

        {/* Related Guides */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Related Guides</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/guides/readme-best-practices"
              className="group p-6 bg-card rounded-2xl border hover:shadow-lg transition-all"
            >
              <h3 className="font-bold group-hover:text-primary transition-colors">
                README Best Practices &rarr;
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                Learn how to write README files that make your GitHub projects
                stand out.
              </p>
            </Link>
            <Link
              href="/guides/markdown-for-bloggers"
              className="group p-6 bg-card rounded-2xl border hover:shadow-lg transition-all"
            >
              <h3 className="font-bold group-hover:text-primary transition-colors">
                Markdown for Bloggers &rarr;
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                How content creators use Markdown for faster, more consistent
                writing.
              </p>
            </Link>
          </div>
        </section>
        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Turn a design explanation into a reviewable document</h2>
          <p className="text-muted-foreground leading-relaxed">Start with the decision or task the document supports. A setup guide needs prerequisites and a working path to success; an engineering proposal needs alternatives and decision criteria. If the first page does not tell the reader which kind of document this is, split the material or add an explicit purpose statement before expanding the details.</p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4"><code>{"## Verification\n\n- [ ] Run the example in the supported environment.\n- [ ] Compare the observed result with the documented output.\n- [ ] Check links from the final publishing location.\n- [ ] Record unresolved assumptions and an owner."}</code></pre>
          <p className="text-muted-foreground leading-relaxed">Each task should lead to evidence. A checked box can link to a test result, a reviewed change, or a runbook. Keep illustrative measurements labelled as examples, and describe the collection method for real performance data. Readers need to distinguish a planned target from an observed result before relying on a design conclusion.</p>
          <p className="text-muted-foreground leading-relaxed">Use diagrams for relationships and sequences, tables for compact comparisons, and prose for reasoning and exceptions. A diagram of an asynchronous flow should explain what happens when a request is retried or a worker fails. A table of alternatives should state the constraints that make one option preferable. Neither visual structure removes the need to explain assumptions.</p>
          <p className="text-muted-foreground leading-relaxed">The <Link href="/guides/technical-rfcs-engineering-docs-markdown" className="text-primary underline">RFC walkthrough</Link> provides a complete decision-oriented example, and the <Link href="/guides/open-source-documentation-changelog-guide" className="text-primary underline">documentation maintenance guide</Link> covers ownership and release updates. Export the reviewed Markdown into your project's version-control workflow so a local browser copy is not the only record of the decision.</p>
        </section>
      </GuideArticle>
    </Layout>
  );
}
