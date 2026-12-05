{"title":"KaTeX Math Equations in Markdown","description":"Write inline and display math in MDViewer, build aligned derivations, diagnose unsupported LaTeX, and check equations in HTML and PDF exports.","category":"Diagrams and data","published":"2026-12-05","updated":"2026-12-05"}
---
An equation is useful documentation when the reader can connect each symbol to an input, an operation, and a result. MDViewer supports mathematical notation through remark-math and KaTeX. You write dollar-delimited expressions in Markdown mode, and the preview renders them as typeset math. This is suitable for algorithm notes, engineering calculations, and explanations that mix prose with formulas.

KaTeX is not a complete LaTeX document processor. You do not need a document class, a preamble, or a package installation to write these examples. Equally, pasting an entire research paper's LaTeX source will not reproduce its layout. This guide builds a small weighted-average explanation and shows how to keep the mathematics understandable in the source, preview, and exported document.

## Choose inline or display math

Use a single pair of dollar signs for a short expression inside a sentence. Use paired double dollar signs on separate lines when the equation deserves its own paragraph. Paste the following source into a new MDViewer document:

```markdown
The sample count is $n = 4$ and each observation is $x_i$.

$$
\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i
$$
```

The preview should keep the sample count in the sentence and center the average formula on a separate line. The backslashes belong to the Markdown source; do not double them as you would inside a JavaScript string. Braces group the numerator, denominator, limits, and subscripts. When only one character is involved, braces can sometimes be omitted, but using them consistently makes later edits safer.

Explain the symbols immediately. Here, n is the number of observations, x with subscript i is observation i, and the bar denotes the arithmetic mean. Do not assume the reader knows whether an index starts at zero or one. If the document describes code, explicitly connect the mathematical indexing convention to the array indexing used by that code.

## Build a weighted-average example

Suppose a service combines two illustrative latency measurements with different sample counts. These invented values are teaching data, not a benchmark of MDViewer. A weighted mean accounts for the fact that the groups contain different numbers of observations:

```markdown
$$
\mu_w = \frac{\sum_{i=1}^{k} w_i x_i}{\sum_{i=1}^{k} w_i}
$$

| Group | Mean latency (ms) | Sample count |
| --- | ---: | ---: |
| A | 120 | 30 |
| B | 180 | 10 |
```

The table and formula describe different aspects of the same calculation. The table provides inputs and units; the formula states the operation. The result is 135 milliseconds because the weighted sum is 5,400 and the total weight is 40. An unweighted average of the two group means would be 150 milliseconds, which answers a different question.

State the assumptions: weights are nonnegative, their sum is positive, and both measurements use the same unit and comparable collection conditions. Formatting software cannot validate those assumptions for you. A beautifully rendered equation can still be mathematically inappropriate. Including a small numerical check gives a reader a way to catch transcription errors without reproducing an entire analysis.

## Align a derivation and label units

An aligned environment keeps a multi-step derivation readable. Use the ampersand to mark the alignment point and a double backslash to end a row:

```markdown
$$
\begin{aligned}
\mu_w &= \frac{30\cdot120 + 10\cdot180}{30+10} \\
      &= \frac{5400}{40} \\
      &= 135\,\text{ms}
\end{aligned}
$$
```

All equals signs should line up in the preview. The thin space before the unit separates the number from its label, while `\text{ms}` keeps the unit upright. Use text commands for short words, not for entire explanatory paragraphs. Long prose is easier to read and translate outside the equation.

If a row breaks unexpectedly, count the backslashes in the Markdown editor. A single backslash does not mean the same thing as a row separator. If the equation appears literally as code, check whether you placed it inside a fenced code block. Code fences are appropriate when teaching syntax, as this guide does; remove the outer teaching fence when you want the math itself to render.

## Matrices, cases, and practical limits

Matrices are useful for documenting transformations, but a large matrix is usually better summarized than printed in full. A compact example is:

```markdown
$$
A = \begin{bmatrix}1 & 2 \\ 3 & 4\end{bmatrix}
$$

$$
f(x) = \begin{cases}
0 & x < 0 \\
x & x \geq 0
\end{cases}
$$
```

The first expression should show a two-by-two matrix with square brackets. The second describes a piecewise function. The ampersand separates columns or conditions, and the row separator creates the next line. Keep the expression small while debugging; restore additional rows only after the basic structure renders correctly.

Some LaTeX commands and packages have no KaTeX equivalent. Consult the [KaTeX supported functions](https://katex.org/docs/supported.html) before assuming a command is available. A package import cannot extend MDViewer's math renderer. Replace unsupported notation with supported primitives or an explanatory sentence. Do not depend on automatic equation numbering or cross-reference commands unless you have verified them in your destination renderer.

## Diagnose delimiters and escaped characters

Dollar signs also occur in prices, shell prompts, and code. Put command examples in backticks or fenced code blocks. For a literal currency dollar in prose, escape it when necessary and inspect the result. A paragraph containing several dollar amounts can otherwise be interpreted as mathematical notation, especially when copied from a source that uses different delimiter rules.

When a formula fails, reduce it to `$x$`, then add the fraction, subscript, or environment that caused trouble. Check balanced braces and matching begin/end names. A missing closing brace near the start can make an error appear much later in the expression. Keep the first working version in another document tab so you can compare changes rather than relying on memory.

MDViewer loads KaTeX when math is needed. On a slow connection, rendering may not be immediate. If ordinary Markdown appears but equations never finish loading, distinguish a resource-loading problem from an unsupported command. Reloading a backed-up document can help diagnose a transient failure, but do not clear browser storage as a first troubleshooting step because that can delete local documents.

## Check export and cross-platform behavior

The main editor's HTML export includes rendered math markup and references a KaTeX stylesheet and fonts from a CDN. It is a downloadable document, but math styling is not guaranteed to work with every network resource unavailable. Test the downloaded HTML in the environment where it will be read. For a fully offline handoff, a checked PDF may be more predictable, while the Markdown remains the editable source.

The raw HTML converter does not typeset equations. Dollar-delimited text remains text there; it is not automatically transformed into the same output as the main preview. Likewise, another Markdown platform may disable math or use a different delimiter convention. Keep a small compatibility sample containing inline math, display math, and an aligned block before migrating a long document.

Inspect PDF output for clipped equations, missing glyphs, and formulas wider than the page. Break long derivations into several lines, keep units visible, and repeat a verbal interpretation below important results. Screen-reader support varies across the consuming software, so meaningful prose remains valuable even when mathematical markup is present. See the [export workflow](/guides/export-markdown-to-pdf-and-html) and [rendering differences guide](/guides/troubleshooting-markdown-rendering-differences) before distributing a final version.
