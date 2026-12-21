# Compatibilité historique C4

Ce dossier reprend les points d’entrée de l’ancien prototype C4 qui servent aux tests de non-régression. Les tests exécutent les moteurs, la publication Markdown et le plugin historiques en s’appuyant sur leurs propres ressources de référence.

Depuis la racine du dépôt, `npm run sync:c4` reconstruit le moteur et actualise ici la distribution historique. `npm run verify` vérifie la correspondance entre les deux fichiers et exécute les suites de compatibilité.

La publication historique s’utilise avec `node src/test/compat/c4/c4-cli.js build` et la vérification avec `node src/test/compat/c4/c4-cli.js check`. Le moteur et les commandes Architecture as Code sont décrits dans le [guide de démarrage](../../../../README.md).
