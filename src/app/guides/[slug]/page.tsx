import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Layout } from "@/components/layout";
import { AuthorByline } from "@/components/author-byline";
import { getGuides, headingId, guideHeadings } from "@/lib/guides";
import { DEFAULT_AUTHOR } from "@/lib/editorial";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { ExampleLink } from "@/components/example-link";

export const dynamicParams = false;
export function generateStaticParams() { return getGuides().map(({ slug }) => ({ slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuides().find(g => g.slug === slug);
  if (!guide) notFound();
  return pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${slug}`, type: "article" });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guides = getGuides();
  const guide = guides.find(g => g.slug === slug);
  if (!guide) notFound();
  const headings = guideHeadings(guide.body);
  const related = guides.filter(g => g.slug !== slug).sort((a, b) => Number(b.category === guide.category) - Number(a.category === guide.category)).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "TechArticle", headline: guide.title,
    description: guide.description, datePublished: guide.published, dateModified: guide.updated,
    author: { "@type": "Organization", name: DEFAULT_AUTHOR.name, url: `${SITE_URL}/about` },
    publisher: { "@id": `${SITE_URL}/#organization` }, mainEntityOfPage: `${SITE_URL}/guides/${slug}`,
  };
  return <Layout><article className="mx-auto max-w-4xl w-full min-w-0 break-words px-4 py-12 space-y-8">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground"><Link href="/">Home</Link> / <Link href="/guides">Guides</Link> / {guide.category}</nav>
    <header className="space-y-4"><p className="text-primary">{guide.category}</p><h1 className="text-3xl md:text-4xl font-bold">{guide.title}</h1><p className="text-lg text-muted-foreground">{guide.description}</p></header>
    <AuthorByline text={guide.body} published={guide.published} updated={guide.updated} />
    {slug === "mermaid-diagrams-in-markdown" && <div className="rounded-xl border p-5 space-y-3">
      <ExampleLink example="mermaid-math">Open a Mermaid example in MDViewer</ExampleLink>
      <p className="text-muted-foreground">Start with a Browser → API → Worker flowchart in a new local document. Existing work stays in its own tab. The main viewer renders the diagram; the raw HTML converter keeps its source as code.</p>
    </div>}
    <nav aria-label="Table of contents" className="rounded-xl border p-5"><h2 className="font-semibold mb-3">In this guide</h2><ol className="list-decimal pl-5 space-y-2">{headings.map(h => <li key={h.id}><a className="text-primary hover:underline" href={`#${h.id}`}>{h.title}</a></li>)}</ol></nav>
    <div className="prose dark:prose-invert max-w-none prose-pre:overflow-x-auto prose-headings:scroll-mt-24 prose-a:text-primary">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ h2: ({ children }) => <h2 id={headingId(String(children))}>{children}</h2> }}>{guide.body}</ReactMarkdown>
    </div>
    <section aria-label="Related guides" className="border-t pt-6 space-y-3"><h2 className="text-2xl font-bold">Related guides</h2><ul className="space-y-2">{related.map(g => <li key={g.slug}><Link className="text-primary hover:underline" href={`/guides/${g.slug}`}>{g.title}</Link></li>)}</ul><Link className="text-primary hover:underline" href="/guides">Browse all guides</Link></section>
  </article></Layout>;
}
