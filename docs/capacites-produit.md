---
type: "Product Reference"
title: "Capability Map"
description: "Proposed capabilities, dependencies, and reference scenarios for project specifications."
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/capacites-produit.md"
    title: "Repository Markdown before the OKF migration"
---

# Capability Map

*Proposed scope for the specifications. Use the reference scenarios to verify inherited behavior and planned capabilities.[^previous-doc]*

In the [Product Vision](vision-produit.md), the model maintained alongside the code is the source of truth for concepts and relationships. The first phase brings existing models into the repository so teams can evolve and review them in specifications. The second phase combines project models across the information system.

## Step one — Keep models close to code

| ID | Capability and expected outcome | Dependencies | Reference case |
| --- | --- | --- | --- |
| `modeles` | Load and validate a C4 or ArchiMate declarative model versioned with the code. Provide access to identifiers, types of concepts and relationships, and diagnostics. | — | Two Archisurance “Unix Server” concepts with the same label keep separate identifiers. |
| `import-archi` | Open a native Archi XML or ZIP model with its views, geometry, and embedded resources. | `modeles` | The XML and ZIP versions of the reference set give access to the model and its views. |
| `reconciliation-referentiels` | Compare versions or reconcile an imported source with a project model in ArchiMate or C4. Track provenance, match items, and submit additions, changes, removals, and conflicts for project review. | `modeles`, `import-archi` for native sources | In each notation, track a renamed concept, find references affected by a removal, and submit an ambiguous match for review. |
| `rendu-vues` | Render a view as SVG. For ArchiMate, use a saved layout, recompute an existing view's layout, or compute a new view from selected concepts. | `modeles` | Compare the twelve C4 reference SVGs and check the fidelity of the 17 Archisurance views with their saved layouts. |
| `documents-markdown` | Resolve model and view declarations in a document, whether embedded or referenced. Prepare each block for its position in the text. | `modeles`, `import-archi` for native sources | Open a mixed document and resolve an inclusion relative to the file that declares it. |
| `lecture-interactive` | Read diagrams in context, inspect a concept, and navigate with a block-specific history. | `documents-markdown`, `rendu-vues` | Select CIS, follow its occurrence in another view, and return to the original view with its state restored. |
| `commandes` | Validate a document or model and export a view to SVG or an ArchiMate model to Open Exchange from the command line. | `documents-markdown`, `rendu-vues` | Validate a mixed document, inspect JSON diagnostics and check the exit code for an error and for a warning alone. |

The first scenario starts with an existing model, reconciles a change with the version in the repository, and shows its effects in the specification views.

## Step two — Use models across the information system

| ID | Capability and expected outcome | Dependencies | Reference case |
| --- | --- | --- | --- |
| `agregation-si` | Build a representation of the information system from the ArchiMate models of accessible repositories. Link common concepts using reviewed matches and preserve links to their source projects. | `modeles`, `reconciliation-referentiels` | From two repositories, find the applications of each project that depend on the same service and find the declarations at their source. |
| `bibliotheques-points-de-vue` | Reuse viewpoint definitions to produce views tailored to different needs, on project models or on the aggregate model. | `modeles`, `rendu-vues`, `agregation-si` for information system views | Apply the same viewpoint definition to two project models and then to the aggregate model and verify the concepts and relationships selected. |

## Proposed order for specifications

Start with `modeles` and the contract for accessing concepts, relationships, and diagnostics. Then detail `import-archi` and `reconciliation-referentiels` to cover model import and review of changes. The `rendu-vues` and `documents-markdown` contracts are then used to present the model in the specifications and feed `lecture-interactive` and `commandes`.

For the second step, `agregation-si` relies on the reconciliation rules established at the project level. Specify `bibliotheques-points-de-vue` against a project model and extend it to the aggregate model when available.

Shared layout and routing support `rendu-vues`. Web readers, OpenCode Desktop, VS Code, and IntelliJ provide interactive viewers. The CLI provides validation and exports. The ArchiMate skill distributes the CLI and guides to agents.

## Open scope questions

- Which identifiers and source information can be kept according to the sources, and who will resolve ambiguous matches in a project and between projects?

## Prototype references

The [Markdown Guide](guides/markdown.md) describes how the viewer loads documents. The scenarios taken from the prototype are included in the [engine tests](../src/test/architecture.test.js) and [OpenCode](../src/test/opencode.test.js). The detailed specifications will use these scenarios as acceptance criteria.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/capacites-produit.md`.
