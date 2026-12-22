# Provenance de la reprise

La reprise s’appuie sur une copie locale du prototype, alors non versionné sous `docs/wip/tools/architecture-as-code/` dans le dépôt `sdlc-agentic`, et sur les ressources historiques de `likeC4`. Les empreintes identifient les fichiers examinés lors de la reprise.

| Ensemble | Fichiers | Empreinte SHA-256 |
| --- | ---: | --- |
| Sources et tests du prototype | 62 | `f6b820759684905e864461b323774e7c4af77bd77c8db306f6032644ca9be726` |
| Extension OpenCode | 8 | `c54edf776e1379acf4174de4c3d05a711836371d0ff51d86b3f4f045ff03f5bd` |
| Extension IntelliJ | 7 | `00d3af4311470714e2ec50e83baa576f1b199d8f403a9f5ac0d98962b1e05b82` |
| Références historiques C4 | 41 | `3a999c7850348cc31e8475b27fc7c2e45e7722d31ea77aeefc8737a1ba8e8375` |

Le calcul concatène chaque chemin relatif encodé en UTF-8, un octet nul et l’empreinte binaire du contenu avant de calculer le SHA-256 final.

## Vérification initiale de la reprise — 21 décembre 2026

Les résultats, versions et alertes de cette section décrivent la vérification initiale avec Node 26.14.0. Les essais complémentaires dans les applications hôtes sont suivis dans le [plan de remédiation](plan-remediation.md#t29).

- Dans un clone local isolé, `npm ci` et `npm run verify` réussissent avec 53 tests. Les douze SVG C4, les scénarios sur les 17 vues Archisurance et les contrôles du schéma et des SVG ArchiMate sont couverts. La synchronisation C4 produit la même distribution de compatibilité dans le clone.
- La CLI valide le document mixte sans diagnostic et exporte le bloc C4 en SVG. Dans Chrome, la galerie HTTP charge les deux diagrammes. La sélection de CIS, le passage à « Business Cooperation View » et le retour restaurent la vue et le zoom précédents.
- Le paquet OpenCode est assemblé et ses scénarios passent en VM.
- Le ZIP IntelliJ est construit et `verifyPluginStructure` réussit avec Java 21 et Gradle 9.8.2. Le descripteur reprend l’identifiant `architectureascode.markdown` pour respecter la validation de la plateforme.
- Les versions du verrou npm du prototype ont été conservées. L’installation signale 23 vulnérabilités dans l’arbre de dépendances, dont 7 classées élevées.
