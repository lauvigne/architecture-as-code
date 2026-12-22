# Aperçu Markdown en CLI — première version

## Objectif

Permettre à une personne qui travaille dans un éditeur sans extension compatible de parcourir les documents Markdown de son projet dans un navigateur. L’aperçu présente l’arborescence et le rendu HTML du document sélectionné. Il réutilise le [lecteur Web Architecture as Code](../guides/markdown.md#intégrer-le-lecteur-web) pour les diagrammes interactifs.

## Commande

Depuis la racine du projet, lancer `architecture-as-code preview`. Les prérequis sont Node.js et un navigateur. L’aperçu est en lecture seule pour les fichiers du projet, qui restent modifiables depuis l’éditeur.

## Critères d’acceptation

### Lancement et distribution

- **CLI-01.** Avec Node.js et un navigateur déjà installés, le même paquet CLI lance l’aperçu sur macOS, Windows et Linux, sans extension d’éditeur ni outil de rendu installé séparément.
- **CLI-02.** La commande prend le dossier de lancement comme racine, même sans dépôt Git ni exécutable `git`. Elle choisit un port local disponible, affiche toujours l’URL dans le terminal et tente d’ouvrir le navigateur. Si l’ouverture échoue, l’URL affichée permet d’accéder à l’aperçu.
- **CLI-03.** Le serveur est accessible uniquement depuis la machine qui l’a lancé. Il reste actif après la fermeture de l’onglet et s’arrête avec `Ctrl+C`.

### Arborescence et document d’accueil

- **NAV-01.** L’arborescence affiche les fichiers `.md` et `.markdown` sans distinction de casse. Elle applique les règles des `.gitignore` présents au lancement, exclut `.git` et affiche les brouillons Markdown non suivis qui ne sont pas ignorés. Une modification du `.gitignore` est prise en compte au prochain lancement.
- **NAV-02.** À chaque niveau, les dossiers apparaissent avant les fichiers et chaque groupe est trié par ordre alphabétique. Les dossiers parents du document sélectionné se déplient automatiquement pour que la sélection soit visible.
- **NAV-03.** À l’ouverture initiale, l’aperçu sélectionne le `README.md` visible à la racine, puis `index.md` si le premier est absent ou ignoré. Si aucun des deux n’est visible, l’arborescence s’affiche et le panneau attend une sélection.
- **NAV-04.** Les ajouts, renommages, déplacements et suppressions de Markdown mettent l’arborescence à jour automatiquement. Si le document ouvert est renommé ou déplacé et reste visible, il reste ouvert à son nouvel emplacement. La sélection et l’URL suivent ce déplacement sans ajouter d’entrée à l’historique. Si le document est supprimé, le panneau l’indique et attend une nouvelle sélection.

### Liens, sections et images

- **LIEN-01.** Un lien relatif vers un Markdown visible ouvre ce document dans la même interface et le sélectionne dans l’arborescence. Un lien `guide.md#installation` ouvre et sélectionne `guide.md`, puis défile jusqu’à la section. Un lien `#installation` défile dans le document courant. La navigation par liens relatifs est limitée aux documents Markdown.
- **LIEN-02.** L’URL reflète le document et la section ciblée. Le rechargement de la page, **Précédent** et **Suivant** restaurent le document, la section et la sélection correspondante.
- **LIEN-03.** Un lien vers un Markdown introuvable ou ignoré laisse le document courant ouvert et affiche la raison. Si un lien relatif ou une image cible une ressource hors du projet, y compris via un lien symbolique, l’interface indique que la ressource est hors du projet.
- **LIEN-04.** Les chemins des images locales sont résolus depuis le dossier du document. Ces images s’affichent même si elles sont ignorées par Git. Les liens web s’ouvrent dans un nouvel onglet et laissent l’aperçu sur le document courant. Une image hébergée sur le Web affiche son texte alternatif et un lien pour l’ouvrir dans un nouvel onglet, sans chargement automatique.

### Rendu et rafraîchissement

- **REN-01.** Le Markdown est rendu en HTML. Les balises de mise en forme comme `<details>` et `<summary>` fonctionnent. Les scripts et les iframes du document sont bloqués. L’aperçu ne modifie aucun fichier du projet.
- **REN-02.** L’aperçu réutilise le lecteur Web Architecture as Code et retrouve le rendu et les interactions de l’extension pour les blocs pris en charge. La configuration du projet s’applique, avec les valeurs par défaut de l’extension pour les réglages absents. Les préférences personnelles de l’éditeur restent propres à l’éditeur.
- **REN-03.** Après installation, le Markdown et les diagrammes Architecture as Code fonctionnent hors ligne, y compris la génération des SVG. Mermaid et PlantUML sont évalués séparément. Chacun est inclus s’il est déjà pris en charge par le moteur retenu et fonctionne hors ligne avec le paquet CLI, sans outil séparé. Sinon, ses blocs s’affichent sous forme de code source.
- **REN-04.** Les SVG restent en mémoire quand c’est possible. Si un composant a besoin d’écrire un fichier, le CLI utilise un répertoire temporaire propre à la session et le nettoie à l’arrêt.
- **REN-05.** Dès que le CLI détecte l’enregistrement du Markdown ouvert ou d’une dépendance de l’un de ses diagrammes, il relance le rendu. La position de lecture et les dossiers dépliés sont conservés. Les éléments interactifs rafraîchis reprennent leur état initial.
- **REN-06.** À la première ouverture, le texte s’affiche pendant la génération des diagrammes et un indicateur apparaît à leur emplacement. Lors d’un rafraîchissement, le SVG déjà affiché reste visible jusqu’au nouveau rendu ou au message d’erreur. Lorsque plusieurs calculs se chevauchent, seul le résultat du dernier enregistrement peut remplacer le SVG affiché. Les résultats des calculs plus anciens sont ignorés.
- **REN-07.** Si un bloc Architecture as Code échoue, l’erreur s’affiche à son emplacement et le reste du document reste lisible. L’enregistrement suivant relance le rendu.

## Vérification

Les critères de lancement et de surveillance des fichiers se vérifient avec le paquet installé sur macOS, Windows et Linux. Les exemples [C4](../examples/c4/) et [ArchiMate](../examples/archimate/) permettent de comparer le rendu et les interactions à ceux de l’extension. Les scénarios hors ligne se vérifient après installation, réseau coupé. Pour le rafraîchissement concurrent, effectuer deux enregistrements successifs et vérifier que le premier résultat ne remplace jamais celui attendu après le second.

## Impression PDF

L’impression PDF est la première sortie prévue pour l’aperçu. Une vue d’impression dédiée permet d’enregistrer le document en PDF depuis la boîte de dialogue du navigateur. Un même format et une même orientation s’appliquent à l’ensemble du document imprimé.

- **PDF-01.** La vue d’impression affiche le document et le SVG complet de chaque vue sélectionnée, quel que soit le zoom ou le déplacement à l’écran. L’arborescence et les commandes interactives sont masquées.
- **PDF-02.** Si un diagramme et sa légende tiennent dans l’espace restant, ils restent à leur place dans le document. S’ils tiennent sur une page entière mais que l’espace restant est insuffisant, ils passent ensemble à la page suivante, à la même échelle.
- **PDF-03.** Le SVG est d’abord ajusté proportionnellement à la largeur imprimable si nécessaire. Si sa hauteur et celle de sa légende tiennent alors sur une page entière, le bloc suit la pagination normale. Si le bloc reste trop haut, il est placé sur une page dédiée et le SVG est réduit proportionnellement pour tenir dans la hauteur disponible après déduction des marges et de l’espace réservé à la légende. Le diagramme reste entier, avec sa légende sur la même page.
- **PDF-04.** Si la réduction rend les libellés difficiles à lire, la vue d’impression le signale et propose de relancer l’impression avec un réglage plus adapté, par exemple A4 paysage pour un diagramme large ou A3 pour disposer d’une zone imprimable plus grande.
