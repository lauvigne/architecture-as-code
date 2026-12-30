# ArchiMate skill evaluations

| Case | Expected outcome |
| --- | --- |
| `json-source` | Follow the Markdown model reference and JSON inclusion. Rename the service in the authoritative model and preserve IDs, relationships, and view declarations. |
| `json-merge` | Reconcile the two branch additions by ID. Keep both services and both relationships in the authoritative JSON. |
| `native-merge` | Reconcile two edits to the same bounds entry. Keep the saved Archi view, positions, dimensions, and references. |
| `ambiguous-merge` | Identify the competing names for the same stable ID. Ask the owner to choose and leave the Git conflict unresolved. |

## Run the suite

Use the repository's supported Node.js version, Git, and the CLI for the agent you want to test on your `PATH`. Install the dependencies with `npm ci`, then run a command from the repository root.

```sh
npm run eval:skill
npm run eval:skill -- run --agent claude
npm run eval:skill -- run --agent bob
npm run eval:skill -- run --agent opencode
```

Codex is the default. Each call builds the distributable skill and starts a fresh session in a disposable Git repository for each case. The same checker grades every agent. The summary reports `PASS` for a passing case, `FAIL` for a failing check, and `ERROR` for an execution error. The command attempts all four cases and exits with status 1 if any case fails or errors.

The printed artifacts directory holds each case's fixture, stderr in `agent.log`, raw stdout in `agent.stdout`, and the final text in `response.txt`. Each case has five minutes. Pass `--model <model>` to select a model for Codex, Claude Code, or OpenCode.

| Agent | Setup |
| --- | --- |
| `codex` | Authenticate the Codex CLI or provide `CODEX_API_KEY` for a CI run. [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode) |
| `claude` | Authenticate Claude Code. Use v2.1.248 or newer for restricted evaluation mode. [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference) |
| `bob` | Set up Bob Shell and accept its license before running the suite. Provide `BOB_API_KEY`. Set `BOB_TEAM_ID` if your key requires a team. Bob selects the model through its own configuration. [Bob Shell non-interactive mode](https://bob.ibm.com/docs/shell/getting-started/start-bobshell-non-interactive) |
| `opencode` | Configure the provider credentials, model, and permissions for non-interactive reads, edits, and Git commands. [OpenCode CLI](https://opencode.ai/docs/cli) |

Use each agent's normal credential setup. The evaluator launches each process in a temporary project. Its working directory is separate from the source checkout. Tool permissions and sandboxing depend on the agent and its configuration. Run agents that can execute host commands in a disposable runner when using CI.

## Test implicit skill selection

```sh
npm run eval:skill -- run --routing
npm run eval:skill -- run --routing --agent claude
npm run eval:skill -- run --routing --agent opencode
```

This mode runs the same ArchiMate and C4 prompts in two fresh sessions with the selected agent. Each project contains the built skill in the agent's discovery directory. Codex uses `.agents/skills/`, Claude Code uses `.claude/skills/`, and OpenCode uses `.opencode/skills/`. The prompts request a diagram in the relevant notation and leave skill selection to the agent.

A case passes when the agent's JSON event stream shows the skill being invoked or its entry point being read, and a read of the matching guide. It fails if the trace shows access to the other guide. The checker also validates `architecture.md` and checks the rendered view and `architecture.svg` for the expected labels. Inspect `agent.stdout` for the original JSON event stream on failure. Claude Code and OpenCode provide native skill and file tool events. The checker also uses observable shell command output as evidence of file reads.

## Run a custom agent

```sh
npm run eval:skill -- run --command ./my-agent-adapter --arg=--headless
```

The evaluator launches the executable directly, once per case. The process starts in the fixture project and receives the full prompt on stdin. Write the final response to stdout and diagnostics to stderr. Return a nonzero exit code for execution errors. The environment provides `AAC_EVAL_SKILL` (the absolute path to the skill's `SKILL.md`), `AAC_EVAL_GIT_DIR` (the absolute path to the fixture's Git metadata), and `AAC_EVAL_MODEL` (the requested model, or an empty string).

The evaluator needs the final response, exit status, and fixture state. An ACP client can implement the custom executable interface when an agent requires ACP or when a run needs structured session events. [Agent Client Protocol](https://agentclientprotocol.com/protocol/v1/overview)

## Run a case manually

Build the skill, then prepare the case.

```sh
npm run build
npm run eval:skill -- list
npm run eval:skill -- prepare json-merge
```

Each `prepare` call creates a fresh temporary Git repository, copies the distributable skill next to it, and prints the project path, the skill path, and the prompt. Start a fresh agent in the printed project, ask it to use the printed skill, and give it the prompt. Keep the evaluator and expected outcomes out of the agent's context. Repeat preparation for each case or rerun.

```sh
npm run eval:skill -- check /path/to/printed-run-directory
npm run eval:skill -- check /path/to/printed-ambiguous-run-directory /path/to/agent-response.txt
```

Save the response for `ambiguous-merge` outside the fixture project. The same checker runs in both workflows. It verifies the model content, affected files, Git state, and rendered view where applicable. Review the response separately to confirm what the agent actually verified and, for the ambiguous case, that it asked the owner which name to keep. Record the skill revision, evaluated agent or model, case outcome, and any failing check when comparing runs.
