import groovy.json.JsonSlurper

plugins {
    id("org.jetbrains.kotlin.jvm") version "2.1.20"
    id("org.jetbrains.intellij.platform") version "2.10.2"
}
group = "io.github.lauvigne.architectureascode"
val rootPackageJson = layout.projectDirectory.file("../../package.json")
val rootPackage = JsonSlurper().parseText(providers.fileContents(rootPackageJson).asText.get()) as Map<*, *>
val releaseVersion = (rootPackage["version"] as? String).orEmpty()
require(Regex("""(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}""").matches(releaseVersion)) {
    "Le package.json racine doit déclarer une version au format X.Y.Z."
}
version = releaseVersion
repositories { mavenCentral(); intellijPlatform { defaultRepositories() } }
dependencies {
    intellijPlatform {
        intellijIdeaUltimate("2025.2") { useInstaller = false }
        bundledPlugin("org.intellij.plugins.markdown")
    }
}
intellijPlatform { pluginConfiguration { ideaVersion { sinceBuild = "252" } } }
kotlin { jvmToolchain(21) }
tasks.processResources {
    from("../../target/dist") { include("c4-renderer.js", "archimate-renderer.js", "archimate-import.js", "architecture-markdown.js", "viewer.css", "LICENSE", "NOTICES.txt"); into("web") }
}
