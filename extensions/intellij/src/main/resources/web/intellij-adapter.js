(() => {
  function start() {
  const pipe = window.__IntelliJTools?.messagePipe
  if (!pipe) { setTimeout(start, 500); return }
  let next = 0, busy = false, previous = ''
  const pending = new Map()
  pipe.subscribe('architecture/response', raw => {
    const response = JSON.parse(raw), request = pending.get(response.id)
    if (!request) return
    pending.delete(response.id)
    response.error ? request.reject(Error(response.error)) : request.resolve(response)
  })
  function request(kind, url) {
    const id = String(++next)
    return new Promise((resolve, reject) => {
      pending.set(id, {resolve, reject})
      pipe.post('architecture/request', JSON.stringify({id, kind, url}))
      setTimeout(() => { if (pending.delete(id)) reject(Error('Délai de lecture dépassé')) }, 10000)
    })
  }
  const bytes = value => Uint8Array.from(atob(value), c => c.charCodeAt(0))
  const text = value => new TextDecoder().decode(bytes(value))
  async function refresh() {
    if (busy) return
    busy = true
    try {
      const source = await request('document'), input = text(source.bytes)
      if (!ArchitectureMarkdown.hasView(input)) { previous = ''; return }
      const used = []
      const doc = await ArchitectureMarkdown.compile(input, {
        base: source.url,
        engines: {c4: C4, archimate: ArchiMate},
        importer: async () => ArchiMateImport,
        read: async url => {
          const response = await request('file', url)
          used.push(url + ':' + response.bytes)
          return /\.(archimate|xml)$/i.test(url) ? bytes(response.bytes) : text(response.bytes)
        }
      })
      const key = input + used.join('')
      const blocks = [...document.querySelectorAll('pre > code.language-c4, pre > code.language-archimate')]
      const parts = doc.parts.filter(p => p.scene)
      if (blocks.length !== parts.length)
        throw Error(`Nombre de blocs différent entre l’aperçu (${blocks.length}) et le Markdown (${parts.length}).`)
      document.querySelector('.architecture-intellij-error')?.remove()
      if (key === previous && blocks.every(b => b.parentElement.nextElementSibling?.classList.contains('architecture-intellij'))) return
      document.querySelectorAll('.architecture-intellij').forEach(e => e.remove())
      blocks.forEach((block, i) => {
        const host = document.createElement('div')
        host.className = 'architecture-intellij'
        block.parentElement.after(host)
        ArchitectureMarkdown.attach(host, parts[i], parts[i].type === 'c4' ? C4 : ArchiMate)
      })
      previous = key
    } catch (error) {
      console.error('Architecture :', error)
      const pre = document.querySelector('pre > code.language-c4, pre > code.language-archimate')?.parentElement
      const host = pre?.parentElement || document.body
      if (host) {
        let notice = document.querySelector('.architecture-intellij-error')
        if (!notice) {
          notice = document.createElement('p')
          notice.className = 'architecture-intellij-error'
          if (pre) pre.after(notice)
          else host.append(notice)
        }
        notice.textContent = 'Architecture : ' + error.message
      }
    }
    finally { busy = false }
  }
  setInterval(refresh, 2000)
  refresh()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true})
  else start()
})()
