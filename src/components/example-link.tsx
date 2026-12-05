import { exampleHref, type MarkdownExampleId } from "@/lib/examples";

export function ExampleLink({ example, children }: {
  example: MarkdownExampleId;
  children: React.ReactNode;
}) {
  // Native hash navigation also fires hashchange when the viewer is already open.
  return <a href={exampleHref(example)}
    className="inline-flex min-h-11 items-center rounded-lg border border-primary px-4 py-2 font-medium text-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2">
    {children}
  </a>;
}
