---
type: "Plan"
title: "Remediation plan"
description: "Decisions, priorities, and verification from the prototype remediation."
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/plan-remediation.md"
    title: "Repository Markdown before the OKF migration"
---

# Remediation plan

*Plan of December 22, 2026, completed by validated decisions. Analysis conducted on `f8edfd1` and local changes, committed since in `7e2e97a`.[^previous-doc]*

## Initial findings

At the time of the analysis, the foundation is healthy: `npm ci` and `npm run verify` pass in an isolated copy (58 tests, Node 22.24), and the relative links of the documentation are valid.

1. **The CLI recognizes C4 models loaded by inclusion.** Validation and rendering determine `$include` resolution scoring.
2. **Verification between two releases is in place.** The CI runs on each push to `main` and on each pull request.
3. **The initial release was limited to the skill archives.** The three extensions had to join the release to cover all the deliverables of the common version.
4. **C4 is treated worse than ArchiMate** in web reader, diagnostics, and schema.

## Criteria for prioritization

| Priority | Meaning |
| --- | --- |
| **P0** | False result, or risk on the next post. To be dealt with before the next tag. |
| **P1** | Advertised but absent or fragile behavior, or code delivered without testing. |
| **P2** | Documentation or contract out of step with the code. |
| **P3** | Hardening and comfort. |

Size: **S** = one file or almost one, **M** = several files with tests, **L** = lot to cut. Equal priority, the order of the lines is the order of execution proposed.

Proof: **R** = reproduced by execution, **L** = recorded by reading.

## Overview

The status reflects progress after decisions D1 to D5. The detailed findings under each task describe the situation prior to its implementation.

