# Architecture as Code

Décrire les concepts une fois, puis placer des vues C4 et ArchiMate dans le Markdown. Le navigateur et les intégrations OpenCode et VS Code calculent le SVG à la lecture. Chaque diagramme propose la navigation, la sélection et le zoom.

## Essayer la galerie

Depuis la racine du dépôt, avec Node et npm (vérifié sous Node 26), exécuter les commandes suivantes.

```sh
npm ci
npm run verify
python3 -m http.server 8417 --bind 127.0.0.1
```

Ouvrir [la galerie locale](http://127.0.0.1:8417/docs/examples/). Dans le [document mixte](docs/examples/mixed/architecture.md), sélectionner **CIS**, ouvrir **Business Cooperation View** puis revenir avec **Layered View**. Le second diagramme reste en place. Le menu donne aussi accès aux 17 vues Archisurance et à leur recomposition.

[Guide Markdown](docs/guides/markdown.md) · [Installation OpenCode](extensions/opencode/README.md) · [Installation VS Code](extensions/vscode/README.md) · [Prototype IntelliJ](extensions/intellij/README.md) · [Spécification JSON](docs/specifications/archimate.md) · [Architecture](docs/architecture.md) · [Vision produit](docs/vision-produit.md) · [Carte des capacités](docs/capacites-produit.md)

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

## Développement

- `npm run verify` construit les distributions, exécute les tests du dépôt et les régressions historiques C4, puis contrôle les références SVG et le schéma.
- `npm run sync:c4` actualise le fichier de distribution de compatibilité `src/test/compat/c4/c4-renderer.js` après une modification du socle ou des sources C4.
- `npm run examples` renouvelle les trois SVG ArchiMate de comparaison. `npm run schema` renouvelle le schéma déclaratif.
- `npm run clean` retire les résultats générés sous `target/`. Les exemples et leurs modèles restent disponibles.

Les tests du plugin reproduisent le contrat de l’hôte en VM. Le [guide OpenCode](extensions/opencode/README.md) décrit le contrôle complémentaire dans l’application native.
