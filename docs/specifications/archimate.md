---
type: Spécification
title: Modèles et vues ArchiMate
description: Contrat JSON des modèles, des relations et des trois modes de rendu.
---

# Modèle ArchiMate

Partir du [modèle de souscription](../examples/archimate/services.json). Le [schéma JSON](../../src/main/resources/archimate/model.schema.json) décrit la forme déclarative recommandée. Le moteur expose ses 61 types d’éléments, 11 relations et 25 points de vue dans `ArchiMate.catalog`.

Conserver des identifiants stables et uniques parmi les concepts, relations et vues. Décrire les éléments dans `elements` avec `id`, `type`, `name`, et éventuellement `documentation`, `properties`, `tags`, `parent` et `style`. Pour une figure alternative, utiliser `figureType: 1`. Une jonction de type `Junction` accepte `junctionType` égal à `and` ou `or`.

Les relations de `relationships` ont un `id`, un `type`, une source `from` et une cible `to`. Les extrémités peuvent référencer d’autres relations. Le suffixe `Relationship` est facultatif. Déclarer le mode d’accès dans `accessType` (0 écriture, 1 lecture, 2 non spécifié, 3 les deux), la force d’influence dans `strength` et l’orientation d’association dans `directed`.

## Définir une vue

| Intention | Déclaration de bloc archimate |
| --- | --- |
| Conserver le placement d’une vue existante | `{"view":"Application Cooperation View"}` |
| Recalculer les mêmes occurrences | `{"view":"Application Cooperation View","layout":"auto","direction":"LR"}` |
| Générer une sélection dans le modèle | `{"include":["layer:application"],"viewpoint":"application_cooperation","routing":"ortho"}` |

Une vue peut aussi être déclarée dans le dictionnaire `views` du modèle et référencée par sa clé. Pour une vue importée, utiliser son identifiant ou son nom unique. Le moteur accepte `TB` et `LR`, avec un routage `ortho` ou `spline`.

Pour une vue générée, `include` vaut par défaut `["*"]`. La liste `exclude` retire des éléments. Les sélecteurs acceptent identifiant, nom unique, `type:ApplicationService`, `layer:business`, `tag:public`, `id.*` pour les enfants, `id.**` pour les descendants, `->id` pour le concept et ses sources et `id->` pour le concept et ses cibles. Le parent sert de groupe quand il figure dans la sélection.

Le point de vue filtre les concepts par défaut. Avec `"viewpointMode":"validate"`, les concepts incompatibles restent visibles et produisent un avertissement. Les [règles du catalogue](../../src/main/resources/archimate/model/data/viewpoints.js) laissent toujours passer les groupes et jonctions.

Le regroupement respecte les extrémités, le sens, le type, les profils et les attributs sémantiques. Une relation ciblée par une autre reste distincte. Utiliser `"aggregate":false` pour tout déplier ou `"expand":["r1"]` pour isoler une relation. Les clés de `labels` et les valeurs de `excludeEdges` sont des identifiants de relations. Les connexions des vues enregistrées restent individuelles.

## Diagnostic

`ArchiMateImport.load(octets)` renvoie un modèle natif. `ArchiMate.computeView(modèle, vue)` produit une scène avec les diagnostics dans `issues`. `ArchiMate.toSVG(scène)` produit le dessin. `ArchiMate.validate(modèle)` contrôle entre autres les références, les jonctions et la [matrice des relations](../../src/main/resources/archimate/model/data/relations-matrix.js). La lecture conserve les objets exploitables. Un fichier illisible ou une vue introuvable produit une erreur explicite.

## Export Open Exchange

`architecture-cli.js export-open-exchange modèle.json` écrit un modèle Open Exchange sur la sortie standard. Les vues déclarées deviennent des diagrammes avec leurs occurrences, dimensions, connexions et points de passage calculés. Les relations restent individuelles pour pouvoir être modifiées dans Archi. Le fichier transporte les éléments, relations, noms, documentations et propriétés. Archi applique ses styles lors de l’import.
