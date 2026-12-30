---
type: Plan
title: ArchiMate identifier uniqueness
description: Detect duplicate ArchiMate identifiers and avoid collisions when generating identifiers for import and export.
sources:
  - id: request
    resource: "User request in this conversation"
    title: ArchiMate identifier uniqueness request
generated:
  by: "codex/gpt-6"
  at: "2026-12-30T11:23:22Z"
---

# ArchiMate identifier uniqueness

## Status

Delivered in the source tree.

## Request

Model authors need to detect duplicate ArchiMate IDs while retaining the ability to use text IDs and transfer models through Open Exchange.[^request] See the [ArchiMate specification](../specifications/archimate.md).

## Scope and acceptance criteria

- JSON validation reports the duplicate ID and the two collections involved. A duplicate causes CLI validation and Open Exchange export to fail.
- Native import reports duplicate source IDs. Generated IDs for duplicates and missing IDs avoid all explicit IDs in the source, including IDs declared later. The first declaration keeps its ID during recovery.
- Open Exchange emits unique XML identifiers and keeps references connected when a source ID needs conversion. A converted ID cannot take an existing compatible model object ID.

## Decisions, risks, and open questions

Compare IDs as exact strings within one model. Keep the existing native import recovery behavior so diagrams remain available with diagnostics. Existing references to a duplicated native ID still use the original ID and require review in the source model.

## Tasks and checkpoints

- [x] Check declarative validation and native import with colliding IDs.
- [x] Check the exported identifier set and references using the CLI.
- [x] Run repository verification and validate the documentation bundle.

## Verification results

Repository verification passed with 81 tests, the reference SVGs, and the JSON schema. The CLI tests verified exit status 1 for duplicate IDs and checked the exported XML identifiers and relationship references. The native import regression test verified that generated IDs do not replace IDs declared later in the file. The CLI found zero diagnostics in the declarative and native reference models. OKF validation passed with the expected warning for the documentation landing page. The change ships through the existing CLI and importer distributions.

[^request]: The request asks to detect duplicates and preserve flexibility for identifiers.
