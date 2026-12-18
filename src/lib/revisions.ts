export interface DocumentRevision {
  id: string;
  content: string;
  createdAt: number;
  kind: "automatic" | "manual";
}

export const MAX_REVISIONS = 20;
export const MAX_REVISION_CHARS = 200_000;
const TOTAL_HISTORY_CHARS = 500_000;
const TOTAL_HISTORY_COUNT = 200;
export const AUTO_REVISION_INTERVAL = 60_000;

export function parseRevisions(value: unknown): DocumentRevision[] {
  if (!Array.isArray(value)) return [];
  return value.filter((r): r is DocumentRevision => Boolean(
    r && typeof r.id === "string" && typeof r.content === "string" &&
    r.content.length <= MAX_REVISION_CHARS && Number.isFinite(r.createdAt) &&
    (r.kind === "automatic" || r.kind === "manual"),
  )).slice(-MAX_REVISIONS).map(r => ({ id: r.id, content: r.content, createdAt: r.createdAt, kind: r.kind }));
}

/** Keep the most recent versions across documents within a shared space budget. */
export function boundHistories<T extends { revisions?: DocumentRevision[] }>(documents: T[]): T[] {
  const all = documents.flatMap(d => d.revisions ?? []).sort((a, b) => b.createdAt - a.createdAt);
  const keep = new Set<DocumentRevision>();
  let chars = 0;
  for (const revision of all) {
    if (keep.size >= TOTAL_HISTORY_COUNT || chars + revision.content.length > TOTAL_HISTORY_CHARS) continue;
    keep.add(revision);
    chars += revision.content.length;
  }
  return documents.map(d => {
    if (!d.revisions || d.revisions.every(r => keep.has(r))) return d;
    return { ...d, revisions: d.revisions.filter(r => keep.has(r)) };
  });
}

export function checkpoint<T extends { content: string; revisions?: DocumentRevision[] }>(
  document: T, kind: DocumentRevision["kind"], id: string, now: number,
): T {
  const previous = document.revisions ?? [];
  if (document.content.length > MAX_REVISION_CHARS || previous.at(-1)?.content === document.content) return document;
  if (kind === "automatic" && previous.length && now - previous.at(-1)!.createdAt < AUTO_REVISION_INTERVAL) return document;
  return { ...document, revisions: [...previous, { id, content: document.content, createdAt: now, kind }].slice(-MAX_REVISIONS) };
}

export type DiffLine = { kind: "same" | "added" | "removed"; text: string };

/** Bounded line comparison. Large inputs use a prefix/suffix diff instead of a quadratic matrix. */
export function compareLines(before: string, after: string): DiffLine[] {
  if (before === after) return before.split("\n").map(text => ({ kind: "same", text }));
  const a = before.split("\n"), b = after.split("\n");
  if (a.length * b.length > 250_000) {
    let start = 0, end = 0;
    while (start < Math.min(a.length, b.length) && a[start] === b[start]) start++;
    while (end < Math.min(a.length, b.length) - start && a[a.length - 1 - end] === b[b.length - 1 - end]) end++;
    return [
      ...a.slice(0, start).map(text => ({ kind: "same" as const, text })),
      ...a.slice(start, a.length - end).map(text => ({ kind: "removed" as const, text })),
      ...b.slice(start, b.length - end).map(text => ({ kind: "added" as const, text })),
      ...a.slice(a.length - end).map(text => ({ kind: "same" as const, text })),
    ];
  }
  const rows = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) {
    rows[i][j] = a[i] === b[j] ? rows[i + 1][j + 1] + 1 : Math.max(rows[i + 1][j], rows[i][j + 1]);
  }
  const result: DiffLine[] = [];
  let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { result.push({ kind: "same", text: a[i++] }); j++; }
    else if (i < a.length && (j === b.length || rows[i + 1][j] >= rows[i][j + 1])) result.push({ kind: "removed", text: a[i++] });
    else result.push({ kind: "added", text: b[j++] });
  }
  return result;
}
