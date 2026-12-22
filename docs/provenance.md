---
type: "Reference"
title: "Provenance"
description: "The origins of the imported prototype and assets, with their initial verification results."
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/provenance.md"
    title: "Repository Markdown before the OKF migration"
---

# Provenance

The project started from a local copy of the prototype, then untracked at `docs/wip/tools/architecture-as-code/` in the `sdlc-agentic` repository, and from historical LikeC4 resources. The digests identify the files examined during the import.[^previous-doc]

| File set | Files | SHA-256 digest |
| --- | ---: | --- |
| Prototype sources and tests | 62 | `f6b820759684905e864461b323774e7c4af77bd77c8db306f6032644ca9be726` |
| OpenCode Extension | 8 | `c54edf776e1379acf4174de4c3d05a711836371d0ff51d86b3f4f045ff03f5bd` |
| IntelliJ Extension | 7 | `00d3af4311470714e2ec50e83baa576f1b199d8f403a9f5ac0d98962b1e05b82` |
| Historical C4 references | 41 | `3a999c7850348cc31e8475b27fc7c2e45e7722d31ea77aeefc8737a1ba8e8375` |

The final SHA-256 hashes the concatenation of each UTF-8 relative path, a null byte, and the binary digest of the file contents.

## Initial verification of the import — December 21, 2026

The results, versions, and alerts in this section describe the initial verification with Node 26.14.0. Additional testing in host applications is tracked in [remediation plan](plan-remediation.md#t29).

- In an isolated local clone, `npm ci` and `npm run verify` pass with 53 tests. The twelve C4 SVGs, scenarios on the 17 Archisurance views, and ArchiMate schema and SVG controls are covered. C4 synchronization produces the same compatibility distribution in the clone.
- The CLI validates the mixed document without diagnostics and exports the C4 block to SVG. In Chrome, the HTTP gallery loads both diagrams. Selecting CIS, switching to “Business Cooperation View” and returning restores the previous view and zoom.
- The OpenCode package is assembled and its scenarios pass in a VM.
- The IntelliJ ZIP is built and `verifyPluginStructure` succeeds with Java 21 and Gradle 9.8.2. The descriptor uses the `architectureascode.markdown` identifier to comply with platform validation.
- The versions in the prototype's npm lockfile were retained. The installation reports 23 vulnerabilities in the dependency tree, 7 of which are classified as high.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/provenance.md`.
