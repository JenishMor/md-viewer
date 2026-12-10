{"title":"Local Storage and Markdown Document Privacy","description":"Understand where MDViewer stores documents, what optional AI and sharing transmit, why local storage is not a backup, and how to handle sensitive notes.","category":"Privacy and portability","published":"2026-12-05","updated":"2026-12-10"}
---
“Stored locally” answers one question: where does the application keep the working copy? It does not answer every question about privacy, security, backup, or network access. MDViewer saves ordinary editor documents in browser local storage instead of maintaining a cloud document account. That avoids a routine document upload, but the surrounding browser environment and optional features still matter.

This guide explains those boundaries so you can make an informed choice about your notes. It covers ordinary editing, exported backups, share links, remote images, and optional AI assistance. It does not promise that a browser editor is appropriate for every confidential document. Use your organization's handling requirements and the actual device environment when deciding where sensitive material belongs.

## Understand what browser local storage means

The editor also keeps bounded local version history. Open **History** to compare an earlier version with the current draft or another saved version. Restoring first checkpoints the current draft; opening a version as a new document keeps both copies. Limits are 20 versions per document, 200,000 characters per version, and a shared 500,000-character budget. Older versions can be removed as limits are reached, and history can be discarded if browser space is needed to save current documents. These versions are convenience recovery, not an independent backup.

Local storage belongs to a browser profile and an origin, which includes the scheme, hostname, and port. A document saved under one origin is not automatically available under another. MDViewer's production canonical host is `www.mdviewer.in`; a different host or a local development server has separate storage. Redirects and hostname changes therefore deserve care when a product stores user work locally.

The data can persist across ordinary reloads and browser restarts, but persistence is not a durability guarantee. Clearing site data, removing a browser profile, using a different device, or a storage failure can make documents unavailable. Private-browsing behavior also differs from a normal profile, and data may disappear when that private session ends. See [MDN's localStorage reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) for the browser API's scope and limitations.

Local storage is not an encrypted vault supplied by MDViewer. Anyone with access to the relevant browser profile or scripts executing with the site's privileges may have access within the browser's security model. Device security, browser extensions, and the site's rendering protections all contribute to the practical boundary. The absence of a cloud account does not remove those responsibilities.

## Separate ordinary editing from optional transmission

Opening a local Markdown file, typing, previewing, and converting clipboard content normally happen in your browser. The application does not need to upload the document for those operations. Downloading Markdown creates a local file, and the ordinary preview works from the source held in the browser. This is the local-first workflow described by the editor.

Optional AI assistance is different. When enabled and invoked, the selected text or chosen document content is sent through the application's API to Google Gemini for processing. Review the prompt and scope before sending. The [privacy policy](/privacy-policy) describes that service and its conditions; do not assume that a statement about local autosave also applies to an AI request.

Contact messages are another separate flow: submitting the contact form sends the information needed to deliver that message through the configured email service. Analytics, advertising, and resource requests can also communicate technical information without uploading the editor's entire document. A clear privacy model identifies each flow rather than collapsing everything into “nothing ever leaves the browser.”

## Treat share links as a disclosure

MDViewer can encode document content into a share link. The convenience is that the recipient can open the content without a cloud document account. The privacy consequence is that anyone who receives the complete link can obtain the included document. Compression is not encryption, and a link is not a private access-control system.

The URL fragment used for the document is not sent as part of the ordinary HTTP request to the server, but it remains present in the full URL available to the browser and anyone with whom you share it. Browser history, copied messages, screenshots, and other software handling the full link can expose it. Do not use this feature as a substitute for an authenticated confidential-sharing service.

Before generating a link, review the Markdown source for hidden comments, internal addresses, embedded data, and text that may not be visually prominent in the preview. Confirm that the recipient is intended to receive the entire included content. If you later delete the local document, that does not revoke copies of a link or document already sent to others.

## Account for external images and dependencies

A Markdown image can reference an external host. Rendering that image may cause the browser to request it from that host, revealing technical request information. The document can therefore be locally stored while still referencing remote resources. Links generally require a user action to navigate, while images can load as part of rendering; those behaviors should not be treated as identical.

```markdown
![Illustrative diagram](https://example.com/diagram.png)
```

This sample makes the remote dependency explicit. For sensitive notes, consider whether an external image is necessary and whether its host is approved. Do not assume an image URL is harmless because it looks like a static file path. Also remember that a remote asset can disappear or change, which creates a reliability issue in addition to a privacy consideration.

Exported HTML can retain external dependencies. MDViewer's math styling references a CDN stylesheet and fonts, and linked images may remain linked. A downloadable HTML file is not necessarily a completely offline package. Open the export under the intended network conditions and use a checked PDF or separately managed assets when the reading environment requires predictable offline behavior.

## Build a backup routine before you need it

Export important documents as Markdown at meaningful milestones. Give the file a descriptive name and store it in a location with a backup policy you understand. For project documentation, a repository can provide history and review. For private notes, use your approved storage system. The right destination depends on the content, but an independent copy should exist outside one browser profile.

Test recovery with a non-sensitive sample. Download it, open it as a new document, and compare the source and preview. This confirms that you know the import path and that the exported file contains what you expect. A backup routine that has never been tested can fail at the moment it matters most.

Do not clear site data as an initial troubleshooting step. First export accessible documents and inspect whether the issue is limited to a renderer, a browser extension, or a particular document. Storage quotas and malformed content can require different remedies. If a document is valuable, preserve its source before experimenting with resets or changing browser profiles.

## Delete and recover with realistic expectations

MDViewer includes local document management and a temporary trash workflow. A recoverable deleted document is still stored locally during its retention period; it is not equivalent to permanent deletion. Use the documented clear-data action when you intend to remove the application's local records, and understand that exported files and shared copies are separate artifacts.

After permanent deletion, the application cannot restore a cloud copy that it never stored. Browser or device backups may have their own behavior, but MDViewer does not provide a server-side recovery account for ordinary local documents. This tradeoff is part of the local-first design: less routine document transmission, with more responsibility for keeping an independent backup.

If you use a shared computer, consider whether saving any notes in that browser profile is appropriate. Signing out of an unrelated website does not necessarily clear MDViewer's local storage. Use the browser's profile and site-data controls deliberately, and verify the result with a harmless sample rather than assuming the state changed because a window was closed.

## Choose the workflow that matches the document

For a public README draft, local editing plus a repository export may be a convenient workflow. For a confidential incident report, your organization's approved editor and storage policy may be more important than convenience. For a temporary conversion, avoid invoking optional remote services unless you intend to send the content and have authority to do so.

Write down the boundary in your own process: where the working copy lives, when it is exported, who receives it, and which optional features are allowed. That is more useful than relying on a single privacy slogan. Read the [security guide](/guides/markdown-security-xss-html-sanitization) for rendering boundaries and the [export guide](/guides/export-markdown-to-pdf-and-html) for the behavior of distributed copies.
