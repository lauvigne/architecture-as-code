export function endpoint(kind, file) {
  return '/api/' + kind + '?' + new URLSearchParams({ file })
}

export function localFile(documentPath, reference) {
  const name = decodeURIComponent(reference)
  const outside = () => Error('The resource is outside the project.')
  if (/^(?:[/\\]|[a-z][a-z0-9+.-]*:)/i.test(name) || /[\\\0]/.test(name)) throw outside()
  const parts = documentPath.split('/').slice(0, -1)
  for (const part of name.split('/')) {
    if (!part || part === '.') continue
    if (part === '..') {
      if (!parts.length) throw outside()
      parts.pop()
    } else parts.push(part)
  }
  return parts.join('/')
}

export function webLink(url) {
  if (!/^(?:https?:)?\/\//i.test(url)) return null
  try {
    return new URL(url, 'https://localhost').href
  } catch {
    return null
  }
}

export function documentLink(file, section = '') {
  return '/?' + new URLSearchParams({ fichier: file }) + (section ? '#' + encodeURIComponent(section) : '')
}
