---
type: Plan
title: C4 system context with the standalone skill
description: Create, validate, and render a C4 system context diagram with the standalone skill and document the workflow in both READMEs.
sources:
  - id: request
    resource: "User request in this conversation"
    title: Standalone C4 skill and bilingual README example
  - id: markdown-guide
    resource: /guides/markdown.md
    title: Write living documentation
  - id: c4-contract
    resource: /specifications/c4.md
    title: Models and views C4
generated:
  by: "codex/gpt-6"
  at: "2026-12-30T14:06:33Z"
---

# C4 system context with the standalone skill

## Status

Delivered in the source tree. Release publication is pending.

## Request

The bilingual READMEs describe C4 as a variant of the ArchiMate use case that needs a separate reference. Give model authors a concrete C4 context use case and teach the standalone skill enough to author it using its existing resources.[^request]

## Scope and acceptance criteria

- The existing skill discovers C4 sources and explains how to create a context view with the built-in C4 types and the bundled examples.[^request][^c4-contract]
- Both READMEs show the same scenario and a self-contained Markdown example with a C4 model and view.[^request][^markdown-guide]
- In a project separate from the source checkout, the distributable skill's CLI accepts both examples with no diagnostics and renders the requested context view to SVG.

## Decisions and constraints

Keep the existing skill identifier and distribution channels. Use the existing Markdown format, C4 types, bundled references, and CLI. The specifications do not require changes.

## Tasks and checkpoints

- [x] Extend the skill's C4 discovery and context modeling guidance.
- [x] Add parallel context examples and validation commands to the two READMEs.
- [x] Exercise the examples with the packaged skill and run repository and documentation verification.

## Verification results

Built and extracted the four skill ZIPs locally on macOS. In a separate temporary project, the CLI from each archive validated the exact Markdown examples from both READMEs with no diagnostics and rendered the `context` block to SVG. Changing a relationship target to an unknown ID returned exit code 1 with an error diagnostic. The bundled references in the descriptor resolved in all four archives. Repository verification passed with 81 tests, the reference SVGs, and the schema. The documentation bundle passed OKF validation with its expected landing-page warning.

[^request]: The request asks for a second use case in C4 and standalone C4 support without specification additions.
[^markdown-guide]: [Write living documentation](../guides/markdown.md).
[^c4-contract]: [Models and views C4](../specifications/c4.md).
