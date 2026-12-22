# Architecture dans Visual Studio Code

L’intégration affiche les diagrammes C4 et ArchiMate dans l’aperçu Markdown intégré de VS Code. Ouvrir un fichier avec **Markdown: Open Preview to the Side** pour voir le diagramme à la place du bloc de code. Le texte, les liens et les autres blocs utilisent le rendu habituel de l’aperçu.

Les modèles inclus se résolvent dans le dossier local ouvert et approuvé. Les modifications non enregistrées du Markdown et des modèles ouverts alimentent l’aperçu. En cas d’erreur de compilation, le bloc source reste visible et l’aperçu affiche le diagnostic.

## Installation locale

Les [téléchargements du projet](https://github.com/lauvigne/architecture-as-code#téléchargements) donnent accès au VSIX publié. Le nom des nouveaux paquets est `architecture-markdown-preview-vscode-vX.Y.Z.vsix`. Installez le fichier avec **Extensions: Install from VSIX…**.

Depuis la racine du dépôt, construire l’intégration et l’installer dans VS Code Desktop.

```sh
npm ci
npm run build
code --extensionDevelopmentPath="$PWD/target/extensions/architecture-preview-vscode" "$PWD"
```

Pour une installation durable, créer un VSIX, puis l’installer avec **Extensions: Install from VSIX…** ou avec la CLI ci-dessous.

```sh
cd target/extensions/architecture-preview-vscode
npx --yes @vscode/vsce@4.1.1 package --allow-missing-repository
code --install-extension "architecture-preview-$(node -p 'require("./package.json").version').vsix"
```

Le paquet inclut les moteurs, l’importateur et leurs notices. Il fonctionne en local dans VS Code Desktop. Ouvrir `docs/examples/mixed/architecture.md` pour essayer les deux notations, puis sélectionner **CIS** et ouvrir **Business Cooperation View**.

## Compatibilité

Le rendu dans l’aperçu Markdown a été validé dans VS Code Desktop **1.151.1** et dans **IBM Bob IDE 2.4.0**, dont la base VS Code est **1.143.1**.

L’aperçu accessible par l’icône en forme d’œil dans **Bob Desktop** utilise son propre moteur Markdown et affiche les blocs de diagramme sous forme de code. Pour afficher les diagrammes dans **Bob IDE**, sélectionner **EDI ↗** dans le panneau Fichiers, ouvrir le document dans l’IDE et lancer **Markdown: Open Preview to the Side**. [Documentation IBM](https://bob.ibm.com/docs/ide/changelog)

Le manifeste accepte VS Code à partir de **1.100.0**, dont le code contient déjà les contributions Markdown et les mécanismes de rafraîchissement utilisés par l’intégration. Les points de contribution de l’aperçu remontent à la **1.15**. VS Code ajoute un aperçu des diffs Markdown en **1.120** et le rendu des blocs `mermaid` en **1.121**. Le rendu Architecture cible l’aperçu des fichiers Markdown et les blocs `c4` et `archimate`. [Sources de la 1.100.0](https://github.com/microsoft/vscode/tree/1.100.0/extensions/markdown-language-features) · [Notes de la 1.15](https://code.visualstudio.com/updates/v1_15#_markdown-preview-plugins) · [Notes de la 1.120](https://code.visualstudio.com/updates/v1_120) · [Notes de la 1.121](https://code.visualstudio.com/updates/v1_121/)

Entre **1.126.0** et **1.151.1**, VS Code passe de markdown-it **12** à **14**. Le contrat utilisé pour rendre les blocs clôturés et les contributions CSS et JavaScript restent compatibles dans les sources examinées. L’intégration lit aussi le contexte de rendu de l’hôte et écoute son évènement de mise à jour, présents aux deux versions. [Guide Microsoft](https://code.visualstudio.com/api/extension-guides/markdown-extension) · [Sources de la 1.126.0](https://github.com/microsoft/vscode/tree/1.126.0/extensions/markdown-language-features) · [Sources de la 1.151.1](https://github.com/microsoft/vscode/tree/1.151.1/extensions/markdown-language-features)
