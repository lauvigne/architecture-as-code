# IntelliJ Extension

This extension adds the C4 and ArchiMate views under their blocks in the native Markdown preview. It is compiled with the IntelliJ IDEA Ultimate 2025.2 SDK and uses the Markdown plugin and BrowserPipe. The extension reads open files from memory and other files from disk. The resolved files must belong to the content roots of the open project modules.

The extension checks for changes every two seconds and recalculates views. Errors appear under the first block and in the console of the embedded browser. The selection can be reset after modification. The SDK archive configured for compilation does not include the native JCEF components required for `runIde`. Use a full IntelliJ installation to try the ZIP.

The extension uses the ID `architectureascode.markdown`. If you installed the original prototype, disable it before trying the new ZIP.

The [project downloads](../../README.md#downloads) give access to the published ZIP. The package is named `architecture-markdown-preview-intellij-vX.Y.Z.zip`. Install the file with **Settings → Plugins → Install Plugin from Disk**.

## Prepare a manual release

1. For a new delivery, increase the version in the [root `package.json`](../../package.json). Gradle uses this version in the bundled descriptor and ZIP filename. `sinceBuild = "252"` sets the minimum version of IntelliJ IDEA (2025.2) and changes only if this compatibility evolves.
2. From the root of Architecture as Code, install Node dependencies and rebuild the renderers. Verification includes their compilation and testing.

   ```sh
   npm ci
   npm run verify
   ```

3. From the root, build and verify the ZIP with Java 21 and Gradle (verified with Gradle 9.8.2).

   ```sh
   gradle -p extensions/intellij buildPlugin verifyPluginStructure
   ```

4. Retrieve `extensions/intellij/build/distributions/architecture-intellij-<version>.zip`. In IntelliJ IDEA, use **Settings → Plugins → Install Plugin from Disk**, choose the ZIP and restart if requested by the IDE. Check the version displayed in **Plugins**, and then open `docs/examples/mixed/architecture.md` in the Markdown preview.

## Build and distribute internally

### Build repositories

| Statement | Role and URL |
|---|---|
| `gradlePluginPortal()` in [settings.gradle.kts](settings.gradle.kts) | Resolves Kotlin and IntelliJ Platform build plugins via [Gradle Plugin Portal](https://plugins.gradle.org/m2/). |
| `mavenCentral()` in both Gradle files | Resolves Maven dependencies via [Maven Central](https://repo.maven.apache.org/maven2/). |
| `intellijPlatform { defaultRepositories() }` in [build.gradle.kts](build.gradle.kts) | Adds JetBrains repositories, including [IntelliJ Platform Releases](https://cache-redirector.jetbrains.com/www.jetbrains.com/intellij-repository/releases) and [IntelliJ Platform Dependencies](https://cache-redirector.jetbrains.com/intellij-dependencies). With `useInstaller = false`, the SDK is the [`com.jetbrains.intellij.idea:ideaIU:2025.2`](https://www.jetbrains.com/intellij-repository/releases/com/jetbrains/intellij/idea/ideaIU/2025.2/ideaIU-2025.2.pom) artifact. The Markdown plugin is provided by this SDK. |

If CI uses internal repositories, configure the mirrors of the Gradle Plugin Portal and Maven Central in `pluginManagement.repositories`, then the Maven and JetBrains mirrors in `repositories` instead of public repositories. Keep `intellijPlatform { localPlatformArtifacts() }` for the resolution of the Markdown plugin provided by the SDK. The Node build can use the internal npm registry used by CI. [Configuration of JetBrains mirrors](https://plugins.jetbrains.com/docs/intellij/tools-intellij-platform-gradle-plugin-repositories-extension.html).

### Workstation deployment

The ZIP bundles the renderers and adapter. IntelliJ's built-in Markdown preview reads models from the open project. Access to the Gradle and npm repositories is required on the build machine.

- For a one-time installation, drop the ZIP on the approved internal storage and use **Install Plugin from Disk**.
- To distribute the updates, host the ZIP and a `updatePlugins.xml` index on an internal HTTPS server. The entry uses the `architectureascode.markdown` ID, the published version and its build range. Save the index URL in **Settings → Plugins → Manage Plugin Repositories**. [JetBrains guide to custom plugin repositories](https://plugins.jetbrains.com/docs/intellij/custom-plugin-repository.html).
