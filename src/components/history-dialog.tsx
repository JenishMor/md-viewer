"use client";

import { useMemo, useState } from "react";
import { Modal, buttonStyles } from "@/components/modal";
import type { MdDocument } from "@/lib/use-documents";
import { compareLines, MAX_REVISION_CHARS } from "@/lib/revisions";
import { downloadBlob, sanitizeFilename } from "@/lib/export";

export function HistoryDialog({ document, notice, onClose, onSave, onRestore, onOpen }: {
  document: MdDocument; notice: string; onClose: () => void;
  onSave: () => string; onRestore: (id: string) => boolean;
  onOpen: (content: string) => void;
}) {
  const revisions = document.revisions ?? [];
  const [selected, setSelected] = useState(revisions.at(-1)?.id ?? "");
  const [target, setTarget] = useState("current");
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);
  const version = revisions.find(r => r.id === selected) ?? revisions.at(-1);
  const compared = target === "current" ? document.content : revisions.find(r => r.id === target)?.content ?? "";
  const comparisonTooLarge = compared.length > MAX_REVISION_CHARS;
  const diff = useMemo(() => version && !comparisonTooLarge ? compareLines(version.content, compared) : [], [version, compared, comparisonTooLarge]);
  const options = [...revisions].reverse().map((r, i) => <option key={r.id} value={r.id}>{new Date(r.createdAt).toLocaleString()} ({r.kind}, {revisions.length - i})</option>);
  return <Modal open onClose={onClose} title="Version history" size="lg">
    <p className="mb-3 text-muted-foreground">Versions stay in this browser. Up to 20 per document are kept, with a shared storage limit. Automatic versions capture earlier drafts at most once a minute while editing. Download important backups; clearing browser data removes history.</p>
    {notice && <p role="status" className="mb-3">{notice}</p>}
    <button className={buttonStyles.secondary} onClick={() => setMessage(onSave())}>Save current version</button>
    {message && <p role="status" className="my-3">{message}</p>}
    {!revisions.length ? <p className="mt-4">No versions yet. Save a version or start editing.</p> : <>
      <div className="my-4 grid gap-3 sm:grid-cols-2">
        <label>Earlier version<select className="mt-1 block w-full rounded border border-border bg-background p-2" value={version?.id ?? ""} onChange={e => { setSelected(e.target.value); setConfirming(false); }}><option value="" disabled>Select a version</option>{options}</select></label>
        <label>Compare with<select className="mt-1 block w-full rounded border border-border bg-background p-2" value={target} onChange={e => setTarget(e.target.value)}><option value="current">Current draft</option>{options}</select></label>
      </div>
      {version && <>
        {comparisonTooLarge && <p className="mb-3">This comparison exceeds 200,000 characters. Download the drafts to compare the full source.</p>}
        <p className="mb-2 text-muted-foreground">− Removed from the earlier version · + Added in the comparison</p>
        <pre aria-label="Version comparison" tabIndex={0} className="max-h-72 overflow-auto rounded border border-border p-3 text-xs">{diff.slice(0, 1000).map((line, i) => <span key={i} className={`block ${line.kind === "added" ? "bg-green-100 text-green-950 dark:bg-green-950 dark:text-green-100" : line.kind === "removed" ? "bg-red-100 text-red-950 dark:bg-red-950 dark:text-red-100" : ""}`}>{line.kind === "added" ? "+ " : line.kind === "removed" ? "− " : "  "}{line.text || " "}</span>)}</pre>
        {diff.length > 1000 && <p>Showing the first 1,000 lines. Download the version to inspect the full source.</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <button className={buttonStyles.secondary} onClick={() => onOpen(version.content)}>Open version as new document</button>
          <button className={buttonStyles.secondary} onClick={() => downloadBlob(version.content, `${sanitizeFilename(document.name)}-version.md`, "text/markdown;charset=utf-8")}>Download version</button>
          <button className={buttonStyles.secondary} disabled={document.content.length > MAX_REVISION_CHARS || version.content === document.content} onClick={() => setConfirming(true)}>Restore this version</button>
        </div>
        {document.content.length > MAX_REVISION_CHARS && <p className="mt-3">Drafts over 200,000 characters cannot be checkpointed. Download your current draft, or open the earlier version as a new document.</p>}
        {confirming && <div className="mt-4 rounded border border-border p-3"><p>Your current draft will be added to history before it is replaced.</p><div className="mt-2 flex gap-2"><button className={buttonStyles.primary} onClick={() => { if (onRestore(version.id)) { setMessage("Version restored. The previous draft is in history."); setConfirming(false); } else setMessage("Unable to restore. Download your draft before trying again."); }}>Confirm restore</button><button className={buttonStyles.secondary} onClick={() => setConfirming(false)}>Cancel</button></div></div>}
      </>}
    </>}
  </Modal>;
}
