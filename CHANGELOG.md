# Versions Log

## Unreleased

## 0.4.0

### Added

- The standalone `architecture-archimate` skill now discovers C4 models and includes guidance for creating, validating, and rendering C4 system context views.
- The skill includes a workflow for resolving Git conflicts in C4 and ArchiMate models while preserving stable identifiers and saved layouts.
- Maintainers can run `npm run eval:skill` to check model edits and Git merges across agents. The routing suite checks that Codex, Claude Code, and OpenCode select the skill and read the appropriate guide for C4 and ArchiMate tasks.
- The English and French READMEs include a complete C4 context example and link to the contribution and release guides.

### Fixed

- ArchiMate validation detects duplicate identifiers, native imports avoid collisions with existing identifiers, and ArchiMate Exchange exports use unique identifiers while preserving references.
- Markdown readers match saved code fence delimiters literally when checking for a closing fence.

### Security

- The OpenCode test suite uses a local SDK type fixture, removing the vulnerable transitive dependency chain.
- The release workflow separates package builds from publication, checks that the tag matches the package version and points to a commit on `main`, and verifies build attestations and checksums before publishing the archives and `SHA256SUMS`.

## 0.3.0

- Added an Obsidian Desktop plugin that renders C4 and ArchiMate diagrams as SVGs in Reading view. The Obsidian ZIP became the eighth release package.
- Migrated project documentation, examples, and user-facing diagnostics to English, and organized the `docs/` bundle using Open Knowledge Format (OKF) v0.3.
- Added a workflow for recording feature requests, acceptance criteria, and architecture decisions.
- Added automated OKF validation and browser tests for the installed Markdown preview and PDF printing on macOS, Windows, and Ubuntu.

## 0.2.3

- The `preview` command opens a browser to view a project’s Markdown documents and their C4 and ArchiMate diagrams. The preview updates when the files change and allows you to print the views in PDF.
- The ArchiMate skill packages embed the preview command.
- The rendering and reading code of the diagrams has been simplified. The reference SVGs are identical.

## 0.2.2

- The names of the seven packages indicate the host and distinguish Markdown preview extensions from agent packages.
- Guides refer to the downloads of the common version on GitHub.

## 0.2.1

- Common release of VS Code, OpenCode Desktop, and IntelliJ extensions, and skill archives for Codex, Claude Code, IBM Bob, and OpenCode.
- MIT license for architecture-specific code as code and third-party notices included in packages.

- C4 diagnostics grouped, selected relationships in the web player and highlighted the selected path.
- ArchiMate schema aligned to models with inclusion and relationship labels.

## 0.2.0

- Common version for VS Code, OpenCode and IntelliJ extensions and the ArchiMate skill.
- Reusable ArchiMate skill that discovers patterns and views from the project context.
- Embedded guides and CLIs to validate a model, render a view in SVG, or export to Archi.
- Versioned distribution for Codex, Claude Code, OpenCode and IBM Bob.
