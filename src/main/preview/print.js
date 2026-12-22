const formats = {
  a4: [210, 297], 'a4-wide': [297, 210],
  a3: [297, 420], 'a3-wide': [420, 297],
}
const margin = 14
const pixelsPerMillimetre = 96 / 25.4
const minLabel = 8 * 96 / 72
const svgParser = new DOMParser()

function fullSvg(session, prefix) {
  const svg = svgParser.parseFromString(session.printMarkup(), 'image/svg+xml').documentElement
  if (svg.localName !== 'svg') return null
  const ids = new Map()
  for (const element of svg.querySelectorAll('[id]')) {
    ids.set(element.id, prefix + element.id)
    element.id = prefix + element.id
  }
  for (const element of svg.querySelectorAll('*')) {
    for (const { name, value } of [...element.attributes]) {
      const replacement = value.replace(/url\(#([^)]*)\)/g, (original, id) =>
        ids.has(id) ? `url(#${ids.get(id)})` : original)
      if (replacement !== value) element.setAttribute(name, replacement)
      if ((name === 'href' || name === 'xlink:href') && ids.has(value.slice(1)))
        element.setAttribute(name, '#' + ids.get(value.slice(1)))
    }
  }
  return document.importNode(svg, true)
}

function smallestLabel(svg) {
  return Math.min(Infinity, ...[...svg.querySelectorAll('text')]
    .filter((text) => text.textContent.trim())
    .map((text) => Number.parseFloat(text.closest('[font-size]')?.getAttribute('font-size')) || 12))
}

export function preparePrinting(diagrams, article) {
  const settings = document.querySelector('#print-options')
  const format = document.querySelector('#paper')
  const warning = document.querySelector('#print-warning')
  const output = document.querySelector('#print-document')
  const pageStyle = document.createElement('style')
  document.head.append(pageStyle)

  function prepare() {
    const [pageWidth, pageHeight] = formats[format.value]
    const availableWidth = (pageWidth - 2 * margin) * pixelsPerMillimetre
    const availableHeight = (pageHeight - 2 * margin - 1) * pixelsPerMillimetre
    pageStyle.textContent = `@page { size: ${pageWidth}mm ${pageHeight}mm; margin: ${margin}mm; }`
    const copy = article.cloneNode(true)
    const byPosition = [...article.querySelectorAll('[data-aac-slot]')]
    const records = new Map([...diagrams.values()].map((record) => [record.host, record]))
    output.style.setProperty('--print-width', (pageWidth - 2 * margin) + 'mm')
    output.classList.add('measure-print')
    output.replaceChildren(...copy.childNodes)
    let tooSmall = false
    for (const [index, slot] of [...output.querySelectorAll('[data-aac-slot]')].entries()) {
      const record = records.get(byPosition[index])
      if (!record?.session) continue
      const svg = fullSvg(record.session, `print-${index}-`)
      if (!svg) continue
      const dimensions = svg.getAttribute('viewBox')?.trim().split(/[ ,]+/).map(Number)
      const width = dimensions?.[2], height = dimensions?.[3]
      if (!(width > 0 && height > 0)) continue
      const figure = document.createElement('figure')
      figure.className = 'print-diagram'
      const caption = document.createElement('figcaption')
      caption.textContent = record.session.scene.title || record.part.title || ''
      figure.append(caption)
      slot.replaceWith(figure)
      const roomForSvg = Math.max(1, availableHeight - figure.getBoundingClientRect().height)
      const widthScale = Math.min(1, availableWidth / width)
      const needsPage = height * widthScale > roomForSvg
      const scale = needsPage ? roomForSvg / height : widthScale
      figure.classList.toggle('print-page', needsPage)
      if (scale < 1) tooSmall ||= smallestLabel(svg) * scale < minLabel
      svg.setAttribute('width', width * scale)
      svg.setAttribute('height', height * scale)
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet')
      figure.prepend(svg)
    }
    output.classList.remove('measure-print')
    warning.hidden = !tooSmall
    warning.textContent = tooSmall
      ? 'Les libellés de certains diagrammes peuvent être trop petits. Essayez le format paysage ou A3.'
      : ''
  }

  document.querySelector('#print-open').onclick = () => {
    prepare()
    settings.showModal()
  }
  format.onchange = prepare
  document.querySelector('#print-start').onclick = () => {
    prepare()
    settings.close()
    window.print()
  }
  window.addEventListener('beforeprint', prepare)
  window.addEventListener('afterprint', () => output.replaceChildren())
}
