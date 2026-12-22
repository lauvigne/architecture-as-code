# C4 in OpenCode Desktop

Open files from the usual project tree. Documents without a C4 view remain in the built-in Markdown viewer. A file containing a `c4` view displays its diagrams in its own tab. The plugin keeps SVGs in memory and does not modify any source files.

## Install the legacy plugin

From the repository root, run `node src/test/compat/c4/extensions/opencode/build.js --project`. This command assembles the plugin in `.opencode/plugins/c4-preview/` at the repository root. Rerun this command after modifying the engine or extension.

1. Open the repository in OpenCode Desktop with its local server and reload the extension. Close the old C4 tab if it was still pinned.
2. Open the [README for C4 compatibility](../../README.md). It should open in the built-in viewer.
3. Open [shared-model.md](../../examples/shared-model.md). The Banking services and Security sections must each contain a diagram.
4. Enable **Live Preview** and replace `LR` with `TB` in the first block. Verify that the view rotates. **Reading mode** hides the editor while keeping the draft preview. **Discard draft** reloads the file from disk.
5. Return to the compatibility README. Diagram-specific commands must disappear.

For another repository, run `node src/test/compat/c4/extensions/opencode/build.js` without option from the root, and then copy the generated `src/test/compat/c4/dist/c4-preview` folder to the `.opencode/plugins/` folder of that repository. To remove the extension, remove only the copy of the `c4-preview` folder and restart OpenCode.

## Behaviour

- The plugin checks every 300 ms which Markdown tab is visible in the session. It reads the document when it is opened and then monitors the changes on disk. Invalid JSON blocks remain visible as source with a diagnostic. C4 mentions inside fenced code examples do not activate the viewer.
- OpenCode 2.6.4 assigns viewers by file extension for the entire window. If multiple Markdown documents are visible at the same time, the built-in viewer takes precedence. The command **C4 · Toggle rendering in Markdown files** suspends or reactivates detection.
- **Source** displays the saved Markdown. **Live Preview** opens a draft in memory in the document tab. Switching tabs, disabling rendering, or closing the project discards the draft. An external file change during Live Preview triggers a warning.
- JSON paths are relative to the file declaring the reference and must remain in the project. Remote inclusions are denied. See [Engine Guide](../../README.md), [autonomous document](../../examples/standalone.md), and [External View](../../examples/shared-views.md).

## Verification

The plugin replaces the SVG labels with Inter vector outlines before transmitting them to the native reader. The embedded table covers Latin, French accents and some symbols. An absent character is represented by a question mark. The browser and CLI SVGs retain their text tags.

The glyph table is versioned with [the Inter Licence](Inter-LICENSE.txt).

From the repository root, run `npm run verify`. OpenCode tests load the assembled package into a JavaScript VM with simulated host services. The above scenario completes these tests in the native interface.

The initial target was OpenCode Desktop 2.6.4 with experimental GUI contract 1.22. See [GUI documentation](https://opencode.ai/docs/build/plugins/gui/) and [Local loading of plugins](https://opencode.ai/docs/build/plugins/).
