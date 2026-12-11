{"title":"Mermaid Architecture and Sequence Diagrams","description":"Reproduce MDViewer architecture and sequence diagrams with downloadable source, actual rendered outputs, and a demonstrated Mermaid syntax failure and fix.","category":"Diagrams and data","published":"2026-12-05","updated":"2026-12-11"}
---
An architecture diagram answers a question that paragraphs alone make difficult: which component owns a responsibility, or where does a request go next? Mermaid lets you keep that answer beside the explanation in a Markdown file. In MDViewer, a fenced block labelled `mermaid` becomes a diagram in the preview. The source remains ordinary text that you can review in Git and export with the rest of your document.

This walkthrough models a small document processing service. The service is an example, not a description of MDViewer's infrastructure: ordinary MDViewer editing happens in your browser. We will draw the system boundary, trace a request, introduce a failure branch, and prepare a version that still makes sense outside this editor. You need only a new document and a few minutes to compare source with preview.

## Inspect a recorded architecture review

Download the [complete architecture review source](/guide-examples/2026-12-11/architecture-review.md) and its [actual HTML export](/guide-examples/2026-12-11/architecture-review.html), or open it with the example button above. The fixture combines the responsibility diagram and queue-failure sequence used in this walkthrough. It describes an invented document service; MDViewer does not upload ordinary editor documents to that service.

We rendered both diagrams in the public MDViewer editor on 11 December 2026 using Chromium 143.0.7499.4, light theme and a 1440 × 1000 viewport. Both produced SVG diagrams, and the exported HTML retained their SVG markup. The [run results and artifact hashes](/guide-examples/2026-12-11/results.json) make the source and captured outputs identifiable. They establish behavior in that recorded environment, not every Mermaid renderer or browser.

![Rendered responsibility diagram connecting Browser, Upload API, Work queue, Document worker, Object storage and Job status](/guide-examples/2026-12-11/architecture-review-diagram-1.png)

Read the first image as a responsibility map: the API writes job status, while the worker writes output and status. It does not show which machines host those components. The [captured sequence diagram](/guide-examples/2026-12-11/architecture-review-diagram-2.png) adds the queue-unavailable branch. Neither picture answers whether retrying creates a duplicate job. That question remains in the source as an explicit design decision; the diagram should expose the gap rather than imply it has been solved.

## Reproduce a syntax failure and fix

In the same run, we replaced the source with this intentionally incomplete statement. It is shown as plain text because it is not a working Mermaid example:

```text
flowchart LR
  browser -->
```

MDViewer displayed a block-level error instead of a finished diagram. Here is the [captured error state](/guide-examples/2026-12-11/architecture-review-error.png). The arrow is missing its destination. Replace the statement with `browser --> api` and define the visible labels, as the complete fixture does. The repaired fixture rendered successfully. A useful issue report includes both source versions; a screenshot of the error alone omits the failing token.

This check covers a syntax failure, not every possible rendering failure. A blocked script, unavailable library or unusually large diagram can have a different cause. If the small fixed example still fails in your environment, record the browser, exact source and error message before simplifying the rest of the document. For cross-workflow differences, use the [recorded rendering comparison](/guides/troubleshooting-markdown-rendering-differences).

## Start with one question and one boundary

Before choosing shapes, write the question above the diagram. For this example: “Which parts of the system can accept a document, and which parts store it?” That question determines which boxes belong. A deployment map with every network device would distract from it. Conversely, a single box labelled “backend” would hide the distinction we need to explain.

Paste this block into Markdown mode:

```mermaid
flowchart LR
  browser[Browser] --> api[Upload API]
  api --> queue[Work queue]
  queue --> worker[Document worker]
  worker --> store[(Object storage)]
  api --> status[(Job status)]
  worker --> status
```

The preview should show a left-to-right flow with two cylinder shapes for storage. The text before brackets is the node identifier; the text inside is the visible label. Keep identifiers short and stable. Changing a label from “Document worker” to “Conversion worker” should not require renaming every edge that points to it. This separation also makes diffs easier to inspect.

Explain what the arrows mean in a paragraph below the diagram. Here they mean “sends work or writes data,” not necessarily a synchronous network call. If arrows have different meanings, label them explicitly or split the diagram. A diagram without a legend can look precise while leaving readers with incompatible interpretations.

## Group components without hiding responsibility

Use subgraphs when a boundary changes the reader's understanding. A trust boundary, a deployable service, or a separately owned subsystem can justify a group. Decorative nesting usually does not. Try this smaller variation:

```mermaid
flowchart TB
  user[User browser]
  subgraph service[Document service]
    api[API]
    worker[Worker]
    queue[Queue]
    api --> queue --> worker
  end
  user -->|submit document| api
```

