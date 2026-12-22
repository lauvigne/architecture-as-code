---
type: "Plan"
title: "CLI Markdown preview implementation plan"
description: "Implementation steps and verification for the installed Markdown preview."
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/plans/plan-review.md"
    title: "Repository Markdown before the OKF migration"
---

# Implementation plan for `architecture-as-code preview`

The [Markdown Preview Specification](../specifications/preview.md) defines the behaviors to be delivered. This plan starts from a preview launched by the installed command, and then adds navigation, interactive rendering and file monitoring. The criteria identifiers indicate what each step should check.[^previous-doc]

## Existing components

- [Current CLI](../../src/main/cli/architecture-cli.js) exposes `render`, `validate`, and `export-open-exchange`. Add `preview` before validating arguments specific to commands that take a file.
- The [Web Viewer](../../src/main/viewer/web.js) provides `compile` and `attach`. The existing viewer waits for compilation before replacing the content. The preview will use the viewer integration points to insert the diagrams into the already displayed Markdown and drive the refresh from the CLI.
- The [Build](../../src/build/build.js) already produces the reader, its stylesheet, the C4 and ArchiMate renderers, the native importer, and the notices in `target/dist`.

## Steps and verifications

### 1. Establish the launch path — `CLI-01`, `CLI-02`, `CLI-03`

- [ ] Record the `npm run verify` result before changes. Add the `architecture-as-code` installable entry point and the `preview` subcommand. Start a loopback server from the current folder, print the URL with an available port, and request that the browser be opened.
- [ ] Install a first local package, then run the command from a folder outside a Git repository. Check the listening address, displayed URL, auto-open, and manual access if the opening fails. Close the tab, reopen the URL, and then verify that `Ctrl+C` releases the port. Try this workflow early on all three target systems.

### 2. Display tree and home document — `NAV-01`, `NAV-02`, `NAV-03`

- [ ] Index Markdown files from the root by applying `.gitignore`s on startup, without calling `git`. View and sort the tree, manage selection and initial document priority.
- [ ] Use a test folder with nested `.gitignore`s, a `.git` folder, an untracked draft, `.MD` and `.markdown` files, and subfolders. Check the sorting and the three startup states (`README.md`, `index.md`, no selection). Edit a `.gitignore`, restart, and then check the updated index.

### 3. Render Markdown and resolve its resources — `LIEN-01`, `LIEN-03`, `LIEN-04`, `REN-01`

- [ ] Integrate a Markdown engine that can be used offline. Apply the rules of the allowed HTML. Resolve relative paths from the document and verify their containment in the root after resolving symbolic links. Apply the visibility rules to Markdown targets, allow ignored local images, and display remote images as alternative text and link.
- [ ] Open a document that contains formatting HTML, a script, an iframe, local and remote images, and valid, missing, or ignored relative links. Check for rendering, no automatic request for the remote image, and displayed messages. Use an image and a symbolic link pointing to an out-of-root test file to check for rejection. Verify that web links open in another tab and that the preview leaves the files intact.

### 4. Link navigation to URL — `NAV-02`, `LIEN-01`, `LIEN-02`, `LIEN-03`

- [ ] Link the selection, links to another document, and anchors to the browser address. Expand the parent folders to each restored selection and keep the current document if the target is invalid.
- [ ] Follow a link to a nested document, then a link to a section of that document and an internal anchor. Check for address, selection, scrolling, reloading and **Back** and **Forward**. Check that a relative link to a PDF does not leave the preview.

#### Checkpoint — Markdown navigation

- [ ] Run `npm run verify`. In the browser, launch the preview, open a nested document from the tree, follow a section link and go back.

### 5. Integrate the Architecture as Code viewer — `REN-02`, `REN-04`, `REN-06`, `REN-07`

- [ ] Identify shared settings and defaults in existing adapters, then apply the project configuration and reuse the viewer for C4 and ArchiMate blocks. Display prose and indicators before completion of calculations. Insert the diagram or its error at the corresponding block. Keep SVGs in memory and create the session temporary directory only if a component writes a file.
- [ ] Compare [project examples](../examples/) to the extension for rendering, zooming, moving, selecting, and browsing between views. Test an explicit setting and an absent setting. On a document containing a valid block and an erroneous block, verify that both results are displayed in their location and that the text remains readable. If a component uses the disk, verify that `Ctrl+C` deletes the session directory.

### 6. Update the live tree — `NAV-02`, `NAV-04`, `LIEN-02`

- [ ] Connect file system events to the index. Track an open document that is renamed or moved, update the URL and selection without adding an entry to the history, and show the deletion status when applicable.
- [ ] Add, rename, move, and delete a Markdown file while the preview is running. Check the move of the open document between two folders, its visible selection, the behavior of **Back** after the move, and the waiting panel after the delete. Check these operations on the three target systems.

### 7. Refresh the document and its diagrams on save — `REN-05`, `REN-06`, `REN-07`

