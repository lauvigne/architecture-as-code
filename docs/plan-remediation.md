# Plan de remédiation

*Plan du 22 décembre 2026, complété par les décisions validées. Analyse menée sur `f8edfd1` et les modifications locales, commitées depuis dans `7e2e97a`.*

## Constats initiaux

Au moment de l’analyse, le socle est sain : `npm ci` et `npm run verify` réussissent dans une copie isolée (58 tests, Node 22.24), et les liens relatifs de la documentation sont valides. Le suivi porte sur quatre points.

1. **La CLI reconnaît les modèles C4 chargés par inclusion.** La validation et le rendu déterminent la notation après résolution de `$include`.
2. **La vérification entre deux releases est en place.** La CI s’exécute sur chaque push vers `main` et sur chaque pull request.
3. **La publication des extensions reste à intégrer à la release.** Le workflow joint les quatre archives de la skill. La release 0.2.1 doit aussi joindre les trois extensions.
4. **C4 est moins bien traité qu’ArchiMate** dans le lecteur web, les diagnostics et le schéma.

## Critères de priorisation

| Priorité | Sens |
| --- | --- |
| **P0** | Résultat faux, ou risque sur la prochaine publication. À traiter avant le prochain tag. |
| **P1** | Comportement annoncé mais absent ou fragile, ou code livré sans test. |
| **P2** | Documentation ou contrat en décalage avec le code. |
| **P3** | Durcissement et confort. |

Taille : **S** = un fichier ou presque, **M** = plusieurs fichiers avec tests, **L** = lot à découper. À priorité égale, l’ordre des lignes est l’ordre d’exécution proposé.

Preuve : **R** = reproduit par exécution, **L** = constaté à la lecture.

## Vue d’ensemble

Le statut reflète l’avancement après les décisions D1 à D5. Les constats détaillés sous chaque tâche décrivent la situation avant sa mise en œuvre.

