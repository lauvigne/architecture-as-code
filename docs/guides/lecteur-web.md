---
type: "Guide"
title: "Integrate the web viewer"
description: "Embed interactive C4 and ArchiMate diagrams in an HTML page."
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/guides/lecteur-web.md"
    title: "Repository Markdown before the OKF migration"
---

# Integrate the web viewer

Run `npm run build` from the root of the repository. Copy the files from `target/dist/` next to the HTML page below and serve them over HTTP. The viewer loads `archimate-import.js` when it encounters the first native model.[^previous-doc]

```html
<link rel="stylesheet" href="viewer.css">
<main></main>
<script src="c4-renderer.js"></script>
<script src="archimate-renderer.js"></script>
<script src="architecture-markdown.js"></script>
<script>
ArchitectureMarkdown.watch(document.querySelector('main'), 'architecture.md', {
  onError(error) { if (error) console.error(error.message) }
}).then(stop => window.addEventListener('pagehide', stop, {once:true}))
</script>
```

`watch` checks for changes every three seconds. For a one-time rendering, call `mount(container, markdownText, {base: documentUrl})`. Use the `prose(parent, text)` option to pass prose to the host's Markdown renderer. The default renderer displays headings and paragraphs as plain text. An editor can also use `compile` and then `attach` to insert each diagram in place.

Select a concept to inspect it. Use **+**, **−**, or Ctrl with the mouse wheel to zoom, and drag to pan. The breadcrumb restores the previous position and selection.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/guides/lecteur-web.md`.
