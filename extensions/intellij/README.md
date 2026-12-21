# Prototype IntelliJ

Ce prototype ajoute les vues C4 et ArchiMate sous leurs blocs dans l’aperçu Markdown natif. Il cible IntelliJ IDEA 2025.3 et utilise le plugin Markdown et BrowserPipe. Le document et les modèles sont lus depuis les documents ouverts en mémoire lorsqu’ils existent, sinon depuis le système de fichiers. Les fichiers résolus doivent appartenir aux racines de contenu des modules du projet ouvert.

Depuis le dossier `architecture-as-code`, construire les moteurs avec `npm ci` puis `npm run build`. Ensuite, depuis ce dossier `extensions/intellij`, exécuter `gradle buildPlugin` avec Java 21 et Gradle compatible. Le ZIP apparaît dans `build/distributions/` ; l’installer depuis **Settings → Plugins → Install Plugin from Disk**. Ouvrir le projet contenant les exemples, puis `docs/examples/mixed/architecture.md` en mode aperçu Markdown.

Le prototype vérifie les changements toutes les deux secondes et recalcule les vues ; les erreurs sont actuellement visibles dans la console du navigateur embarqué. Il ne garantit pas la conservation de la sélection après modification. L’archive SDK configurée pour la compilation ne comprend pas les composants natifs JCEF nécessaires à `runIde` ; tester le ZIP dans une installation IntelliJ complète.

**État : expérimental, intégration dans l’IDE et modifications non enregistrées non encore validées en conditions réelles.**

L’extension reprise utilise l’identifiant `architectureascode.markdown`. Si le prototype d’origine est installé, le désactiver avant d’essayer le nouveau ZIP.
