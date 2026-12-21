# Provenance de la reprise

La référence est la copie locale du prototype sous `sdlc-agentic/docs/wip/tools/architecture-as-code/` et les ressources historiques du dossier voisin `likeC4/`. Le prototype est non suivi dans le dépôt source. Les empreintes identifient les fichiers locaux examinés, des chemins triés aux contenus d’origine.

| Ensemble | Fichiers | Empreinte SHA-256 |
| --- | ---: | --- |
| Sources et tests du prototype | 62 | `f6b820759684905e864461b323774e7c4af77bd77c8db306f6032644ca9be726` |
| Extension OpenCode | 8 | `c54edf776e1379acf4174de4c3d05a711836371d0ff51d86b3f4f045ff03f5bd` |
| Extension IntelliJ | 7 | `00d3af4311470714e2ec50e83baa576f1b199d8f403a9f5ac0d98962b1e05b82` |
| Références historiques C4 | 41 | `3a999c7850348cc31e8475b27fc7c2e45e7722d31ea77aeefc8737a1ba8e8375` |

Le calcul concatène chaque chemin relatif encodé en UTF-8, un octet nul et l’empreinte binaire du contenu avant de calculer le SHA-256 final.

La vérification initiale `npm run verify` réussit avec Node 26.14.0 dans une copie temporaire. Elle exécute 53 tests et contrôle le schéma ArchiMate et les SVG d’exemple. La vérification native dans les applications Desktop est distincte.

## Vérification de la reprise

- Dans un clone local isolé, `npm ci` et `npm run verify` réussissent avec 53 tests. Les douze SVG C4, les scénarios sur les 17 vues Archisurance et les contrôles du schéma et des SVG ArchiMate sont couverts. La synchronisation C4 produit la même distribution de compatibilité dans le clone.
- La CLI valide le document mixte sans diagnostic et exporte le bloc C4 en SVG. Dans Chrome, la galerie HTTP charge les deux diagrammes. La sélection de CIS, le passage à « Business Cooperation View » et le retour restaurent la vue et le zoom précédents.
- Le paquet OpenCode est assemblé et ses scénarios passent en VM. L’essai dans OpenCode Desktop 2.6.4 reste à faire. La version installée est 2.6.6.
- Le ZIP IntelliJ est construit et `verifyPluginStructure` réussit avec Java 21 et Gradle 9.8.2. Le descripteur reprend l’identifiant `architectureascode.markdown` pour respecter la validation de la plateforme. L’essai de l’aperçu avec JCEF dans IntelliJ IDEA 2025.3 reste à faire. La version installée est 2026.3.1.
- Les versions du verrou npm du prototype ont été conservées. L’installation signale 23 vulnérabilités dans l’arbre de dépendances, dont 7 classées élevées.
