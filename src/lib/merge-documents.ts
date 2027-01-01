import type { MdDocument, TrashedDocument } from "./use-documents";

export type Workspace = {
  documents: MdDocument[];
  trash: TrashedDocument[];
};

function same(a?: MdDocument, b?: MdDocument) {
  return a?.name === b?.name && a?.content === b?.content;
}

// Apply only edits made in this tab since its last successful read/write.
// Keep the saved document's ID stable for other tabs and fork the local edit.
export function mergeDocuments(
  base: Workspace,
  local: Workspace & { activeId: string },
  saved: Workspace,
  newId: () => string,
) {
  const before = new Map(base.documents.map(d => [d.id, d]));
  const current = new Map(saved.documents.map(d => [d.id, d]));
  const localIds = new Set(local.documents.map(d => d.id));
  const trashIds = new Set(local.trash.map(d => d.id));
  const oldTrash = new Set(base.trash.map(d => d.id));
  const trash = new Map(saved.trash.map(d => [d.id, d]));
  let activeId = local.activeId;
  let conflicts = 0;
  let skippedDelete = false;

  for (const id of oldTrash) {
    if (!trashIds.has(id)) trash.delete(id);
  }
  for (const [id, original] of before) {
    if (localIds.has(id) || !current.has(id)) continue;
    // A stale delete must not remove somebody else's updated draft.
    if (same(original, current.get(id))) current.delete(id);
    else skippedDelete = true;
  }
  for (const item of local.trash) {
    if (!oldTrash.has(item.id) && !current.has(item.id) && !trash.has(item.id)) {
      trash.set(item.id, item);
    }
  }
  for (const doc of local.documents) {
    const original = before.get(doc.id);
    const other = current.get(doc.id);
    if (same(doc, original) || same(doc, other)) continue;
    if (same(original, other)) {
      current.set(doc.id, doc);
    } else {
      const id = newId();
      current.set(id, { ...doc, id, name: doc.name + " (conflict copy)" });
      if (activeId === doc.id) activeId = id;
      conflicts++;
    }
  }
  const documents = [...current.values()];
  if (!documents.length) {
    documents.push({ id: newId(), name: "Untitled", content: "", updatedAt: Date.now() });
  }
  if (!current.has(activeId)) activeId = documents[0].id;
  return {
    documents, activeId, conflicts, skippedDelete,
    trash: [...trash.values()].sort((a, b) => b.deletedAt - a.deletedAt),
  };
}
