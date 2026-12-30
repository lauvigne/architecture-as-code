---
type: Guide
title: Release Architecture as Code
description: Prepare a version, build the release archives, and publish them through GitHub Actions.
sources:
  - id: previous-readme
    resource: https://github.com/lauvigne/architecture-as-code/blob/36b7887/README.md#distribute-a-version
    title: Release instructions in the previous README
  - id: release-workflow
    resource: https://github.com/lauvigne/architecture-as-code/blob/36b7887/.github/workflows/release-skill.yml
    title: Release Architecture as Code workflow
  - id: publish-script
    resource: https://github.com/lauvigne/architecture-as-code/blob/36b7887/src/build/publish-release.sh
    title: Release publication script
  - id: release-controls
    resource: /plans/plan-release-security.md
    title: Release provenance and publishing controls
  - id: changelog
    resource: https://github.com/lauvigne/architecture-as-code/blob/main/CHANGELOG.md
    title: Project changelog
generated:
  by: "codex/gpt-6"
  at: "2026-12-30T18:22:13Z"
---

# Release Architecture as Code

This guide is for maintainers preparing a release. One version in the root [package.json](../../package.json) applies to the skill and all four visualization extensions. The build inserts it into the generated manifests and the skill's `metadata.version`. Gradle reads the same version for the IntelliJ plugin.[^previous-readme]

## Prepare the version

Review changes since the latest release tag and update `Unreleased` with features, fixes, and security updates. If the version is undecided, propose a number and keep the entries under `Unreleased`. Once the version is set, move the entries under that version number and leave a new empty `Unreleased` section at the top.[^changelog]

1. From the repository root, run `npm version <version> --no-git-tag-version` with the intended version in place of `<version>`. This updates `package.json` and `package-lock.json`.[^previous-readme]
2. Open a pull request with the changelog and version changes and merge it into `main` after verification. Pull requests that change release inputs and manual workflow runs exercise the package build and preview tests.[^previous-readme][^release-workflow]

## Build the archives locally

From the repository root after installing dependencies, run the command that matches the packages you want to inspect. Substitute the tag for the version in the root manifest for `vX.Y.Z`.[^previous-readme]

| Packages | Command | Output |
| --- | --- | --- |
| Skill only | `npm run package -- vX.Y.Z` | Four ZIP archives for Codex, Claude Code, OpenCode, and IBM Bob, plus the files for the distribution branch. |
| Full release | `npm run package:release -- vX.Y.Z` | The skill packages plus the VS Code VSIX and the IntelliJ IDEA, OpenCode Desktop, and Obsidian ZIP archives. This build requires Java 21, Gradle, and `zip`. |

Both commands write to `target/releases/vX.Y.Z/`.[^previous-readme]

## Publish through GitHub Actions

Tagging and publishing require explicit authorization. Have the repository administrator create and push the matching `vX.Y.Z` tag on the release commit. The workflow checks that the tag matches `package.json` and that the tagged commit is an ancestor of `main`.[^previous-readme][^release-workflow]

The [release workflow](../../.github/workflows/release-skill.yml) tests the installed preview on macOS, Windows, and Ubuntu, builds and inspects the eight archives, and attests the build artifacts. The publication job verifies the attestations and checksums, publishes the archives with `SHA256SUMS`, and updates the `skill-distribution` branch.[^release-workflow][^publish-script]

If publication fails, rerun the failed job in the original tag run so it can reuse the attested build. The publication script checks any existing assets against that build and can resume an incomplete draft.[^release-controls][^publish-script]

## Skill distribution

The `skill-distribution` branch serves the released Codex and Claude Code marketplaces, the OpenCode HTTP catalog, and the IBM Bob skill folder. The OpenCode ZIP also contains the catalog for HTTP hosting. See the [README installation instructions](../../README.md#use-the-archimate-skill) for the corresponding setup in each agent.[^previous-readme]

[^previous-readme]: [Previous README release instructions](https://github.com/lauvigne/architecture-as-code/blob/36b7887/README.md#distribute-a-version).
[^release-workflow]: [Release Architecture as Code workflow](../../.github/workflows/release-skill.yml).
[^publish-script]: [Release publication script](../../src/build/publish-release.sh).
[^release-controls]: [Release provenance and publishing controls](../plans/plan-release-security.md).
[^changelog]: [Project changelog](../../CHANGELOG.md). The maintainer requested that release preparation include the changelog.
