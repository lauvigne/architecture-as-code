# Extension IntelliJ

Cette extension ajoute les vues C4 et ArchiMate sous leurs blocs dans l’aperçu Markdown natif. Il est compilé avec le SDK IntelliJ IDEA Ultimate 2025.2 et utilise le plugin Markdown et BrowserPipe. Le document et les modèles sont lus depuis les documents ouverts en mémoire lorsqu’ils existent, sinon depuis le système de fichiers. Les fichiers résolus doivent appartenir aux racines de contenu des modules du projet ouvert.

L’extension vérifie les changements toutes les deux secondes et recalcule les vues. Les erreurs apparaissent sous le premier bloc et dans la console du navigateur embarqué. La sélection peut être réinitialisée après modification. L’archive SDK configurée pour la compilation ne comprend pas les composants natifs JCEF nécessaires à `runIde`. Utiliser une installation IntelliJ complète pour essayer le ZIP.

L’extension reprise utilise l’identifiant `architectureascode.markdown`. Si le prototype d’origine est installé, le désactiver avant d’essayer le nouveau ZIP.

Les [téléchargements du projet](../../README.md#téléchargements) donnent accès au ZIP publié. Le nom des nouveaux paquets est `architecture-markdown-preview-intellij-vX.Y.Z.zip`. Installez le fichier avec **Settings → Plugins → Install Plugin from Disk**.

## Préparer une livraison manuelle

1. Pour une nouvelle livraison, augmenter la version dans le [`package.json` racine](../../package.json). Gradle reprend cette valeur dans le descripteur embarqué et le nom du ZIP. `sinceBuild = "252"` fixe la version minimale d’IntelliJ IDEA (2025.2) et se modifie uniquement si cette compatibilité évolue.
2. Depuis la racine d’Architecture as Code, installer les dépendances Node et reconstruire les moteurs. La vérification inclut leur compilation et les tests.

   ```sh
   npm ci
   npm run verify
   ```

3. Toujours depuis la racine, assembler et contrôler le ZIP avec Java 21 et Gradle (vérifié avec Gradle 9.8.2).

   ```sh
   gradle -p extensions/intellij buildPlugin verifyPluginStructure
   ```

4. Récupérer `extensions/intellij/build/distributions/architecture-intellij-<version>.zip`. Dans IntelliJ IDEA, utiliser **Settings → Plugins → Install Plugin from Disk**, choisir le ZIP et redémarrer si l’IDE le demande. Vérifier la version affichée dans **Plugins**, puis ouvrir `docs/examples/mixed/architecture.md` dans l’aperçu Markdown.

## Construire et distribuer en entreprise

### Dépôts utilisés à la compilation

| Déclaration | Rôle et URL |
|---|---|
| `gradlePluginPortal()` dans [settings.gradle.kts](settings.gradle.kts) | Résout les plugins de build Kotlin et IntelliJ Platform via le [Gradle Plugin Portal](https://plugins.gradle.org/m2/). |
| `mavenCentral()` dans les deux fichiers Gradle | Résout les dépendances Maven via [Maven Central](https://repo.maven.apache.org/maven2/). |
| `intellijPlatform { defaultRepositories() }` dans [build.gradle.kts](build.gradle.kts) | Ajoute les dépôts JetBrains, dont [IntelliJ Platform Releases](https://cache-redirector.jetbrains.com/www.jetbrains.com/intellij-repository/releases) et [IntelliJ Platform Dependencies](https://cache-redirector.jetbrains.com/intellij-dependencies). Avec `useInstaller = false`, le SDK est l’artefact [`com.jetbrains.intellij.idea:ideaIU:2025.2`](https://www.jetbrains.com/intellij-repository/releases/com/jetbrains/intellij/idea/ideaIU/2025.2/ideaIU-2025.2.pom). Le plugin Markdown est fourni par ce SDK. |

Si la CI passe par des dépôts internes, configurer les miroirs du Plugin Portal et de Maven Central dans `pluginManagement.repositories`, puis les miroirs Maven et JetBrains dans `repositories` à la place des dépôts publics. Conserver `intellijPlatform { localPlatformArtifacts() }` pour la résolution du plugin Markdown fourni par le SDK. Le build Node peut utiliser le registre npm interne de la CI. [Configuration des miroirs JetBrains](https://plugins.jetbrains.com/docs/intellij/tools-intellij-platform-gradle-plugin-repositories-extension.html).

### Déploiement sur les postes

Le ZIP embarque les moteurs et l’adaptateur. Les postes utilisent l’aperçu Markdown intégré et lisent les modèles dans le projet ouvert. Les accès aux dépôts Gradle et npm sont nécessaires sur la machine de build.

- Pour une installation ponctuelle, déposer le ZIP sur le stockage interne approuvé et utiliser **Install Plugin from Disk**.
- Pour distribuer les mises à jour, héberger le ZIP et un index `updatePlugins.xml` sur un serveur HTTPS interne. L’entrée utilise l’identifiant `architectureascode.markdown`, la version publiée et sa plage de builds. Enregistrer l’URL de l’index dans **Settings → Plugins → Manage Plugin Repositories**. [Guide JetBrains sur les dépôts privés](https://plugins.jetbrains.com/docs/intellij/custom-plugin-repository.html).
