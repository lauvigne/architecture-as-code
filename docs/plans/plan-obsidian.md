---
type: Plan
title: Obsidian Reading view plugin
description: Render existing C4 and ArchiMate diagrams from vault files in Obsidian Reading view.
sources:
  - id: request
    resource: "Maintainer request in the Codex conversation on 2026-12-23"
    title: Pilot the feature workflow with an Obsidian extension
  - id: markdown
    resource: /guides/markdown.md
    title: Write living documentation
  - id: mixed
    resource: /examples/mixed/architecture.md
    title: Architecture of two organizations
  - id: architecture
    resource: /architecture.md
    title: Architecture as Code
  - id: editor
    resource: https://docs.obsidian.md/plugins/editor/extensions
    title: Obsidian editor extensions
  - id: vault
    resource: https://docs.obsidian.md/plugins/vault
    title: Obsidian Vault API
  - id: build
    resource: https://docs.obsidian.md/plugins/build
    title: Build an Obsidian plugin
  - id: api
    resource: https://github.com/obsidianmd/obsidian-api/blob/master/obsidian.d.ts
    title: Obsidian TypeScript API definitions
  - id: release
    resource: "Repository release packaging script and GitHub Actions workflow"
    title: Obsidian release archive generation and validation
generated:
  by: "codex/gpt-6"
  at: "2026-12-23T09:09:03Z"
---

# Obsidian Reading view plugin

## Status

Implemented and verified from the locally generated release ZIP. This is the first feature planned with the [feature request and ADR workflow](../guides/feature-requests-and-adrs.md).[^request]

## Request

An Obsidian user who keeps architecture models alongside their notes should be able to open a note in Reading view and see its diagrams. The project already documents Markdown viewing through the browser, CLI, and several editor integrations. The proposed plugin brings that workflow to Obsidian using the [existing Markdown syntax](../guides/markdown.md).[^request][^architecture][^markdown]

## Scope and acceptance criteria

The first version supports manual installation on Obsidian Desktop and inline SVG images in Reading view. Follow-up candidates include Live Preview, mobile, interactive navigation, automatic refresh when a model changes, and Community Plugins submission. Obsidian documents Reading view processing and editor integration through separate mechanisms.[^editor][^build]

| ID | Acceptance criterion | Verification |
| --- | --- | --- |
| OBS-01 | A locally built plugin can be installed and enabled in a clean test vault. | Install the built files and open a note in Reading view. Record the Obsidian version. |
| OBS-02 | The existing mixed note renders both named views offline using its unmodified Markdown and models. Frontmatter paths and includes resolve relative to the file that declares them. | Copy the [mixed example](../examples/mixed/architecture.md) and its model files with their directory structure intact. Open it offline and compare the selected views with the repository preview.[^mixed][^markdown] |
| OBS-03 | A missing, invalid, or out-of-vault model or include shows a diagnostic for the affected diagram. The rest of the note and any valid diagram still render. | Exercise each failure with a valid second diagram in the same note. Cover nested path resolution with focused tests. |
| OBS-04 | Reopening an updated note's view after a model edit shows the current model. Other Markdown and unrelated code blocks remain usable. | Change a model label in the vault, navigate away and back to the note, and check the new label and surrounding Markdown. |
| OBS-05 | The GitHub release workflow includes a versioned Obsidian ZIP that a user can install without building the repository. | Run `npm run package:release`, check the workflow's asset validation, then follow the installation guide with the ZIP in a fresh vault and open the mixed note. |

## Implementation decisions and follow-up

- **Rendering entry point.** The plugin compiles the source note and uses the code block position and contents to select each result. Concurrent blocks share the pending compilation. This uses the existing compiler interface and document-level model context.[^architecture][^editor]
- **Vault file access.** Obsidian supplies files through its Vault API. JSON is read as text and native ArchiMate files are read as bytes. The plugin checks canonical file paths so a symbolic link cannot point a model read outside the vault.[^vault]
- **Compatibility and packaging.** The build emits a plugin with the repository version and distribution notices. The release script packages those files as `architecture-markdown-preview-obsidian-vX.Y.Z.zip` for GitHub Releases. The manifest's minimum Obsidian version is 1.5.7, when the Vault API added `getFileByPath`. The desktop check used Obsidian 1.16.2 on macOS.[^api][^build][^release]

## Tasks and checkpoints

- [x] **Render a C4 diagram in a test vault.** Build and load a minimal plugin, then render the C4 view from the mixed note in Reading view. Verify the frontmatter model path, view include, and renderer entry point before extending support.
- [x] **Render the mixed note.** With C4 working, render the native ArchiMate view alongside it. Verify the selected views and reopen the note after changing a model.
- [x] **Handle failed model reads and invalid input.** Once both views render, cover missing, invalid, and out-of-vault references. Verify that a failing block leaves the valid diagram and surrounding note usable.
- [x] **Checkpoint the installed plugin.** Follow the installation instructions in a clean vault, exercise OBS-01 through OBS-04, and run `npm run verify` for repository regressions.
- [x] **Checkpoint the release ZIP.** Produce it with the release script, check the asset list, and install it in a fresh vault as in OBS-05.

## Verification results

- **OBS-01.** Loaded the built plugin from a fresh macOS test vault and opened the example in Reading view.
- **OBS-02.** With the renderer offline, decoded the C4 Context and native ArchiMate Layered View images from the unchanged mixed note. Both SVGs matched the project compiler output for the same note.
- **OBS-03.** Rendered both diagrams alongside diagnostics for a missing include, a path outside the vault, and malformed JSON. Automated coverage also exercises nested includes, repeated code blocks, and links to external files.
- **OBS-04.** Changed a C4 model label, reopened the note, and verified the updated label. An unrelated code block remained visible.
- **OBS-05.** The full release build produced eight archives. The workflow's asset check accepted that set and rejected a current release missing the Obsidian ZIP. Extracted `architecture-markdown-preview-obsidian-v0.2.3.zip` into a fresh vault on macOS, enabled it in Obsidian 1.16.2, and opened the mixed note offline. Both diagrams matched the reference render.

See the [installation instructions](../../extensions/obsidian/README.md) to reproduce the desktop checks.

[^request]: Maintainer request to pilot the workflow with an Obsidian extension.
[^markdown]: [Write living documentation](../guides/markdown.md).
[^mixed]: [Architecture of two organizations](../examples/mixed/architecture.md).
[^architecture]: [Architecture as Code](../architecture.md).
[^editor]: [Obsidian editor extensions](https://docs.obsidian.md/plugins/editor/extensions).
[^vault]: [Obsidian Vault API](https://docs.obsidian.md/plugins/vault).
[^build]: [Build an Obsidian plugin](https://docs.obsidian.md/plugins/build).
[^api]: [Obsidian TypeScript API definitions](https://github.com/obsidianmd/obsidian-api/blob/master/obsidian.d.ts).
[^release]: [Release packaging script](../../src/build/package-release.sh) and [GitHub release workflow](../../.github/workflows/release-skill.yml).
