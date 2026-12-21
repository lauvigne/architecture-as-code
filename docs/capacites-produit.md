# Carte des capacités

*Proposition de découpage pour les spécifications. Les cas de référence servent à vérifier les comportements repris du prototype et les capacités à développer.*

Dans la [vision produit](vision-produit.md), le modèle maintenu au plus près du code est la source de vérité pour les concepts et les relations. La première étape permet de reprendre ces modèles, de les faire évoluer et de les relire dans les spécifications. La deuxième étape exploite les modèles des projets à l’échelle du système d’information.

## Première étape — Maintenir les modèles près du code

| Identifiant | Capacité et résultat attendu | Dépendances | Cas de référence |
| --- | --- | --- | --- |
| `modeles` | Charger et valider un modèle déclaratif C4 ou ArchiMate versionné avec le code. Donner accès aux identifiants, aux types des concepts et des relations, et aux diagnostics. | — | Deux concepts Archisurance « Unix Server » portant le même libellé gardent des identifiants distincts. |
| `import-archi` | Ouvrir un modèle natif Archi XML ou ZIP avec ses vues, leur géométrie et les ressources incorporées. | `modeles` | Les versions XML et ZIP du jeu de référence donnent accès au modèle et à ses vues. |
| `reconciliation-referentiels` | Comparer des versions ou rapprocher une source reprise et un modèle de projet, en ArchiMate comme en C4. Suivre la provenance, établir les correspondances et soumettre les ajouts, modifications, retraits et conflits à la revue du projet. | `modeles`, `import-archi` pour les sources natives | Pour chaque notation, suivre un concept renommé, repérer les références touchées par un retrait et soumettre une correspondance ambiguë à arbitrage. |
| `rendu-vues` | Produire le SVG d’une vue. Pour ArchiMate, restituer une disposition enregistrée, recomposer une vue existante ou calculer une vue issue d’une sélection de concepts. | `modeles` | Comparer les douze SVG de référence C4 et vérifier la fidélité des 17 vues Archisurance en mode restitution. |
| `documents-markdown` | Résoudre les modèles et les déclarations de vues d’un document, qu’ils soient intégrés ou référencés. Préparer chaque bloc à sa position dans le texte. | `modeles`, `import-archi` pour les sources natives | Ouvrir un document mixte et résoudre une inclusion relative au fichier qui la déclare. |
| `lecture-interactive` | Consulter les vues dans leur contexte, inspecter un concept et naviguer avec un historique propre à chaque bloc. | `documents-markdown`, `rendu-vues` | Sélectionner CIS, suivre son occurrence dans une autre vue et revenir en retrouvant l’état précédent. |
| `commandes` | Valider un document ou un modèle et exporter une vue en SVG depuis la ligne de commande. | `documents-markdown`, `rendu-vues` | Valider un document mixte, obtenir des diagnostics JSON et vérifier le code de sortie sur une erreur et sur un avertissement seul. |

Le premier parcours à démontrer consiste à reprendre un modèle existant, à réconcilier une évolution avec le modèle versionné dans le dépôt et à examiner ses effets dans les vues de la spécification.

## Deuxième étape — Exploiter les modèles à l’échelle du SI

| Identifiant | Capacité et résultat attendu | Dépendances | Cas de référence |
| --- | --- | --- | --- |
| `agregation-si` | Constituer une représentation du SI à partir des modèles ArchiMate des dépôts accessibles. Relier les concepts communs selon les correspondances arbitrées et conserver leur provenance jusqu’au projet source. | `modeles`, `reconciliation-referentiels` | À partir de deux dépôts, retrouver les applications de chaque projet qui dépendent d’un même service et retrouver les déclarations à leur source. |
| `bibliotheques-points-de-vue` | Réutiliser des définitions de points de vue pour produire des vues adaptées à différents besoins, sur les modèles de projet ou sur le modèle agrégé. | `modeles`, `rendu-vues`, `agregation-si` pour les vues à l’échelle du SI | Appliquer une même définition de point de vue à deux modèles de projet puis au modèle agrégé et vérifier les concepts et relations retenus. |

## Ordre proposé pour les spécifications

Commencer par `modeles` et le contrat d’accès aux concepts, aux relations et aux diagnostics. Détailler ensuite `import-archi` et `reconciliation-referentiels` pour couvrir la reprise et la revue des évolutions. Les contrats de `rendu-vues` et de `documents-markdown` servent ensuite à présenter le modèle dans les spécifications et alimentent `lecture-interactive` et `commandes`.

Pour la deuxième étape, `agregation-si` s’appuie sur les règles de réconciliation établies au niveau des projets. Les `bibliotheques-points-de-vue` peuvent être spécifiées sur un modèle de projet et étendues au modèle agrégé lorsque celui-ci est disponible.

Le placement et le routage communs servent `rendu-vues`. Les lecteurs web et OpenCode Desktop sont les hôtes de référence proposés pour `lecture-interactive`. Le prototype IntelliJ fournit un troisième cas d’intégration à évaluer.

## Questions de périmètre

- Quels identifiants et informations de provenance peut-on conserver selon les sources, et qui arbitre les correspondances ambiguës dans un projet puis entre projets ?
- Quels hôtes doivent être vérifiés pour la première livraison ? Le plan du prototype cible le web et OpenCode Desktop. Le prototype IntelliJ est expérimental.

## Références de reprise

Le prototype se trouve dans `../sdlc-agentic/docs/wip/tools/architecture-as-code/` depuis la racine du dépôt. Son `doc/PLAN.md` décrit les comportements attendus, `doc/guides/markdown.md` décrit le contrat Markdown et `src/test/architecture.test.js` ainsi que `src/test/opencode.test.js` fournissent les scénarios de référence. Les spécifications détaillées reprendront les critères vérifiables de ces scénarios.
