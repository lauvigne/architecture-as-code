# Architecture as Code

Describe your architecture once, then embed C4 and ArchiMate views in Markdown. The browser and editor integrations render the SVG as you read. Each diagram supports navigation, selection, and zoom.

## Try the gallery

From the root of the repository, with Node.js 22.22.0 or later and npm, run the following commands. CI tests Node.js 22.22.0 and Node.js 26.

```sh
npm ci
npm run verify
python3 -m http.server 8417 --bind 127.0.0.1
```

Open [the local gallery](http://127.0.0.1:8417/docs/examples/). In the [mixed document](docs/examples/mixed/architecture.md), select **CIS**, open **Business Cooperation View** and then return with **Layered View**. The second diagram stays in place. The menu also gives access to the 17 Archisurance views and lets you recompute their layouts.

[Downloads](#downloads) · [Markdown Guide](docs/guides/markdown.md) · [OpenCode Installation](extensions/opencode/README.md) · [Installation VS Code](extensions/vscode/README.md) · [IntelliJ Installation](extensions/intellij/README.md) · [Obsidian Installation](extensions/obsidian/README.md) · [JSON Specification](docs/specifications/archimate.md) · [Architecture](docs/architecture.md) · [Product Vision](docs/vision-produit.md) · [Capability Map](docs/capacites-produit.md)

## Downloads

The preview extensions display the C4 and ArchiMate diagrams in the Markdown. The agent packages embed the CLI, which validates the C4 and ArchiMate models and renders their views. The skill instructions currently focus on ArchiMate modeling. Both OpenCode packages correspond to these two uses.

Obsidian Desktop supports inline diagram images in Reading view. [Install the Obsidian plugin from a release ZIP or from source](extensions/obsidian/README.md).

## Markdown Preview in the browser

With Node.js installed, create the stand-alone package from this repository with `npm run package:cli`. Install the `target/architecture-as-code-<version>.tgz` archive with `npm install --global <path-to-archive>`. From the root of the project to view, launch `architecture-as-code preview`. The terminal displays the local URL and `Ctrl+C` stops the session.

The preview renders the Markdown and interactive views C4 and ArchiMate offline. Mermaid and PlantUML blocks are displayed as source code. The **Print** button allows you to choose the format before saving the document as PDF in the browser. Navigation and paging rules are described in the [preview specification](docs/specifications/preview.md).

To check the end-to-end preview, install Chromium for Playwright with `npx playwright install chromium`, then run `npm run test:preview`. The tests install the package in a temporary folder and check the contents of the generated PDFs.

The `vX.Y.Z` suffix matches the tag of the [GitHub release](https://github.com/lauvigne/architecture-as-code/releases/latest).

| Host and Use | File name at publication | Download v0.3.0 |
| --- | --- | --- |
| VS Code · Markdown Preview | `architecture-markdown-preview-vscode-vX.Y.Z.vsix` | [Extension VS Code](https://github.com/lauvigne/architecture-as-code/releases/download/v0.3.0/architecture-markdown-preview-vscode-v0.3.0.vsix) |
| IntelliJ IDEA · Markdown preview | `architecture-markdown-preview-intellij-vX.Y.Z.zip` | [IntelliJ Extension](https://github.com/lauvigne/architecture-as-code/releases/download/v0.3.0/architecture-markdown-preview-intellij-v0.3.0.zip) |
| OpenCode Desktop · Markdown preview | `architecture-markdown-preview-opencode-desktop-vX.Y.Z.zip` | [OpenCode Desktop Extension](https://github.com/lauvigne/architecture-as-code/releases/download/v0.3.0/architecture-markdown-preview-opencode-desktop-v0.3.0.zip) |
| Obsidian Desktop · Reading view | `architecture-markdown-preview-obsidian-vX.Y.Z.zip` | [Obsidian ZIP](https://github.com/lauvigne/architecture-as-code/releases/download/v0.3.0/architecture-markdown-preview-obsidian-v0.3.0.zip) |
| Claude Code · plugin with skill ArchiMate | `architecture-as-code-skill-plugin-claude-code-vX.Y.Z.zip` | [Plugin Claude Code](https://github.com/lauvigne/architecture-as-code/releases/download/v0.3.0/architecture-as-code-skill-plugin-claude-code-v0.3.0.zip) |
| Codex · plugin with skill ArchiMate | `architecture-as-code-skill-plugin-codex-vX.Y.Z.zip` | [Codex Plugin](https://github.com/lauvigne/architecture-as-code/releases/download/v0.3.0/architecture-as-code-skill-plugin-codex-v0.3.0.zip) |
| IBM Bob · ArchiMate Skill Folder | `architecture-as-code-skill-ibm-bob-vX.Y.Z.zip` | [IBM Bob Skill](https://github.com/lauvigne/architecture-as-code/releases/download/v0.3.0/architecture-as-code-skill-ibm-bob-v0.3.0.zip) |
| OpenCode · ArchiMate skill HTTP catalog | `architecture-as-code-skill-opencode-vX.Y.Z.zip` | [OpenCode Skill](https://github.com/lauvigne/architecture-as-code/releases/download/v0.3.0/architecture-as-code-skill-opencode-v0.3.0.zip) |

## Use the renderer

After `npm run build`, the `target/dist/` UMD modules can be used directly in CommonJS, AMD or in the browser. Both engines work separately without any packages to install. The native importer embeds its dependencies. Keep the notices with the distributed files.

```js
const ArchiMate = require('./target/dist/archimate-renderer')
const model = require('./docs/examples/archimate/services.json')
const svg = ArchiMate.render(model, 'services')
```

!![Policy enrollment](docs/examples/archimate/services.svg)

## Validate and export

```sh
node target/dist/architecture-cli.js validate docs/examples/mixed/architecture.md --json
node target/dist/architecture-cli.js validate docs/examples/archimate/Archisurance.archimate
node target/dist/architecture-cli.js render docs/examples/archimate/Archisurance.archimate "Layered View" > target/layers.svg
node target/dist/architecture-cli.js render docs/examples/mixed/architecture.md banque > target/banque.svg
node target/dist/architecture-cli.js export-open-exchange docs/examples/archimate/services.json > target/services.exchange.xml
```

The `validate` command returns a non-zero code if it finds an error. With `--json`, it writes a diagnostics list to the standard output. The `render` command accepts a name, ID, or path to a JSON view. For a Markdown document, specify the block ID. The SVG export remains optional and independent of the viewer.

The Open Exchange export writes the ArchiMate model and its computed views to XML that Archi can import. After import, save the model in `.archimate` to edit the views. The [Markdown Guide](docs/guides/markdown.md) shows how to add dynamic views in JSON from the same native file.

## Use the ArchiMate skill

`npm run build` assembles `target/skills/architecture-archimate/`. Copy this folder to your agent's skills location. References and CLI are included. Once the skill is copied, a Node.js environment is enough to validate models, render views, or export to Archi. From the project to be viewed, `node "$AAC_SKILL_DIR/scripts/architecture-cli.js" preview` opens the printable PDF preview, with `AAC_SKILL_DIR` set as the absolute path to the skill.

```text
architecture-archimate/
├── SKILL.md      # Workflow and discovery of project sources
├── scripts/      # Architecture as Code CLI and bundled modules
├── references/  # Guides, schema, metamodel data, and examples
├── LICENSE       # Project MIT license
└── NOTICES.txt   # Notices for bundled components
```

Declare links to your project architecture in its `AGENTS.md` if you want to specify an entry point or reference model. Links from `SKILL.md` are relative to the skill folder. They tell the agent which files to open depending on the task.

The [root `package.json`](package.json) defines the shared version for the skill and the VS Code, OpenCode Desktop, IntelliJ, and Obsidian extensions. `npm run build` injects this version into the generated manifests and into `metadata.version` of the distributed `SKILL.md`. Gradle reads the same version for the IntelliJ plugin. The CLI, references and skill instructions are distributed together.

### Distribute a version

`npm run package -- v0.3.0` builds the skill’s four ZIP archives and their distribution files into `target/releases/v0.3.0/`. With Java 21, Gradle, and `zip` available, `npm run package:release -- v0.3.0` adds the VS Code VSIX and the OpenCode Desktop, IntelliJ, and Obsidian ZIP archives. The tag passed to the command must match the version of the root `package.json`.

To prepare a version, use `npm version <version> --no-git-tag-version` at the root to update the manifest and its lock file. Merge the version change into `main`, then have the repository administrator push the matching `vX.Y.Z` tag. The [release workflow](.github/workflows/release-skill.yml) tests the installed preview, builds and attests the eight archives, publishes them with `SHA256SUMS`, and updates the `skill-distribution` branch. Pull requests affecting release inputs and manual workflow runs validate the build. If publication fails, rerun the failed job to reuse the attested build. This branch provides a stable URL to agents and keeps the most recent version already released.

| Agent | Distribution channel |
|---|---|
| Codex | Git marketplace on the `skill-distribution` branch. Add it via `codex plugin marketplace add ORG/DEPOT --ref skill-distribution`, then install `architecture-archimate@architecture-as-code`. The Codex ZIP can also be used for submission to the OpenAI directory. |
| Claude Code | Same Git branch, with its own marketplace manifest. Add `ORG/DEPOT#skill-distribution`, then install `architecture-archimate@architecture-as-code`. Enable automatic marketplace update if desired. |
| OpenCode | For a public repository, add `https://raw.githubusercontent.com/ORG/DEPOT/skill-distribution/opencode/` to the `skills` array of `opencode.json`. The catalog announces the cached version. The ZIP contains the same catalog ready to host on an HTTP server. |
| IBM Bob | The branch contains `.bob/skills/architecture-archimate/`. A consumer project can copy this tree from Git or extract the Bob ZIP at its root. Refresh the copy by taking a newer version. |

## Development

- `npm run verify` builds distributions, runs repository tests and C4 compatibility tests, and checks reference SVGs and the schema.
- `npm run sync:c4` refreshes the `src/test/compat/c4/c4-renderer.js` compatibility distribution file after changing shared code or C4 sources.
- `npm run examples` regenerates the three ArchiMate reference SVGs. `npm run schema` regenerates the declarative schema.
- `npm run clean` removes the results generated under `target/`. Examples and their models remain available.

Plugin tests simulate the host in a VM. The [OpenCode Guide](extensions/opencode/README.md) describes the additional checks in the native application.
