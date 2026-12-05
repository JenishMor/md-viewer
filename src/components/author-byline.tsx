import Link from "next/link";
import { DEFAULT_AUTHOR, readingMinutes } from "@/lib/editorial";

export function AuthorByline({ text, published, updated }: { text: string; published?: string; updated: string }) {
  const date = (value: string) => new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  return <aside aria-label="About this guide" className="rounded-xl border bg-muted/30 p-5 space-y-2 text-sm">
    <p>By <Link className="text-primary hover:underline" href={DEFAULT_AUTHOR.url}>{DEFAULT_AUTHOR.name}</Link> · {DEFAULT_AUTHOR.role}</p>
    <p className="text-muted-foreground">{DEFAULT_AUTHOR.bio}</p>
    <p className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
      {published && <span>Published <time dateTime={published}>{date(published)}</time></span>}
      <span>Last updated <time dateTime={updated}>{date(updated)}</time></span>
      <span>{readingMinutes(text)} min read</span>
    </p>
  </aside>;
}
