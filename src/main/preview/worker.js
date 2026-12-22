import { endpoint, localFile } from './resources'

importScripts('/c4-renderer.js', '/archimate-renderer.js', '/architecture-markdown.js')

self.onmessage = async ({ data: { file, input } }) => {
  try {
    const { parts } = await globalThis.ArchitectureMarkdown.compile(input, {
      base: file,
      preview: true,
      engines: { c4: globalThis.C4, archimate: globalThis.ArchiMate },
      resolvePath: (reference, parent) => localFile(parent, reference),
      importer() {
        if (!globalThis.ArchiMateImport) importScripts('/archimate-import.js')
        return globalThis.ArchiMateImport
      },
      async read(dependency) {
        self.postMessage({ dependency })
        const response = await fetch(endpoint('model', dependency))
        if (!response.ok) throw Error(await response.text())
        const canonical = decodeURIComponent(response.headers.get('X-Preview-Path') || dependency)
        if (canonical !== dependency) self.postMessage({ dependency: canonical })
        return /\.(?:archimate|xml)$/i.test(dependency)
          ? new Uint8Array(await response.arrayBuffer())
          : response.text()
      },
    })
    self.postMessage({ parts: parts.filter((part) => part.scene || part.error) })
  } catch (error) {
    self.postMessage({ error: error.message })
  }
}
