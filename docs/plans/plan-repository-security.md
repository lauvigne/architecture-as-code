---
type: Plan
title: Repository security checks
description: Require CI for merges and address known high-severity dependency findings.
sources:
  - id: request
    resource: "Maintainer request in the Codex conversation"
    title: Repository security implementation request
  - id: ruleset
    resource: https://github.com/lauvigne/architecture-as-code/rules/30306773
    title: Main branch ruleset
  - id: tar-advisory
    resource: https://github.com/advisories/GHSA-9239-v992-p74f
    title: node-tar resource exhaustion advisory
  - id: opencode-sdk
    resource: https://registry.npmjs.org/@opencode/plugin/-/plugin-2.6.4.tgz
    title: OpenCode SDK 2.6.4 package
  - id: markdown-alert
    resource: https://github.com/lauvigne/architecture-as-code/security/code-scanning/1
    title: CodeQL finding in the Markdown adapter
  - id: c4-markdown-alert
    resource: https://github.com/lauvigne/architecture-as-code/security/code-scanning/2
    title: CodeQL finding in the C4 compatibility adapter
generated:
  by: "codex/gpt-6"
  at: "2026-12-24T12:07:14Z"
---

# Repository security checks

## Status

Implemented and verified on [pull request #4](https://github.com/lauvigne/architecture-as-code/pull/4).

## Request

Require the existing CI jobs on `main`, enable Dependabot, CodeQL, and secret protection, and remediate the high-severity findings for the transitive `tar` dependency.[^request][^tar-advisory]

## Scope and acceptance criteria

- The three existing CI checks must pass before a pull request can merge into `main`.[^ruleset]
- GitHub must show Dependabot alerts and security updates, CodeQL default setup, Secret Scanning, and Push Protection as enabled.
- Pull requests that introduce high or critical dependency vulnerabilities must fail dependency review.
- A clean install must eliminate the vulnerable `tar` dependency chain. The lockfile audit must show zero high and critical findings and `npm run verify` must pass.

## Decisions and risks

Replace the test-only SDK installation with the exact declaration file from `@opencode/plugin` 2.6.4 and preserve its MIT license.[^opencode-sdk] This removes the vulnerable dependency chain while keeping the existing SDK interface assertions offline. The OpenCode extension resolves the SDK from its host. Refresh this fixture when changing the supported SDK contract. A scoped `tar` 8 override was discarded because `pacote` still expects the streaming interface from `tar` 7.

## Tasks and checkpoints

- [x] Enable the GitHub security features and require the existing CI jobs.
- [x] Regenerate and audit the lockfile, then verify the clean install and packages.
- [x] Run dependency review on a pull request and add it to the required checks.

## Verification results

The revised lockfile has no `tar` entries. The npm audit reported zero advisories. On Node 22.22.0 and 26.14.0, a clean script-free install was followed by 78 passing tests, matching example SVGs and schema, and a successful package build. The OKF bundle passed validation with the existing landing-page warning.

The [pull request CI](https://github.com/lauvigne/architecture-as-code/actions/runs/51548424850) passed on both Node versions, including documentation validation and dependency review. The ruleset requires all four jobs. The repository has one maintainer, so review approval is not mandatory. The initial [CodeQL scan](https://github.com/lauvigne/architecture-as-code/security/code-scanning) reported two high-severity findings in existing Markdown filtering code for separate triage.

## Markdown delimiter follow-up

The maintainer requested a fix for both CodeQL findings and confirmation that GitHub closes them after a passing CI run.[^request] Both findings flag the closing line of a saved C4 metadata block.[^markdown-alert][^c4-markdown-alert] Compare the delimiter literally in both adapters and allow only trailing spaces and tabs. Check the same behavior on LF and CRLF input, preserve reference renders, and confirm GitHub marks both findings as fixed after scanning `main`.

The local verification passed all 79 tests and preserved the reference SVGs and schema. The C4 compatibility renderer remained synchronized, the package build passed, and the OKF bundle passed validation with the existing landing-page warning.

[^request]: Maintainer request in the Codex conversation.
[^ruleset]: [Main branch ruleset](https://github.com/lauvigne/architecture-as-code/rules/30306773).
[^tar-advisory]: [node-tar resource exhaustion advisory](https://github.com/advisories/GHSA-9239-v992-p74f).
[^opencode-sdk]: [OpenCode SDK 2.6.4 package](https://registry.npmjs.org/@opencode/plugin/-/plugin-2.6.4.tgz).
[^markdown-alert]: [CodeQL finding in the Markdown adapter](https://github.com/lauvigne/architecture-as-code/security/code-scanning/1).
[^c4-markdown-alert]: [CodeQL finding in the C4 compatibility adapter](https://github.com/lauvigne/architecture-as-code/security/code-scanning/2).