| Task | Priority | Size | Evidence | Depends on |
| --- | --- | --- | --- | --- |
| ~~[T01](#t01) Commit version centralization~~ | Done | S | R | — |
| ~~[T02](#t02) Check every push and pull request~~ | Done | S | R | — |
| ~~[T03](#t03) Validate models for a document without a view~~ | Done | S | R | — |
| ~~[T04](#t04) Recognize a C4 model with `$include`~~ | Done | S | R | — |
| ~~[T06](#t06) Select C4 relationships in the web reader~~ | Done | S | R | — |
| ~~[T07](#t07) Isolate invalid C4 views in the explorer~~ | Done | S | R | — |
| ~~[T08](#t08) Control C4 views declared from a Markdown~~ | Done | S | R | T03 |
| ~~[T09](#t09) Correct collision of automatic identifiers~~ | Done | S | R | — |
| ~~[T10](#t10) Align the JSON schema with the documented format~~ | Done | S | R | — |
| ~~[T11](#t11) Test VS Code Extension~~ | Done | M | L | T02 |
| ~~[T12](#t12) Test the skill distribution~~ | Done | M | L | T02 |
| ~~[T13](#t13) Prepare for release 0.2.1~~ | Done | M | R | D2 |
| ~~[T05](#t05) Add Project License~~ | Done | S | L | D1 |
| ~~[T14](#t14) Documenting Open Exchange Export Losses~~ | Done | S | R | D3 |
| ~~[T15](#t15) Add VS Code and Skill to Reference Documents~~ | Done | S | L | — |
| ~~[T16](#t16) Produce Real C4 Diagnostics~~ | Done | M | R | T04, T08 |
| ~~[T17](#t17) Document gaps between C4 and ArchiMate selectors~~ | Done | S | L | D4 |
| ~~[T18](#t18) Correct the state described in the IntelliJ README~~ | Done | S | L | — |
| ~~[T19](#t19) Date and update the provenance~~ | Done | S | R | — |
| ~~[T20](#t20) Update `AGENTS.md`~~ | Done | S | L | D5 |
| ~~[T21](#t21) Adapt the Markdown guide embedded in the skill~~ | Done | S | L | — |
| ~~[T22](#t22) Correct the command to build extensions~~ | Done | S | L | — |
| ~~[T23](#t23) Declare Supported Version of Node~~ | Done | S | R | T02 |
| [T24](#t24) Reduce npm alerts | Audit done | S | R | — |
| ~~[T25](#t25) Fail a missed version injection~~ | Done | S | L | — |
| ~~[T26](#t26) Improving the LTB’s Assistance~~ | Done | S | R | — |
| ~~[T27](#t27) Highlight the selected relationship~~ | Done | S | R | T06 |
| [T28](#t28) Make the IntelliJ Adapter Reliable | Partial | M | L | — |
| [T29](#t29) Conduct testing in host applications | P3 | M | L | T28 |
| ~~[T30](#t30) Pin GitHub shares~~ | Done | S | L | T02 |
| ~~[T31](#t31) Clean up leftovers~~ | Done | S | L | — |

## Audit report — 22 December 2026

- `npm ci`, `npm run verify` (73 tests) and `npm run package` succeed in clean copies under Node.js 22.22.0 and 26.14.0.
- T05 and T13. The complete procedure assembles seven packages with the `0.2.0` version at its first verification. The MIT license and the records are present in each. The structure of the IntelliJ ZIP is validated with Java 21 and Gradle 9.8.2. The effective publication of the `0.2.1` has been verified on GitHub.
- T06 and T27. A click on the path opens the relationship explorer and highlights the link in C4 and ArchiMate in Chrome.
- T11 and T12. The tests execute the VS Code packet with a simulated host, the CLI extracted from each of the four archives, and the reruns to a local Git repository.
- T24. The audit has 16 alerts (15 moderate, 1 high) in the OpenCode SDK development tree. `npm audit fix` and the test of SDK 2.6.7 in a single copy do not reduce the total. The upgrade reported for `tar` is out of the major ranges expected by its dependents. The alerts remain tracked with the SDK update.
- T28. Block gap diagnostics have been verified in Chrome with a simulated JCEF bridge, including preview recovery. Moving readings out of the interface wire and native T29 testing remains to be done.

## Validated decisions

| Decision | Question | Validated choice |
| --- | --- | --- |
| **D1** | Under which license publish the code specific to the project? | Publish code specific to `architecture-as-code` under MIT license and retain third party licenses and notices. |
| **D2** | What does each release publish under the common version? | As of 0.2.1, join the VS Code, OpenCode Desktop and IntelliJ extensions as well as the four skill archives for Codex, Claude Code, IBM Bob and OpenCode. Update the `skill-distribution` branch. The IntelliJ extension is ready to be published as of 0.2.1. |
| **D3** | What should the Open Exchange export keep? | Maintain current behavior and document all observed losses. The capabilities of Archi and those of the Open Exchange format differ. |
| **D4** | Should the C4 and ArchiMate selectors be unified? | Keep current behaviors and document gaps in a comparative table. |
| **D5** | Has the prototype recovery phase been completed? | Close the recovery and replace the rebuild instruction with maintenance rules in `AGENTS.md`. |

## P0 — Before the next tag

### T01

**Commit version centralization** — done on December 22, 2026 (`7e2e97a`)

- **Result.** `package.json` is the only version source. The version at the time of centralization is `0.2.0` for extensions and skill.
- **Additional control.**`gradle -p extensions/intellij buildPlugin verifyPluginStructure` succeeds and produces `architecture-intellij-0.2.0.zip`.

### T02

**Check each push and pull request** — done (`df7d50d`)

- The workflow runs `npm ci`, `npm run verify`, and `npm run package` with read-only permissions on every push to `main` and every pull request. [CI workflow](../../.github/workflows/ci.yml)
- All three commands were successful on a push to `main`. [Execution on hand](https://github.com/lauvigne/architecture-as-code/actions/runs/51066593460)
- A deliberately broken test failed `npm run verify` on the test PR, which was then closed without fusion. [Execution on PR](https://github.com/lauvigne/architecture-as-code/actions/runs/51067243282) · [PR Test](https://github.com/lauvigne/architecture-as-code/pull/1)

### T03

**Validate models of a document without a view** — done (`412e88d`)

- `validate` controls the models declared in the `*-model` header and blocks, including in a document without a view. The reader continues to load them on demand.
- Two tests check the diagnostic and exit code `1` for an unknown ArchiMate type and a missing C4 model file. [Passing CI run on main](https://github.com/lauvigne/architecture-as-code/actions/runs/51070296510)

### T04

**Recognize a C4 model with `$include`** — made (`972a89a`)

- `validate` and `render` detect the notation after resolution of the inclusion. The native inclusions `.archimate` and `.xml` have also been verified.
- The regression test covers the validation and SVG rendering of an included C4 model. The ArchiMate `vues.json` scenario in the guide also passes. [Successful CI on Hand](https://github.com/lauvigne/architecture-as-code/actions/runs/51072310472)

## P1 — Behaviours and safety nets

### T06

**Select C4 relationships in web reader**

- **View.** `web.js` identifies a relationship by `data-edge`. The SVG C4 only emits `data-from`, `data-to` and `data-relations`. A click on a C4 relationship does not select it on the web, in VS Code and in IntelliJ, while `session.hit()`, used by OpenCode, finds it.
- **Action.** `web.js` adapter to use `data-relations`. This option leaves the twelve reference SVGs intact, unlike adding `data-edge` to the engine.
- **Done when.** A click on a C4 relationship opens its explorer, with a DOM test.

### T07

**Isolate invalid C4 views in Explorer**

- **Finding.** A single invalid declared C4 view causes any concept selection to fail with “Unknown selector”. ArchiMate’s `viewsFor` already skips invalid views.
- **Action.** Apply the same tolerance in `session.js`.
- **Does when.** A test selects a concept in a model that contains an invalid view.

### T08

**Control declared C4 views from a Markdown**

- **View.** For a Markdown, the CLI controls the full ArchiMate model, but only the C4 views displayed. A broken view in `views` passes undiagnosed, while it is detected if one validates the JSON directly.
- **Action.** Share the same C4 control function between the two paths.
- **Done when.** The same model gives the same verdict through the two entries.

### T09

**Correct collision of automatic identifiers**

- **View.** A view named `view-2` followed by a view without `id` causes “Duplicate view: view-2”.
- **Action.** Look for the next free ID, first reserving the explicit IDs.
- **Does when.** The case compiles, and a real explicit duplicate remains denied.

### T10

**Align the JSON schema with the documented format**

- **Find.** The schema requires `elements`, which rejects the `vues.json` example in the Markdown guide. It does not describe any documented `$include` or `labels`.
- **Action.** In `src/build/schema.js`, require `elements`**or**`$include`, add both fields, and then launch `npm run schema`.
- **Does when.** A valid test against the schema the JSON ArchiMate examples of the repository and guide.

### T11

**Test the VS Code extension**

- **View.** `extension.js` supports cache, file monitoring, and folder access control. No tests load it, unlike OpenCode.
- **Action.** Simulate the `vscode` API and cover block rendering, compilation error, unsaved document, and denial of a path or symbolic link out of the folder.
- **Done when.** These scenarios run in `npm test`.

### T12

**Test the skill distribution**

- **Check.** `package-skill.js` and `publish-skill.sh` are not covered by any test. The second grows on a remote branch.
- **Action.** Control the content and version of the four archives, execute the CLI from the assembled skill, and replay the publication on a temporary Git repository: first publication, identical relaunch, previous version, different content.
- **Does when.** Scenarios run in CI without access to the remote repository.

### T13

**Prepare release 0.2.1** — done on December 22, 2026

- The [release v0.2.1](https://github.com/lauvigne/architecture-as-code/releases/tag/v0.2.1) contains the seven expected packages. The three extensions are `architecture-preview-0.2.1.vsix` for VS Code, `architecture-preview-opencode-0.2.1.zip` for OpenCode Desktop and `architecture-intellij-0.2.1.zip` for IntelliJ. The four archives of the skill target Codex, Claude Code, IBM Bob and OpenCode.
- [workflow has been successful](https://github.com/lauvigne/architecture-as-code/actions/runs/51084016136). The [`skill-distribution`](https://github.com/lauvigne/architecture-as-code/tree/skill-distribution) branch has been updated to the `ca6311b` commit. All four channels distribute the `0.2.1` version.

## P2 — Documentation and contracts

### T05

**Add project license**

- **View.** No `LICENSE` file at the root or `license` field in `package.json`. Third-party component records are present, but project-specific code rights are not specified, while the skill is intended to be distributed. The VSIX is built with `--skip-license`.
- **Action.** Before opening the repository, add the MIT license in `LICENSE`, fill in manifests, and attach the license to packages.
- **Done when.** Each archive contains the project license and third-party records.

### T14

**Document loss from the Open Exchange export**

- **Find.** Model documentation, views, labels, and folder tree are missing from the export. The Archisurance export illustrates the loss of views declared in the source. An unnamed item is exported without a `name` tag.
- **Action.** Identify and document the losses of the current export in the ArchiMate specification. Explain the deviations to be taken into account during a round trip between Archi and Open Exchange. Keep the behavior of the exporter.
- **Does when.** The specification indicates what the XML keeps and lists all losses found with the current export.

### T15

**Add VS Code and Skill to reference documents**

- **View.** `guides/index.md`, `architecture.md`, and `capacites-produit.md` do not mention VS Code. The capability map does not cite either the skill or the Open Exchange export in `commandes`, and presents IntelliJ as the third host.
- **Action.** Complete these three documents and the file access rule for each host.
- **Does when.** The four hosts, the CLI and the skill appear wherever the list is given.

### T16

**Produce real C4 diagnostics**

- **Check.** The C4 validation stops at the first error and assigns it to the file. An unknown type produces no warning. ArchiMate returns the complete list with the identifier of each object.
- **Action.** Add `C4.validate(model, specification)` to the same format as `ArchiMate.validate`, with a warning for types missing from the specification.
- **Done when.** A model with three defects returns three identified diagnoses.

### T17

**Document gaps between C4 and ArchiMate selectors**

- **Find.** `*` refers to the roots in C4 and all elements in ArchiMate. The default routing is `spline` in C4 and `ortho` in ArchiMate. Each specification describes its behavior without reporting the other.
- **Action.** Keep current selector semantics. Add a comparison table in `specifications/index.md`. Give `c4.md` the same header as `archimate.md`.
- **Does when.** The differences in selectors and defaults are read in the same place.

### T18

**Correct the state described in the README IntelliJ**

- **Find.** The README indicates that errors are visible in the embedded browser console. `intellij-adapter.js` also displays a message under the first block.
- **Action.** Describe the current display of errors and update the experimental or prototype status mentions in the extension README and root README.
- **Done when.** READMEs describe the ready-to-distribute IntelliJ extension and indicate where its errors are displayed.

### T19

**Date and update source**

- **Find.** `provenance.md` announces 53 tests, 23 vulnerabilities and one IntelliJ 2025.3 test. There are now 58 tests and 16 vulnerabilities, and the target is 2025.2. These figures are historical, but nothing dates them.
- **Action.** Date the section and indicate it as a fixed observation. Move the remaining tests to T29.
- **Done when.** No number can be taken for the current state.

### T20

**Update `AGENTS.md`**

- **Check.** The first instruction still requires to gradually rebuild the project from the prototype. The control commands are not included.
- **Action.** Replace the rebuild instruction with the maintenance rules. Specify when to run `npm run verify`, `npm run sync:c4`, `npm run schema`, and `npm run examples`, and remember that the version is set in the root `package.json`. Keep the link to the source as well as the license and record instructions.
- **Done when.** An agent can contribute without checking the history.

### T21

**Adapt the Markdown guide embedded in the skill**

- **Find.** The “Integrate web reader” section asks to copy `target/dist/` and `viewer.css`. The skill does not contain either.
- **Action.** Move this section to a separate, non-onboard guide.
- **Does when.** The on-board guide only cites files present in the skill.

### T22

**Correct the command to build extensions**

- **Find.** The README VS Code and OpenCode require `npm run package`, which is now used to distribute the skill. `npm run build` is enough to assemble the extensions.
- **Action.** Replace the command in both guides.
- **Done when.** Both procedures work from a new clone with `npm run build`.

## P3 — Hardening and comfort

### T23

**Declare Node version supported.** The CI uses Node 26, the README too, and `package.json` does not declare anything. `verify` goes under Node 22.24. Add `engines` and test the minimum version in CI. **Done when** the announced version is the one being tested.

### T24

**Reduce npm alerts.** `npm audit` reports 16 vulnerabilities (15 moderate, 1 high), all in the `@opencode/plugin` tree, which is used for testing. None affect libraries embedded in distributions. Apply compatible patches and log the rest. **Done when** each remaining alert is justified.

### T25

**Fail a missed version injection.** `build.js` replaces `@version@` with a `replace` that does not signal if the pattern changes. The skill is then checked, the OpenCode manifest is not. **Does when** the build fails if a `@version@` remains.

### T26

**Improve CLI help.** Without argument or with `--help`, the output begins with “error undefined Usage.” **Does when `--help` displays help with code 0 and a usage error no longer displays `undefined`.

### T27

**Highlight the selected relationship.**`session.markup()` only surrounds the nodes. A selected relationship opens the unmarked explorer on the drawing. **Does when** its path is highlighted in both notations.

### T28

**Reliable to IntelliJ adapter. **If the number of blocks displayed differs from the number of views compiled, `refresh` drops without a message. File readings go through `invokeLater`, so through the interface thread, every two seconds. **Does when** the gap is reported and the readings are done outside of this thread.

### T29

**Lead testing in host applications.** Provenance leaves open testing in OpenCode Desktop and in the IntelliJ preview. **Done when** results are logged with the date and version of the application.

### T30

**Pin GitHub actions.** The release workflow has `contents: write` and `checkout@v4` and `setup-node@v4` reference per mobile tag. **Does when** actions are set per commit footprint.

### T31

**Clean up residuals.** `.gitignore` still excludes `docs/migration/`, file whose references have been removed. The Gradle group is `org.example.architecture`. **Does when** these values are removed or chosen voluntarily.

## Proposed Lots

1. **Relax** — T02 to T04 completed before the next tag.
2. **C4 upgrade**: T06 to T09, then T16 and T27.
3. **Secure deliveries**: T11 to T13, T25 and T30.
4. **Align contracts and documentation**: T10, T14, T15, T17 to T22.
5. **Prepare the opening of the deposit**: T05.
6. **Finish**: remaining tasks.

## Points to challenger

- **T05 in P2** must be completed before the deposit is opened.
- **T11 and T12 in P1** could switch to P0 if a new version of the extensions is planned quickly.
- **T16** can be processed with T08 to group the remaining work on C4 validation.

## Remaining verifications

Native testing in OpenCode Desktop and IntelliJ remains followed by T29.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/plan-remediation.md`.
