function step(stage, fn) {
  try {
    return fn()
  } catch (e) {
    throw Error(stage + ' · ' + e.message)
  }
}
import { unzipSync, strFromU8, zlibSync } from 'fflate'

import { parseArchimate } from '../resources/archimate/model/io/archimate-xml/parse'

// OpenCode rejects circular references on assignment. A tree with
// child links suffices for the Archi reader. The stack tracks parents separately.
function readXml(xml) {
  const { XMLReader } = step('SAX', () => require('@xmldom/xmldom/lib/sax'))
  const reader = new XMLReader()
  const stack = []
  const doc = { createTextNode: () => fail('Text outside the model') }
  function fail(message) {
    throw Error(message)
  }
  function ignore() {}
  reader.errorHandler = { warning: ignore, error: fail, fatalError: fail }
  reader.domBuilder = {
    doc,
    mimeType: 'application/xml',
    startDocument: ignore,
    endDocument: ignore,
    comment: ignore,
    processingInstruction: ignore,
    startPrefixMapping: ignore,
    endPrefixMapping: ignore,
    startCDATA: ignore,
    endCDATA: ignore,
    startDTD: () => fail('DTD is not allowed'),
    startElement(namespaceURI, localName, tagName, attributes) {
      const attrs = Object.create(null)
      for (let i = 0; i < attributes.length; i++) attrs[attributes.getQName(i)] = attributes.getValue(i)
      const node = {
        namespaceURI,
        localName,
        tagName,
        children: [],
        textContent: '',
        getAttribute: (key) => attrs[key] ?? null,
        setAttribute: (key, value) => {
          attrs[key] = value
        },
      }
      if (stack.length > 512) fail('Model is nested too deeply')
      if (this.currentElement) this.currentElement.children.push(node)
      else if (doc.documentElement) fail('Duplicate XML root')
      else doc.documentElement = node
      stack.push(node)
      this.currentElement = node
    },
    characters(value, start, length) {
      if (this.currentElement) this.currentElement.textContent += value.slice(start, start + length)
    },
    endElement() {
      stack.pop()
      this.currentElement = stack[stack.length - 1]
    },
  }
  reader.parse(
    xml.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'),
    { xml: 'http://www.w3.org/XML/1998/namespace' },
    { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" },
  )
  if (!doc.documentElement || stack.length) fail('Incomplete XML document')
  return doc
}
const MB = 1024 ** 2
function base64(bytes) {
  const table = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
  let out = ''
  for (let i = 0; i < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2]
    out +=
      table[n >>> 18] +
      table[(n >>> 12) & 63] +
      (i + 1 < bytes.length ? table[(n >>> 6) & 63] : '=') +
      (i + 2 < bytes.length ? table[n & 63] : '=')
  }
  return out
}
// Unfiltered RGBA PNG for TIFF images unsupported by SVG readers.
function png(bytes) {
  const UTIF = require('utif')
  const buffer = bytes.slice().buffer,
    [page] = UTIF.decode(buffer)
  const w = page.t256[0],
    h = page.t257[0]
  if (!w || !h || w * h > 16000000) throw Error('Invalid TIFF dimensions')
  UTIF.decodeImage(buffer, page)
  const rgba = UTIF.toRGBA8(page),
    scan = new Uint8Array((4 * w + 1) * h)
  for (let y = 0; y < h; y++) scan.set(rgba.subarray(y * w * 4, (y + 1) * w * 4), y * (4 * w + 1) + 1)
  const word = (n) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]
  function chunk(tag, data) {
    const result = new Uint8Array(12 + data.length)
    result.set(word(data.length))
    result.set(
      [...tag].map((s) => s.charCodeAt(0)),
      4,
    )
    result.set(data, 8)
    let c = -1
    for (const byte of result.subarray(4, -4)) {
      c ^= byte
      for (let j = 0; j < 8; j++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0)
    }
    result.set(word(~c), result.length - 4)
    return result
  }
  const compressed = zlibSync(scan),
    out = new Uint8Array(57 + compressed.length)
  out.set([137, 80, 78, 71, 13, 10, 26, 10])
  out.set(chunk('IHDR', [...word(w), ...word(h), 8, 6, 0, 0, 0]), 8)
  out.set(chunk('IDAT', compressed), 33)
  out.set(chunk('IEND', []), 45 + compressed.length)
  return out
}
export function load(input) {
  let files = {},
    xml = input
  if (typeof input !== 'string') {
    let bytes = new Uint8Array(input)
    if (bytes.length > 64 * MB) throw Error('Document is too large')
    if (bytes[0] === 80 && bytes[1] === 75) {
      let total = 0,
        count = 0
      files = unzipSync(bytes, {
        filter: (e) => {
          if (++count > 4096 || (total += e.originalSize) > 128 * MB || e.originalSize > 32 * MB)
            throw Error('ZIP limits exceeded')
          return e.name === 'model.xml' || /^images\/[\w .-]+\.(png|jpe?g|gif|bmp|ico|tiff?)$/i.test(e.name)
        },
      })
      bytes = files['model.xml']
      if (!bytes) throw Error('Archive is missing model.xml')
    }
    xml = strFromU8(bytes)
  }
  if (xml.length > 32 * MB || /<!DOCTYPE|<!ENTITY/i.test(xml))
    throw Error('XML is too large or contains a disallowed DTD')
  const doc = step('XML', () => readXml(xml))
  const ids = new Set(),
    duplicates = [],
    issues = []
  const pending = [doc.documentElement]
  while (pending.length) {
    const el = pending.pop()
    for (let i = el.children.length - 1; i >= 0; i--) pending.push(el.children[i])
    const id = el.getAttribute('id')
    if (id === null) continue
    if (id === '') {
      issues.push({ severity: 'error', id, message: 'Missing identifier on ' + el.localName })
      continue
    }
    if (Object.hasOwn(Object.prototype, id)) throw Error('Reserved identifier: ' + id)
    if (ids.has(id)) {
      issues.push({ severity: 'error', id, message: 'Duplicate identifier' })
      duplicates.push(el)
    }
    ids.add(id)
  }
  let suffix = 0
  for (const el of duplicates) {
    let replacement
    do {
      replacement = el.getAttribute('id') + '-duplicate-' + ++suffix
    } while (ids.has(replacement))
    ids.add(replacement)
    el.setAttribute('id', replacement)
  }
  const model = step('Model', () => parseArchimate(doc, ids))
  for (const c of Object.values(model.connections)) {
    const target = model.nodes[c.targetId] || model.connections[c.targetId]
    if (target) (target.targetConnectionIds ??= []).push(c.id)
  }
  for (let [path, bytes] of Object.entries(files))
    if (path.startsWith('images/')) {
      try {
        let type = path.split('.').pop().toLowerCase().replace(/^jpg$/, 'jpeg').replace(/^ico$/, 'x-icon')
        if (type.startsWith('tif')) {
          bytes = png(bytes)
          type = 'png'
        }
        model.assets[path] = { url: 'data:image/' + type + ';base64,' + base64(bytes) }
      } catch (e) {
        issues.push({ severity: 'warning', id: path, message: e.message })
      }
    }
  return { ...model, issues }
}
