"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { buttonStyles } from "@/components/modal";
import { buildStandaloneHtml, exportableFragment, printHtml, waitForRenderedBlocks, type PrintOptions } from "@/lib/export";
import { handoffToEditor } from "@/lib/tool-handoff";

const Preview = dynamic(() => import("@/components/preview").then(mod => mod.Preview), { ssr: false, loading: () => <p>Loading preview…</p> });
const SAMPLE = "# Project brief\n\nA Markdown document ready for print.\n\n## Checklist\n\n- [x] Write the first draft\n- [ ] Review the printed layout\n\n| Milestone | Status |\n| :--- | :---: |\n| First draft | Ready |\n| Review | Next |\n\n```js\nconst message = 'Hello, Markdown!';\n```\n";
const inputStyle = "rounded border border-border bg-background p-2 text-sm";
export function MarkdownPdfTool() {
  const router = useRouter();
  const [content, setContent] = useState(SAMPLE);
  const [title, setTitle] = useState("Project brief");
  const [options, setOptions] = useState<PrintOptions>({ paper: "A4", orientation: "portrait", margin: "normal" });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const article = useRef<HTMLElement | null>(null);
  const scrollSource = useRef<"editor" | "preview" | null>(null);
  const print = async () => {
    setBusy(true); setMessage("Preparing the rendered document…");
    try {
      const start = Date.now();
      while (article.current?.dataset.previewReady !== "true") {
        if (Date.now() - start > 10_000) throw new Error("The preview is still loading. Wait a moment and try again.");
        await new Promise(r => setTimeout(r, 100));
      }
      const element = article.current;
      if (!element || !await waitForRenderedBlocks(element)) throw new Error("A diagram or chart is still rendering. Wait and try again.");
      if (element.querySelector("[data-block-error], [role=alert], .katex-error")) throw new Error("Fix the preview errors before printing this document.");
      const fragment = exportableFragment(element);
      if (fragment.notes.some(note => note.includes("could not"))) throw new Error("A chart could not be prepared. Fix the chart before printing.");
      await printHtml(buildStandaloneHtml(title || "Document", fragment.html, options));
      setMessage("Choose Save as PDF in your browser’s print dialog. Check its paper, margins and page preview before saving.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Printing failed. Please try again."); }
    finally { setBusy(false); }
  };
  return <section aria-label="Markdown PDF tool" className="min-w-0 space-y-4">
    <fieldset disabled={busy} className="flex flex-wrap gap-3">
      <label>Document title<input className={`${inputStyle} mt-1 block`} maxLength={120} value={title} onChange={e => setTitle(e.target.value)} /></label>
      <label>Paper<select className={`${inputStyle} mt-1 block`} value={options.paper} onChange={e => setOptions({ ...options, paper: e.target.value as PrintOptions["paper"] })}><option>A4</option><option>Letter</option></select></label>
      <label>Orientation<select className={`${inputStyle} mt-1 block`} value={options.orientation} onChange={e => setOptions({ ...options, orientation: e.target.value as PrintOptions["orientation"] })}><option value="portrait">Portrait</option><option value="landscape">Landscape</option></select></label>
      <label>Margins<select className={`${inputStyle} mt-1 block`} value={options.margin} onChange={e => setOptions({ ...options, margin: e.target.value as PrintOptions["margin"] })}><option value="normal">Normal (20 mm)</option><option value="narrow">Narrow (10 mm)</option></select></label>
      <label className="text-sm">Open a Markdown file<input aria-label="Open a Markdown file" type="file" accept=".md,.markdown,.txt" className="mt-1 block max-w-full text-sm" onChange={async e => {
        const file = e.target.files?.[0]; e.target.value = "";
        if (!file) return;
        if (!/\.(md|markdown|txt)$/i.test(file.name) || file.size > 2_000_000) { setMessage("Choose a .md, .markdown or .txt file smaller than 2 MB. Your current text is unchanged."); return; }
        setBusy(true);
        try { const text = await file.text(); setContent(text); setTitle(file.name.replace(/\.[^.]+$/, "").slice(0, 120)); setMessage("File opened in this tool. Your editor documents are unchanged."); }
        catch { setMessage("The file could not be read. Your current text is unchanged."); }
        finally { setBusy(false); }
      }} /></label>
    </fieldset>
    <div className="grid min-w-0 gap-4 lg:grid-cols-2"><label className="min-w-0 font-semibold">Markdown source<textarea aria-label="Markdown source" disabled={busy} className={`${inputStyle} mt-2 h-[32rem] w-full resize-y font-mono font-normal`} maxLength={2_000_000} value={content} onChange={e => setContent(e.target.value)} spellCheck={false} /></label><div className="flex h-[34rem] min-w-0 flex-col"><Preview content={content} scrollRatio={0} onScrollSync={() => {}} scrollSourceRef={scrollSource} isScrollSyncEnabled={false} onArticleRef={element => { article.current = element; }} /></div></div>
    <div className="flex flex-wrap gap-2"><button className={buttonStyles.primary} disabled={busy || !content.trim()} onClick={() => void print()}>{busy ? "Preparing…" : "Print / Save as PDF"}</button><button className={buttonStyles.secondary} disabled={busy} onClick={() => { try { router.push(handoffToEditor("pdf", title || "PDF draft", content)); } catch (error) { setMessage(error instanceof Error ? error.message : "Unable to open the editor."); } }}>Open in editor</button></div>
    {message && <p role="status">{message}</p>}
    <p className="text-sm text-muted-foreground">Your text is processed in this browser and is not autosaved on this page. Copy it or open it in the editor before leaving. Remote images and math fonts may need a network connection. PDF availability and final layout depend on your browser; large tables work best in landscape.</p>
  </section>;
}
