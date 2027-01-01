import { editorialDate } from "@/lib/editorial";
import { GuideArticle } from "@/components/guide-article";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { Layout } from "@/components/layout";
import Link from "next/link";

const updated = editorialDate("/guides/markdown-for-bloggers");

const title = "Markdown for Bloggers: Choosing a Blog Platform";
const description =
  "Compare Markdown publishing on DEV, Medium, WordPress and static sites. Test a sample blog post and check headings, links and downloads before publishing.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/guides/markdown-for-bloggers",
  type: "article",
});

export default function MarkdownForBloggersGuide() {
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
        mainEntityOfPage: "https://www.mdviewer.in/guides/markdown-for-bloggers",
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
            name: "Markdown for Bloggers",
            item: "https://www.mdviewer.in/guides/markdown-for-bloggers",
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
          <span className="text-foreground">Markdown for Bloggers</span>
        </nav>

        {/* Header */}
        <header className="space-y-6 border-b pb-10">
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 rounded-full text-sm font-medium">
              Writing
            </span>

          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Choose a Markdown blog platform by deciding where you want to edit
            your next revision. For a hosted Markdown editor, try DEV. To keep
            posts in Git, use a static site generator such as Hugo. If your
            audience already reads on Medium or WordPress, test how the editor
            handles a short draft before moving a whole post.
          </p>
        </header>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Publish a field note without breaking its links</h2>
          <p className="leading-relaxed text-muted-foreground">Suppose your draft lives at /drafts/july/ and will move to /blog/coffee/ on publication. You want readers to download a recipe stored at /recipes/cold-brew.pdf. The following short draft uses illustrative paths.</p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-sm"><code>{"## Cold brew for two\n\nMix 60 g of coarse coffee with 600 ml of cold water.\n\n[Download the recipe](recipe.pdf)"}</code></pre>
          <p className="leading-relaxed text-muted-foreground">In the draft preview the link points to /drafts/july/recipe.pdf. After publication the same source points to /blog/coffee/recipe.pdf. Both links miss the file. Change the source before converting it.</p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-sm"><code>{"[Download the recipe](/recipes/cold-brew.pdf)"}</code></pre>
          <p className="leading-relaxed text-muted-foreground">This works when the PDF and article share a host. For an email edition, use the complete HTTPS address on your publishing domain. A newsletter reader has no reliable base URL for a relative link.</p>
          <p className="leading-relaxed text-muted-foreground">Let the CMS supply the article title. Paste the converted fragment into an HTML block and reopen the saved draft. Check the heading level, then open the recipe in a signed-out browser. A login prompt means the asset permissions still need work even if your own preview succeeded.</p>
          <Link className="inline-block text-primary underline" href="/markdown-to-html">Convert the sample draft</Link>
        </section>

        {/* Why Bloggers Love Markdown */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Why Bloggers Love Markdown</h2>
          <div className="grid gap-6">
            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="text-3xl">⚡</div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Write First, Format Later</h3>
                <p className="text-muted-foreground">
                  Markdown lets you focus on getting words down without
                  interrupting your flow to click formatting buttons. The simple
                  syntax becomes second nature, so formatting happens
                  automatically as you type.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="text-3xl">📱</div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Platform Independence</h3>
                <p className="text-muted-foreground">
                  Write once, publish anywhere. Your Markdown files can be
                  copied to Dev.to, converted for Medium, used in WordPress, or
                  built into a static site. No reformatting needed when
                  switching platforms.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-6 bg-card rounded-2xl border">
              <div className="text-3xl">📁</div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Portable Archive</h3>
                <p className="text-muted-foreground">
                  Your posts remain in plain text files that you own and
                  control. If a platform shuts down or changes policies, your
                  content is safe and ready to move elsewhere.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Guide */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">How to publish a Markdown blog post on each platform</h2>

          <div className="space-y-6">
            <div className="p-6 bg-card rounded-2xl border">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-black dark:bg-white flex items-center justify-center text-white dark:text-black font-bold">
                  D
                </div>
                <h3 className="text-xl font-bold">Dev.to</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Dev.to has excellent Markdown support. You can paste Markdown
                directly into the editor or use their liquid tags for enhanced
                features.
              </p>
              <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm">
                <div>---</div>
                <div>title: Your Post Title</div>
                <div>published: true</div>
                <div>tags: javascript, webdev, tutorial</div>
                <div>---</div>
                <div className="mt-2">Your content here...</div>
              </div>
            </div>

            <div className="p-6 bg-card rounded-2xl border">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-[#00ab6c] flex items-center justify-center text-white font-bold">
                  M
                </div>
                <h3 className="text-xl font-bold">Medium</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Open the <Link href="/" className="text-primary underline">Markdown preview</Link>,
                select the rendered article and paste it into a new Medium story.
                Keep the original .md file for future edits.
              </p>
              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3 text-sm">
                <strong className="text-amber-800 dark:text-amber-200">
                  💡 Tip:
                </strong>{" "}
                <span className="text-amber-700 dark:text-amber-300">
                  Check the first subheading and follow a link in preview.
                  If the heading became a paragraph, reapply the heading style in Medium.
                </span>
              </div>
            </div>

            <div className="p-6 bg-card rounded-2xl border">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-[#21759b] flex items-center justify-center text-white font-bold">
                  W
                </div>
                <h3 className="text-xl font-bold">WordPress</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Use a Markdown block if your installation provides one.
                A Code block displays the source literally. If you only have
                a Custom HTML block, convert the draft to HTML first and
                paste the article fragment there. Preview the saved post.
              </p>
            </div>

            <div className="p-6 bg-card rounded-2xl border">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-[#663399] flex items-center justify-center text-white font-bold">
                  G
                </div>
                <h3 className="text-xl font-bold">Gatsby / Hugo / Jekyll</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Static site generators are built for Markdown. Your posts are
                .md files with frontmatter. This is the most powerful Markdown
                blogging experience—full control over design and hosting.
              </p>
            </div>
          </div>
        </section>

        {/* Frontmatter */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Understanding Frontmatter</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4">
            <p>
              <strong>Frontmatter</strong> is metadata at the top of your
              Markdown file, enclosed in triple dashes (<code>---</code>). It's
              used by static site generators and some platforms to store post
              information.
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 border font-mono text-sm">
            <div className="text-xs text-muted-foreground mb-3 font-sans font-medium">
              EXAMPLE FRONTMATTER
            </div>
            <pre className="whitespace-pre-wrap">{`---
title: "10 VS Code Extensions Every Developer Needs"
date: 2026-02-15
author: "Your Name"
description: "A curated list of VS Code extensions that will boost your productivity."
tags: ["vscode", "productivity", "tools"]
image: "/images/vscode-extensions.png"
draft: false
---`}</pre>
          </div>
        </section>

        {/* Blogging Workflow */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">A Modern Blogging Workflow</h2>
          <div className="space-y-4">
            <div className="flex gap-4 items-start p-5 bg-card rounded-xl border">
              <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 font-bold text-blue-600 dark:text-blue-400">
                1
              </div>
              <div>
                <h3 className="font-semibold">Draft in Your Favorite Editor</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Use VS Code, Obsidian, or MDViewer to write your draft. Focus
                  on content, not formatting.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-5 bg-card rounded-xl border">
              <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 font-bold text-blue-600 dark:text-blue-400">
                2
              </div>
              <div>
                <h3 className="font-semibold">Preview & Polish</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Use a live preview to check formatting. Add images, refine
                  headers, and ensure code blocks are correct.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-5 bg-card rounded-xl border">
              <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 font-bold text-blue-600 dark:text-blue-400">
                3
              </div>
              <div>
                <h3 className="font-semibold">Store in Git (Optional)</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Version control your posts. Track changes, collaborate with
                  editors, and never lose a draft.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-5 bg-card rounded-xl border">
              <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 font-bold text-blue-600 dark:text-blue-400">
                4
              </div>
              <div>
                <h3 className="font-semibold">Publish to Platform</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Copy to Dev.to, paste rendered text into Medium, or push to your static site.
                  Your Markdown is ready.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Essential Elements */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Essential Blog Post Elements</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">📌 Compelling Introduction</h3>
              <p className="text-sm text-muted-foreground">
                Hook readers in the first paragraph. State the problem you're
                solving.
              </p>
            </div>
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">📋 Scannable Headings</h3>
              <p className="text-sm text-muted-foreground">
                Use H2 for main sections, H3 for subsections. Make them
                descriptive.
              </p>
            </div>
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">💻 Code Examples</h3>
              <p className="text-sm text-muted-foreground">
                For technical posts, include copy-pasteable code with syntax
                highlighting.
              </p>
            </div>
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">🖼️ Images & Diagrams</h3>
              <p className="text-sm text-muted-foreground">
                Visual content increases engagement. Include screenshots and
                diagrams.
              </p>
            </div>
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">📝 Conclusion & CTA</h3>
              <p className="text-sm text-muted-foreground">
                Summarize key takeaways. Include a call-to-action (follow,
                comment, etc.).
              </p>
            </div>
            <div className="p-5 bg-card rounded-xl border">
              <h3 className="font-semibold mb-2">
                🔗 Internal & External Links
              </h3>
              <p className="text-sm text-muted-foreground">
                Link to related posts and authoritative sources for context and
                SEO.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-3xl font-bold">Markdown blogging FAQ</h2>
          <h3 className="text-xl font-bold">Should my draft include the blog title?</h3>
          <p>
            If the theme renders the title as an H1, enter it in the title field
            and start sections with ##. For a standalone page without a title
            field, add a single # heading above the introduction.
          </p>
          <h3 className="text-xl font-bold">Why does my published post show YAML at the top?</h3>
          <p>
            Some editors treat front matter as ordinary text. Move the title,
            date and tags into the publishing form, then paste only the body
            below the closing <code>---</code> line. Keep the metadata in your
            source file if your static site uses it.
          </p>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30 rounded-3xl p-8 md:p-12 border border-pink-200 dark:border-pink-800 text-center space-y-6">
          <h2 className="text-3xl font-bold">Start Writing Your Next Post</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Use MDViewer to draft your blog posts with instant Markdown preview.
            It's free, fast, and works offline.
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
              href="/guides/markdown-vs-rich-text"
              className="group p-6 bg-card rounded-2xl border hover:shadow-lg transition-all"
            >
              <h3 className="font-bold group-hover:text-primary transition-colors">
                Markdown vs. Rich Text &rarr;
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                Understand when Markdown beats traditional word processors and
                vice versa.
              </p>
            </Link>
            <Link
              href="/guides/common-markdown-mistakes"
              className="group p-6 bg-card rounded-2xl border hover:shadow-lg transition-all"
            >
              <h3 className="font-bold group-hover:text-primary transition-colors">
                Common Markdown Mistakes &rarr;
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                Avoid the formatting pitfalls that trip up even experienced
                Markdown users.
              </p>
            </Link>
          </div>
        </section>
        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Run a small publishing rehearsal before moving the full draft</h2>
          <p className="text-muted-foreground leading-relaxed">A local preview cannot predict every publishing platform's behavior. Before moving a long article, create a short sample with one heading, a link, an image, a list, and any specialized block the article needs. Publish it as a private draft in the destination and inspect the result there. This reveals whether the platform expects Markdown, rich clipboard content, or HTML source.</p>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4"><code>{"## A reproducible example\n\nExplain what the reader will accomplish.\n\n1. State the prerequisite.\n2. Show the smallest working action.\n3. Describe the expected result.\n\n> **Note:** Examples use illustrative data.\n\n[Supporting documentation](https://example.com/docs)"}</code></pre>
          <p className="text-muted-foreground leading-relaxed">The preview should show a clear section and a three-step list. In the destination, check the heading hierarchy and whether the note remains understandable without special coloring. Replace the illustrative link before publishing. If your CMS expects HTML, use the converter for semantic source or the editor's rich-copy workflow where supported, then inspect the resulting draft rather than assuming clipboard formatting survived.</p>
          <p className="text-muted-foreground leading-relaxed">Review images separately. A remote image URL may require authentication, expire, or load from a host that receives reader requests. Use assets you have permission to publish, write alternative text that describes their purpose, and check how wide images behave on a phone. A screenshot of code should have a corresponding text example so readers can copy and search it.</p>
          <p className="text-muted-foreground leading-relaxed">Keep the editable Markdown after publication and record which version produced the published article. If you fix a command directly in the CMS but leave the source unchanged, the next import can restore the error. Decide which copy is authoritative and make corrections there first. Browser autosave is convenient for drafting but does not replace version history or a backup.</p>
          <p className="text-muted-foreground leading-relaxed">For imported word-processor drafts, follow the <Link href="/guides/convert-word-google-docs-to-markdown" className="text-primary underline">clipboard conversion workflow</Link>. For reports containing diagrams or equations, review <Link href="/guides/export-markdown-to-pdf-and-html" className="text-primary underline">export limitations</Link> before offering a downloadable version. The goal is a consistent article that readers can use, not merely a preview that looks attractive in one editor.</p>
        </section>
      </GuideArticle>
    </Layout>
  );
}
