# Architecture in Visual Studio Code

The integration displays the C4 and ArchiMate diagrams in the built-in Markdown preview of VS Code. Open a file with **Markdown: Open Preview to the Side** to see the diagram instead of the code block. Text, links, and other blocks use the usual rendering of the preview.

The extension resolves model inclusions within the open, trusted local workspace folder. Unsaved changes to the Markdown and open models are reflected in the preview. If compilation fails, the preview keeps the source block visible and shows the diagnostic.

## Local installation

The [project downloads](https://github.com/lauvigne/architecture-as-code#downloads) give access to the published VSIX. The package is named `architecture-markdown-preview-vscode-vX.Y.Z.vsix`. Install the file with **Extensions: Install from VSIX...**.

From the root of the repository, build the integration and install it in VS Code Desktop.

```sh
npm ci
npm run build
code --extensionDevelopmentPath="$PWD/target/extensions/architecture-preview-vscode" "$PWD"
```

For a permanent installation, create a VSIX and then install it with **Extensions: Install from VSIX...** or with the CLI below.

```sh
cd target/extensions/architecture-preview-vscode
npx --yes @vscode/vsce@4.1.1 package --allow-missing-repository
code --install-extension "architecture-preview-$(node -p 'require("./package.json").version').vsix"
```

The package includes the engines, the importer and their license notices. It works locally in VS Code Desktop. Open `docs/examples/mixed/architecture.md` to try both notations, then select **CIS** and open **Business Cooperation View**.

## Compatibility

The rendering in the Markdown preview has been validated in VS Code Desktop **1.151.1** and in **IBM Bob IDE 2.4.0**, whose VS Code base is **1.143.1**.

The preview accessible by the eye icon in **Bob Desktop** uses its own Markdown engine and displays diagram blocks as code. To view diagrams in **Bob IDE**, select **EDI ↗** in the Files panel, open the document in the IDE, and launch **Markdown: Open Preview to the Side**. [IBM Documentation](https://bob.ibm.com/docs/ide/changelog)

The extension manifest requires VS Code **1.100.0** or later. That version already provides the Markdown contribution points and refresh mechanisms used by the extension. Markdown preview contribution points date to **1.15**. VS Code added Markdown diff previews in **1.120** and rendering of `mermaid` blocks in **1.121**. Architecture as Code targets `c4` and `archimate` blocks in Markdown file previews. [1.100.0 source](https://github.com/microsoft/vscode/tree/1.100.0/extensions/markdown-language-features) · [1.15 release notes](https://code.visualstudio.com/updates/v1_15#_markdown-preview-plugins) · [1.120 release notes](https://code.visualstudio.com/updates/v1_120) · [1.121 release notes](https://code.visualstudio.com/updates/v1_121/)

Between **1.126.0** and **1.151.1**, VS Code changes from markdown-it **12** to **14**. The fenced-block rendering contract and the CSS and JavaScript contribution points are compatible across the versions examined. The integration also reads the host’s rendering context and listens to its update event, present in both versions. [Microsoft Guide](https://code.visualstudio.com/api/extension-guides/markdown-extension) · [Sources of 1.126.0](https://github.com/microsoft/vscode/tree/1.126.0/extensions/markdown-language-features) · [Sources of 1.151.1](https://github.com/microsoft/vscode/tree/1.151.1/extensions/markdown-language-features)
