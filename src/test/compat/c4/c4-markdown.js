/* Document adapter. The caller handles I/O. */
;(function (factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./c4-renderer.js'))
  else globalThis.C4Markdown = factory(globalThis.C4)
})(function (C4) {
  'use strict'
  function merge(a, b) {
    const out = { ...a }
    for (const [k, v] of Object.entries(b)) {
      if (['__proto__', 'constructor', 'prototype'].includes(k)) throw Error('Disallowed key: ' + k)
      out[k] = v && typeof v === 'object' && !Array.isArray(v) ? merge(out[k], v) : v
    }
    return out
  }
  // The supported front matter subset is limited to C4 paths.
  function frontMatter(input) {
    const m = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(input)
    const paths = {}
    let active = false
    if (m)
      for (const line of m[1].split(/\r?\n/)) {
        if (/^\S/.test(line)) active = /^c4:\s*$/.test(line)
        const pair = /^\s+(model|specification):\s*(.+?)\s*$/.exec(line)
        if (active && pair) paths[pair[1]] = pair[2].replace(/^(['"])(.*)\1$/, '$2')
      }
    return { paths, length: m?.[0].length || 0 }
  }
  function parse(input, probe = false) {
    const { paths, length } = frontMatter(input)
    const parts = []
    const lines = /^([^\r\n]*)(?:\r?\n|$)/gm
    lines.lastIndex = length
    let m
    while ((m = lines.exec(input)) && m[0]) {
      const match = /^ {0,3}(\x60{3,}|~{3,})\s*(.*)$/.exec(m[1])
      const saved = /^<!-- (c4(?:-model|-spec)?)\s*$/.exec(m[1])
      if (!match && !saved) continue
      const type = (saved?.[1] || match[2]).trim(),
        start = m.index,
        body = lines.lastIndex
      // During detection, skip JSON and examples inside an outer code fence.
      if (probe && type === 'c4') return true
      const fenceClose = saved ? null : new RegExp('^ {0,3}' + match[1][0] + '{' + match[1].length + ',}\\s*$')
      let end
      while ((end = lines.exec(input)) && end[0]) {
        const line = end[1]
        const closesBlock = fenceClose
          ? fenceClose.test(line)
          : line.startsWith('-->') && /^[ \t]*$/.test(line.slice(3))
        if (closesBlock) break
      }
      if (probe || !/^c4(?:-model|-spec)?$/.test(type)) {
        if (!end?.[0]) break
        continue
      }
      const line = input.slice(0, start).split('\n').length
      if (!end?.[0]) throw Error('Unclosed ' + type + ' block on line ' + line)
      const raw = input.slice(body, end.index).trim()
      let value
      try {
        value = JSON.parse(raw)
        if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('Expected an object')
      } catch (e) {
        throw Error('Line ' + line + ': ' + e.message)
      }
      let stop = end.index + end[1].length
      if (saved && type === 'c4') {
        const image = /^\r?\n!\[[^\n]*\]\([^\n]*\) <!-- c4-svg -->/.exec(input.slice(stop))
        if (image) {
          stop += image[0].length
          lines.lastIndex = stop + (input.slice(stop).match(/^\r?\n/)?.[0].length || 0)
        }
      }
      parts.push({ type, start, stop, line, value })
    }
    return probe ? false : { paths, parts, length }
  }
  async function compile(input, { base, read, resolvePath = (file, parent) => new URL(file, parent).href } = {}) {
    const doc = parse(input),
      cache = new Map()
    async function resolve(obj, parent = base, stack = []) {
      const { $include: file, ...local } = obj
      if (file === undefined) return merge({}, local)
      if (typeof file !== 'string' || !file || !parent || !read) throw Error('Invalid inclusion: ' + file)
      const url = resolvePath(file, parent)
      if (stack.includes(url)) throw Error('Circular inclusion: ' + file)
      if (!cache.has(url))
        cache.set(
          url,
          Promise.resolve().then(() => read(url)),
        )
      let source
      try {
        source = JSON.parse(await cache.get(url))
      } catch (e) {
        throw Error(file + ': ' + e.message)
      }
      if (!source || typeof source !== 'object' || Array.isArray(source))
        throw Error('Expected an object: ' + file)
      return merge(await resolve(source, url, [...stack, url]), local)
    }
    if (!doc.parts.length) return doc
    async function resource(key, type) {
      const list = doc.parts.filter((p) => p.type === type)
      if (list.length > 1) throw Error('Multiple declarations: ' + type)
      const path = doc.paths[key]
      const root = path ? await resolve({ $include: path }) : {}
      return list.length ? merge(root, await resolve(list[0].value)) : root
    }
    const model = await resource('model', 'c4-model'),
      spec = await resource('specification', 'c4-spec')
    let index = 0
    const names = new Set()
    for (const part of doc.parts)
      if (part.type === 'c4') {
        try {
          const view = await resolve(part.value)
          index++
          part.id = String(view.id ?? 'view-' + index)
          if (!/^[\w.-]+$/.test(part.id) || names.has(part.id))
            throw Error('Invalid or duplicate view identifier: ' + part.id)
          names.add(part.id)
          part.title = String(view.title || part.id)
          part.svg = C4.render(model, view, spec)
        } catch (e) {
          throw Error('View on line ' + part.line + ': ' + e.message)
        }
      }
    return doc
  }
  function publish(input, doc, inPlace, asset) {
    const nl = input.includes('\r\n') ? '\r\n' : '\n'
    let pos = 0,
      output = ''
    for (const part of doc.parts) {
      output += input.slice(pos, part.start)
      if (inPlace) {
        const json = JSON.stringify(part.value, null, 2).replace(/--/g, '\\u002d\\u002d').replace(/\n/g, nl)
        output += '<!-- ' + part.type + nl + json + nl + '-->'
      }
      if (part.svg) {
        const alt = part.title.replace(/[\[\]\\\r\n<>]/g, ' ')
        output +=
          (inPlace ? nl : '') + '![' + alt + '](' + asset(part) + ')' + (inPlace ? ' <!-- c4-svg -->' : '')
      }
      pos = part.stop
    }
    return output + input.slice(pos)
  }
  async function mount(container, input, options = {}) {
    const base = new URL(options.base || document.baseURI, document.baseURI)
    const read = async (url) => {
      if (new URL(url).origin !== location.origin) throw Error('Origine externe : ' + url)
      const r = await fetch(url, { redirect: 'error' })
      if (!r.ok) throw Error(r.statusText)
      return r.text()
    }
    const doc = await compile(input, { read: options.read || read, base })
    const fragment = document.createDocumentFragment()
    let pos = doc.length
    const prose =
      options.prose ||
      ((target, source) => {
        for (const line of source.split(/\r?\n/))
          if (line.trim()) {
            const h = /^(#{1,6})\s+/.exec(line)
            const el = document.createElement(h ? 'h' + h[1].length : 'p')
            el.textContent = line.slice(h?.[0].length || 0)
            target.append(el)
          }
      })
    for (const p of doc.parts) {
      prose(fragment, input.slice(pos, p.start))
      if (p.svg) fragment.append(new DOMParser().parseFromString(p.svg, 'image/svg+xml').documentElement)
      pos = p.stop
    }
    prose(fragment, input.slice(pos))
    container.replaceChildren(fragment)
    return doc
  }
  return { compile, publish, mount, hasView: (input) => parse(input, true) }
})
