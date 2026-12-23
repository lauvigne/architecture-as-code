---
type: "Specification"
title: "CLI Markdown Preview"
description: "Acceptance criteria for local navigation, interactive diagrams, and PDF printing."
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/specifications/preview.md"
    title: "Repository Markdown before the OKF migration"
---

# CLI Markdown Preview

## Objective

Browse a project's Markdown documents in a browser when the editor has no compatible extension. The preview shows the file tree and renders the selected document as HTML. Interactive diagrams use the [Architecture as Code web viewer](../guides/lecteur-web.md).[^previous-doc]

## Command

From the project root, launch `architecture-as-code preview`. The prerequisites are Node.js and a browser. The preview is read-only for the project files, which remain editable from the editor.

## Acceptance criteria

### Launch and distribution

- **CLI-01.** With Node.js and a browser already installed, the same CLI package launches the preview on macOS, Windows, and Linux, with no editor extensions or rendering tools installed separately.
- **CLI-02.** The command takes the launch folder as root, even without a Git repository or `git` executable. It chooses an available local port, always displays the URL in the terminal, and tries to open the browser. If the opening fails, the displayed URL allows access to the preview.
- **CLI-03.** The server is only accessible from the machine that launched it. It remains active after closing the tab and stops with `Ctrl+C`.

### File tree and initial document

- **NAV-01.** The tree displays `.md` and `.markdown` files regardless of case. It applies the `.gitignore` rules present at launch, excludes `.git`, and displays untracked Markdown drafts that are not ignored. A `.gitignore` change is taken into account at the next launch.
- **NAV-02.** At each level, folders appear before files and each group is sorted alphabetically. The parent folders of the selected document unfold automatically so that the selection is visible.
- **NAV-03.** At the initial opening, the preview selects the `README.md` visible at the root, then `index.md` if the first one is absent or ignored. If neither is visible, the tree appears and the panel waits for a selection.
- **NAV-04.** Markdown additions, renamings, moves, and deletions update the tree automatically. If the open document is renamed or moved and remains visible, it remains open at its new location. The selection and URL follow this move without adding an entry to the history. If the document is deleted, the panel indicates it and waits for a new selection.

### Links, sections and images

- **LIEN-01.** A relative link to a visible Markdown file opens that document in the same interface and selects it in the tree. A `guide.md#installation` link opens and selects `guide.md`, then scrolls to the section. A `#installation` link scrolls to the section in the current document. The relative link navigation is limited to Markdown documents.
- **LIEN-02.** The URL reflects the document and the targeted section. Reloading the page, **Back**, and **Forward** restore the corresponding document, section and selection.
- **LIEN-03.** A link to a missing or ignored Markdown file leaves the current document open and displays the reason. If a relative link or image targets a resource outside of the project, including via a symbolic link, the interface indicates that the resource is outside of the project.
- **LIEN-04.** Local image paths are resolved from the document folder. These images appear even if they are ignored by Git. Web links open in a new tab and leave the preview on the current document. A web-hosted image displays its alternate text and a link to open it in a new tab, without loading the image automatically.

### Rendering and refresh

- **REN-01.** The Markdown is rendered in HTML. Formatting tags like `<details>` and `<summary>` work. The scripts and iframes of the document are blocked. The preview does not modify any project files.
- **REN-02.** The preview reuses the Architecture as Code web viewer to render and interact with supported blocks as the extension does. The project configuration applies, with the extension defaults for missing settings. Personal editor preferences apply within the editor.
- **REN-03.** After installation, the Markdown and Architecture as Code diagrams work offline, including SVG generation. Mermaid and PlantUML are evaluated separately. Each is included if it is already supported by the selected engine and works offline with the CLI package, without a separate tool. Otherwise, its blocks are displayed as source code.
- **REN-04.** SVGs remain in memory when possible. If a component needs to write a file, the CLI uses a session-specific temporary directory and cleans it when it stops.
- **REN-05.** The CLI rerenders when it detects a save to the open Markdown file or a diagram dependency. The reading position and expanded folders are preserved. Refreshed interactive elements reset to their initial state.
- **REN-06.** On first open, text is visible while diagrams render and a progress indicator appears in place of each diagram. During a refresh, the SVG already displayed remains visible until the new rendering or error message. When several calculations overlap, only the result of the latest save can replace the SVG displayed. The results of older calculations are ignored.
- **REN-07.** If an Architecture as Code block fails, the error is displayed in its location and the rest of the document remains readable. The next save triggers another render.

## Verification

Verify launch and file monitoring with the package installed on macOS, Windows, and Linux. The [C4](../examples/c4/) and [ArchiMate](../examples/archimate/) examples compare rendering and interactions with those of the extension. Verify offline scenarios after installation with the network disconnected. For concurrent refresh, save twice in succession and check that the first result never replaces the one expected after the second.

## PDF Printing

PDF printing is the first output intended for the preview. A dedicated print view allows you to save the document as a PDF from the browser dialog box. The same format and orientation apply to the entire printed document.

- **PDF-01.** The print view displays the document and the full SVG of each selected view, regardless of zoom or screen movement. The tree and interactive controls are hidden.
- **PDF-02.** If a diagram and its caption fit in the remaining space, they remain in their place in the document. If they fit on an entire page but the remaining space is insufficient, they move together to the next page, at the same scale.
- **PDF-03.** The SVG is first adjusted proportionally to the printable width if necessary. If its height and that of its caption then fit on an entire page, the block follows the normal pagination. If the block remains too high, it is placed on a dedicated page and the SVG is reduced proportionally to fit in the available height after deducting the margins and space reserved for the caption. The diagram remains whole, with its caption on the same page.
- **PDF-04.** If the reduction makes the labels difficult to read, the print view signals it and proposes to re-print with a more suitable setting, for example A4 landscape for a wide diagram or A3 to have a larger printable area.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/specifications/preview.md`.
