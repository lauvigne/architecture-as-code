# Architecture as Code

Décrire les concepts une fois, puis placer des vues C4 et ArchiMate dans le Markdown. Le navigateur et les intégrations OpenCode et VS Code calculent le SVG à la lecture. Chaque diagramme propose la navigation, la sélection et le zoom.

## Essayer la galerie

Depuis la racine du dépôt, avec Node.js 22.22.0 ou une version ultérieure et npm, exécuter les commandes suivantes. La CI vérifie Node.js 22.22.0 et Node.js 26.

```sh
npm ci
npm run verify
python3 -m http.server 8417 --bind 127.0.0.1
```

Ouvrir [la galerie locale](http://127.0.0.1:8417/docs/examples/). Dans le [document mixte](docs/examples/mixed/architecture.md), sélectionner **CIS**, ouvrir **Business Cooperation View** puis revenir avec **Layered View**. Le second diagramme reste en place. Le menu donne aussi accès aux 17 vues Archisurance et à leur recomposition.

[Téléchargements](#téléchargements) · [Guide Markdown](docs/guides/markdown.md) · [Installation OpenCode](extensions/opencode/README.md) · [Installation VS Code](extensions/vscode/README.md) · [Installation IntelliJ](extensions/intellij/README.md) · [Spécification JSON](docs/specifications/archimate.md) · [Architecture](docs/architecture.md) · [Vision produit](docs/vision-produit.md) · [Carte des capacités](docs/capacites-produit.md)

## Téléchargements

Les extensions d’aperçu affichent les diagrammes C4 et ArchiMate dans le Markdown. Les paquets pour agents embarquent la CLI, qui valide les modèles C4 et ArchiMate et rend leurs vues. Les instructions de la skill portent actuellement sur la modélisation ArchiMate. Les deux paquets OpenCode correspondent à ces deux usages.

## Aperçu Markdown dans le navigateur

Avec Node.js installé, créez le paquet autonome depuis ce dépôt avec `npm run package:cli`. Installez l’archive `target/architecture-as-code-<version>.tgz` avec `npm install --global <chemin-vers-l’archive>`. Depuis la racine du projet à consulter, lancez `architecture-as-code preview`. Le terminal affiche l’URL locale et `Ctrl+C` arrête la session.

L’aperçu rend le Markdown et les vues interactives C4 et ArchiMate hors ligne. Les blocs Mermaid et PlantUML s’affichent comme du code source. Le bouton **Imprimer** permet de choisir le format avant d’enregistrer le document en PDF dans le navigateur. Les règles de navigation et de pagination sont décrites dans la [spécification de l’aperçu](docs/specifications/preview.md).

Pour vérifier l’aperçu de bout en bout, installez Chromium pour Playwright avec `npx playwright install chromium`, puis lancez `npm run test:preview`. Les tests installent le paquet dans un dossier temporaire et contrôlent également le contenu des PDF produits.

Le suffixe `vX.Y.Z` reprend le tag de la [release GitHub](https://github.com/lauvigne/architecture-as-code/releases/latest).

| Hôte et usage | Nom de fichier à la publication | Télécharger la v0.2.3 |
| --- | --- | --- |
| VS Code · aperçu Markdown | `architecture-markdown-preview-vscode-vX.Y.Z.vsix` | [Extension VS Code](https://github.com/lauvigne/architecture-as-code/releases/download/v0.2.3/architecture-markdown-preview-vscode-v0.2.3.vsix) |
| IntelliJ IDEA · aperçu Markdown | `architecture-markdown-preview-intellij-vX.Y.Z.zip` | [Extension IntelliJ](https://github.com/lauvigne/architecture-as-code/releases/download/v0.2.3/architecture-markdown-preview-intellij-v0.2.3.zip) |
| OpenCode Desktop · aperçu Markdown | `architecture-markdown-preview-opencode-desktop-vX.Y.Z.zip` | [Extension OpenCode Desktop](https://github.com/lauvigne/architecture-as-code/releases/download/v0.2.3/architecture-markdown-preview-opencode-desktop-v0.2.3.zip) |
| Claude Code · plugin avec skill ArchiMate | `architecture-as-code-skill-plugin-claude-code-vX.Y.Z.zip` | [Plugin Claude Code](https://github.com/lauvigne/architecture-as-code/releases/download/v0.2.3/architecture-as-code-skill-plugin-claude-code-v0.2.3.zip) |
| Codex · plugin avec skill ArchiMate | `architecture-as-code-skill-plugin-codex-vX.Y.Z.zip` | [Plugin Codex](https://github.com/lauvigne/architecture-as-code/releases/download/v0.2.3/architecture-as-code-skill-plugin-codex-v0.2.3.zip) |
| IBM Bob · dossier de la skill ArchiMate | `architecture-as-code-skill-ibm-bob-vX.Y.Z.zip` | [Skill IBM Bob](https://github.com/lauvigne/architecture-as-code/releases/download/v0.2.3/architecture-as-code-skill-ibm-bob-v0.2.3.zip) |
| OpenCode · catalogue HTTP de la skill ArchiMate | `architecture-as-code-skill-opencode-vX.Y.Z.zip` | [Skill OpenCode](https://github.com/lauvigne/architecture-as-code/releases/download/v0.2.3/architecture-as-code-skill-opencode-v0.2.3.zip) |

## Utiliser le moteur

Après `npm run build`, les modules UMD de `target/dist/` sont utilisables directement en CommonJS, AMD ou dans le navigateur. Les deux moteurs fonctionnent séparément sans paquet à installer. L’importateur natif embarque ses dépendances. Conserver les notices avec les fichiers distribués.

```js
const ArchiMate = require('./target/dist/archimate-renderer')
const model = require('./docs/examples/archimate/services.json')
const svg = ArchiMate.render(model, 'services')
```

![Souscription](docs/examples/archimate/services.svg)

## Contrôler et exporter

```sh
node target/dist/architecture-cli.js validate docs/examples/mixed/architecture.md --json
node target/dist/architecture-cli.js validate docs/examples/archimate/Archisurance.archimate
node target/dist/architecture-cli.js render docs/examples/archimate/Archisurance.archimate "Layered View" > target/layers.svg
node target/dist/architecture-cli.js render docs/examples/mixed/architecture.md banque > target/banque.svg
node target/dist/architecture-cli.js export-open-exchange docs/examples/archimate/services.json > target/services.exchange.xml
```

La commande `validate` renvoie un code non nul si elle trouve une erreur. Avec `--json`, elle écrit une liste de diagnostics sur la sortie standard. La commande `render` accepte un nom, un identifiant ou un chemin vers une vue JSON. Pour un document Markdown, indiquer l’identifiant du bloc. L’export SVG reste facultatif et indépendant du lecteur.

L’export Open Exchange écrit le modèle ArchiMate et ses vues calculées dans un XML importable dans Archi. Après import, enregistrer le modèle en `.archimate` pour retoucher les vues. Le [guide Markdown](docs/guides/markdown.md) montre comment ajouter des vues dynamiques en JSON à partir du même fichier natif.

## Utiliser la skill ArchiMate

`npm run build` assemble `target/skills/architecture-archimate/`. Copiez ce dossier dans l’emplacement des skills de votre agent. Les références et la CLI sont incluses. Une fois la skill copiée, un environnement Node.js suffit pour valider des modèles, rendre des vues ou exporter vers Archi. Depuis le projet à consulter, `node "$AAC_SKILL_DIR/scripts/architecture-cli.js" preview` ouvre l’aperçu imprimable en PDF, avec `AAC_SKILL_DIR` défini comme le chemin absolu de la skill.

```text
architecture-archimate/
├── SKILL.md      # Démarche et découverte des sources du projet
├── scripts/      # CLI Architecture as Code et modules embarqués
├── references/  # Guides, schéma, données du métamodèle et exemples
├── LICENSE       # Licence MIT du projet
└── NOTICES.txt   # Notices des composants distribués
```

Déclarez les liens vers l’architecture de votre projet dans son `AGENTS.md` si vous souhaitez indiquer un point d’entrée ou un modèle de référence. Les liens depuis `SKILL.md` sont relatifs au dossier de la skill. Ils indiquent à l’agent quels fichiers ouvrir selon la tâche.

Le [`package.json` racine](package.json) définit la version commune de la skill et des extensions VS Code, OpenCode Desktop et IntelliJ. `npm run build` injecte cette version dans les manifestes générés et dans `metadata.version` du `SKILL.md` distribué. Gradle lit la même version pour le plugin IntelliJ. La CLI, les références et les instructions de la skill sont distribuées ensemble.

### Distribuer une version

`npm run package -- v0.2.3` construit les quatre archives ZIP de la skill et leurs fichiers de distribution dans `target/releases/v0.2.3/`. Avec Java 21, Gradle et `zip` disponibles, `npm run package:release -- v0.2.3` ajoute le VSIX de VS Code et les ZIP d’OpenCode Desktop et d’IntelliJ. Le tag passé à la commande doit correspondre à la version du `package.json` racine.

Pour préparer une version, utilisez `npm version <version> --no-git-tag-version` à la racine pour mettre à jour le manifeste et son fichier de verrouillage. Commitez la modification, puis poussez le tag correspondant. Le [workflow de release](.github/workflows/release-skill.yml) vérifie le dépôt, joint les sept paquets à la release GitHub et met à jour la branche `skill-distribution`. Cette branche fournit une URL stable aux agents et conserve la version la plus récente déjà publiée.

| Agent | Canal |
|---|---|
| Codex | Marketplace Git de la branche `skill-distribution`. Ajoutez-la via `codex plugin marketplace add ORG/DEPOT --ref skill-distribution`, puis installez `architecture-archimate@architecture-as-code`. Le ZIP Codex peut aussi servir à une soumission au répertoire OpenAI. |
| Claude Code | Même branche Git, avec son propre manifeste de marketplace. Ajoutez `ORG/DEPOT#skill-distribution`, puis installez `architecture-archimate@architecture-as-code`. Activez la mise à jour automatique du marketplace si souhaité. |
| OpenCode | Pour un dépôt public, ajoutez `https://raw.githubusercontent.com/ORG/DEPOT/skill-distribution/opencode/` au tableau `skills` de `opencode.json`. Le catalogue annonce la version mise en cache. Le ZIP contient le même catalogue prêt à héberger sur un serveur HTTP. |
| IBM Bob | La branche contient `.bob/skills/architecture-archimate/`. Un projet consommateur peut copier cette arborescence depuis Git ou extraire le ZIP Bob à sa racine. Actualisez la copie en reprenant une version plus récente. |

## Développement

- `npm run verify` construit les distributions, exécute les tests du dépôt et les régressions historiques C4, puis contrôle les références SVG et le schéma.
- `npm run sync:c4` actualise le fichier de distribution de compatibilité `src/test/compat/c4/c4-renderer.js` après une modification du socle ou des sources C4.
- `npm run examples` renouvelle les trois SVG ArchiMate de comparaison. `npm run schema` renouvelle le schéma déclaratif.
- `npm run clean` retire les résultats générés sous `target/`. Les exemples et leurs modèles restent disponibles.

Les tests du plugin reproduisent le contrat de l’hôte en VM. Le [guide OpenCode](extensions/opencode/README.md) décrit le contrôle complémentaire dans l’application native.
