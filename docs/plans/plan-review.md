# Plan de réalisation de `architecture-as-code preview`

La [spécification de l’aperçu Markdown](../specifications/preview.md) définit les comportements à livrer. Ce plan part d’un aperçu accessible depuis la commande installée, puis ajoute la navigation, le rendu interactif et la surveillance des fichiers. Les identifiants de critères indiquent ce que chaque étape doit vérifier.

## Points d’appui dans le dépôt

- Le [CLI actuel](../../src/main/cli/architecture-cli.js) expose `render`, `validate` et `export-open-exchange`. Ajouter `preview` avant la validation des arguments propres aux commandes qui prennent un fichier.
- Le [lecteur Web](../../src/main/viewer/web.js) fournit `compile` et `attach`. Le montage actuel attend la compilation avant de remplacer le contenu. L’aperçu utilisera les points d’intégration du lecteur pour insérer les diagrammes dans le Markdown déjà affiché et pilotera le rafraîchissement depuis le CLI.
- Le [build](../../src/build/build.js) produit déjà le lecteur, sa feuille de style, les moteurs C4 et ArchiMate, l’importateur natif et les notices dans `target/dist`. Partir de ces ressources pour constituer le paquet CLI.

## Étapes et vérifications

### 1. Établir le parcours de lancement — `CLI-01`, `CLI-02`, `CLI-03`

- [ ] Relever le résultat de `npm run verify` avant les changements. Ajouter le point d’entrée installable `architecture-as-code` et la sous-commande `preview`. Démarrer un serveur en boucle locale depuis le dossier courant, publier l’URL sur un port disponible et demander l’ouverture du navigateur.
- [ ] Installer un premier paquet local, puis lancer la commande depuis un dossier sans dépôt Git. Vérifier l’adresse d’écoute, l’URL affichée, l’ouverture automatique et l’accès manuel si l’ouverture échoue. Fermer l’onglet, rouvrir l’URL, puis vérifier que `Ctrl+C` libère le port. Essayer ce parcours tôt sur les trois systèmes cibles.

### 2. Afficher l’arborescence et le document d’accueil — `NAV-01`, `NAV-02`, `NAV-03`

- [ ] Indexer les Markdown depuis la racine en appliquant les `.gitignore` au démarrage, sans appeler `git`. Afficher et trier l’arborescence, gérer la sélection et la priorité de l’accueil.
- [ ] Utiliser un dossier de test avec des `.gitignore` imbriqués, un dossier `.git`, un brouillon non suivi, des fichiers `.MD` et `.markdown` et des sous-dossiers. Vérifier le tri et les trois états de démarrage (`README.md`, `index.md`, aucune sélection). Modifier un `.gitignore`, relancer, puis contrôler le nouvel index.

### 3. Rendre un Markdown et résoudre ses ressources — `LIEN-01`, `LIEN-03`, `LIEN-04`, `REN-01`

- [ ] Intégrer un moteur Markdown utilisable hors ligne. Appliquer les règles du HTML autorisé. Résoudre les chemins relatifs depuis le document et vérifier leur confinement dans la racine après résolution des liens symboliques. Appliquer les règles de visibilité aux cibles Markdown, autoriser les images locales ignorées et afficher les images distantes sous forme de texte alternatif et de lien.
- [ ] Ouvrir un document contenant du HTML de mise en forme, un script, une iframe, des images locales et distantes et des liens relatifs valides, manquants ou ignorés. Vérifier le rendu, l’absence de requête automatique vers l’image distante et les messages affichés. Utiliser une image et un lien symbolique pointant vers un fichier de test hors racine pour vérifier le refus. Vérifier que les liens web s’ouvrent dans un autre onglet et que l’aperçu laisse les fichiers du projet intacts.

### 4. Relier la navigation à l’URL — `NAV-02`, `LIEN-01`, `LIEN-02`, `LIEN-03`

- [ ] Relier la sélection, les liens vers un autre document et les ancres à l’adresse du navigateur. Déplier les parents à chaque sélection restaurée et conserver le document courant si la cible est invalide.
- [ ] Suivre un lien vers un document imbriqué, puis un lien vers une section de ce document et une ancre interne. Vérifier l’adresse, la sélection, le défilement, le rechargement et **Précédent** et **Suivant**. Vérifier qu’un lien relatif vers un PDF ne quitte pas l’aperçu.

#### Point de contrôle — parcours Markdown

- [ ] Exécuter `npm run verify`. Dans le navigateur, lancer l’aperçu, ouvrir un document imbriqué depuis l’arborescence, suivre un lien de section et revenir en arrière.

### 5. Intégrer le lecteur Architecture as Code — `REN-02`, `REN-04`, `REN-06`, `REN-07`

- [ ] Identifier dans les adaptateurs existants les réglages partagés et les valeurs par défaut, puis appliquer la configuration du projet et réutiliser le lecteur pour les blocs C4 et ArchiMate. Afficher la prose et les indicateurs avant la fin des calculs. Insérer le diagramme ou son erreur au niveau du bloc correspondant. Garder les SVG en mémoire et créer le répertoire temporaire de session uniquement si un composant écrit un fichier.
- [ ] Comparer les [exemples du projet](../examples/) à l’extension pour le rendu, le zoom, le déplacement, la sélection et la navigation entre vues. Tester un réglage explicite et un réglage absent. Sur un document contenant un bloc valide et un bloc en erreur, vérifier que les deux résultats s’affichent à leur emplacement et que le texte reste lisible. Si un composant utilise le disque, vérifier que `Ctrl+C` supprime le répertoire de session.

### 6. Mettre à jour l’arborescence en direct — `NAV-02`, `NAV-04`, `LIEN-02`

