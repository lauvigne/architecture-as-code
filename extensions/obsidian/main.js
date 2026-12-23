import { realpath } from 'node:fs/promises'
import { isAbsolute, relative, sep } from 'node:path'
import { Plugin } from 'obsidian'
import * as C4 from '../../src/main/c4'
import * as ArchiMate from '../../src/main/archimate'
import * as ArchiMateImport from '../../src/main/importers'
import { compile } from '../../src/main/markdown'
import { localFile } from '../../src/main/preview/resources'

const engines = { c4: C4, archimate: ArchiMate }

function blockSource(input, part) {
  const [fence, ...lines] = input.slice(part.start, part.stop).split(/\r?\n/)
  const indent = /^ */.exec(fence)[0].length
  if (/^ {0,3}(?:`{3,}|~{3,})\s*$/.test(lines.at(-1))) lines.pop()
  return lines.map((line) => line.slice(Math.min(indent, /^ */.exec(line)[0].length))).join('\n').trim()
}

export default class ArchitecturePlugin extends Plugin {
  onload() {
    const pending = new Map()

    for (const type of Object.keys(engines)) {
      this.registerMarkdownCodeBlockProcessor(type, async (source, element, context) => {
        try {
          const section = context.getSectionInfo(element)
          const path = context.sourcePath
          const input = section?.text ?? await this.readNote(path)
          let entry = pending.get(path)
          if (entry?.input !== input) {
            const rendering = compile(input, {
              base: path,
              preview: true,
              engines,
              importer: () => ArchiMateImport,
              resolvePath: (reference, parent) => localFile(parent, reference),
              read: (file) => this.readModel(file),
            }).finally(() => {
              if (pending.get(path) === entry) pending.delete(path)
            })
            entry = { input, rendering }
            pending.set(path, entry)
          }
          const { parts } = await entry.rendering
          const text = source.replace(/\r\n/g, '\n').trim()
          const matching = parts.filter((part) => part.type === type && blockSource(input, part) === text)
          const exact = section && matching.find((part) => part.line === section.lineStart + 1)
          const part = exact ?? (matching.length === 1 ? matching[0] : undefined)
          if (!part) throw Error('Could not locate the diagram block in the source note.')
          if (part.error) throw Error(part.error)

          const image = element.ownerDocument.createElement('img')
          image.alt = part.title
          image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(part.svg)
          element.replaceChildren(image)
        } catch (error) {
          const status = element.ownerDocument.createElement('p')
          status.setAttribute('role', 'status')
          status.textContent = 'Architecture as Code: ' + error.message
          element.replaceChildren(status)
        }
      })
    }
  }

  readNote(path) {
    const file = this.app.vault.getFileByPath(path)
    if (!file) throw Error('Note not found: ' + path)
    return this.app.vault.cachedRead(file)
  }

  async readModel(path) {
    const vault = this.app.vault
    const file = vault.getFileByPath(path)
    if (!file) throw Error('Model or include not found in the vault: ' + path)
    const [root, target] = await Promise.all([
      realpath(vault.adapter.getBasePath()),
      realpath(vault.adapter.getFullPath(file.path)),
    ])
    const location = relative(root, target)
    if (location === '..' || location.startsWith('..' + sep) || isAbsolute(location))
      throw Error('The model or include is outside the vault: ' + path)
    return /^(archimate|xml)$/i.test(file.extension) ? vault.readBinary(file) : vault.read(file)
  }
}
