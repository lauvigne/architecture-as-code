---
type: Architecture
title: Architecture as Code
description: Circulation des modèles entre les moteurs SVG et les lecteurs Markdown.
---

# Du modèle au diagramme

Le [lecteur Markdown](../src/main/markdown/index.js) résout les chemins par rapport au fichier qui les déclare. Pendant une compilation, les blocs partagent un cache de lectures et un modèle par notation. L’hôte fournit l’accès aux fichiers. Le navigateur limite les requêtes à son origine, OpenCode limite les chemins au projet et la CLI lit les fichiers locaux.

Le [moteur C4](../src/main/c4/index.js) projette les relations sur les niveaux d’abstraction visibles. Le [moteur ArchiMate](../src/main/archimate/index.js) distingue le concept sémantique, son occurrence et sa connexion graphique. Un concept peut apparaître plusieurs fois. Les relations peuvent désigner une autre relation. Les connexions secondaires se rattachent au milieu du tracé de la connexion visée.

Pour une vue calculée, le [socle](../src/main/core/layout.js) traite les groupes de l’intérieur vers l’extérieur. Il inverse temporairement les arcs qui ferment des cycles, classe les sommets par plus long chemin, applique seize balayages barycentriques alternés et affecte les coordonnées par régression isotonique pondérée. Le routage pénalise les coudes et les croisements et évite les nœuds et les en-têtes. Chaque notation fournit les dimensions de ses figures.

Pour une vue native, le moteur additionne les positions relatives des parents et reconstruit les tracés depuis les points de passage. La typographie SVG, le retour à la ligne et le recalcul des tracés automatiques peuvent différer d’Archi. Le moteur conserve la géométrie des occurrences enregistrées. Les effets de sélection sont ajoutés par la [session de lecture](../src/main/viewer/session.js).

## Origine et maintenance

Les figures, le catalogue, les règles, les expressions de libellés, les légendes et le lecteur XML proviennent du dépôt local `archi-online`, révision `6205a6a52b42cec4c990c8c992a25c0c0aa243fe`. L’exemple Archisurance provient de son répertoire `public/examples`. Voir la [licence et les mentions](../src/main/resources/archimate/LICENSE.txt). La génération traduit les figures en appels à un constructeur SVG local. Elle conserve les règles du dépôt sans dépendance d’exécution à React.

Le script [generate.js](../src/build/generate.js) prend le chemin du clone en argument. Examiner le diff après chaque changement de révision, puis lancer `npm run schema` et les vérifications. Le clone n’intervient pas dans la construction courante.

Le [module d’import](../src/main/importers/index.js) détecte XML et ZIP par leur contenu et attend `model.xml` à la racine d’une archive. Il accepte les images matricielles sous `images/`, convertit la première page TIFF en PNG, refuse les DTD et limite la taille des archives. Le lecteur SAX construit un arbre sans références circulaires. Il ne lit pas le format Open Exchange. Les licences de l’importateur sont regroupées dans `target/dist/NOTICES.txt`.

Le lecteur web insère le SVG dans le document. OpenCode transforme les libellés en contours Inter et convertit les coordonnées du pointeur en tenant compte des marges autour du SVG. La couverture des caractères dépend des glyphes embarqués. La version native du lecteur emploie une surface par diagramme.