| Tâche | Priorité | Taille | Preuve | Dépend de |
| --- | --- | --- | --- | --- |
| ~~[T01](#t01) Commiter la centralisation de la version~~ | Fait | S | R | — |
| ~~[T02](#t02) Vérifier chaque push et pull request~~ | Fait | S | R | — |
| ~~[T03](#t03) Valider les modèles d’un document sans vue~~ | Fait | S | R | — |
| ~~[T04](#t04) Reconnaître un modèle C4 avec `$include`~~ | Fait | S | R | — |
| ~~[T06](#t06) Sélectionner les relations C4 dans le lecteur web~~ | Fait | S | R | — |
| ~~[T07](#t07) Isoler les vues C4 invalides dans l’explorateur~~ | Fait | S | R | — |
| ~~[T08](#t08) Contrôler les vues C4 déclarées depuis un Markdown~~ | Fait | S | R | T03 |
| ~~[T09](#t09) Corriger la collision des identifiants automatiques~~ | Fait | S | R | — |
| ~~[T10](#t10) Aligner le schéma JSON sur le format documenté~~ | Fait | S | R | — |
| ~~[T11](#t11) Tester l’extension VS Code~~ | Fait | M | L | T02 |
| ~~[T12](#t12) Tester la distribution de la skill~~ | Fait | M | L | T02 |
| [T13](#t13) Préparer la release 0.2.1 | Prêt localement | M | L | D2 |
| ~~[T05](#t05) Ajouter la licence du projet~~ | Fait | S | L | D1 |
| ~~[T14](#t14) Documenter les pertes de l’export Open Exchange~~ | Fait | S | R | D3 |
| ~~[T15](#t15) Ajouter VS Code et la skill aux documents de référence~~ | Fait | S | L | — |
| ~~[T16](#t16) Produire de vrais diagnostics C4~~ | Fait | M | R | T04, T08 |
| ~~[T17](#t17) Documenter les écarts entre sélecteurs C4 et ArchiMate~~ | Fait | S | L | D4 |
| ~~[T18](#t18) Corriger l’état décrit dans le README IntelliJ~~ | Fait | S | L | — |
| ~~[T19](#t19) Dater et actualiser la provenance~~ | Fait | S | R | — |
| ~~[T20](#t20) Actualiser `AGENTS.md`~~ | Fait | S | L | D5 |
| ~~[T21](#t21) Adapter le guide Markdown embarqué dans la skill~~ | Fait | S | L | — |
| ~~[T22](#t22) Corriger la commande de construction des extensions~~ | Fait | S | L | — |
| ~~[T23](#t23) Déclarer la version de Node prise en charge~~ | Fait | S | R | T02 |
| [T24](#t24) Réduire les alertes npm | Audit fait | S | R | — |
| ~~[T25](#t25) Faire échouer une injection de version manquée~~ | Fait | S | L | — |
| ~~[T26](#t26) Améliorer l’aide de la CLI~~ | Fait | S | R | — |
| ~~[T27](#t27) Surligner la relation sélectionnée~~ | Fait | S | R | T06 |
| [T28](#t28) Fiabiliser l’adaptateur IntelliJ | Partiel | M | L | — |
| [T29](#t29) Mener les essais dans les applications hôtes | P3 | M | L | T28 |
| ~~[T30](#t30) Épingler les actions GitHub~~ | Fait | S | L | T02 |
| ~~[T31](#t31) Nettoyer les reliquats~~ | Fait | S | L | — |

## Bilan de vérification — 22 décembre 2026

- `npm ci`, `npm run verify` (73 tests) et `npm run package` réussissent dans des copies propres sous Node.js 22.22.0 et 26.14.0.
- T05 et T13. La procédure complète assemble sept paquets avec la version `0.2.0` à sa première vérification. La licence MIT et les notices sont présentes dans chacun. La structure du ZIP IntelliJ est validée avec Java 21 et Gradle 9.8.2. La création et la reprise de release sont simulées localement. La publication GitHub reste à exécuter au moment de la livraison, sous la version `0.2.1`.
- T06 et T27. Un clic sur le tracé ouvre l’explorateur de la relation et surligne le lien en C4 et en ArchiMate dans Chrome.
- T11 et T12. Les tests exercent le paquet VS Code avec un hôte simulé, la CLI extraite de chacune des quatre archives et les relances de publication vers un dépôt Git local.
- T24. L’audit compte 16 alertes (15 modérées, 1 élevée) dans l’arbre de développement du SDK OpenCode. `npm audit fix` et l’essai du SDK 2.6.7 dans une copie isolée ne réduisent pas le total. La mise à niveau signalée pour `tar` sort des plages majeures attendues par ses dépendants. Les alertes restent suivies avec la mise à jour du SDK.
- T28. Le diagnostic d’écart entre blocs a été vérifié dans Chrome avec un pont JCEF simulé, y compris le rétablissement de l’aperçu. Le déplacement des lectures hors du fil de l’interface et les essais natifs T29 restent à faire.

## Décisions validées

| Décision | Question | Choix validé |
| --- | --- | --- |
| **D1** | Sous quelle licence publier le code propre au projet ? | Publier le code propre à `architecture-as-code` sous licence MIT et conserver les licences et notices tierces. |
| **D2** | Que publie chaque release sous la version commune ? | Dès la 0.2.1, joindre les extensions VS Code, OpenCode Desktop et IntelliJ ainsi que les quatre archives de la skill pour Codex, Claude Code, IBM Bob et OpenCode. Mettre à jour la branche `skill-distribution`. L’extension IntelliJ est prête à être publiée dès la 0.2.1. |
| **D3** | Que doit conserver l’export Open Exchange ? | Conserver le comportement actuel et documenter toutes les pertes constatées. Les capacités d’Archi et celles du format Open Exchange diffèrent. |
| **D4** | Faut-il unifier les sélecteurs C4 et ArchiMate ? | Conserver les comportements actuels et documenter les écarts dans un tableau comparatif. |
| **D5** | La phase de reprise du prototype est-elle terminée ? | Clore la reprise et remplacer la consigne de reconstruction par des règles de maintenance dans `AGENTS.md`. |

## P0 — Avant le prochain tag

### T01

**Commiter la centralisation de la version** — fait le 22 décembre 2026 (`7e2e97a`)

- **Résultat.** `package.json` est la seule source de version. La version au moment de la centralisation est `0.2.0` pour les extensions et la skill.
- **Contrôle complémentaire.** `gradle -p extensions/intellij buildPlugin verifyPluginStructure` réussit et produit `architecture-intellij-0.2.0.zip`.

### T02

**Vérifier chaque push et pull request** — fait (`df7d50d`)

- Le workflow exécute `npm ci`, `npm run verify` et `npm run package` en lecture seule sur chaque push vers `main` et sur chaque pull request. [Workflow CI](../.github/workflows/ci.yml)
- Les trois commandes ont réussi sur un push vers `main`. [Exécution sur main](https://github.com/lauvigne/architecture-as-code/actions/runs/51066593460)
- Un test volontairement cassé a fait échouer `npm run verify` sur la PR de test, qui a ensuite été fermée sans fusion. [Exécution sur la PR](https://github.com/lauvigne/architecture-as-code/actions/runs/51067243282) · [PR de test](https://github.com/lauvigne/architecture-as-code/pull/1)

### T03

**Valider les modèles d’un document sans vue** — fait (`412e88d`)

- `validate` contrôle les modèles déclarés dans l’en-tête et les blocs `*-model`, y compris dans un document sans vue. Le lecteur continue de les charger à la demande.
- Deux tests vérifient le diagnostic et le code de sortie `1` pour un type ArchiMate inconnu et un fichier de modèle C4 absent. [CI réussie sur main](https://github.com/lauvigne/architecture-as-code/actions/runs/51070296510)

### T04

**Reconnaître un modèle C4 avec `$include`** — fait (`972a89a`)

- `validate` et `render` détectent la notation après résolution de l’inclusion. Les inclusions natives `.archimate` et `.xml` ont aussi été vérifiées.
- Le test de régression couvre la validation et le rendu SVG d’un modèle C4 inclus. Le scénario ArchiMate `vues.json` du guide passe également. [CI réussie sur main](https://github.com/lauvigne/architecture-as-code/actions/runs/51072310472)

## P1 — Comportements et filets de sécurité

### T06

**Sélectionner les relations C4 dans le lecteur web**

- **Constat.** `web.js` repère une relation par `data-edge`. Le SVG C4 n’émet que `data-from`, `data-to` et `data-relations`. Un clic sur une relation C4 ne la sélectionne donc pas sur le web, dans VS Code et dans IntelliJ, alors que `session.hit()`, utilisé par OpenCode, la trouve.
- **Action.** Adapter `web.js` pour utiliser `data-relations`. Cette option laisse intacts les douze SVG de référence, contrairement à l’ajout de `data-edge` dans le moteur.
- **Fait quand.** Un clic sur une relation C4 ouvre son explorateur, avec un test DOM.

### T07

**Isoler les vues C4 invalides dans l’explorateur**

- **Constat.** Si une seule vue déclarée du modèle C4 est invalide, sélectionner n’importe quel concept échoue avec « Sélecteur inconnu ». Côté ArchiMate, `viewsFor` ignore déjà les vues invalides.
- **Action.** Appliquer la même tolérance dans `session.js`.
- **Fait quand.** Un test sélectionne un concept dans un modèle contenant une vue invalide.

### T08

**Contrôler les vues C4 déclarées depuis un Markdown**

- **Constat.** Pour un Markdown, la CLI contrôle le modèle ArchiMate complet, mais seulement les vues C4 affichées. Une vue cassée dans `views` passe sans diagnostic, alors qu’elle est détectée si l’on valide le JSON directement.
- **Action.** Partager la même fonction de contrôle C4 entre les deux chemins.
- **Fait quand.** Le même modèle donne le même verdict par les deux entrées.

### T09

**Corriger la collision des identifiants automatiques**

- **Constat.** Une vue nommée `view-2` suivie d’une vue sans `id` provoque « Vue dupliquée : view-2 ».
- **Action.** Chercher le prochain identifiant libre, en réservant d’abord les identifiants explicites.
- **Fait quand.** Le cas compile, et un vrai doublon explicite reste refusé.

### T10

**Aligner le schéma JSON sur le format documenté**

- **Constat.** Le schéma exige `elements`, ce qui rejette l’exemple `vues.json` du guide Markdown. Il ne décrit ni `$include` ni `labels`, pourtant documentés.
- **Action.** Dans `src/build/schema.js`, exiger `elements` **ou** `$include`, ajouter les deux champs, puis lancer `npm run schema`.
- **Fait quand.** Un test valide contre le schéma les exemples JSON ArchiMate du dépôt et du guide.

### T11

**Tester l’extension VS Code**

- **Constat.** `extension.js` porte le cache, la surveillance des fichiers et le contrôle d’accès au dossier de travail. Aucun test ne le charge, contrairement à OpenCode.
- **Action.** Simuler l’API `vscode` et couvrir le rendu d’un bloc, l’erreur de compilation, le document non enregistré et le refus d’un chemin ou d’un lien symbolique hors du dossier.
- **Fait quand.** Ces scénarios tournent dans `npm test`.

### T12

**Tester la distribution de la skill**

- **Constat.** `package-skill.js` et `publish-skill.sh` ne sont couverts par aucun test. Le second pousse sur une branche distante.
- **Action.** Contrôler le contenu et la version des quatre archives, exécuter la CLI depuis la skill assemblée, et rejouer la publication sur un dépôt Git temporaire : première publication, relance identique, version antérieure, contenu différent.
- **Fait quand.** Les scénarios tournent en CI sans accès au dépôt distant.

### T13

**Préparer la release 0.2.1**

- **Constat.** Le README annonce une version commune à la skill et aux trois extensions. Le workflow joint seulement les quatre archives de la skill.
- **Action.** Préciser le périmètre dans le README, ajouter au workflow la construction et la publication des trois extensions, dont le ZIP IntelliJ produit par Gradle, et préparer l’entrée de la version `0.2.1` dans le changelog. T29 reste un travail de vérification complémentaire.
- **Fait quand.** La release joint sept paquets à la version du `package.json` racine, soit les trois extensions et les quatre archives de la skill indiquées en D2. La branche `skill-distribution` fournit les fichiers d’installation de la même version.

## P2 — Documentation et contrats

### T05

**Ajouter la licence du projet**

- **Constat.** Aucun fichier `LICENSE` à la racine ni champ `license` dans `package.json`. Les notices des composants tiers sont présentes, mais les droits sur le code propre au projet ne sont pas précisés, alors que la skill est prévue pour être distribuée. Le VSIX est construit avec `--skip-license`.
- **Action.** Avant l’ouverture du dépôt, ajouter la licence MIT dans `LICENSE`, renseigner les manifestes et joindre la licence aux paquets.
- **Fait quand.** Chaque archive contient la licence du projet et les notices tierces.

### T14

**Documenter les pertes de l’export Open Exchange**

- **Constat.** La documentation du modèle, les points de vue, les étiquettes et l’arborescence des dossiers sont absents de l’export. L’export d’Archisurance illustre la perte des points de vue déclarés dans la source. Un élément sans nom est exporté sans balise `name`.
- **Action.** Recenser et documenter les pertes de l’export actuel dans la spécification ArchiMate. Expliquer les écarts à prendre en compte lors d’un aller-retour entre Archi et Open Exchange. Conserver le comportement de l’exporteur.
- **Fait quand.** La spécification indique ce que le XML conserve et répertorie toutes les pertes constatées avec l’export actuel.

### T15

**Ajouter VS Code et la skill aux documents de référence**

- **Constat.** `guides/index.md`, `architecture.md` et `capacites-produit.md` ne mentionnent pas VS Code. La carte des capacités ne cite ni la skill, ni l’export Open Exchange dans `commandes`, et présente IntelliJ comme le troisième hôte.
- **Action.** Compléter ces trois documents et la règle d’accès aux fichiers de chaque hôte.
- **Fait quand.** Les quatre hôtes, la CLI et la skill apparaissent partout où la liste est donnée.

### T16

**Produire de vrais diagnostics C4**

- **Constat.** La validation C4 s’arrête à la première erreur et l’attribue au fichier. Un type inconnu ne produit aucun avertissement. ArchiMate renvoie la liste complète avec l’identifiant de chaque objet.
- **Action.** Ajouter `C4.validate(modèle, spécification)` au même format que `ArchiMate.validate`, avec un avertissement pour les types absents de la spécification.
- **Fait quand.** Un modèle avec trois défauts renvoie trois diagnostics identifiés.

### T17

**Documenter les écarts entre sélecteurs C4 et ArchiMate**

- **Constat.** `*` désigne les racines en C4 et tous les éléments en ArchiMate. Le routage par défaut est `spline` en C4 et `ortho` en ArchiMate. Chaque spécification décrit son comportement sans signaler l’autre.
- **Action.** Conserver la sémantique actuelle des sélecteurs. Ajouter un tableau comparatif dans `specifications/index.md`. Donner à `c4.md` le même en-tête que `archimate.md`.
- **Fait quand.** Les différences de sélecteurs et de valeurs par défaut se lisent au même endroit.

### T18

**Corriger l’état décrit dans le README IntelliJ**

- **Constat.** Le README indique que les erreurs sont visibles dans la console du navigateur embarqué. `intellij-adapter.js` affiche aussi un message sous le premier bloc.
- **Action.** Décrire l’affichage actuel des erreurs et actualiser les mentions du statut expérimental ou de prototype dans le README de l’extension et le README racine.
- **Fait quand.** Les README décrivent l’extension IntelliJ prête à être distribuée et indiquent où ses erreurs s’affichent.

### T19

**Dater et actualiser la provenance**

- **Constat.** `provenance.md` annonce 53 tests, 23 vulnérabilités et un essai sous IntelliJ 2025.3. On compte aujourd’hui 58 tests et 16 vulnérabilités, et la cible est 2025.2. Ces chiffres sont historiques, mais rien ne les date.
- **Action.** Dater la section et l’indiquer comme un constat figé. Déplacer les essais restants vers T29.
- **Fait quand.** Aucun chiffre ne peut être pris pour l’état courant.

### T20

**Actualiser `AGENTS.md`**

- **Constat.** La première consigne demande encore de reconstruire progressivement le projet depuis le prototype. Les commandes de contrôle n’y figurent pas.
- **Action.** Remplacer la consigne de reconstruction par les règles de maintenance. Indiquer quand lancer `npm run verify`, `npm run sync:c4`, `npm run schema` et `npm run examples`, et rappeler que la version est définie dans le `package.json` racine. Conserver le lien vers la provenance ainsi que les consignes sur les licences et notices.
- **Fait quand.** Un agent peut contribuer sans consulter l’historique.

### T21

**Adapter le guide Markdown embarqué dans la skill**

- **Constat.** La section « Intégrer le lecteur web » demande de copier `target/dist/` et `viewer.css`. La skill ne contient ni l’un ni l’autre.
- **Action.** Déplacer cette section dans un guide séparé, non embarqué.
- **Fait quand.** Le guide embarqué ne cite que des fichiers présents dans la skill.

### T22

**Corriger la commande de construction des extensions**

- **Constat.** Les README VS Code et OpenCode demandent `npm run package`, qui sert désormais à distribuer la skill. `npm run build` suffit à assembler les extensions.
- **Action.** Remplacer la commande dans les deux guides.
- **Fait quand.** Les deux procédures fonctionnent depuis un clone neuf avec `npm run build`.

## P3 — Durcissement et confort

### T23

**Déclarer la version de Node prise en charge.** La CI utilise Node 26, le README aussi, et `package.json` ne déclare rien. `verify` passe sous Node 22.24. Ajouter `engines` et tester la version minimale en CI. **Fait quand** la version annoncée est celle qui est testée.

### T24

**Réduire les alertes npm.** `npm audit` signale 16 vulnérabilités (15 modérées, 1 élevée), toutes dans l’arbre de `@opencode/plugin`, qui sert aux tests. Aucune ne touche les bibliothèques embarquées dans les distributions. Appliquer les correctifs compatibles et consigner le reste. **Fait quand** chaque alerte restante est justifiée.

### T25

**Faire échouer une injection de version manquée.** `build.js` remplace `@version@` par un `replace` qui ne signale rien si le motif change. La skill est contrôlée ensuite, le manifeste OpenCode ne l’est pas. **Fait quand** le build échoue si un `@version@` subsiste.

### T26

**Améliorer l’aide de la CLI.** Sans argument ou avec `--help`, la sortie commence par « error undefined Usage ». **Fait quand** `--help` affiche l’aide avec le code 0 et qu’une erreur d’usage n’affiche plus `undefined`.

### T27

**Surligner la relation sélectionnée.** `session.markup()` n’entoure que les nœuds. Une relation sélectionnée ouvre l’explorateur sans repère sur le dessin. **Fait quand** son tracé est mis en évidence dans les deux notations.

### T28

**Fiabiliser l’adaptateur IntelliJ.** Si le nombre de blocs affichés diffère du nombre de vues compilées, `refresh` abandonne sans message. Les lectures de fichiers passent par `invokeLater`, donc par le fil de l’interface, toutes les deux secondes. **Fait quand** l’écart est signalé et que les lectures se font hors de ce fil.

### T29

**Mener les essais dans les applications hôtes.** La provenance laisse ouverts les essais dans OpenCode Desktop et dans l’aperçu IntelliJ. **Fait quand** les résultats sont consignés avec la date et la version de l’application.

### T30

**Épingler les actions GitHub.** Le workflow de release dispose de `contents: write` et référence `checkout@v4` et `setup-node@v4` par tag mobile. **Fait quand** les actions sont fixées par empreinte de commit.

### T31

**Nettoyer les reliquats.** `.gitignore` exclut encore `docs/migration/`, dossier dont les références ont été retirées. Le groupe Gradle vaut `org.example.architecture`. **Fait quand** ces valeurs sont retirées ou choisies volontairement.

## Lots proposés

1. **Fiabiliser** — T02 à T04 terminées avant le prochain tag.
2. **Mettre C4 à niveau** : T06 à T09, puis T16 et T27.
3. **Sécuriser les livraisons** : T11 à T13, T25 et T30.
4. **Aligner les contrats et la documentation** : T10, T14, T15, T17 à T22.
5. **Préparer l’ouverture du dépôt** : T05.
6. **Terminer** : tâches restantes.

## Points à challenger

- **T05 en P2** doit être terminée avant l’ouverture du dépôt.
- **T11 et T12 en P1** pourraient passer en P0 si une nouvelle version des extensions est prévue rapidement.
- **T16** peut être traitée avec T08 pour regrouper les travaux restants sur la validation C4.

## Vérifications restantes

La publication effective de la 0.2.1 dépend du tag de livraison. Les essais natifs dans OpenCode Desktop et IntelliJ restent suivis par T29.
