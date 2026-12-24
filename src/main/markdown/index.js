function merge(a, b) {
  const out = { ...a }
  for (const [k, v] of Object.entries(b)) {
    if (['__proto__', 'constructor', 'prototype'].includes(k)) throw Error('Disallowed key: ' + k)
    out[k] = v && typeof v === 'object' && !Array.isArray(v) ? merge(out[k], v) : v
  }
  return out
}
// The supported front matter subset is limited to model and specification paths.
function frontMatter(input) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(input)
  const paths = {}
  if (!m) return { paths, length: 0 }

  let section = ''
  for (const line of m[1].split(/\r?\n/)) {
    if (/^\S/.test(line)) section = /^(c4|architecture|archimate):\s*$/.exec(line)?.[1] || ''
    const pair = /^\s+(model|specification|c4|archimate):\s*(.+?)\s*$/.exec(line)
    if (!section || !pair) continue
    const [, key, value] = pair
    paths[key === 'model' ? section : key] = value.replace(/^(['"])(.*)\1$/, '$2')
  }
  return { paths, length: m[0].length }
}
function parse(input, mode) {
  const probe = mode === 'probe'
  const preview = mode === 'preview'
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
    if (probe && ['c4', 'archimate'].includes(type)) return true
    const fenceClose = saved ? null : new RegExp('^ {0,3}' + match[1][0] + '{' + match[1].length + ',}\\s*$')
    let end
    while ((end = lines.exec(input)) && end[0]) {
      const line = end[1]
      const closesBlock = fenceClose
        ? fenceClose.test(line)
        : line.startsWith('-->') && /^[ \t]*$/.test(line.slice(3))
      if (closesBlock) break
    }
    if (probe || !/^(?:c4(?:-model|-spec)?|archimate(?:-model)?)$/.test(type)) {
      if (!end?.[0]) break
      continue
    }
    const line = input.slice(0, start).split('\n').length
    if (!end?.[0]) {
      const error = 'Unclosed ' + type + ' block on line ' + line
      if (!preview) throw Error(error)
      parts.push({ type, start, stop: input.length, line, error })
      break
    }
    const raw = input.slice(body, end.index).trim()
    let value, error
    try {
      value = JSON.parse(raw)
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('Expected an object')
    } catch (e) {
      error = 'Line ' + line + ': ' + e.message
      if (!preview) throw Error(error)
    }
    let stop = end.index + end[1].length
    if (saved && type === 'c4') {
      const image = /^\r?\n!\[[^\n]*\]\([^\n]*\) <!-- c4-svg -->/.exec(input.slice(stop))
      if (image) {
        stop += image[0].length
        lines.lastIndex = stop + (input.slice(stop).match(/^\r?\n/)?.[0].length || 0)
      }
    }
    parts.push({ type, start, stop, line, value, ...(error ? { error } : {}) })
  }
  return probe ? false : { paths, parts, length }
}
export function createResolver(
  { importer, base, read, resolvePath = (file, parent) => new URL(file, parent).href } = {},
) {
  const cache = new Map()
  return async function resolve(obj, parent = base, stack = [], native = false) {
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
    const isNative = native && /\.(archimate|xml)$/i.test(file)
    if (isNative) {
      const api = await importer()
      return merge(api.load(await cache.get(url)), local)
    }
    let source
    try {
      source = JSON.parse(await cache.get(url))
    } catch (e) {
      throw Error(file + ': ' + e.message)
    }
    if (!source || typeof source !== 'object' || Array.isArray(source)) throw Error('Expected an object: ' + file)
    return merge(await resolve(source, url, [...stack, url], native), local)
  }
}

export function scanPreview(input) {
  return parse(input, 'preview')
}

export async function compile(input, { engines, resolveModels = false, preview = false, ...options } = {}) {
  const doc = preview ? scanPreview(input) : parse(input),
    resolve = createResolver(options)

  const resources = new Map()
  function hasResource(key, block) {
    return resources.has(key) || doc.paths[key] || doc.parts.some((part) => part.type === block)
  }
  async function getResource(key, block) {
    if (resources.has(key)) return resources.get(key)
    const list = doc.parts.filter((p) => p.type === block)
    if (list.length > 1) throw Error('Multiple blocks: ' + block)
    if (list[0]?.error) throw Error(list[0].error)
    const path = doc.paths[key],
      local = list[0]?.value || {}
    const native = key === 'archimate'
    const source = merge(
      path ? await resolve({ $include: path }, undefined, [], native) : {},
      await resolve(local, undefined, [], native),
    )
    resources.set(key, source)
    return source
  }
  const names = new Set()
  const views = []
  const issues = []
  for (const part of doc.parts) {
    if (part.error || !['archimate', 'c4'].includes(part.type)) continue
    try {
      const model = await getResource(part.type, part.type + '-model')
      const spec = part.type === 'c4' ? await getResource('specification', 'c4-spec') : undefined
      const view = await resolve(part.value)
      if (view.id) {
        if (names.has(view.id)) throw Error('Duplicate view: ' + view.id)
        names.add(view.id)
      }
      const engine = engines[part.type]
      const graph = engine.computeView(model, view)
      const scene = part.type === 'c4' ? engine.layout(graph, spec) : graph
      Object.assign(part, {
        model,
        view,
        spec,
        scene,
        svg: engine.toSVG(scene),
      })
      views.push(part)
    } catch (e) {
      const message = 'View on line ' + part.line + ': ' + e.message
      if (preview) {
        part.error = message
        continue
      }
      if (!resolveModels || part.type !== 'c4') throw Error(message)
      issues.push({ id: part.value.id || 'ligne ' + part.line, severity: 'error', message })
    }
  }
  for (const [index, part] of views.entries()) {
    let id = part.view.id
    if (!id) {
      let suffix = index + 1
      while (names.has('view-' + suffix)) suffix++
      id = 'view-' + suffix
      names.add(id)
    }
    part.id = id
    part.title = part.scene.title || id
  }
  if (resolveModels) {
    doc.models = {}
    doc.issues = issues
    for (const type of ['archimate', 'c4']) {
      const block = type + '-model'
      if (hasResource(type, block)) doc.models[type] = await getResource(type, block)
    }
    if (doc.models.c4 && hasResource('specification', 'c4-spec'))
      doc.specification = await getResource('specification', 'c4-spec')
  }
  return doc
}
export function hasView(input) {
  return parse(input, 'probe')
}
