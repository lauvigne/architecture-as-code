---
name: architecture-archimate
description: Use when asked to create, update, validate, render, export, or merge C4 or ArchiMate models and diagrams. When the notation is open, also use for requests to map a system's users and external dependencies or diagram its application services and components.
metadata:
  version: "@version@"
---

# Model an architecture with ArchiMate or C4

Use the notation the user requests or the target model already uses. Read the matching workflow before working on that model.

- [ArchiMate workflow](references/archimate.md) for ArchiMate models, views, and transfers to Archi.
- [C4 workflow](references/c4.md) for C4 models and views, including system context diagrams.

Read both workflows when the task affects both notations.

## Identify the project sources

1. Start with the request and project instructions, especially `AGENTS.md`. Find the architecture documentation, its decisions, and the source it identifies as authoritative.
2. Use the workflow's source discovery instructions to find the model and its views. Resolve relative paths and `$include` values from the file that declares them.
3. Identify the source of the concepts and relationships, the source of saved or computed views, and the documents that display them. If several models are plausible, clarify the scope before editing. If the project has no model, follow repository conventions for where to place its first model and views.

## Work on the model

- **Ideation.** Start with a concrete scenario. Identify the actors, trigger, outcome, and accountable owner. Identify the capabilities before choosing components. Record open questions in the agreed workspace.
- **Documenting the current architecture.** Define the scope. Cross-check code, configuration, pipelines, infrastructure, and documentation. Link findings to specific sources and distinguish observations, inferences, and items to confirm.
- **Evolution.** Read the existing elements and views, preserve their IDs, and check whether each change applies to the observed state or the target architecture. If the project requires approval, present the proposed changes with their sources before applying them.

Edit concepts, relationships, and layouts in their authoritative model. For a computed view, edit its declaration and preserve its inclusions. To change the text or the views shown, edit the document that displays them. Use the [Markdown guide](references/docs/guides/markdown.md) for model references, inclusions, and view blocks in either notation.

## Resolve Git conflicts in a model

Compare the common ancestor and both branches in the authoritative file. Reconcile independent changes by stable ID and retain both branches' intended effects, including relationship endpoints and saved view geometry. Validate the resolution and its consuming document before staging it.

When both branches make incompatible changes to the same concept and the project sources cannot settle the intent, leave the affected file and its Git index entries unresolved. In a non-interactive run, describe both changes and ask for the decision in the final response. If an interactive question was cancelled, report the pending decision there as well and end the run with the conflict intact.

## Verify and deliver

Use the bundled CLI. Resolve its path from the directory of the loaded `SKILL.md`, represented below by `AAC_SKILL_DIR`. Resolve model and document paths from the project. Substitute the paths and block ID you found. The CLI requires Node.js.

```sh
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" validate "$MODEL_OR_DOCUMENT" --json
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" render "$MARKDOWN_DOCUMENT" "$BLOCK_ID" > "$SVG_OUTPUT"
```

Validate the modified files and the document that assembles them. Render the affected view if the change affects how it is computed or displayed. To render directly from a model, pass the view name or ID. Report the checks you ran and any relevant diagnostics.

## View or print documentation

Launch the preview from the directory you want to browse, with `AAC_SKILL_DIR` set to the absolute path of the skill directory.

```sh
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" preview
```

The command prints the local URL and opens the browser. The diagrams are interactive and render offline with the bundled resources. Use **Print** to save the open document as PDF. Press `Ctrl+C` to stop the session. See the [preview specification](references/docs/specifications/preview.md) for navigation and pagination rules.
