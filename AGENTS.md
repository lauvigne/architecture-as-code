# Consignes du projet

- Maintenir les comportements documentés et les références de rendu. Consulter la [provenance](docs/provenance.md) pour l’origine du code et des ressources.
- Exécuter `npm run verify` après un changement de code ou de données. Mettre à jour la distribution C4 de compatibilité avec `npm run sync:c4` après un changement de son moteur ou du socle partagé.
- Régénérer le schéma avec `npm run schema` après un changement de contrat ou de catalogue ArchiMate. Utiliser `npm run examples` pour mettre à jour les SVG de référence lorsqu’un changement de rendu est attendu.
- Définir la version commune dans le `package.json` racine. Les manifestes et les paquets la reprennent à la construction.
- Préserver les licences et notices des ressources reprises.
- Rédiger les contenus du projet en français, sauf noms propres, titres originaux et termes techniques usuels.
- Utiliser des messages de commit conformes à Conventional Commits.
