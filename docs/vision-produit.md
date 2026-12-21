# Pourquoi Architecture as Code

*Proposition pour la reprise du prototype.*

## Problème

Quand une architecture évolue, une même décision peut imposer de retoucher plusieurs diagrammes et le texte qui les explique. Si ces éléments sont maintenus séparément, la revue doit reconstituer les liens entre ce qui a changé dans le système, ce que disent les vues et ce que la documentation affirme. Une image seule donne peu de moyens de savoir où le même service apparaît ailleurs ou quelles relations ont été omises pour rendre une vue lisible.

Comment permettre à une équipe de spécifier, de faire évoluer et de relire son architecture au plus près du code, en s’appuyant sur ses modèles existants ?

## Proposition

Le **modèle d’architecture maintenu au plus près du code est la source de vérité pour les concepts et leurs relations**. Architectes et développeurs font évoluer ce modèle et la documentation associée dans le même flux de travail que le code. L’équipe peut créer un modèle déclaratif ou reprendre ses modèles C4 et ArchiMate existants, dont les modèles natifs Archi.

Les vues sont des projections du modèle au service des spécifications. Placées dans le Markdown à côté du texte qu’elles éclairent, elles rendent l’architecture cible visible dès la formulation d’une proposition. Architectes, développeurs et agents s’appuient sur cette documentation commune pour discuter les choix et examiner leurs implications. Une vue C4 peut situer le système et une vue ArchiMate montrer les services et processus impliqués.

La première étape privilégie la reprise, la maintenance et la validation des modèles, avec les vues utiles à la rédaction et à la revue. Dans un second temps, des bibliothèques de points de vue réutilisables permettront de produire des vues adaptées à différents besoins de lecture.

## Publics et usages

| Public proposé | Résultat recherché |
| --- | --- |
| Architectes et développeurs qui maintiennent la documentation | Spécifier ensemble l’architecture cible, modifier les concepts et relations à leur source et examiner les effets dans les vues pendant la revue. |
| Agents qui contribuent aux spécifications | Consulter la même documentation que l’équipe, examiner les relations du modèle et proposer une modification déclarative soumise à la même revue. |
| Équipes qui lisent et relisent les décisions | Comprendre un diagramme en contexte, examiner les relations d’un concept et suivre ses occurrences dans les autres vues. |
| Équipes qui automatisent les contrôles | Obtenir des diagnostics exploitables dans une intégration continue et produire un SVG lorsqu’un support de diffusion le demande. |

## Cycle de vie des référentiels

La reprise de modèles existants et la maintenance au fil des projets demandent des mécanismes de réconciliation pour les référentiels ArchiMate et C4. Lorsqu’une version existante est reprise ou rapprochée d’un modèle de projet, l’équipe doit pouvoir identifier les concepts et relations qui se correspondent, suivre leur provenance et examiner les ajouts, modifications et retraits. Les rapprochements incertains et les changements contradictoires doivent pouvoir être arbitrés par les personnes qui maintiennent les modèles concernés.

La réconciliation doit s’inscrire dans la revue habituelle du dépôt. Un changement de nom ou le déplacement d’un concept doit pouvoir être suivi d’une version à l’autre, et le retrait d’un concept doit rendre visibles les références qui en dépendent. Les règles d’identité et d’autorité entre référentiels restent à préciser dans les spécifications.

## Perspective à l’échelle du système d’information

Le typage des concepts et des relations ArchiMate permet d’exploiter les modèles au-delà de leur rendu visuel. Si les dépôts des projets sont accessibles, leurs modèles peuvent alimenter une représentation du système d’information de l’entreprise, par exemple pour retrouver les applications qui dépendent d’un même service.

Les modèles de projet restent maintenus par leurs équipes, près du code. L’agrégation s’appuie sur la provenance des concepts et sur la réconciliation des correspondances entre référentiels pour rapprocher les éléments communs et suivre leur évolution.

## Parcours de référence proposé

1. Pour spécifier une évolution, une équipe reprend un modèle C4 ou ArchiMate existant et propose une modification du modèle dans le dépôt du projet.
2. Elle place dans la spécification Markdown les vues qui rendent la cible discutable. C4 peut situer le périmètre et ArchiMate préciser les relations entre les services concernés.
3. En revue, l’équipe ou un agent examine les relations du modèle et demande un ajustement. L’auteur modifie la relation à sa source et vérifie que les vues concernées reflètent cette modification à la lecture suivante.
4. Les contrôles automatisés signalent les incohérences du modèle avant l’intégration. En lecture, le parcours Archisurance permet par exemple de suivre le service CIS de « Layered View » à « Business Cooperation View », puis de retrouver le contexte de départ.

## Hypothèses à valider

| Hypothèse | Vérification proposée |
| --- | --- |
| Des vues liées au modèle facilitent la discussion dès la spécification. | Faire relire une proposition d’évolution et vérifier que les personnes en revue peuvent identifier les concepts concernés et retrouver leurs relations dans le modèle. |
| Réutiliser les modèles existants facilite l’adoption. | Rejouer le parcours avec un modèle C4 existant et un modèle Archi existant. Examiner ce qui doit être repris manuellement avant de pouvoir les faire évoluer. |
| Les diagnostics sont utiles au moment de la revue. | Introduire une relation invalide et vérifier qu’un auteur sait la retrouver avec le diagnostic produit. |
| La réconciliation permet de suivre l’évolution d’un référentiel. | Comparer deux versions d’un modèle contenant un concept renommé, un retrait et un rapprochement ambigu. Vérifier que l’auteur peut suivre le premier, repérer les références touchées par le deuxième et arbitrer le troisième. |

La [carte des capacités](capacites-produit.md) relie ce parcours aux comportements du prototype et aux décisions de périmètre à prendre avant de détailler les spécifications.
