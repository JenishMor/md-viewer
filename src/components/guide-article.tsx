import { Children, cloneElement, isValidElement, type ReactNode, type HTMLAttributes } from "react";
import Link from "next/link";
import { AuthorByline } from "@/components/author-byline";
import { CONTENT_UPDATED } from "@/lib/editorial";
import { getGuides, headingId } from "@/lib/guides";

type NodeProps = { children?: ReactNode; id?: string };
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  if (isValidElement<NodeProps>(node)) return textOf(node.props.children);
  return "";
}

/** Adds server-rendered navigation to the existing hand-authored guides. */
export function GuideArticle({ children, updated = CONTENT_UPDATED, relatedSlugs = ["export-markdown-to-pdf-and-html", "troubleshooting-markdown-rendering-differences", "technical-rfcs-engineering-docs-markdown"], ...props }: HTMLAttributes<HTMLElement> & { relatedSlugs?: string[]; updated?: string }) {
  const headings: { id: string; title: string }[] = [];
  function annotate(nodes: ReactNode): ReactNode {
    return Children.map(nodes, node => {
      if (!isValidElement<NodeProps>(node) || typeof node.type !== "string") return node;
      const child = annotate(node.props.children);
      if (node.type === "h2") {
        const title = textOf(node.props.children).replace(/\s+/g, " ").trim();
        const id = node.props.id ?? `guide-${headingId(title)}-${headings.length + 1}`;
        headings.push({ id, title });
        return cloneElement(node, { id }, child);
      }
      return cloneElement(node, {}, child);
    });
  }
  const content = annotate(children);
  const navigation = <div key="guide-navigation" className="space-y-6">
    <AuthorByline text={textOf(children)} updated={updated} />
    <nav aria-label="Table of contents" className="rounded-xl border p-5"><p className="font-semibold mb-3">In this guide</p><ol className="list-decimal pl-5 space-y-2">{headings.map(h => <li key={h.id}><a className="text-primary hover:underline" href={`#${h.id}`}>{h.title}</a></li>)}</ol></nav>
  </div>;
  return <article {...props}>
    {Children.map(content, node => isValidElement(node) && node.type === "header" ? <>{node}{navigation}</> : node)}
    <section className="border-t pt-6 space-y-3" aria-label="Related guides"><h2 className="text-2xl font-bold">Practical follow-up guides</h2><ul className="space-y-2">{getGuides().filter(g => relatedSlugs.includes(g.slug)).map(g => <li key={g.slug}><Link className="text-primary hover:underline" href={`/guides/${g.slug}`}>{g.title}</Link></li>)}</ul></section>
  </article>;
}