- [ ] Track the active document and the dependencies resolved by its blocks, including nested inclusions. Trigger the refresh as soon as a save is detected. Associate the results with the version of the document that triggered them and apply only those of the current version. Keep the previous SVG during the calculation, and then reset the interactions to the replacement.
- [ ] Save the Markdown and a dependency in turn, including atomic file replacement. Check the reading position, expanded folders, and the diagram’s return to its initial state. Deliberately delay rendering after the first save so it finishes after the second and verify that its result is ignored. Introduce an error, fix the file, and then check for auto-recovery.

#### Checkpoint — rendering and monitoring

- [ ] Run `npm run verify`. Check from start to finish the refresh of a diagram after modifying an external model and maintaining navigation during recalculation.

### 8. Evaluate Mermaid and PlantUML separately — `REN-03`, `REN-04`

- [ ] Check for each notation if the selected engine already provides the rendering with the only resources in the package, without a separate connection or tool. Enable integrations that meet the criteria and keep the source code for the others. If a selected integration requires a file, reuse the session temporary directory.
- [ ] In a networkless installation, open a document containing a Mermaid block and a PlantUML block. Individually check the local generation or the fallback to source code. Record the result of both evaluations for delivery.

### 9. Verify the release package — `CLI-01` to `CLI-03`, `REN-03`, `REN-04`

- [ ] Build a single installable package with the resources needed for the preview, keeping the licenses and notices. Verify that the installed command and existing CLI subcommands are using the delivered files correctly.
- [ ] Install the same package in a clean environment on macOS, Windows, and Linux. After installation, cut the network and run the preview on the C4 and ArchiMate examples, including a native model. Check the interactive rendering, local images, Mermaid and PlantUML results, and clean shutdown of the server. Run `npm run verify` and check the 18 criteria and PDF printing.

## Technical points to be confirmed

| Item | Planned Audit |
| --- | --- |
| Package compatibility and browser opening | Testing from step 1 on all three systems, then validation of the final package in a clean environment. |
| Parity of rendering settings | Check for configuration sources and defaults in existing adapters in Step 5. Confirm any deviations before setting the CLI behavior. |
| Detection of atomic moves and saves | Verify events on all three systems in steps 6 and 7, including for an open document. |
| Support for Mermaid and PlantUML | Separately apply the offline test in step 8. The source code remains the intended behavior in case of failure. |

## PDF Printing

### Preparing the print view — `PDF-01`

- [ ] Present the document in a dedicated print view and use the full SVG of the selected view. Hide tree and preview commands.
- [ ] On the C4 and ArchiMate examples, change the view, zoom and move the diagram before printing. Check in the PDF that the selected view appears, in its entirety, without the viewer controls.

### Check page breaks — `PDF-02`, `PDF-03`

- [ ] Treat the diagram and its caption as a single block. Adjust the SVG to the printable width before paging. Reserve a dedicated page and reduce the SVG again if the block remains too high for an entire page.
- [ ] Print a document with a diagram that fits in the remaining space, then a document where only the bottom of the page is missing. Check that the diagram stays in place in the first case and moves with its caption to the next page at the same scale in the second.
- [ ] Print a diagram that is too wide and a diagram that is still too high after adjusting the width. Check that the former can share a page with the text and that the latter occupies a dedicated page. In both cases, check that the diagram retains its proportions and remains whole with its caption on the same page.

### Check readability and formats — `PDF-04`

- [ ] Define and verify a readability threshold for reduced labels. Verify that a diagram that falls below this threshold triggers the message in the print view.
- [ ] Restart printing the same document in A4 landscape and then in A3. Check the format and orientation of the PDF on all pages and redo the pagination and readability controls on the target browsers.

## Verification results

- `npm run verify` succeeds with 77 tests and confirms the reference SVGs and schema.
- `npm run test:preview` succeeds with eight end-to-end scenarios on macOS in Chrome. The [Playwright Suite](../../src/test/e2e/preview.spec.js) installs the package in a temporary directory. It checks initial document selection and `.gitignore` rules, navigation, moving and deleting the active document, offline rendering, dependency saves, and the precedence of the latest render. It also extracts the ZIP from the Codex skill, launches the CLI from the installed skill, and prints a view.
- The suite inspects A4 portrait, A4 landscape, and A3 PDFs. It checks page breaks, dedicated pages, preserved proportions, and labels and captions staying with their diagrams. The print view indicates a reduction under 8 points. The threshold retained remains adjustable after readability tests.
- The selected Markdown engine displays Mermaid and PlantUML as source code. The offline scenario verifies this behavior and loads the C4 and ArchiMate views from the package.
- The [CI Workflow](../../.github/workflows/ci.yml) runs the end-to-end suite on macOS, Windows and Linux. The Windows and Linux results and the automatic opening of the browser on these systems remain to be confirmed.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/plans/plan-review.md`.
