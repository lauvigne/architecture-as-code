---
type: Plan
title: Release provenance and publishing controls
description: Audit v0.3.0 and verify a release pipeline that protects version tags and attests the published archives.
sources:
  - id: request
    resource: "Maintainer request in the Codex conversation"
    title: Release hardening request
  - id: release
    resource: https://github.com/lauvigne/architecture-as-code/releases/tag/v0.3.0
    title: Architecture as Code v0.3.0
  - id: historical-run
    resource: https://github.com/lauvigne/architecture-as-code/actions/runs/51314047353
    title: Original v0.3.0 release workflow
  - id: attestation
    resource: https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations
    title: GitHub build provenance attestations
  - id: validation-run
    resource: https://github.com/lauvigne/architecture-as-code/actions/runs/51584061036
    title: Hardened release build validation
generated:
  by: "codex/gpt-6"
  at: "2026-12-24T12:17:57Z"
---

# Release provenance and publishing controls

## Status

Build and repository controls verified on [pull request #6](https://github.com/lauvigne/architecture-as-code/pull/6). Live attestation and publication run on the next release tag.

## Request

Establish what can be verified about v0.3.0, protect version tags, and prove that the hardened release pipeline builds all eight archives.[^request]

## Scope and acceptance criteria

- Verify the original downloads against GitHub's SHA-256 digests and compare their contents with a build from the tag. Record any provenance gaps.[^release][^historical-run]
- Limit creation of `v*` tags to the repository owner and prevent updates and deletions.
- Build with read-only repository permissions. Verify the archive set before transferring it to a separate signing job and a publication job restricted to version tags.[^attestation]
- Run the complete release build and preview tests on a pull request before merging the workflow. Preserve the existing release artifacts and distribution channels.

## Decisions and risks

Release publication uses the immutable workflow artifact from the current tag run. An existing release asset must match the candidate exactly. Recover a failed publication by retrying the failed job so it can reuse the original build artifact.

## Verification results

The annotated tag `v0.3.0` resolves to `2eea0c36`. GitHub lists the repository maintainer as the uploader of all eight assets, and the original workflow skipped its publication job after the macOS check was cancelled. No GitHub build attestation was found for the eight asset digests.[^release][^historical-run]

All eight downloads matched the SHA-256 digests in the GitHub release record. A clean rebuild from the tag passed IntelliJ plugin structure verification. The file names and bytes inside every downloaded archive matched the rebuilt contents. The IntelliJ ZIP also matched byte for byte as an archive. The other seven ZIP containers differed. This comparison checks the published contents against the source build and leaves the original build environment unverified.

All 114 files on the Git distribution branch also matched the rebuilt distribution. The new GitHub workflow built and inspected all eight archives. The downloaded workflow artifact matched its GitHub digest, all eight internal checksums matched, and the transport preserved the hidden marketplace manifests. Preview tests passed on GitHub Linux and Windows and on local macOS. The GitHub macOS runner was still queued at verification time.[^validation-run]

Both [tag rulesets](https://github.com/lauvigne/architecture-as-code/settings/rules) are active. The [release environment](https://github.com/lauvigne/architecture-as-code/settings/environments) accepts only version tags. GitHub requires full commit SHA pins for Actions and enforces immutability on future releases.

[^request]: Maintainer request in the Codex conversation.
[^release]: [Architecture as Code v0.3.0](https://github.com/lauvigne/architecture-as-code/releases/tag/v0.3.0).
[^historical-run]: [Original v0.3.0 release workflow](https://github.com/lauvigne/architecture-as-code/actions/runs/51314047353).
[^attestation]: [GitHub build provenance attestations](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations).
[^validation-run]: [Hardened release build validation](https://github.com/lauvigne/architecture-as-code/actions/runs/51584061036).
