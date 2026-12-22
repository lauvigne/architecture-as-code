import MarkdownIt from 'markdown-it'
import DOMPurify from 'dompurify'
import { documentLink, endpoint, localFile, webLink } from './resources'

const markdown = new MarkdownIt({ html: true })
const defaultFence = markdown.renderer.rules.fence
markdown.renderer.rules.fence = (tokens, index, options, env, self) => {
  const token = tokens[index]
  const slot = env.generated.get(token.map?.[0])
  if (slot !== undefined && token.info.trim() === 'aac-preview')
    return `<div data-aac-slot="${env.marker}${slot}"></div>`
  return defaultFence(tokens, index, options, env, self)
}

function diagramSource(input, doc) {
  let pos = doc.length
  let text = ''
  let line = 0
  const generated = new Map()
  function append(source) {
    text += source
    line += (source.match(/\n/g) || []).length
  }
  for (const part of doc.parts) {
    append(input.slice(pos, part.start))
    if (part.type === 'c4' || part.type === 'archimate' || part.error) {
      append('\n')
      generated.set(line, part.line)
      append('~~~aac-preview\n~~~\n')
    }
    pos = part.stop
  }
  append(input.slice(pos))
  return { text, generated }
}

function headings(fragment) {
  const used = new Set()
  for (const heading of fragment.querySelectorAll('h1,h2,h3,h4,h5,h6')) {
    const base = heading.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '')
      .replace(/\s+/g, '-') || 'section'
    let id = base
    for (let suffix = 1; used.has(id); suffix++) id = base + '-' + suffix
    used.add(id)
    heading.id = id
  }
}

function attributes(fragment, file, navigate, status) {
  for (const link of fragment.querySelectorAll('a[href]')) {
    const raw = link.getAttribute('href')
    const external = webLink(raw)
    if (external) {
      link.href = external
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      continue
    }
    link.removeAttribute('target')
    try {
      const match = /^([^#?]*)(?:\?[^#]*)?(?:#(.*))?$/.exec(raw)
      const target = match[1] ? localFile(file, match[1]) : file
      const section = decodeURIComponent(match[2] || '')
      if (!/\.(?:md|markdown)$/i.test(target)) {
        link.removeAttribute('href')
        continue
      }
      link.href = documentLink(target, section)
      link.onclick = (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
        event.preventDefault()
        navigate(target, section)
      }
    } catch (error) {
      link.setAttribute('href', '#')
      link.onclick = (event) => {
        event.preventDefault()
        status(error.message)
      }
    }
  }
  for (const image of fragment.querySelectorAll('img')) {
    const raw = image.getAttribute('src') || ''
    const label = image.alt || 'Image'
    const external = webLink(raw)
    if (external) {
      const link = document.createElement('a')
      link.href = external
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = 'Open image'
      image.replaceWith(document.createTextNode(label + ' '), link)
      continue
    }
    const showError = (reason) => image.replaceWith(document.createTextNode(label + ' · ' + reason))
    try {
      if (!raw) throw Error('Image not found.')
      const url = endpoint('image', localFile(file, raw.split(/[?#]/)[0]))
      image.addEventListener('error', async () => {
        try {
          const response = await fetch(url)
          showError(response.ok ? 'Could not read the image.' : await response.text())
        } catch {
          showError('Image not found.')
        }
      }, { once: true })
      image.src = url
    } catch (error) {
      showError(error.message)
    }
  }
}

export function renderMarkdown(input, file, navigate, status) {
  const doc = globalThis.ArchitectureMarkdown.scanPreview(input)
  const { text, generated } = diagramSource(input, doc)
  const marker = crypto.randomUUID() + '-'
  const template = document.createElement('template')
  template.innerHTML = markdown.render(text, { generated, marker })
  const container = template.content.ownerDocument.createElement('div')
  container.append(template.content)
  DOMPurify.sanitize(container, {
    IN_PLACE: true,
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'video', 'audio', 'source'],
    FORBID_ATTR: ['style', 'srcset', 'ping', 'download', 'id', 'name'],
  })
  const fragment = document.createDocumentFragment()
  fragment.append(...container.childNodes)
  for (const element of fragment.querySelectorAll('[data-aac-slot]')) {
    const value = element.dataset.aacSlot
    if (value.startsWith(marker)) element.dataset.aacSlot = value.slice(marker.length)
    else element.removeAttribute('data-aac-slot')
  }
  headings(fragment)
  attributes(fragment, file, navigate, status)
  return { fragment, parts: doc.parts }
}
