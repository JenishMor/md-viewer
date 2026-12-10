const KEY = "md-viewer-tool-handoff";
type Tool = "table" | "pdf";

export function clearToolHandoff() {
  try { sessionStorage.removeItem(KEY); } catch { /* Storage may be blocked. */ }
}

/** One-time, same-tab transfer. Document text never goes in a URL. */
export function handoffToEditor(tool: Tool, name: string, content: string) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ tool, name, content, at: Date.now() }));
  } catch {
    throw new Error("Browser session storage is blocked or full. Copy or download your Markdown instead.");
  }
  return `/#tool=${tool}`;
}

export function consumeToolHandoff(tool: string): { name: string; content: string } | null {
  try {
    const source = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    const data = source ? JSON.parse(source) : null;
    if (!data || data.tool !== tool || !["table", "pdf"].includes(tool) ||
      typeof data.name !== "string" || typeof data.content !== "string" ||
      !Number.isFinite(data.at) || Date.now() - data.at > 5 * 60_000 || data.at > Date.now() || data.content.length > 2_000_000) return null;
    return { name: data.name.slice(0, 120), content: data.content };
  } catch { return null; }
}
