"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { buttonStyles } from "@/components/modal";
import { copyText, downloadBlob } from "@/lib/export";
import { handoffToEditor } from "@/lib/tool-handoff";
import { parseTablePaste, tableMarkdown, TABLE_MAX_CELL, TABLE_MAX_COLUMNS, TABLE_MAX_ROWS, type ColumnAlignment } from "@/lib/table-builder";

const inputStyle = "rounded border border-border bg-background p-2 text-sm";
export function TableBuilder() {
  const router = useRouter();
  const [cells, setCells] = useState([["Feature", "Status", "Owner"], ["Live preview", "Ready", "Alex"], ["PDF export", "Review", "Sam"]]);
  const [alignments, setAlignments] = useState<ColumnAlignment[]>(["left", "center", "left"]);
  const [source, setSource] = useState("");
  const [message, setMessage] = useState("");
  const markdown = tableMarkdown(cells, alignments);
  const action = async (fn: () => void | Promise<void>, success = "") => {
    try { await fn(); setMessage(success); } catch (error) { setMessage(error instanceof Error ? error.message : "The action failed. Try downloading the Markdown."); }
  };
  const importData = () => {
    const parsed = parseTablePaste(source);
    setCells(parsed);
    setAlignments(parsed[0].map(() => "left"));
  };
  const pasteGrid = (text: string, row: number, column: number) => {
    const data = parseTablePaste(text, false);
    const height = Math.max(cells.length, row + data.length);
    const width = Math.max(cells[0].length, column + data[0].length);
    if (height > TABLE_MAX_ROWS + 1 || width > TABLE_MAX_COLUMNS) throw new Error("This paste exceeds the table limit (50 data rows and 12 columns).");
    const next = Array.from({ length: height }, (_, r) => Array.from({ length: width }, (_, c) => cells[r]?.[c] ?? ""));
    data.forEach((r, ri) => r.forEach((value, ci) => { next[row + ri][column + ci] = value; }));
    setCells(next);
    setAlignments(Array.from({ length: width }, (_, i) => alignments[i] ?? "left"));
  };
  return <section aria-label="Table builder" className="min-w-0 space-y-5">
    <div className="flex flex-wrap gap-2">
      <button className={buttonStyles.secondary} disabled={cells.length > TABLE_MAX_ROWS} onClick={() => setCells([...cells, cells[0].map(() => "")])}>Add row</button>
      <button className={buttonStyles.secondary} disabled={alignments.length >= TABLE_MAX_COLUMNS} onClick={() => { setCells(cells.map(row => [...row, ""])); setAlignments([...alignments, "left"]); }}>Add column</button>
      <span className="self-center text-sm text-muted-foreground">{cells.length - 1} data rows · {alignments.length} columns</span>
    </div>
    <div className="overflow-x-auto rounded border border-border">
      <table className="w-full border-collapse text-sm"><caption className="p-2 text-left text-muted-foreground">First row: column headings. Paste spreadsheet cells into any field.</caption><thead><tr>{alignments.map((alignment, col) => <th key={col} className="min-w-44 border border-border p-2"><label className="block text-left font-normal">Column {col + 1} alignment<select aria-label={`Column ${col + 1} alignment`} className={`${inputStyle} mt-1 w-full`} value={alignment} onChange={e => setAlignments(alignments.map((a, i) => i === col ? e.target.value as ColumnAlignment : a))}>{["left", "center", "right"].map(a => <option key={a}>{a}</option>)}</select></label><button className="mt-2 text-xs underline disabled:opacity-50" disabled={alignments.length === 1} onClick={() => { setCells(cells.map(row => row.filter((_, i) => i !== col))); setAlignments(alignments.filter((_, i) => i !== col)); }}>Remove column {col + 1}</button></th>)}<th className="p-2">Rows</th></tr></thead>
      <tbody>{cells.map((row, r) => <tr key={r}>{row.map((value, c) => <td key={c} className="border border-border p-1"><input aria-label={r === 0 ? `Heading ${c + 1}` : `Row ${r} column ${c + 1}`} maxLength={TABLE_MAX_CELL} value={value} className={`${inputStyle} w-full min-w-40`} onChange={e => setCells(cells.map((row, ri) => ri === r ? row.map((v, ci) => ci === c ? e.target.value : v) : row))} onPaste={e => {
        const text = e.clipboardData.getData("text/plain");
        if (/[\t\r\n]/.test(text)) { e.preventDefault(); void action(() => pasteGrid(text, r, c), "Spreadsheet cells pasted."); }
      }} /></td>)}<td className="p-2">{r === 0 ? "Headings" : <button className="whitespace-nowrap underline disabled:opacity-50" disabled={cells.length <= 2} onClick={() => setCells(cells.filter((_, i) => i !== r))}>Remove row {r}</button>}</td></tr>)}</tbody></table>
    </div>
    <details className="rounded border border-border p-3"><summary className="cursor-pointer font-medium">Import CSV or tab-separated data</summary><label className="mt-3 block">Data to replace the table<textarea className={`${inputStyle} mt-1 block h-28 w-full font-mono`} value={source} onChange={e => setSource(e.target.value)} maxLength={200_001} /></label><p className="my-2 text-sm text-muted-foreground">First row becomes headings. Quoted CSV fields and spreadsheet tabs are supported. Import replaces the grid above; invalid data leaves it unchanged.</p><button className={buttonStyles.secondary} onClick={() => void action(importData, "Table replaced with imported data.")}>Replace table with imported data</button></details>
    <div className="grid min-w-0 gap-5 lg:grid-cols-2"><label className="min-w-0 font-semibold">Generated Markdown<textarea aria-label="Generated Markdown" readOnly value={markdown} className={`${inputStyle} mt-2 h-64 w-full font-mono font-normal`} /></label><div className="min-w-0"><h2 className="font-semibold">Table preview</h2><div aria-label="Table preview" className="markdown-preview prose dark:prose-invert mt-2 overflow-x-auto rounded border border-border p-3"><ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown></div></div></div>
    <div className="flex flex-wrap gap-2"><button className={buttonStyles.primary} onClick={() => void action(() => copyText(markdown), "Markdown copied.")}>Copy Markdown</button><button className={buttonStyles.secondary} onClick={() => downloadBlob(markdown, "table.md", "text/markdown;charset=utf-8")}>Download Markdown</button><button className={buttonStyles.secondary} onClick={() => void action(() => router.push(handoffToEditor("table", "Generated table", markdown)))}>Open in editor</button></div>
    {message && <p role="status">{message}</p>}
    <p className="text-sm text-muted-foreground">Cells are plain text: Markdown punctuation and pipes are escaped, and line breaks become spaces. Limits: 50 data rows, 12 columns, 500 characters per cell. Copy or download your table before leaving this page.</p>
  </section>;
}
