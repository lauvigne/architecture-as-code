---
type: Architecture
title: Architecture as Code
description: How models flow between the SVG renderers and Markdown viewers.
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/architecture.md"
    title: "Repository Markdown before the OKF migration"
---

# From model to diagram

The [Markdown compiler](../src/main/markdown/index.js) resolves the paths relative to the file that declares them. During compilation, blocks share a read cache and one model per notation. File access depends on the host.[^previous-doc]

| Reader | Access |
| --- | --- |
| Browser | Requests from the same origin. |
| OpenCode Desktop | Open project files. |
| VS Code | Local files in a trusted workspace. Resolved paths must stay within the workspace folder that contains the document. |
| IntelliJ | Open documents in memory and files belonging to the content roots of the project modules. |
| CLI | Files accessible to the local process. The ArchiMate skill distributes the CLI with engines and guides. |

The [C4 Engine](../src/main/c4/index.js) projects relationships onto the visible abstraction levels. The [ArchiMate Engine](../src/main/archimate/index.js) distinguishes between the semantic concept, its occurrence, and its graphical connection. A concept can appear multiple times. Relationships can designate another relationship. Secondary connections are attached to the middle of the path of the intended connection.

For a computed view, the [shared layout engine](../src/main/core/layout.js) processes groups from the inside out. It temporarily reverses arcs that close cycles, ranks vertices by longest path, applies sixteen alternating barycentric sweeps, and assigns coordinates by weighted isotonic regression. Routing penalizes bends and crossings and avoids nodes and headers. Each notation provides the dimensions of its figures.

For a native view, the engine adds the relative positions of the parents and reconstructs the paths from the waypoints. SVG typography, line wrapping and automatic path recalculation may differ from Archi. The engine retains the geometry of the saved occurrences. Selection effects are added by the [viewer session](../src/main/viewer/session.js).

## Origin and maintenance

The figures, catalog, rules, label expressions, captions, and XML reader are from the `archi-online` local repository, `6205a6a52b42cec4c990c8c992a25c0c0aa243fe` revision. The Archisurance example is from its `public/examples` directory. See [license and notices](../src/main/resources/archimate/LICENSE.txt). The generation translates the figures into calls to a local SVG constructor. It retains the rules of the repository without a runtime dependency on React.

The build uses versioned ArchiMate resources.

The [Import Module](../src/main/importers/index.js) detects XML and ZIP by their content and expects `model.xml` at the root of an archive. It accepts raster images under `images/`, converts the first TIFF page to PNG, rejects DTDs, and limits the size of archives. The SAX reader builds a tree without circular references. It does not read the Open Exchange format. Importer licenses are grouped in `target/dist/NOTICES.txt`.

The web reader inserts the SVG into the document. OpenCode transforms the labels into Inter outlines and converts the coordinates of the pointer by taking into account the margins around the SVG. Character coverage depends on the bundled glyphs. The native version of the reader uses a surface per diagram.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/architecture.md`.
