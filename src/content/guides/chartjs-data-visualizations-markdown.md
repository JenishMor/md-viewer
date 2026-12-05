{"title":"Chart.js Data Visualizations in Markdown","description":"Create JSON charts in MDViewer with validated options, accessible explanations, sensible axes, and predictable static HTML and PDF exports.","category":"Diagrams and data","published":"2026-12-05","updated":"2026-12-05"}
---
Data in a technical document should support a decision. A chart can make a trend visible, but only when its labels, units, and assumptions are clear. MDViewer renders fenced `chartjs` blocks as charts in the preview. The block contains JSON, not executable JavaScript. That distinction makes examples portable as text and allows the application to validate supported settings before creating a chart.

This guide builds an illustrative comparison of document-processing times. The numbers are invented for the walkthrough and must not be treated as performance claims about MDViewer. We will choose an appropriate chart, format its JSON, explain its limits, and pair it with a table that readers can inspect without relying on color or interactive tooltips.

## Write the smallest useful chart

Create a new document in Markdown mode and paste the following block. Preserve the `chartjs` language label and use double quotes for JSON property names and strings.

```chartjs
{
  "type": "bar",
  "data": {
    "labels": ["Small", "Medium", "Large"],
    "datasets": [{
      "label": "Illustrative processing time (ms)",
      "data": [12, 28, 65],
      "backgroundColor": "#2563eb"
    }]
  },
  "options": {
    "title": "Example processing times",
    "scales": {
      "y": {"beginAtZero": true, "title": "Milliseconds"}
    }
  }
}
```

The preview should show three bars, one per label, rising from a zero baseline. The order of `data` values matches the order of labels. If you swap two labels without swapping their values, the chart will remain syntactically valid while communicating the wrong result. Treat label/value alignment as a data-integrity check, not just a rendering concern.

Add a sentence below the chart: “In this illustrative dataset, the large-document case takes 65 milliseconds, compared with 12 milliseconds for the small-document case.” That sentence gives the reader a useful interpretation even if the chart is not visible. It also forces you to state which comparison matters instead of expecting the picture to explain itself.

## Use MDViewer's supported configuration shape

MDViewer accepts a deliberately limited configuration. Its validator reconstructs the chart from supported fields rather than executing arbitrary Chart.js examples copied from the internet. In particular, the simple `options.title`, `options.plugins.legend`, and axis title strings shown here are MDViewer's input shape. Do not assume a nested configuration from a different Chart.js integration will be interpreted the same way.

Supported chart types include bar, line, pie, doughnut, radar, polar area, scatter, and bubble. A type's availability does not make it appropriate for every dataset. Use bars for category comparisons, lines for ordered progression, and scatter plots for paired numerical observations. A pie chart implies that slices form a meaningful whole; avoid it for unrelated measurements or values that can be negative.

The input is restricted to 20 datasets and 2,000 points in total across datasets. Large raw datasets belong in a downloadable data file or a separate analysis tool; a documentation chart usually benefits from aggregation and a stated sampling rule. Supported colors include ordinary color names and hex, RGB, or HSL forms. Functions, plugins, and callback-based formatting are not a way to extend this JSON interface.

## Compare two scenarios fairly

To compare a baseline and a revised implementation, add a second dataset with the same label order. For example, use `[10, 24, 58]` as an explicitly invented second series, and give it a descriptive label such as “Illustrative revision.” Explain what changed between scenarios and which conditions stayed constant. Without that context, a lower bar can imply an improvement that the data does not establish.

For real measurements, record the environment, sample count, collection date, and summary statistic. A median is not interchangeable with a maximum or a mean. If you measure only one run, describe it as one run. Do not label a chart “benchmark” without a reproducible procedure. Include failures or excluded samples when their omission could change the reader's conclusion.

Keep bar-chart baselines honest. A truncated vertical axis can exaggerate small differences. A line chart may sometimes need a narrower range to show variation, but state that choice and label the axis clearly. Avoid relying on a dramatic color change to communicate a tiny numerical difference; the chart should help the reader evaluate evidence, not steer them toward an unsupported conclusion.

## Include a table and a plain-language finding

Place the underlying values directly below the chart:

```markdown
| Document group | Example baseline (ms) | Example revision (ms) |
| --- | ---: | ---: |
| Small | 12 | 10 |
| Medium | 28 | 24 |
| Large | 65 | 58 |

These are illustrative values, not measurements of MDViewer.
```

The table makes exact values available to readers who cannot use hover interactions, and it survives platforms that render the chart block as plain code. Keep table and chart values synchronized during edits. For repeated reporting, generate both from one source outside the editor rather than manually maintaining two conflicting versions of the same dataset.

Describe uncertainty where it matters. If the differences are smaller than normal variation, say so. If the data is incomplete, explain which cases are missing. Color should reinforce labels rather than replace them. Check the document in both light and dark themes and consider how it looks when printed in grayscale. A legend with clear series names is more robust than “blue means good.”

## Troubleshoot invalid JSON and missing charts

JSON does not allow comments, trailing commas, single-quoted strings, or expressions such as `Math.random()`. Start by fixing syntax before changing chart settings. If a block remains plain code, check that its opening fence is exactly `chartjs`. If the editor reports a validation error, use the field path in the message to find the relevant value rather than deleting unrelated settings.

For scatter and bubble plots, points need coordinate objects rather than a simple list of category heights. Keep x and y values in consistent units and use a radius only when its meaning is explained. Missing data is different from zero: use an intentional gap where supported rather than silently substituting zero and changing the story the chart tells.

Charts load when needed in the preview. A brief loading state for a newly visible block is expected, but an error state deserves inspection. Reduce a failing configuration to the minimal example above and add options back one at a time. Preserve the original source in another document tab so troubleshooting does not destroy useful data or labels.

## Export without promising interactivity

The main editor converts chart canvases to PNG images for HTML and PDF export. Tooltips, legend toggling, and animation do not travel with those images. Therefore, every exported chart needs visible labels and an accompanying explanation. The raw [Markdown to HTML converter](/markdown-to-html) keeps the fenced source instead of creating a chart image.

Open the downloaded HTML and inspect every chart, including blocks that were initially below the viewport. The export workflow requests rendering of deferred blocks, but a malformed chart or unavailable renderer can still produce an error notice. Treat those notices as unfinished content and fix them before distributing the document. For PDF, check that labels remain legible at the final page size.

Consult the [Chart.js documentation](https://www.chartjs.org/docs/latest/) for chart concepts, while treating MDViewer's validated JSON interface as the authority for accepted options here. Combine charts with the [math guide](/guides/katex-math-equations-markdown) when a calculation needs explanation, and follow the [export guide](/guides/export-markdown-to-pdf-and-html) for final packaging.
