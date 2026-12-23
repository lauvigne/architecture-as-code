(() => {
  // src/main/preview/resources.js
  function endpoint(kind, file) {
    return "/api/" + kind + "?" + new URLSearchParams({ file });
  }
  function localFile(documentPath, reference) {
    const name = decodeURIComponent(reference);
    const outside = () => Error("The resource is outside the project.");
    if (/^(?:[/\\]|[a-z][a-z0-9+.-]*:)/i.test(name) || /[\\\0]/.test(name)) throw outside();
    const parts = documentPath.split("/").slice(0, -1);
    for (const part of name.split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") {
        if (!parts.length) throw outside();
        parts.pop();
      } else parts.push(part);
    }
    return parts.join("/");
  }

  // src/main/preview/worker.js
  importScripts("/c4-renderer.js", "/archimate-renderer.js", "/architecture-markdown.js");
  self.onmessage = async ({ data: { file, input } }) => {
    try {
      const { parts } = await globalThis.ArchitectureMarkdown.compile(input, {
        base: file,
        preview: true,
        engines: { c4: globalThis.C4, archimate: globalThis.ArchiMate },
        resolvePath: (reference, parent) => localFile(parent, reference),
        importer() {
          if (!globalThis.ArchiMateImport) importScripts("/archimate-import.js");
          return globalThis.ArchiMateImport;
        },
        async read(dependency) {
          self.postMessage({ dependency });
          const response = await fetch(endpoint("model", dependency));
          if (!response.ok) throw Error(await response.text());
          const canonical = decodeURIComponent(response.headers.get("X-Preview-Path") || dependency);
          if (canonical !== dependency) self.postMessage({ dependency: canonical });
          return /\.(?:archimate|xml)$/i.test(dependency) ? new Uint8Array(await response.arrayBuffer()) : response.text();
        }
      });
      self.postMessage({ parts: parts.filter((part) => part.scene || part.error) });
    } catch (error) {
      self.postMessage({ error: error.message });
    }
  };
})();
