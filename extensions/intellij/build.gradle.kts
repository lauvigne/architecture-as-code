plugins {
    id("org.jetbrains.kotlin.jvm") version "2.1.20"
    id("org.jetbrains.intellij.platform") version "2.10.2"
}
group = "org.example.architecture"
version = "0.1.2"
repositories { mavenCentral(); intellijPlatform { defaultRepositories() } }
dependencies { intellijPlatform { intellijIdea("2025.3") { useInstaller = false }; bundledPlugin("org.intellij.plugins.markdown") } }
intellijPlatform { pluginConfiguration { ideaVersion { sinceBuild = "253" } } }
kotlin { jvmToolchain(21) }
tasks.processResources {
    from("../../target/dist") { include("c4-renderer.js", "archimate-renderer.js", "archimate-import.js", "architecture-markdown.js", "viewer.css", "NOTICES.txt"); into("web") }
}
