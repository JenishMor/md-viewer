"use client";

import { useState } from "react";

type Example = { title: string; source: string; tip: string; html: string };

export function SyntaxCards({ examples }: { examples: Example[] }) {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const matches = examples.filter(({ title, source, tip }) =>
    [title, source, tip].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  const reference = examples.map(({ title, tip, source }) =>
    ["## " + title, tip, "~~~~markdown\n" + source + "\n~~~~"].join("\n\n")
  ).join("\n\n");

  async function copy({ source, title }: Example) {
    try {
      await navigator.clipboard.writeText(source);
      setMessage("Copied " + title);
    } catch {
      setMessage("Select the source text and copy it manually.");
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-center gap-4">
        <input type="search" aria-label="Search Markdown syntax" placeholder="Search syntax, e.g. tables"
          className="min-w-0 flex-1 rounded-lg border bg-background p-3"
          value={query} onChange={event => { setQuery(event.target.value); setMessage(""); }} />
        <a className="text-sm font-medium underline" download="markdown-cheat-sheet.md"
          href={"data:text/markdown;charset=utf-8," + encodeURIComponent("# Markdown Cheat Sheet\n\n" + reference)}>
          Download all examples (.md)
        </a>
      </div>
      <p role="status" className="my-4 text-sm text-muted-foreground">
        {message || (matches.length ? matches.length + " examples" : "No matches. Try code, lists or headings.")}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {matches.map(example => (
          <article key={example.title} className="min-w-0 space-y-4 rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">{example.title}</h2>
              <button className="cursor-pointer rounded-md border px-3 py-2 text-sm hover:bg-accent"
                aria-label={"Copy " + example.title} onClick={() => copy(example)}>Copy</button>
            </div>
            <pre className="overflow-auto rounded-lg bg-muted p-3 text-sm select-all"><code>{example.source}</code></pre>
            <div className="prose dark:prose-invert overflow-auto" dangerouslySetInnerHTML={{ __html: example.html }} />
            <p className="text-sm text-muted-foreground">{example.tip}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
