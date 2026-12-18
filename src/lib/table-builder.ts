export type ColumnAlignment = "left" | "center" | "right";
export const TABLE_MAX_ROWS = 50;
export const TABLE_MAX_COLUMNS = 12;
export const TABLE_MAX_CELL = 500;

export function escapeTableCell(value: string): string {
  return value.replace(/\r\n?|\n/g, " ").replace(/[\\`*_\[\]{}<>&|~$]/g, "\\$&").trim();
}

export function tableMarkdown(cells: string[][], alignments: ColumnAlignment[]): string {
  const row = (values: string[]) => `| ${values.map(escapeTableCell).join(" | ")} |`;
  const separators = alignments.map(a => a === "center" ? ":---:" : a === "right" ? "---:" : ":---");
  return [row(cells[0]), `| ${separators.join(" | ")} |`, ...cells.slice(1).map(row)].join("\n");
}

/** Parse quoted CSV or spreadsheet TSV; reject oversize data rather than silently truncating it. */
export function parseTablePaste(source: string, ensureDataRow = true): string[][] {
  if (!source.trim()) throw new Error("Paste some spreadsheet or CSV data first.");
  if (source.length > 200_000) throw new Error("Pasted data is too large.");
  const input = source.replace(/\r\n?/g, "\n").replace(/\n+$/, "");
  // A tab inside a quoted CSV field is data, not a delimiter.
  let inQuotes = false;
  let hasTab = false;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === '"') {
      if (inQuotes && input[i + 1] === '"') i++;
      else inQuotes = !inQuotes;
    } else if (!inQuotes && input[i] === "\t") { hasTab = true; break; }
  }
  const delimiter = hasTab ? "\t" : ",";
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false, closedQuote = false;
  const finishCell = () => {
    if (cell.length > TABLE_MAX_CELL) throw new Error(`Cells can contain at most ${TABLE_MAX_CELL} characters.`);
    row.push(cell); cell = ""; closedQuote = false;
    if (row.length > TABLE_MAX_COLUMNS) throw new Error(`Use at most ${TABLE_MAX_COLUMNS} columns.`);
  };
  const finishRow = () => {
    finishCell(); rows.push(row); row = [];
    if (rows.length > TABLE_MAX_ROWS + 1) throw new Error(`Use a header and at most ${TABLE_MAX_ROWS} data rows.`);
  };
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quoted) {
      if (c === '"' && input[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') { quoted = false; closedQuote = true; }
      else cell += c;
    } else if (c === delimiter) finishCell();
    else if (c === "\n") finishRow();
    else if (c === '"' && !cell && !closedQuote) quoted = true;
    else if (closedQuote && c.trim()) throw new Error("Unexpected text after a quoted cell. Check the CSV formatting.");
    else if (!closedQuote) cell += c;
  }
  if (quoted) throw new Error("A quoted cell is not closed. Check the CSV formatting.");
  finishRow();
  const width = Math.max(...rows.map(r => r.length));
  const padded = rows.map(r => [...r, ...Array(width - r.length).fill("")]);
  if (ensureDataRow && padded.length === 1) padded.push(Array(width).fill(""));
  return padded;
}
