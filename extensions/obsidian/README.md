# Architecture as Code for Obsidian

Render C4 and ArchiMate blocks as SVG images in Obsidian Desktop Reading view. The plugin works offline and uses the project's [Markdown syntax](../../docs/guides/markdown.md).

## Install from a release ZIP

1. Download `architecture-markdown-preview-obsidian-vX.Y.Z.zip` from a [GitHub release that includes the Obsidian plugin](https://github.com/lauvigne/architecture-as-code/releases).
2. Extract it into your vault's `.obsidian/plugins/` directory. The archive contains the `architecture-as-code` folder, so the resulting manifest path is `.obsidian/plugins/architecture-as-code/manifest.json`.
3. Reload Obsidian and enable **Architecture as Code** under **Settings → Community plugins**.

## Install from source

1. Run `npm ci` and `npm run build` from the repository root.
2. Copy the complete `target/extensions/obsidian/architecture-as-code` directory into your vault's `.obsidian/plugins/` directory.
3. Reload Obsidian and enable **Architecture as Code** under **Settings → Community plugins**.

Open a note containing `c4` or `archimate` blocks and switch to Reading view. To try both notations, copy the contents of [docs/examples](../../docs/examples/index.md) into a test vault, keeping the directory structure, and open `mixed/architecture.md`.

Model and include paths resolve relative to the file that declares them and must stay inside the vault. If a diagram cannot render, its block displays a diagnostic. Reopen the note after changing a model to render its current contents.
