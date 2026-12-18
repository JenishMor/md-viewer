import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { markdownToHtml } from "@/lib/markdown/to-html";
import { pageMetadata } from "@/lib/site";
import { SyntaxCards } from "./syntax-cards";

const path = "/markdown-cheat-sheet";
export const metadata = pageMetadata({
  title: "Markdown Cheat Sheet with Live Examples",
  description: "Search Markdown syntax, compare source with rendered examples, copy a snippet or download the reference. Includes GFM tables, checklists and code blocks.",
  path,
});

const examples = [
  ["Headings", "## Installation\n\n### Windows", "Leave a space after the hashes. Use a third-level heading for a subsection."],
  ["Bold and italic", "**Required** for *new accounts*.", "Keep spaces outside the markers so both ends touch the words."],
  ["Strikethrough", "Pickup at ~~noon~~ 2 pm.", "GFM uses tildes to show edits while keeping the old text readable."],
  ["Links", "[Read the guide](https://www.mdviewer.in/markdown-tutorial)", "Put the label in brackets and the destination immediately after it."],
  ["Bullets and nested lists", "- Pack cables\n  - USB-C\n  - HDMI\n- Pack adapters", "Indent child bullets to line up with the first letter of the parent item."],
  ["Numbered steps", "1. Connect the display.\n2. Select HDMI.", "Start a new list at 1. A different first number continues the count."],
  ["Task lists", "- [x] Test audio\n- [ ] Record demo", "Keep a space inside the empty checkbox. GFM renders the checkboxes as part of a list."],
  ["Blockquotes", "> Bring a laptop.\n>\n> Chargers are provided.", "Use a line containing only the quote marker between quoted paragraphs."],
  ["Inline code", "Run `npm test` first.", "Backticks keep punctuation and asterisks literal inside a sentence."],
  ["Fenced code blocks", "```js\nconst seats = 12;\n```", "Use a language name after the opening fence for renderers that support highlighting."],
  ["Tables and alignment", "| Room | Seats |\n| :--- | ---: |\n| A \\| B | 12 |", "The trailing colon aligns numbers to the right. Escape a literal pipe inside a GFM cell."],
  ["Line breaks", "North entrance\\\nLevel 2", "End the first line with a backslash to force a break within one paragraph."],
  ["Escaping punctuation", "\\*On hold\\*", "Escape each asterisk to display it instead of applying emphasis."],
];

export default function CheatSheet() {
  return (
    <ToolPage title="Markdown Cheat Sheet" path={path}
      introduction="Find a syntax pattern, compare the source with its output and copy it into your own document."
      instructions={<>
        <h2 className="text-2xl font-bold">Why does my Markdown look different?</h2>
        <p>Tables, task lists and strikethrough use GitHub Flavored Markdown (GFM). If a table appears as text, check that your renderer supports GFM and that the separator row has one cell per heading.</p>
        <p>Try the <Link className="underline" href="/markdown-table-generator">table generator</Link> for spreadsheet data or follow the <Link className="underline" href="/markdown-tutorial">Markdown tutorial</Link> for a complete document.</p>
      </>}>
      <SyntaxCards examples={examples.map(([title, source, tip]) => ({
        title, source, tip, html: markdownToHtml(source, { highlight: false }),
      }))} />
    </ToolPage>
  );
}
