---
type: "Plan"
title: "CLI Markdown preview implementation plan"
description: "Implementation steps and verification for the installed Markdown preview."
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/plans/plan-review.md"
    title: "Repository Markdown before the OKF migration"
  - id: preview-implementation
    resource: "Architecture as Code source tree at 38b1122, CLI, preview, and build modules"
    title: "Installed preview implementation"
  - id: preview-tests
    resource: "Architecture as Code source tree at 38b1122, src/test/e2e/preview.spec.js and src/test/e2e/preview-fixture.js"
    title: "Installed preview Playwright suite"
  - id: platform-ci
    resource: https://github.com/lauvigne/architecture-as-code/actions/runs/51197033344
    title: "Cross-platform preview jobs for v0.2.3"
  - id: release-workflow
    resource: "Architecture as Code release workflow .github/workflows/release-skill.yml"
    title: "Release-only preview checks"
generated:
  by: "codex/gpt-6"
  at: "2026-12-23T00:14:10+00:00"
---

# Implementation plan for `architecture-as-code preview`

**Status: implemented.** The installed CLI provides a local Markdown preview with file navigation, interactive C4 and ArchiMate diagrams, file monitoring, and PDF printing. This plan records the delivered behavior and the remaining manual checks. The [Markdown preview specification](../specifications/preview.md) defines the acceptance criteria.[^previous-doc][^preview-implementation]

## Delivered steps

| Step | Criteria | Delivered behavior and automated coverage |
| --- | --- | --- |
| 1. Establish the launch path | `CLI-01` to `CLI-03` | The [CLI](../../src/main/cli/architecture-cli.js) starts a loopback server from the launch directory and prints an available URL. The installed-package scenario reopens the preview after tab closure and checks that shutdown releases the server. |
| 2. Display the tree and initial document | `NAV-01` to `NAV-03` | The file tree applies startup `.gitignore` rules, excludes `.git`, and sorts folders before documents. The suite covers nested ignore rules, case-insensitive extensions, and the three initial states: `README.md`, `index.md`, or no selection. |
| 3. Render Markdown and resolve its resources | `LIEN-01`, `LIEN-03`, `LIEN-04`, `REN-01` | Markdown renders locally with passive HTML. The suite checks blocked scripts and iframes, ignored local images, remote images without automatic requests, and diagnostics for missing, ignored, or out-of-project links. Node tests also check symbolic-link confinement. |
| 4. Link navigation to the URL | `NAV-02`, `LIEN-01` to `LIEN-03` | Document links and anchors update the URL and expand the selected document's parent folders. The suite checks section navigation, reload, browser Back and Forward, and the handling of relative PDF links. |
| 5. Integrate the diagram viewer | `REN-02`, `REN-04`, `REN-06`, `REN-07` | The [browser preview](../../src/main/preview/browser.js) displays prose while rendering diagrams in a worker and places a diagram or diagnostic at each block. Tests cover a mixed document, native view navigation, and a document that still renders valid blocks when another block fails. |
| 6. Update the live tree | `NAV-04`, `LIEN-02` | The suite adds, moves, renames, and deletes an active document, checking URL and selection updates and the prompt after deletion. |
| 7. Refresh diagrams on save | `REN-05` to `REN-07` | The suite checks a nested dependency save and atomic replacement, preserves reading position and expanded folders, and verifies that a stale render cannot replace a newer one. It also checks recovery after fixing an invalid block. |
| 8. Evaluate Mermaid and PlantUML | `REN-03`, `REN-04` | Both notations display as source code. The suite checks that fallback and verifies offline rendering of C4 and ArchiMate with the installed package. |
| 9. Verify the release package | `CLI-01` to `CLI-03`, `REN-03`, `REN-04` | The test fixture installs the npm archive into a temporary directory, verifies the CLI entry point, and also launches the preview from an extracted ArchiMate skill ZIP. |

Implementation and test references.[^preview-implementation][^preview-tests]

## PDF Printing

- **PDF-01.** The print view uses the full SVG of the selected diagram independently of interactive zoom. The PDF suite checks the original viewBox and diagram content.[^preview-tests]
- **PDF-02 and PDF-03.** Diagrams and captions are kept together. The suite checks diagrams that fit in place, diagrams moved to the next page, width reduction, and a dedicated page for an oversized diagram. It also verifies the proportions and the presence of all diagram labels.[^preview-tests]
- **PDF-04.** The print preview warns when reduced labels may fall below 8 points. The suite checks the warning and the dimensions of A4 portrait, A4 landscape, and A3 output.[^preview-implementation][^preview-tests]

## Verification results

- The local run passes `npm run verify` with 77 tests and `npm run test:preview` with eight end-to-end scenarios on macOS with Chrome. The [Playwright suite](../../src/test/e2e/preview.spec.js) covers the installed npm archive and an extracted skill ZIP.[^preview-tests]
- The [release workflow](../../.github/workflows/release-skill.yml) installs and tests the preview on macOS, Windows, and Linux before publishing the release artifacts. Pushes to `main` and pull requests run the [regular CI workflow](../../.github/workflows/ci.yml) with OKF validation and Node checks.[^release-workflow]
- For the v0.2.3 commit, the [Windows and Linux preview jobs](https://github.com/lauvigne/architecture-as-code/actions/runs/51197033344) passed, and the macOS job was cancelled. The macOS result above is from a local run.[^platform-ci]

## Remaining manual checks

- Confirm automatic browser opening and the displayed-URL fallback on the three target platforms. The Playwright fixture sets `BROWSER=none` and opens the printed URL itself.[^preview-tests]
- Compare rendering and interactions with the native editor extensions and assess PDF readability with representative diagrams. The automated checks cover the packaged browser preview and its 8-point warning.[^preview-tests]

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/plans/plan-review.md`.
[^preview-implementation]: Installed CLI entry point and the preview browser, server, print, and packaging modules.
[^preview-tests]: Playwright scenarios and the installed-package fixture.
[^platform-ci]: GitHub Actions run 51197033344 for commit `e6d8f48`.
[^release-workflow]: Release-tag workflow and the preview job required for publication.
