import Link from "next/link";
import { MarkdownPdfTool } from "@/components/markdown-pdf-tool";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({ title: "Markdown to PDF — Preview & Print", description: "Turn Markdown into a PDF using your browser’s print dialog. Preview tables, code, diagrams and math; choose A4 or Letter, orientation and margins. Free to use.", path: "/markdown-to-pdf" });
export default function MarkdownToPdfPage() {
  return <ToolPage title="Markdown to PDF" path="/markdown-to-pdf" introduction="Paste Markdown or open a file, check the preview, then use your browser’s print dialog to save a PDF." instructions={<>
    <h2 className="text-2xl font-bold">How to save Markdown as a PDF</h2>
    <p>Download the <a download className="underline" href="/guide-examples/2026-12-11/export-review.md">sample release report (.md)</a> and open it above. Check that the flowchart fits on the page and the Result column stays right-aligned in print preview.</p>
    <ol className="list-decimal space-y-2 pl-5 text-muted-foreground"><li>Replace the example with your Markdown, or open a .md, .markdown or .txt file up to 2 MB.</li><li>Choose A4 or Letter paper, portrait or landscape, and normal or narrow margins. These settings are sent to the print layout; the browser may override them.</li><li>Wait for diagrams and math to render, then select Print / Save as PDF. Fix any preview errors first.</li><li>Choose Save as PDF as the destination. Check page breaks, remote images, headers and footers in the browser’s print preview, then save.</li></ol>
    <h2 className="text-2xl font-bold">What appears in the PDF?</h2><p className="text-muted-foreground">The printed document includes the rendered content rather than the editor controls: headings, task lists, tables, highlighted code, supported Mermaid diagrams, charts and math. Charts become static images. Printing uses a light background for readability. Browser printing support varies, especially on mobile; a desktop browser generally offers more controls.</p>
    <h2 className="text-2xl font-bold">How can I fix wide tables and page breaks?</h2><p className="text-muted-foreground">Try landscape with narrow margins for wide tables. Very large diagrams, equations and long code blocks may still need editing to fit the paper. Review every page before sharing a PDF. Use the <Link href="/markdown-table-generator" className="text-primary underline">Markdown table generator</Link> to build a smaller table, or read the <Link href="/guides/export-markdown-to-pdf-and-html" className="text-primary underline">PDF and HTML export guide</Link>.</p>
  </>}><MarkdownPdfTool /></ToolPage>;
}
