[Read in English](README.md)

# Architecture as Code

La **skill autonome** aide votre agent à documenter l’architecture d’un projet en **ArchiMate ou en C4**. Elle contient des instructions et des exemples de modélisation pour les deux notations ainsi qu’un CLI pour valider les modèles, générer des vues SVG et prévisualiser le Markdown dans un navigateur.

Les **quatre extensions de visualisation** sont facultatives. Elles affichent les diagrammes C4 et ArchiMate directement dans VS Code, IntelliJ IDEA, OpenCode Desktop ou Obsidian. La skill suffit pour produire et consulter des diagrammes.

## Documenter les services d’un projet existant

Vous arrivez sur un projet et vous voulez comprendre quels services applicatifs il expose et quels composants les réalisent. Partez du dépôt que vous souhaitez documenter.

### 1. Installer la skill

Avec Codex et Node.js 22.22.0 ou une version ultérieure, exécutez les commandes suivantes.

```sh
codex plugin marketplace add lauvigne/architecture-as-code --ref skill-distribution
codex plugin add architecture-archimate@architecture-as-code
```

<details>
<summary>Installer dans Claude Code, OpenCode ou IBM Bob</summary>

| Agent | Installation |
| --- | --- |
| Claude Code | Exécutez `claude plugin marketplace add lauvigne/architecture-as-code#skill-distribution`, puis `claude plugin install architecture-archimate@architecture-as-code`. |
| OpenCode | Ajoutez `https://raw.githubusercontent.com/lauvigne/architecture-as-code/skill-distribution/opencode/` au tableau `skills` dans `opencode.json`. |
| IBM Bob | Extrayez le ZIP `architecture-as-code-skill-ibm-bob` de la [dernière version](https://github.com/lauvigne/architecture-as-code/releases/latest) à la racine de votre projet. La skill se trouve dans `.bob/skills/architecture-archimate/`. |

</details>

### 2. Demander une vue à l’agent

Ouvrez votre agent dans le dépôt du projet et donnez-lui cette consigne.

> Utilise la skill `architecture-archimate` pour documenter les services applicatifs exposés par ce projet et les composants qui les réalisent. Appuie-toi sur le code, la configuration et la documentation. Réutilise le modèle ArchiMate du projet s’il existe. Cite tes sources et signale les points à confirmer. Ajoute la vue à un document Markdown, valide les fichiers avec le CLI de la skill et génère un SVG.

### 3. Consulter le résultat

Ouvrez le SVG ou demandez à votre agent de lancer l’aperçu local de la skill. Le navigateur affiche le Markdown et permet d’explorer son diagramme interactif ou d’imprimer le document en PDF. [Guide de prévisualisation](docs/specifications/preview.md)

## Créer un diagramme de contexte C4

Le portail de la bibliothèque permet aux lecteurs de réserver des livres et utilise un service de notification externe pour envoyer les confirmations. Utilisez la même skill pour représenter ces interactions dans un diagramme de contexte C4.

### 1. Demander à l’agent de créer le diagramme

> Utilise la skill `architecture-archimate` pour créer un diagramme de contexte C4 du portail de la bibliothèque. Un lecteur utilise le portail pour réserver des livres, et le portail envoie les confirmations de réservation par courriel via un service de notification externe. Représente ces trois participants et les deux relations orientées. Place le modèle et la vue dans `library-context.md`, avec `context` comme identifiant du bloc de vue. Utilise les types C4 intégrés. Valide le document avec le CLI de la skill et génère `library-context.svg`.

<details>
<summary>Exemple de fichier library-context.md</summary>

````markdown
# Portail de la bibliothèque

~~~c4-model
{
  "nodes": [
    {"id": "reader", "type": "person", "label": "Lecteur"},
    {"id": "portal", "type": "softwaresystem", "label": "Portail de la bibliothèque"},
    {"id": "notifications", "type": "existingsystem", "label": "Service de notification"}
  ],
  "edges": [
    {"from": "reader", "to": "portal", "label": "Réserve des livres"},
    {"from": "portal", "to": "notifications", "label": "Demande l’envoi d’un courriel de confirmation"}
  ]
}
~~~

~~~c4
{"id": "context", "title": "Contexte du portail de la bibliothèque", "include": ["reader", "portal", "notifications"], "direction": "LR"}
~~~
````

</details>

### 2. Vérifier et consulter le résultat

Pour refaire les vérifications, exécutez ces commandes dans le dossier qui contient `library-context.md`. Donnez à `AAC_SKILL_DIR` le chemin absolu du dossier de la skill installée qui contient `SKILL.md`.

```sh
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" validate library-context.md --json
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" render library-context.md context > library-context.svg
```

La validation doit renvoyer `[]`. Ouvrez le SVG ou demandez à l’agent de lancer l’aperçu local de la skill pour explorer le diagramme dans le navigateur.

## Afficher les diagrammes dans votre outil habituel

Installez l’extension de votre outil, puis ouvrez-y le même document Markdown. Dans OpenCode, installez la **skill** pour travailler sur le modèle avec l’agent et l’**extension OpenCode Desktop** pour afficher les vues dans l’application.

| Outil | Où s’affichent les diagrammes |
| --- | --- |
| [VS Code](extensions/vscode/README.md) | Aperçu Markdown |
| [IntelliJ IDEA](extensions/intellij/README.md) | Aperçu Markdown |
| [OpenCode Desktop](extensions/opencode/README.md) | Lecteur Markdown |
| [Obsidian Desktop](extensions/obsidian/README.md) | Mode Lecture |

[Télécharger les extensions et les paquets de la skill](https://github.com/lauvigne/architecture-as-code/releases/latest)

## Exemples et documentation

- La [vue de services applicatifs](docs/examples/archimate/services.svg) illustre la représentation des services et des composants en ArchiMate.
- Le [document Markdown mixte](docs/examples/mixed/architecture.md) réunit des vues C4 et ArchiMate sur une même page. [Guide Markdown](docs/guides/markdown.md)
- La [documentation du projet](docs/index.md) présente l’architecture, les spécifications des modèles et d’autres exemples.

Utilisez le CLI fourni avec la skill pour valider un modèle, exporter des vues en SVG ou exporter un modèle ArchiMate en XML Open Exchange pour Archi. [Commandes du CLI](extensions/skills/architecture-archimate/SKILL.md#verify-and-deliver)

<details>
<summary>Lancer la galerie interactive depuis une copie du dépôt</summary>

Depuis la racine du dépôt, avec Node.js 22.22.0 ou une version ultérieure et Python 3, exécutez les commandes suivantes.

```sh
npm ci
npm run build
python3 -m http.server 8417 --bind 127.0.0.1
```

Ouvrez la [galerie locale](http://127.0.0.1:8417/docs/examples/) et choisissez le document mixte ou une vue ArchiMate.

</details>

## Contribuer

Compilez le projet en local, lancez les vérifications et préparez une pull request. [Guide de contribution en anglais](CONTRIBUTING.md)
