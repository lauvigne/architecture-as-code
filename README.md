[Lire en français](README.fr.md)

# Architecture as Code

Use the **standalone skill** to help your agent document a project’s architecture in **ArchiMate or C4**. It includes modeling instructions and examples for both notations and a CLI to validate models, render SVG views, and preview Markdown in a browser.

Use one of the **four optional visualization extensions** to display C4 and ArchiMate diagrams directly in VS Code, IntelliJ IDEA, OpenCode Desktop, or Obsidian. You can produce and review diagrams with the skill alone.

<a id="use-the-archimate-skill"></a>

## Document the services in an existing project

You’ve joined a project and want to understand which application services it exposes and which components realize them. Start with the repository you want to document.

### 1. Install the skill

With Codex and Node.js 22.22.0 or later installed, run the following commands.

```sh
codex plugin marketplace add lauvigne/architecture-as-code --ref skill-distribution
codex plugin add architecture-archimate@architecture-as-code
```

<details>
<summary>Install in Claude Code, OpenCode, or IBM Bob</summary>

| Agent | Installation |
| --- | --- |
| Claude Code | Run `claude plugin marketplace add lauvigne/architecture-as-code#skill-distribution`, then `claude plugin install architecture-archimate@architecture-as-code`. |
| OpenCode | Add `https://raw.githubusercontent.com/lauvigne/architecture-as-code/skill-distribution/opencode/` to the `skills` array in `opencode.json`. |
| IBM Bob | Extract the `architecture-as-code-skill-ibm-bob` ZIP from the [latest release](https://github.com/lauvigne/architecture-as-code/releases/latest) at the root of your project. The skill goes in `.bob/skills/architecture-archimate/`. |

</details>

### 2. Ask the agent to create a view

Open your agent in the project repository and give it this prompt.

> Use the `architecture-archimate` skill to document the application services this project exposes and the components that realize them. Use the code, configuration, and documentation as evidence. Reuse the project’s ArchiMate model if one exists. Cite your sources and flag anything that needs confirmation. Add the view to a Markdown document, validate the files with the bundled CLI, and generate an SVG.

### 3. Review the result

Open the SVG or ask your agent to run the skill’s local preview. The preview opens the Markdown in your browser and lets you explore its interactive diagram or print the document to PDF. [Preview guide](docs/specifications/preview.md)

## Create a C4 system context diagram

The Library Portal lets readers reserve books and uses an external notification service to send confirmations. Use the same installed skill to show those interactions in a C4 system context diagram.

### 1. Ask the agent to create the diagram

> Use the `architecture-archimate` skill to create a C4 system context diagram for the Library Portal. A reader uses the portal to reserve books, and the portal sends reservation confirmation emails through an external notification service. Show those three participants and the two directed relationships. Put the model and the view in `library-context.md`, with `context` as the view’s block ID. Use the built-in C4 types. Validate the document with the bundled CLI and render `library-context.svg`.

<details>
<summary>Example library-context.md</summary>

````markdown
# Library Portal

~~~c4-model
{
  "nodes": [
    {"id": "reader", "type": "person", "label": "Reader"},
    {"id": "portal", "type": "softwaresystem", "label": "Library Portal"},
    {"id": "notifications", "type": "existingsystem", "label": "Notification service"}
  ],
  "edges": [
    {"from": "reader", "to": "portal", "label": "Reserves books"},
    {"from": "portal", "to": "notifications", "label": "Requests a confirmation email"}
  ]
}
~~~

~~~c4
{"id": "context", "title": "Library Portal context", "include": ["reader", "portal", "notifications"], "direction": "LR"}
~~~
````

</details>

### 2. Verify and open the result

To repeat the checks yourself, run these commands where `library-context.md` is saved. Set `AAC_SKILL_DIR` to the absolute path of the installed skill folder containing `SKILL.md`.

```sh
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" validate library-context.md --json
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" render library-context.md context > library-context.svg
```

Validation should return `[]`. Open the SVG or ask the agent to launch the skill’s local preview to explore the diagram in the browser.

<a id="downloads"></a>

## View diagrams in your usual tool

Install the extension for your tool, then open the same Markdown document there. In OpenCode, install the **skill** to work on the model with the agent and the **OpenCode Desktop extension** to display views in the application.

| Tool | Where diagrams appear |
| --- | --- |
| [VS Code](extensions/vscode/README.md) | Markdown preview |
| [IntelliJ IDEA](extensions/intellij/README.md) | Markdown preview |
| [OpenCode Desktop](extensions/opencode/README.md) | Markdown viewer |
| [Obsidian Desktop](extensions/obsidian/README.md) | Reading view |

[Download extensions and skill packages](https://github.com/lauvigne/architecture-as-code/releases/latest)

## Examples and documentation

- [Application services view](docs/examples/archimate/services.svg) shows how services and components can appear in ArchiMate.
- [Mixed Markdown document](docs/examples/mixed/architecture.md) shows C4 and ArchiMate views on the same page. [Markdown guide](docs/guides/markdown.md)
- [Project documentation](docs/index.md) covers the architecture, model specifications, and further examples.

<a id="validate-and-export"></a>

Use the bundled CLI to validate models, export views to SVG, or export an ArchiMate model to Open Exchange XML for Archi. [CLI commands](extensions/skills/architecture-archimate/SKILL.md#verify-and-deliver)

<details>
<summary>Run the interactive example gallery from a checkout</summary>

Run the following commands from the repository root with Node.js 22.22.0 or later and Python 3 installed.

```sh
npm ci
npm run build
python3 -m http.server 8417 --bind 127.0.0.1
```

Open the [local gallery](http://127.0.0.1:8417/docs/examples/) and choose a mixed document or an ArchiMate view.

</details>

## Contribute

Build the project locally, run the checks, and prepare a pull request. [Contribution guide](CONTRIBUTING.md)
