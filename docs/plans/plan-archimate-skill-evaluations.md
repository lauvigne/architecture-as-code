---
type: Plan
title: ArchiMate skill evaluations
description: Evaluate the ArchiMate skill on authoritative model edits and Git merge conflicts.
sources:
  - id: request
    resource: "User request in this conversation"
    title: ArchiMate skill evaluation request
  - id: automation-request
    resource: "Follow-up request in this conversation"
    title: Single-command evaluation request
  - id: agent-request
    resource: "Follow-up request in this conversation"
    title: Agent-independent evaluation request
  - id: opencode-run
    resource: "OpenCode run reported in this conversation"
    title: OpenCode resolved a conflict after an interactive question was cancelled
generated:
  by: "codex/gpt-6"
  at: "2026-12-30T13:53:32Z"
---

# ArchiMate skill evaluations

## Status

Delivered in the source repository.

## Request

Maintainers need repeatable evaluations for the ArchiMate skill. Start with an ordinary model edit, then exercise conflict resolution in authoritative native ArchiMate and declarative JSON models.[^request] Model ownership and verification follow the [ArchiMate specification](../specifications/archimate.md) and the [Markdown guide](../guides/markdown.md).

Maintainers also need one command to launch the four agents and see a result for each case.[^automation-request]

Maintainers need to run the same suite with Codex, Claude Code, IBM Bob, OpenCode, and other agents.[^agent-request]

## Scope and acceptance criteria

- An edit through a Markdown include updates the authoritative JSON model and preserves its views and references.
- A Git merge in declarative JSON preserves the additions and relationships from both branches.
- A Git merge in a native Archi model preserves both branches' independent layout edits, stable IDs, and the saved view.
- Competing names for one concept remain unresolved pending a decision from the model owner.
- The project provides isolated Git fixtures, realistic prompts, and observable checks. Each resolved case validates the model and its consuming document and renders the affected view with the built skill's CLI.
- One command builds the skill and runs each prompt in a fresh session with the selected CLI. All agents use the same fixtures and checks. The command reports all four outcomes, retains each response and logs, and exits unsuccessfully if any case fails.
- A custom executable can receive the prompt on stdin and return its final response on stdout.

## Tasks and checkpoints

- [x] Build repeatable fixtures and grade their resulting files and Git state.
- [x] Run the prompts with the built skill and record the results.
- [x] Run repository and documentation verification.
- [x] Run the automated suite and verify its failure reporting.
- [x] Verify that each adapter launches and captures the expected response format.

## Verification results

The [evaluation instructions](../../extensions/skills/architecture-archimate/evals/README.md) document `npm run eval:skill` and the manual workflow for individual cases. The evaluator stays in the source repository. Each run uses a copy of the skill as built for distribution.

On 2026-12-30, Codex agents using the built skill passed all four cases. The JSON edit preserved the existing ID and included view. The JSON merge preserved both services and their relationships. The native merge preserved the saved view and both bounds edits. For the competing names, the agent reported both options, asked for a choice, and kept the Git conflict open.

A control run kept only the incoming version of the JSON model. The CLI validated it, and the evaluator rejected it because a service and its relationship were missing.

The automated command passed all four cases with Codex CLI and `gpt-6.3-astra`. A separate control used a simulated CLI to produce two passes, one failed check, and one process error. The command reported all four outcomes and returned status 1.

Simulated CLIs exercised all four cases through each built-in adapter and the custom executable interface. The checks confirmed that each adapter routed the prompt and captured the expected response format. The Codex adapter also passed all four cases with the real CLI. Live Claude Code and Bob Shell sessions remain to be verified on a runner with those CLIs and credentials.

The reported OpenCode run passed three cases. In the ambiguous merge, OpenCode chose the current branch's name and staged the model after its question was cancelled in non-interactive mode.[^opencode-run] The skill now directs agents to request the decision in their final response and keep the Git conflict open. The checker still requires an unresolved index and now explains that requirement on failure.

The repeat run passed all four cases with OpenCode and `unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_M`. When the interactive question was cancelled, the final response asked the owner which name to keep. Git still reported `UU model/claims.json`.

`npm run verify` and the OKF bundle validator passed. The validator reported the expected warning for the documentation landing page.

[^request]: The request asks to add evaluations and test merges involving authoritative ArchiMate and JSON models.
[^automation-request]: The follow-up asks to automate agent launches and show each scenario's result.
[^agent-request]: The follow-up asks to make the harness independent of Codex and asks whether it needs ACP.
[^opencode-run]: The user reported three passes and a failure on the unresolved Git status check. The saved response and Git state show that OpenCode chose and staged the current branch's name.
