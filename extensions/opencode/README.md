# Architecture in OpenCode Desktop

The [project downloads](../../README.md#downloads) provide access to the Markdown preview ZIP. The package is named `architecture-markdown-preview-opencode-desktop-vX.Y.Z.zip`. The archive contains the `architecture-preview/` folder to install in OpenCode Desktop.

To build the extension locally, launch `npm run build` from the [repository root](../../README.md). The standalone `target/extensions/architecture-preview/` folder contains the manifest, engines, importer, fonts, and license notices. It targets the OpenCode Desktop 2.6.4 GUI 1.22 contract.

Copy the entire folder to `.opencode/plugins/` at the root of the project you want to browse. If `c4-preview` is already installed there, move it out of this directory keeping a copy. Both plugins register a viewer for the same file extension. Reload the project in OpenCode Desktop with its local server.

## Checking in the host

1. Open the [mixed document](../../docs/examples/mixed/architecture.md) in a single visible Markdown tab. Check for the presence of both diagrams.
2. Resize the window, zoom in on the first diagram, and select CIS. The explorer must display CRM System as an incoming connection and two outgoing connections, including Create Contract out of view.
3. Open Business Cooperation View, go to full screen, then exit. Return with Layered View. Compare zoom, offset, and selection. The bank chart should be unchanged.
4. Enable Live Preview, edit a block and then select **Discard draft**. Check that the file on disk remains intact.
5. Open a note without a diagram. It should open in the built-in viewer. The built-in viewer also takes precedence when multiple Markdown tabs are visible.

Inclusions must remain in the project. A change to a watched file triggers a new render. Drafts remain in memory and are dropped by changing tabs. The **Architecture · Toggle rendering in Markdown files** command suspends the contribution.

The [VM tests](../../src/test/opencode.test.js) simulate viewer services, surfaces, and the full-screen dialog. The steps above check behavior in the host application.
