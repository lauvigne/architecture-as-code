# Architecture dans OpenCode Desktop

Les [téléchargements du projet](../../README.md#téléchargements) donnent accès au ZIP d’aperçu Markdown. Le nom des nouveaux paquets est `architecture-markdown-preview-opencode-desktop-vX.Y.Z.zip`. L’archive contient le dossier `architecture-preview/` à installer dans OpenCode Desktop.

Pour construire l’extension localement, lancer `npm run build` depuis la [racine de l’outil](../../README.md). Le dossier autonome `target/extensions/architecture-preview/` contient le manifeste, les moteurs, l’importateur, les polices et leurs notices. Il cible le contrat GUI 1.22 d’OpenCode Desktop 2.6.4.

Copier le dossier complet dans `.opencode/plugins/` à la racine du projet de lecture. Si `c4-preview` y est déjà installé, le déplacer hors de ce répertoire en conservant une copie. Les deux plugins enregistrent un lecteur pour la même extension. Recharger le projet dans OpenCode Desktop avec son serveur local.

## Vérification dans l’hôte

1. Ouvrir le [document mixte](../../docs/examples/mixed/architecture.md) dans un seul onglet Markdown visible. Vérifier la présence des deux diagrammes.
2. Redimensionner la fenêtre, agrandir le premier dessin et sélectionner CIS. L’explorateur doit afficher CRM System en entrée et deux sorties, dont Create Contract hors vue.
3. Ouvrir Business Cooperation View, passer en plein écran puis quitter. Revenir avec Layered View. Comparer le zoom, le décalage et la sélection. Le diagramme bancaire doit être inchangé.
4. Activer Live Preview, modifier un bloc puis abandonner le brouillon. Vérifier que le fichier sur disque reste intact.
5. Ouvrir une note sans diagramme. Elle doit conserver le lecteur natif. Ce lecteur reste également prioritaire lorsque plusieurs onglets Markdown sont visibles simultanément.

Les inclusions doivent rester dans le projet. Un changement de fichier surveillé provoque une nouvelle compilation. Les brouillons restent en mémoire et sont abandonnés en changeant d’onglet. La commande **Architecture · Activer ou désactiver le rendu dans les fichiers Markdown** suspend la contribution.

Les [tests en VM](../../src/test/opencode.test.js) simulent les services du lecteur, les surfaces et le dialogue plein écran. Le contrôle visuel dans l’hôte reste distinct.
