import com.google.gson.JsonParser
import com.google.gson.Gson
import com.intellij.openapi.application.ApplicationManager
import com.intellij.openapi.fileEditor.FileDocumentManager
import com.intellij.openapi.roots.ProjectFileIndex
import com.intellij.openapi.util.Disposer
import com.intellij.openapi.vfs.LocalFileSystem
import org.intellij.plugins.markdown.extensions.MarkdownBrowserPreviewExtension
import org.intellij.plugins.markdown.ui.preview.*
import java.net.URI
import java.nio.file.Paths
import java.util.Base64

class ArchitectureExtension(private val panel: MarkdownHtmlPanel) : MarkdownBrowserPreviewExtension, ResourceProvider {
    private val registration = PreviewStaticServer.instance.registerResourceProvider(this)
    private val pipe = panel.browserPipe
    @Volatile private var closed = false
    private val handler = object : BrowserPipe.Handler {
        override fun processMessageReceived(data: String): Boolean {
            ApplicationManager.getApplication().invokeLater {
                if (!closed) respond(data)
            }
            return true
        }
    }
    init { pipe?.subscribe("architecture/request", handler) }
    private fun respond(data: String) {
        var id = ""
        try {
            val request = JsonParser.parseString(data).asJsonObject
            id = request.get("id").asString
            val project = panel.project ?: error("Projet indisponible")
            val current = panel.virtualFile ?: error("Document indisponible")
            val target = if (request.get("kind").asString == "document") Paths.get(current.path)
                else Paths.get(URI(request.get("url").asString))
            val real = target.toRealPath()
            val vf = LocalFileSystem.getInstance().refreshAndFindFileByNioFile(real) ?: error("Fichier introuvable")
            require(ProjectFileIndex.getInstance(project).isInContent(vf)) { "Fichier hors des racines de contenu du projet" }
            val document = FileDocumentManager.getInstance().getDocument(vf)
            val bytes = document?.text?.toByteArray(Charsets.UTF_8) ?: vf.contentsToByteArray()
            pipe?.send("architecture/response", Gson().toJson(mapOf("id" to id, "url" to real.toUri().toString(), "bytes" to Base64.getEncoder().encodeToString(bytes))))
        } catch (e: Exception) {
            pipe?.send("architecture/response", Gson().toJson(mapOf("id" to id, "error" to (e.message ?: "Erreur de lecture"))))
        }
    }
    override val priority = MarkdownBrowserPreviewExtension.Priority.AFTER_ALL
    override val scripts get() = listOf("c4-renderer.js", "archimate-renderer.js", "archimate-import.js", "architecture-markdown.js", "intellij-adapter.js").map { PreviewStaticServer.getStaticUrl(this, it) }
    override val styles get() = listOf(PreviewStaticServer.getStaticUrl(this, "viewer.css"))
    override val resourceProvider: ResourceProvider get() = this
    private val names = setOf("c4-renderer.js", "archimate-renderer.js", "archimate-import.js", "architecture-markdown.js", "intellij-adapter.js", "viewer.css")
    override fun canProvide(resourceName: String) = resourceName.substringAfterLast('/') in names
    override fun loadResource(resourceName: String): ResourceProvider.Resource? {
        val name = resourceName.substringAfterLast('/')
        if (name !in names) return null
        val bytes = javaClass.classLoader.getResourceAsStream("web/$name")?.use { it.readBytes() } ?: return null
        return ResourceProvider.Resource(bytes, if (name.endsWith(".css")) "text/css" else "application/javascript")
    }
    override fun dispose() { closed = true; pipe?.removeSubscription("architecture/request", handler); Disposer.dispose(registration) }
    class Provider : MarkdownBrowserPreviewExtension.Provider {
        override fun createBrowserExtension(panel: MarkdownHtmlPanel): MarkdownBrowserPreviewExtension = ArchitectureExtension(panel)
    }
}