The preview groups three components under one service label. It does not prove those components share a machine or a database. State deployment details separately if they matter. Prefer descriptive labels over unexplained abbreviations, and avoid packing file paths, URLs, and long sentences into a node. Long labels make exported diagrams hard to read on a printed page.

If Mermaid reports a parse error after a label change, simplify the label first. Punctuation can have meaning in the diagram grammar. Put complicated labels in quoted strings and add one node at a time until the failure returns. This is faster than repeatedly rewriting a large diagram whose failing token you have not isolated.

## Trace a request with a sequence diagram

A flowchart describes relationships; a sequence diagram describes an ordered interaction. Use a sequence when a reviewer needs to understand waiting, retries, or acknowledgements. The same example becomes:

```mermaid
sequenceDiagram
  participant Browser
  participant API
  participant Queue
  participant Worker
  Browser->>API: Submit document
  API->>Queue: Enqueue job
  Queue-->>API: Job accepted
  API-->>Browser: Return job identifier
  Queue->>Worker: Deliver job
  Worker-->>API: Record completion
  Browser->>API: Request status
  API-->>Browser: Completed
```

Read from top to bottom. The browser receives an identifier before conversion finishes. That distinction explains why a status endpoint exists and why a successful submission is not the same as successful processing. The dashed response arrows are a notation choice, so keep their meaning consistent throughout your documentation.

Do not imply timing guarantees through spacing. A sequence diagram orders messages but does not establish that one operation takes ten milliseconds and another takes five seconds. Put latency targets in prose or a table, with units and measurement conditions. For a design review, link those targets to the assumptions in your [technical RFC](/guides/technical-rfcs-engineering-docs-markdown).

## Document failure paths deliberately

A happy-path diagram is useful, but incomplete when the design depends on recovery. Add one important failure scenario rather than every possible exception:

```mermaid
sequenceDiagram
  participant Browser
  participant API
  participant Queue
  Browser->>API: Submit document
  alt Queue accepts job
    API->>Queue: Enqueue
    API-->>Browser: Accepted with job ID
  else Queue unavailable
    API-->>Browser: Retry later
  end
```

Now ask a concrete review question: what prevents a retry from creating duplicate work? The diagram does not answer that automatically. Add an idempotency rule in the surrounding text and update the messages if the API accepts an idempotency key. The best diagram exposes missing decisions rather than covering them with a reassuring picture.

Keep security-sensitive details out of public examples. Use sample hostnames and invented identifiers instead of internal addresses or access tokens. If you intend to share a document link, review the diagram source as well as the preview. A label hidden by layout can still exist in the Markdown that a recipient receives.

## Troubleshoot the MDViewer preview

First verify the opening fence says `mermaid`, not `markdown` or `mermaid.js`, and that the closing fence is present. An unclosed earlier block can swallow the entire diagram into code. Next reduce the diagram to two nodes and one arrow. If that works, restore statements in small groups. Preserve the original in another document tab before experimenting.

MDViewer loads diagram rendering on demand, so a block may briefly show a loading state when it enters view. A loading state and a syntax error require different fixes. Check connectivity if the renderer never loads; check grammar if an error appears with the source. Very large graphs can also be difficult to lay out. Splitting by responsibility improves both rendering cost and comprehension.

Use Markdown mode for diagram-heavy documents. Visual editors represent a subset of document structures, and a round trip through another editor can alter specialized blocks. Download the Markdown source before testing a conversion. If your destination does not support Mermaid, a fenced block may remain visible as source; that is a compatibility limitation, not evidence that the source was lost.

## Export and review the result

Use the main editor's HTML export when you want the rendered diagram. The raw [Markdown to HTML converter](/markdown-to-html) preserves the Mermaid block as code rather than running Mermaid. These outputs serve different purposes. The editor prepares rendered blocks before export, but you should still inspect any error or timeout notice and open the downloaded file before sending it.

For PDF, use the editor's print workflow and inspect the browser print preview. Wide diagrams may become too small in portrait orientation. Try a top-to-bottom layout, landscape paper, or two smaller diagrams. Include a short textual description so the document remains understandable if the picture is unavailable or difficult to read with assistive technology.

Finish with a maintenance note: what system version or design decision does this diagram describe? Keep its source beside the document in version control. When implementation changes, review the prose and diagram together. Consult the [Mermaid flowchart documentation](https://mermaid.js.org/syntax/flowchart.html) and [sequence documentation](https://mermaid.js.org/syntax/sequenceDiagram.html) for syntax beyond this walkthrough, and use the [export guide](/guides/export-markdown-to-pdf-and-html) for packaging limitations.
