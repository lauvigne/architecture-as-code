# Plan de remédiation

*Proposition du 22 décembre 2026, à challenger. Analyse menée sur `f8edfd1` et les modifications locales, commitées depuis dans `7e2e97a`.*

## Synthèse

Le socle est sain : `npm ci` et `npm run verify` réussissent dans une copie isolée (58 tests, Node 22.24), et les liens relatifs de la documentation sont valides. Les incohérences se concentrent sur quatre points.

1. **La validation peut donner un faux résultat.** `validate` accepte un document dont le modèle est invalide ou absent, et rejette un modèle C4 valide qui utilise `$include`.
2. **La vérification entre deux releases est en place.** La CI s’exécute sur chaque push vers `main` et sur chaque pull request.
3. **La version commune ne correspond pas à ce qui est publié.** Elle couvre quatre livrables, la release n’en publie qu’un.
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

| Tâche | Priorité | Taille | Preuve | Dépend de |
| --- | --- | --- | --- | --- |
| ~~[T01](#t01) Commiter la centralisation de la version~~ | Fait | S | R | — |
| ~~[T02](#t02) Vérifier chaque push et pull request~~ | Fait | S | R | — |
| [T03](#t03) Valider les modèles d’un document sans vue | P0 | S | R | — |
| [T04](#t04) Reconnaître un modèle C4 avec `$include` | P0 | S | R | — |
| [T06](#t06) Sélectionner les relations C4 dans le lecteur web | P1 | S | R | — |
| [T07](#t07) Isoler les vues C4 invalides dans l’explorateur | P1 | S | R | — |
| [T08](#t08) Contrôler les vues C4 déclarées depuis un Markdown | P1 | S | R | T03 |
| [T09](#t09) Corriger la collision des identifiants automatiques | P1 | S | R | — |
| [T10](#t10) Aligner le schéma JSON sur le format documenté | P1 | S | R | — |
| [T11](#t11) Tester l’extension VS Code | P1 | M | L | T02 |
| [T12](#t12) Tester la distribution de la skill | P1 | M | L | T02 |
| [T13](#t13) Préparer la release 1.0.0 | P1 | M | L | D2 |
| [T14](#t14) Traiter les pertes de l’export Open Exchange | P1 | M | R | D3 |
| [T05](#t05) Ajouter la licence du projet | P2 | S | L | D1 |
| [T15](#t15) Ajouter VS Code et la skill aux documents de référence | P2 | S | L | — |
| [T16](#t16) Produire de vrais diagnostics C4 | P2 | M | R | T04, T08 |
| [T17](#t17) Documenter les écarts entre sélecteurs C4 et ArchiMate | P2 | S | L | D4 |
| [T18](#t18) Corriger l’état décrit dans le README IntelliJ | P2 | S | L | — |
| [T19](#t19) Dater et actualiser la provenance | P2 | S | R | — |
| [T20](#t20) Actualiser `AGENTS.md` | P2 | S | L | D5 |
| [T21](#t21) Adapter le guide Markdown embarqué dans la skill | P2 | S | L | — |
| [T22](#t22) Corriger la commande de construction des extensions | P2 | S | L | — |
| [T23](#t23) Déclarer la version de Node prise en charge | P3 | S | R | T02 |
| [T24](#t24) Réduire les alertes npm | P3 | S | R | — |
| [T25](#t25) Faire échouer une injection de version manquée | P3 | S | L | — |
| [T26](#t26) Améliorer l’aide de la CLI | P3 | S | R | — |
| [T27](#t27) Surligner la relation sélectionnée | P3 | S | R | T06 |
| [T28](#t28) Fiabiliser l’adaptateur IntelliJ | P3 | M | L | — |
| [T29](#t29) Mener les essais dans les applications hôtes | P3 | M | L | T28 |
| [T30](#t30) Épingler les actions GitHub | P3 | S | L | T02 |
| [T31](#t31) Nettoyer les reliquats | P3 | S | L | — |

## Décisions à prendre

| Décision | Question | Proposition |
| --- | --- | --- |
| **D1** | Sous quelle licence publier le code propre au projet ? | MIT, comme les composants `archi-online` et LikeC4 repris. Choix à confirmer par le titulaire des droits. |
| **D2** | La version commune engage-t-elle les quatre livrables ? | Oui, et la release joint aussi les paquets VS Code et OpenCode. IntelliJ reste joint seulement après T29, car il est décrit comme expérimental et passerait de 0.1.4 à 1.0.0. |
| **D3** | Que doit conserver l’export Open Exchange ? | Exporter la documentation du modèle et le point de vue. Documenter les autres pertes. |
| **D4** | Faut-il unifier les sélecteurs C4 et ArchiMate ? | Non à court terme : ce serait une rupture de format. Documenter l’écart. |
| **D5** | La phase de reprise du prototype est-elle terminée ? | Oui, au vu de l’historique. Remplacer la consigne par des règles de maintenance. |

## P0 — Avant le prochain tag

### T01

**Commiter la centralisation de la version** — fait le 22 décembre 2026 (`7e2e97a`)

- **Résultat.** `package.json` est la seule source de version. La version courante est `0.2.0` pour les extensions et la skill.
- **Reste à contrôler.** Le build Gradle, non exécuté pendant cette analyse : `gradle -p extensions/intellij buildPlugin verifyPluginStructure`. Le ZIP attendu est `architecture-intellij-0.2.0.zip`.

### T02

**Vérifier chaque push et pull request** — fait (`df7d50d`)

- Le workflow exécute `npm ci`, `npm run verify` et `npm run package` en lecture seule sur chaque push vers `main` et sur chaque pull request. [Workflow CI](../.github/workflows/ci.yml)
- Les trois commandes ont réussi sur un push vers `main`. [Exécution sur main](https://github.com/lauvigne/architecture-as-code/actions/runs/51066593460)
- Un test volontairement cassé a fait échouer `npm run verify` sur la PR de test, qui a ensuite été fermée sans fusion. [Exécution sur la PR](https://github.com/lauvigne/architecture-as-code/actions/runs/51067243282) · [PR de test](https://github.com/lauvigne/architecture-as-code/pull/1)

### T03

**Valider les modèles d’un document sans vue**

- **Constat.** `validate` renvoie `[]` et le code 0 pour un Markdown sans bloc de vue, même si son modèle contient un type inconnu ou si le fichier référencé n’existe pas. `compile` ne charge un modèle que lorsqu’une vue le demande (`src/main/markdown/index.js`).
- **Action.** En validation, résoudre tous les modèles déclarés dans l’en-tête et les blocs `*-model`. Ne pas changer le chargement à la demande pendant la lecture.
- **Fait quand.** Les deux cas renvoient une erreur et un code non nul, avec un test pour chacun.

### T04

**Reconnaître un modèle C4 avec `$include`**

- **Constat.** Un fichier `{"$include":"bigbank.json","views":{…}}` est validé comme de l’ArchiMate et produit des erreurs « Type inconnu : person ». `architecture-cli.js` choisit la notation avant de résoudre l’inclusion, et l’absence de `nodes` vaut ArchiMate.
- **Action.** Déterminer la notation après résolution. Garder le chargement natif pour les inclusions `.archimate` et `.xml`.
- **Fait quand.** `validate` et `render` fonctionnent sur ce fichier, et le scénario ArchiMate `vues.json` du guide reste vert.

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

**Préparer la release 1.0.0**

- **Constat.** Le README annonce une version commune à quatre livrables. Le workflow ne joint que les archives de la skill. L’entrée `0.2.0` du changelog mentionne la version commune.
- **Action.** Après D2, préciser le périmètre de la version dans le README, compléter le workflow et préparer une entrée datée pour la future version `1.0.0` dans le changelog.
- **Fait quand.** Chaque livrable couvert par la version est joint à la release ou explicitement exclu.

### T14

**Traiter les pertes de l’export Open Exchange**

- **Constat.** La documentation du modèle, le point de vue des vues et les étiquettes disparaissent sans avertissement. L’export natif d’Archisurance ne contient aucun point de vue, alors que la source en déclare. L’arborescence des dossiers n’est pas exportée non plus. Un élément sans nom est exporté sans balise `name`. Aucun test ne valide le XML contre le schéma officiel.
- **Action.** Après D3, exporter les champs retenus, documenter les autres dans la spécification et valider le résultat contre le XSD d’Open Exchange. Vérifier à cette occasion si `name` est obligatoire.
- **Fait quand.** Un test contrôle les champs conservés et la conformité au XSD.

## P2 — Documentation et contrats

### T05

**Ajouter la licence du projet**

- **Constat.** Aucun fichier `LICENSE` à la racine ni champ `license` dans `package.json`. Les notices des composants tiers sont présentes, mais les droits sur le code propre au projet ne sont pas précisés, alors que la skill est prévue pour être distribuée. Le VSIX est construit avec `--skip-license`.
- **Action.** Avant l’ouverture du dépôt et après D1, ajouter `LICENSE`, renseigner les manifestes et joindre la licence aux paquets.
- **Fait quand.** Chaque archive contient la licence du projet et les notices tierces.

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
- **Action.** Ajouter un tableau comparatif dans `specifications/index.md`. Donner à `c4.md` le même en-tête que `archimate.md`.
- **Fait quand.** Les différences de sélecteurs et de valeurs par défaut se lisent au même endroit.

### T18

**Corriger l’état décrit dans le README IntelliJ**

- **Constat.** Le README indique que les erreurs sont visibles dans la console du navigateur embarqué. `intellij-adapter.js` affiche aussi un message sous le premier bloc.
- **Action.** Décrire le comportement actuel.
- **Fait quand.** Le README et le code concordent.

### T19

**Dater et actualiser la provenance**

- **Constat.** `provenance.md` annonce 53 tests, 23 vulnérabilités et un essai sous IntelliJ 2025.3. On compte aujourd’hui 58 tests et 16 vulnérabilités, et la cible est 2025.2. Ces chiffres sont historiques, mais rien ne les date.
- **Action.** Dater la section et l’indiquer comme un constat figé. Déplacer les essais restants vers T29.
- **Fait quand.** Aucun chiffre ne peut être pris pour l’état courant.

### T20

**Actualiser `AGENTS.md`**

- **Constat.** La première consigne demande encore de reconstruire progressivement le projet depuis le prototype. Les commandes de contrôle n’y figurent pas.
- **Action.** Après D5, la remplacer par les règles de maintenance : `verify`, `sync:c4`, `schema`, `examples`, et la version à la racine.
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

1. **Fiabiliser** : T03 et T04, puis prochain tag.
2. **Mettre C4 à niveau** : T06 à T09, puis T16 et T27.
3. **Sécuriser les livraisons** : T11 à T13, T25 et T30.
4. **Aligner les contrats et la documentation** : T10, T14, T15, T17 à T22.
5. **Préparer l’ouverture du dépôt** : T05.
6. **Terminer** : tâches restantes.

## Points à challenger

- **T05 en P2** doit être terminée avant l’ouverture du dépôt. Le choix de la licence reste à confirmer dans D1.
- **T11 et T12 en P1** pourraient passer en P0 si une nouvelle version des extensions est prévue rapidement.
- **T14** dépend de l’usage réel : P0 si l’export sert à réimporter régulièrement dans Archi, P3 s’il reste occasionnel.
- **T16** peut être fusionnée avec T04 et T08 pour ne reprendre la validation C4 qu’une fois.

## Limites de l’analyse

Le build Gradle, les applications hôtes, le lecteur dans un vrai navigateur et l’état du dépôt GitHub distant n’ont pas été vérifiés. T06 s’appuie sur le SVG produit et la lecture de `web.js`.
