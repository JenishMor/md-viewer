import Link from "next/link";
import { ExampleLink } from "@/components/example-link";
import { MARKDOWN_EXAMPLES } from "@/lib/examples";

const example = MARKDOWN_EXAMPLES["release-checklist"].markdown;
const htmlExample = '<h2>Release checklist</h2>\n<ul class="contains-task-list">\n<li class="task-list-item"><input type="checkbox" checked disabled> Review the README</li>\n<li class="task-list-item"><input type="checkbox" disabled> Check exported HTML</li>\n</ul>\n<p><a href="/guides">Read the guide</a></p>';

/** Editorial content stays outside the interactive editor's client state. */
export function ToolWalkthrough({ converter = false }: { converter?: boolean }) {
  const faqs = converter ? [
    ["Why does converted HTML look different in my CMS?", "The converter emits semantic elements, not your CMS theme. The receiving site controls fonts, spacing, tables, and highlighting. It may also sanitize the HTML again. Test a representative section in the destination before moving a long document."],
    ["Does the converter save my document?", "Treat the converter as a temporary workspace. Copy or download the result before leaving. The main editor has local document management, but neither workflow replaces an independent backup."],
    ["Are images included in the downloaded file?", "An image URL normally remains an image URL. The browser may request it from its host when the HTML is opened. Check availability and privacy before distributing files with remote images."],
    ["Can I paste the output into an email?", "Email clients support different subsets of HTML and CSS. Use an HTML-capable workflow and inspect the resulting message. Pasting raw source into an ordinary compose window may show code instead of formatting."],
    ["Why are styles or embedded frames missing?", "The sanitizer removes unsupported elements and attributes, including scripts, inline styles, event handlers, and frames. Use the destination's approved components rather than bypassing that boundary."],
    ["Which export should I use for diagrams and equations?", "Use the main editor's rendered HTML or print workflow. This converter preserves diagram fences as code and leaves math as text. Editor-exported charts become static images, and math styling can require external resources."],
  ] : [
    ["Can I draw an architecture diagram in Markdown?", "Yes. Use a fenced block labelled mermaid in Markdown mode. Start with a small flowchart, inspect the preview, and add a text explanation. A destination without Mermaid support will show source instead of a diagram."],
    ["How do I write equations and charts?", "Use dollar delimiters for KaTeX math and a chartjs fenced block containing valid JSON for charts. Chart settings are restricted to supported options; JavaScript callbacks are not accepted. Keep labels and units visible for exports."],
    ["Does optional AI assistance stay on my device?", "No. AI sends your selection to Google Gemini. If nothing is selected, it sends the whole document. Ordinary editing and local autosave do not require that action. Read the privacy policy before sending sensitive information."],
    ["Is a share link private or revocable?", "A share link contains encoded document content. Anyone with the complete link can read it; encoding is not encryption. Deleting your local document does not revoke links or exported copies already distributed."],
  ];
  return <article id={converter ? "conversion-walkthrough" : "try-markdown-examples"} className="mx-auto max-w-5xl space-y-8 scroll-mt-20" aria-label={converter ? "Conversion walkthrough" : "Markdown workflow tutorial"}>
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{converter ? "Convert a release checklist and inspect its HTML" : "Try a Markdown file with a real review checklist"}</h2>
      <p className="text-muted-foreground leading-relaxed">{converter ? "Paste this source into the converter. It combines a heading, task list, and link so you can check structure before moving a longer document. Whitespace in the generated HTML can differ from this readable example." : "Paste this short document into Markdown mode. The heading becomes a section title, the list markers become checkboxes, and the link becomes clickable. Change an unchecked marker to a checked marker and compare source with preview."}</p>
      <div className="grid gap-5 lg:grid-cols-2 min-w-0">
        <div className="min-w-0"><h3 className="font-semibold mb-2">Markdown input</h3><pre className="rounded-xl bg-muted p-4 overflow-x-auto text-sm"><code>{example}</code></pre></div>
        <div className="min-w-0"><h3 className="font-semibold mb-2">{converter ? "HTML structure" : "What the preview communicates"}</h3>{converter ? <pre className="rounded-xl bg-muted p-4 overflow-x-auto text-sm"><code>{htmlExample}</code></pre> : <div className="rounded-xl border p-5 space-y-3"><p className="text-xl font-semibold">Release checklist</p><ul className="space-y-2"><li>Completed: Review the README</li><li>Pending: Check exported HTML</li></ul><Link href="/guides" className="text-primary underline">Read the guide</Link></div>}</div>
      </div>
      {!converter && <div className="space-y-2">
        <ExampleLink example="release-checklist">Open this checklist in MDViewer</ExampleLink>
        <p className="text-sm text-muted-foreground">Opens a new local document. Your existing work stays in its own tab.</p>
      </div>}
      <p className="text-muted-foreground leading-relaxed">Keep Markdown as your editable source. Open an exported file before sharing it and verify link destinations. Relative links resolve against the destination location, so replace them with suitable absolute URLs when distributing a standalone document. Decide whether the recipient needs source, semantic HTML, a styled reading copy, or PDF.</p>
    </section>
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{converter ? "Choose a conversion path that preserves meaning" : "Build a technical document beyond basic formatting"}</h2>
      <p className="text-muted-foreground leading-relaxed">Use <Link className="text-primary underline" href="/guides/mermaid-diagrams-in-markdown">Mermaid to explain request flow</Link>, <Link className="text-primary underline" href="/guides/katex-math-equations-markdown">KaTeX to define a calculation</Link>, and <Link className="text-primary underline" href="/guides/chartjs-data-visualizations-markdown">a labelled chart with a supporting table</Link>. The main editor renders these features; the raw HTML converter preserves specialized source instead of executing it.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border p-5 space-y-3">
          <h3 className="font-semibold">Check table alignment</h3>
          <p className="text-muted-foreground">Compare left-aligned labels, centered status and right-aligned counts in a three-column table.</p>
          <ExampleLink example="table-alignment">Open the table example</ExampleLink>
        </div>
        <div className="rounded-xl border p-5 space-y-3">
          <h3 className="font-semibold">Preview a diagram and equation</h3>
          <p className="text-muted-foreground">Follow a Browser → API → Worker flowchart and check a typeset processing-time equation.</p>
          <ExampleLink example="mermaid-math">Open the diagram and math example</ExampleLink>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">Each example opens a new document in the <Link href="/" className="text-primary underline">online Markdown viewer</Link>. The raw HTML converter does not render these diagrams or equations.</p>
      <p className="text-muted-foreground leading-relaxed">When importing prose, <Link className="text-primary underline" href="/guides/convert-word-google-docs-to-markdown">copy formatted content from Word or Google Docs</Link> and review headings, list nesting, images, and tables. MDViewer does not directly import DOCX files. Keep a source copy before switching editing modes or moving content to another platform.</p>
      <p className="text-muted-foreground leading-relaxed">Ordinary editor documents are stored locally in this browser profile. That avoids routine document uploads but provides neither cloud backup nor an encrypted vault. Remote images can create network requests. AI sends your selection to Google Gemini. If nothing is selected, it sends the whole document. Read the <Link className="text-primary underline" href="/guides/client-side-local-storage-markdown-privacy">local-storage privacy guide</Link> and <Link className="text-primary underline" href="/guides/export-markdown-to-pdf-and-html">export checklist</Link> before handling important material.</p>
    </section>
    <section className="space-y-5"><h2 className="text-2xl font-bold">{converter ? "More conversion questions" : "Diagrams, privacy, and sharing questions"}</h2>{faqs.map(([q, a]) => <div key={q} className="space-y-2"><h3 className="text-lg font-semibold">{q}</h3><p className="text-muted-foreground leading-relaxed">{a}</p></div>)}</section>
  </article>;
}
