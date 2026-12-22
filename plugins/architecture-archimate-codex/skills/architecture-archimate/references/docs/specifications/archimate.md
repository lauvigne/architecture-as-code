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

Les occurrences de concepts importées d’Archi placent leur libellé en haut lorsque `textPosition` est omis. Les positions explicites (haut, milieu ou bas) sont respectées, y compris si le placement est recalculé.

Une expression de libellé fournit le texte avant la mise en page. Ses sauts de ligne explicites sont conservés. Le rendu ajoute un retour uniquement si la largeur estimée de la ligne dépasse l’espace disponible dans la figure, marges et emplacement de l’icône compris.

Pour une vue générée, `include` vaut par défaut `["*"]`. La liste `exclude` retire des éléments. Les sélecteurs acceptent identifiant, nom unique, `type:ApplicationService`, `layer:business`, `tag:public`, `id.*` pour les enfants, `id.**` pour les descendants, `->id` pour le concept et ses sources et `id->` pour le concept et ses cibles. Le parent sert de groupe quand il figure dans la sélection.

Le point de vue filtre les concepts par défaut. Avec `"viewpointMode":"validate"`, les concepts incompatibles restent visibles et produisent un avertissement. Les [règles du catalogue](../../src/main/resources/archimate/model/data/viewpoints.js) laissent toujours passer les groupes et jonctions.

Le regroupement respecte les extrémités, le sens, le type, les profils et les attributs sémantiques. Une relation ciblée par une autre reste distincte. Utiliser `"aggregate":false` pour tout déplier ou `"expand":["r1"]` pour isoler une relation. Les clés de `labels` et les valeurs de `excludeEdges` sont des identifiants de relations. Les connexions des vues enregistrées restent individuelles.

Dans une vue générée ou importée, l’imbrication d’un enfant direct dans son parent masque par défaut le trait d’agrégation ou de composition entre ces occurrences. Les liens qui servent d’extrémité à une autre connexion restent dessinés. Ajouter `"showNestedRelationships":true` à la vue pour réafficher les traits. Le modèle et l’export Open Exchange conservent les relations.

## Diagnostic

`ArchiMateImport.load(octets)` renvoie un modèle natif. `ArchiMate.computeView(modèle, vue)` produit une scène avec les diagnostics dans `issues`. `ArchiMate.toSVG(scène)` produit le dessin. `ArchiMate.validate(modèle)` contrôle entre autres les références, les jonctions et la [matrice des relations](../../src/main/resources/archimate/model/data/relations-matrix.js). La lecture conserve les objets exploitables. Un fichier illisible ou une vue introuvable produit une erreur explicite.

## Export Open Exchange

`architecture-cli.js export-open-exchange modèle.json` écrit un modèle Open Exchange sur la sortie standard. Les vues déclarées deviennent des diagrammes avec leurs occurrences, dimensions, connexions et points de passage calculés. Les relations restent individuelles pour pouvoir être modifiées dans Archi. Le fichier transporte les éléments et les relations avec leurs noms, documentations et propriétés, ainsi que le nom du modèle et les métadonnées des vues prises en charge. Archi applique ses styles lors de l’import.

| Information | Comportement de l’export |
| --- | --- |
| Documentation et propriétés du modèle | Omises. |
| Point de vue associé à un diagramme | Omis. |
| Étiquettes déclaratives | Omises. Les libellés de relations personnalisés dans une vue n’ont pas de représentation dans l’export produit. |
| Dossiers du modèle natif | Arborescence omise. Les éléments et relations sont exportés dans leurs collections respectives. |
| Présentation et ressources natives | Position et dimensions des occurrences, connexions, points de passage et texte des notes sont exportés. Les styles, images et réglages de texte ne sont pas repris. Les coordonnées sont arrondies et peuvent être translatées. |
| Identifiants et noms | Les identifiants incompatibles avec les règles XML ou en collision sont adaptés. Un élément sans nom est exporté sans balise `name`. |
| Définitions de propriétés | Les propriétés avec une clé sont exportées. Leurs définitions sont déclarées comme chaînes. |

Pour réintégrer des changements dans Archi, importer le XML dans un modèle de travail et reporter les changements retenus dans le modèle natif de référence.
