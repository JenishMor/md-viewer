{"title":"Markdown Security and HTML Sanitization","description":"Understand MDViewer's raw HTML sanitization, safe rendering boundaries, external-image privacy, and how to review Markdown before publishing converted HTML.","category":"Privacy and portability","published":"2026-12-05","updated":"2026-12-05"}
---
Markdown is text, but rendering it can produce HTML, links, images, diagrams, and other active browser structures. That makes the renderer a security boundary whenever the source comes from someone else. A document can contain a useful paragraph and an unsafe HTML attribute in the same file. Treating the entire input as trusted because its filename ends in `.md` is a mistake.

MDViewer parses raw HTML and sanitizes it with a schema based on rehype-sanitize's default GitHub-style allow-list. This removes many dangerous constructs before they reach the preview. The policy is an implementation choice, not a universal guarantee about every possible destination. This guide explains what that boundary does, what it does not do, and how to review converted documents responsibly.

## Distinguish parsing, escaping, and sanitizing

Parsing recognizes structure. For example, a parser can turn a link expression into an anchor element or raw HTML into a tree of elements. Parsing alone does not decide whether an event handler or URL scheme is safe. A parser may accurately understand dangerous input, which is precisely why a separate trust policy is needed.

Escaping displays characters as text rather than interpreting them as markup. A code block showing `<script>` should display those characters, not create a script element. Sanitizing instead keeps permitted HTML while removing or transforming disallowed elements and attributes. The right choice depends on whether the product needs to support a limited subset of raw HTML or show all HTML literally.

In MDViewer, harmless structures such as disclosure elements can survive while script elements and event-handler attributes are removed. That balance supports practical documentation without treating arbitrary source HTML as executable application code. Review the [rehype-sanitize documentation](https://github.com/rehypejs/rehype-sanitize) for the underlying model and remember that any application-specific schema changes alter the resulting policy.

## Inspect a harmless local test

Use a new local document to understand the boundary. The following sample uses a visible text marker rather than accessing data or contacting another service:

```html
<p onclick="alert('test')">A paragraph with an event handler</p>
<script>alert('test')</script>
<details><summary>More information</summary>Allowed disclosure text.</details>
```

In the sanitized HTML output, the paragraph's text should remain, the event handler should not, the script should be removed, and the disclosure content should remain usable. Inspect the generated HTML rather than relying only on whether a popup appeared. A popup might be blocked for unrelated reasons; the meaningful assertion is that the dangerous markup is absent.

Keep such checks local to your own application or an environment where you have permission to test. Do not paste unknown snippets into browser developer tools to “verify” a document. Developer tools execute code with privileges that are different from a sanitized preview, so that action would bypass the boundary you are trying to understand.

## Keep transformation order deliberate

MDViewer's preview parses Markdown, handles extensions, parses raw HTML, sanitizes the resulting tree, and applies supported presentation transforms. If a developer changes that order or adds a plugin that inserts raw HTML after sanitization, earlier checks may no longer protect the final output. Security review needs to cover the complete pipeline, not just the presence of a sanitizer dependency.

For developers extending the project, inspect what each plugin can create and whether it receives untrusted values. A syntax highlighter, diagram renderer, and math renderer have different output models. Treat upgrades and schema expansions as changes to a trust boundary. Keep representative regression cases for event attributes, unsafe links, identifier collisions, and allowed content that should remain functional.

Do not solve a rendering problem by allowing every HTML attribute or disabling sanitation. If a legitimate element loses a needed attribute, identify the smallest permitted change and its consequences. For example, adding arbitrary styles has different implications from allowing a specific harmless table attribute. Document the reason for an exception so a future maintainer can reevaluate it.

## Understand links, images, and network privacy

Removing scripts does not make every link trustworthy. A normal HTTPS link can still lead to a deceptive website, and link text can differ from its destination. Review destinations before publishing, especially when the Markdown came from an external source. Sanitization controls browser structures; it does not establish the honesty or safety of every remote service referenced by those structures.

Images can create network requests when displayed. A document containing an externally hosted image can reveal a visit to that image host even though the Markdown file itself was read locally. The main document's local-storage behavior and an image request are separate facts. For sensitive notes, remove external resources or replace them with approved assets after considering size and portability.

Data URLs also deserve care. They can make an image travel with a document, but large embedded assets increase document size and can stress browser storage. Do not treat embedding as a universal privacy or performance solution. Review the actual content and the export format, and retain a separate copy of important source assets when the document needs to be maintained.

## Treat diagrams and chart inputs separately

Mermaid is not ordinary HTML, and Chart.js configurations are not ordinary paragraphs. MDViewer renders them through dedicated components. Chart inputs are parsed as JSON and rebuilt from supported properties, so arbitrary callback functions and plugins are not accepted. This reduces the exposed configuration surface while preserving common documentation charts.

A fenced block does not automatically become safe just because it is labelled with a known language. The renderer still needs appropriate validation and configuration. When adding new diagram types or interactive extensions, review their own security guidance and test malformed input. Do not reuse a general-purpose executable-code feature when the product only needs a declarative diagram or a numerical chart.

For users, keep specialized blocks readable and avoid copying large unexplained configurations from unknown sources. A small source that you can inspect is easier to maintain and troubleshoot. If you only need an illustration, exporting a checked static image may be a better handoff than asking every recipient to run the same renderer.

## Review exports in their destination context

Sanitized HTML is intended for insertion into an HTML body, not arbitrary JavaScript, CSS, URL, or attribute contexts. If you paste it into another application, that application's template system and rendering rules still matter. Do not concatenate HTML into a script string and assume the original sanitizer protects that new context. Encoding and sanitation requirements depend on where the value is used.

The main editor exports rendered content, whereas the raw converter produces semantic HTML with a smaller presentation layer. Inspect whichever output you actually distribute. Check links, images, disclosure elements, code blocks, and any error messages. A receiving CMS may sanitize again, remove attributes, or rewrite links, so test the published result rather than stopping at a local preview.

Keep the editable Markdown and the final reviewed artifact together with a version reference. If a security-sensitive rendering change lands later, you can identify which exports were produced before it. For storage boundaries, see [local document privacy](/guides/client-side-local-storage-markdown-privacy). For differences between platforms, see [rendering troubleshooting](/guides/troubleshooting-markdown-rendering-differences). The practical goal is a documented, testable boundary, not a claim that any converted input is safe everywhere.
