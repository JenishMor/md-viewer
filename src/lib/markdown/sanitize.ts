import { defaultSchema, type Options as SanitizeSchema } from "rehype-sanitize";

/**
 * Raw HTML policy: HTML in Markdown is parsed and then sanitized with
 * GitHub's allow-list. Scripts, styles, iframes, forms, event handlers and
 * javascript: URLs are removed. Images may use http(s) or data: URLs.
 */
export const sanitizeSchema: SanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [
      ["className", /^language-./, "math-inline", "math-display"],
      "dataFrontmatter",
    ],
  },
  protocols: {
    ...defaultSchema.protocols,
    src: ["http", "https", "data"],
  },
};