- [ ] Raccorder les événements du système de fichiers à l’index. Suivre un document ouvert qui est renommé ou déplacé, mettre à jour l’URL et la sélection sans ajouter d’entrée à l’historique et afficher l’état de suppression le cas échéant.
- [ ] Ajouter, renommer, déplacer et supprimer un Markdown pendant que l’aperçu tourne. Vérifier le déplacement du document ouvert entre deux dossiers, sa sélection visible, le comportement de **Précédent** après le déplacement et le panneau d’attente après la suppression. Vérifier ces opérations sur les trois systèmes cibles.

### 7. Rafraîchir le document et ses diagrammes à l’enregistrement — `REN-05`, `REN-06`, `REN-07`

- [ ] Suivre le document actif et les dépendances résolues par ses blocs, y compris les inclusions imbriquées. Déclencher le rafraîchissement dès la détection d’un enregistrement. Associer les résultats à la version du document qui les a déclenchés et n’appliquer que ceux de la version courante. Garder le SVG précédent pendant le calcul, puis réinitialiser les interactions au remplacement.
- [ ] Enregistrer tour à tour le Markdown et une dépendance, y compris par remplacement atomique de fichier. Vérifier la position de lecture, les dossiers dépliés et le retour du diagramme à son état initial. Ralentir volontairement le calcul d’un premier enregistrement pour qu’il se termine après le second et vérifier que son résultat est ignoré. Introduire une erreur, corriger le fichier, puis vérifier la récupération automatique.

#### Point de contrôle — rendu et surveillance

- [ ] Exécuter `npm run verify`. Vérifier de bout en bout le rafraîchissement d’un diagramme après modification d’un modèle externe et le maintien de la navigation pendant le recalcul.

### 8. Évaluer Mermaid et PlantUML séparément — `REN-03`, `REN-04`

- [ ] Vérifier pour chaque notation si le moteur retenu fournit déjà le rendu avec les seules ressources du paquet, sans connexion ni outil séparé. Activer les intégrations qui satisfont le critère et conserver le code source pour les autres. Si une intégration retenue exige un fichier, réutiliser le répertoire temporaire de session.
- [ ] Dans une installation sans réseau, ouvrir un document contenant un bloc Mermaid et un bloc PlantUML. Vérifier individuellement la génération locale ou le repli en code source. Consigner le résultat des deux évaluations pour la livraison.

### 9. Qualifier le paquet de livraison — `CLI-01` à `CLI-03`, `REN-03`, `REN-04`

- [ ] Constituer un seul paquet installable avec les ressources nécessaires à l’aperçu, en conservant les licences et notices. Vérifier que la commande installée et les sous-commandes CLI existantes utilisent correctement les fichiers livrés.
- [ ] Installer le même paquet dans un environnement propre sur macOS, Windows et Linux. Après installation, couper le réseau et lancer l’aperçu sur les exemples C4 et ArchiMate, dont un modèle natif. Vérifier le rendu interactif, les images locales, les résultats Mermaid et PlantUML et l’arrêt propre du serveur. Exécuter `npm run verify` et contrôler les 18 critères de l’aperçu hors impression PDF.

## Points techniques à confirmer

| Point | Vérification prévue |
| --- | --- |
| Compatibilité du paquet et ouverture du navigateur | Essai dès l’étape 1 sur les trois systèmes, puis validation du paquet final en environnement propre. |
| Parité des réglages de rendu | Relever les sources de configuration et les valeurs par défaut dans les adaptateurs existants à l’étape 5. Confirmer tout écart avant de fixer le comportement du CLI. |
| Reconnaissance d’un déplacement et des enregistrements atomiques | Vérifier les événements sur les trois systèmes aux étapes 6 et 7, y compris pour un document ouvert. |
| Prise en charge de Mermaid et PlantUML | Appliquer séparément le test hors ligne de l’étape 8. Le code source reste le comportement prévu en cas d’échec. |

## Suite prévue — impression PDF

### Préparer la vue d’impression — `PDF-01`

- [ ] Présenter le document dans une vue d’impression dédiée et utiliser le SVG complet de la vue sélectionnée. Masquer l’arborescence et les commandes de l’aperçu.
- [ ] Sur les exemples C4 et ArchiMate, changer de vue, zoomer et déplacer le diagramme avant d’imprimer. Vérifier dans le PDF que c’est bien la vue sélectionnée qui apparaît, en entier, sans les commandes du lecteur.

### Vérifier les sauts de page — `PDF-02`, `PDF-03`

- [ ] Traiter le diagramme et sa légende comme un seul bloc. Dimensionner le SVG pour la zone imprimable avant la pagination et réserver une page dédiée si le bloc dépasse une page entière.
- [ ] Imprimer un document avec un diagramme qui tient dans l’espace restant, puis un document où seule la place en bas de page manque. Vérifier le maintien à sa place dans le premier cas et le report du diagramme et de sa légende à la page suivante, à la même échelle, dans le second.
- [ ] Imprimer un diagramme trop large et un diagramme trop haut, chacun accompagné d’une légende. Pour chaque PDF, vérifier que le diagramme occupe une page dédiée, qu’il conserve ses proportions et que la légende tient sur cette même page, sans rognage ni partie reportée sur une autre page.

### Vérifier la lisibilité et les formats — `PDF-04`

- [ ] Définir et vérifier un seuil de lisibilité pour les libellés réduits. Vérifier qu’un diagramme qui passe sous ce seuil déclenche le message prévu dans la vue d’impression.
- [ ] Relancer l’impression du même document en A4 paysage puis en A3. Vérifier le format et l’orientation du PDF sur toutes les pages et refaire les contrôles de pagination et de lisibilité sur les navigateurs cibles.
