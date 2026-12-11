import guideExamples from "@/content/guide-examples.json";

/** Public, bundled examples. Links carry only an ID, never a user's document. */
export const MARKDOWN_EXAMPLES = {
  ...guideExamples,
  "release-checklist": {
    name: "Release checklist",
    markdown: "## Release checklist\n\n- [x] Review the README\n- [ ] Check exported HTML\n\n[Read the guide](/guides)",
  },
  "gfm-basics": {
    name: "GFM review example",
    markdown: "# GFM review\n\n- [x] Preview the README\n- [ ] Check the destination renderer\n\nUse ~~the old instructions~~ **the reviewed steps**.\n\n| Feature | Status |\n| --- | --- |\n| Task lists | Ready |\n| Tables | Ready |",
  },
  "table-alignment": {
    name: "Table alignment example",
    markdown: "# Table alignment\n\n| Item | Status | Count |\n| :--- | :---: | ---: |\n| README | Ready | 12 |\n| Docs | Review | 3 |\n\nThe first column is left-aligned, the second centered, and the last right-aligned. Styling may differ in another renderer.",
  },
  "mermaid-math": {
    name: "Diagram and math example",
    markdown: "# Request flow\n\n```mermaid\nflowchart LR\n  browser[Browser] --> api[API]\n  api --> worker[Worker]\n```\n\nThe diagram shows a request moving from browser to API to worker.\n\nFor $n$ requests taking $t$ seconds each, total processing time is $T = n \\times t$.\n\nA destination without Mermaid or math support may display the source instead.",
  },
} as const;

export type MarkdownExampleId = keyof typeof MARKDOWN_EXAMPLES;

export function getMarkdownExample(id: string) {
  return Object.prototype.hasOwnProperty.call(MARKDOWN_EXAMPLES, id)
    ? MARKDOWN_EXAMPLES[id as MarkdownExampleId]
    : undefined;
}

export function exampleHref(id: MarkdownExampleId) {
  return `/#example=${id}`;
}
