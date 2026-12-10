import Link from "next/link";
import type { ReactNode } from "react";
import { Layout } from "@/components/layout";
import { SITE_URL } from "@/lib/site";

export function ToolPage({ title, path, introduction, children, instructions }: { title: string; path: string; introduction: string; children: ReactNode; instructions: ReactNode }) {
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebApplication", name: title, url: `${SITE_URL}${path}`, applicationCategory: "DeveloperApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": `${SITE_URL}/#organization` } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}${path}` }] },
  ] };
  return <Layout><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><section className="mx-auto mb-8 max-w-3xl text-center"><h1 className="mb-3 text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h1><p className="text-lg text-muted-foreground">{introduction}</p></section>{children}<div className="mx-auto mt-12 max-w-3xl space-y-5 border-t border-border pt-8">{instructions}<p className="text-muted-foreground">Continue with the <Link className="text-primary underline" href="/">Markdown viewer and editor</Link>, <Link className="text-primary underline" href="/markdown-to-html">HTML converter</Link>, or <Link className="text-primary underline" href="/guides">Markdown guides</Link>.</p></div></Layout>;
}
