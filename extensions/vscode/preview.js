import { attach } from '../../src/main/viewer/web'
import * as C4 from '../../src/main/c4'
import * as ArchiMate from '../../src/main/archimate'

const engines = { c4: C4, archimate: ArchiMate }
const mounted = new WeakMap()

function renderViews() {
  for (const host of document.querySelectorAll('[data-ac-aac-view]')) {
    const payload = host.dataset.acAacView
    const previous = mounted.get(host)
    if (previous?.payload === payload) {
      if (host.firstChild !== previous.content) host.replaceChildren(previous.content)
      continue
    }
    try {
      const part = JSON.parse(payload)
      const engine = Object.hasOwn(engines, part.type) && engines[part.type]
      if (!engine) continue
      const graph = engine.computeView(part.model, part.view)
      part.scene = part.type === 'c4' ? engine.layout(graph, part.spec) : graph
      part.svg = engine.toSVG(part.scene)
      const content = document.createElement('div')
      attach(content, part, engine)
      mounted.set(host, { payload, content })
      host.replaceChildren(content)
    } catch (error) {
      host.querySelector(':scope > .aac-alert')?.remove()
      const status = document.createElement('p')
      status.className = 'aac-alert'
      status.setAttribute('role', 'status')
      status.textContent = 'Architecture · ' + error.message
      host.append(status)
    }
  }
}

window.addEventListener('vscode.markdown.updateContent', renderViews)
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderViews, { once: true })
else renderViews()
