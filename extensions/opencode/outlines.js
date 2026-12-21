// Traduire uniquement les balises émises par les deux moteurs SVG.
// Le lecteur natif ignore <text>, mais sait dessiner les courbes quadratiques.
const glyphs = require('./glyphs.js')
/** @type {Record<string, string>} */
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }

/** @param {string} svg */
function outlineText(svg) {
  return svg.replace(
    /<text x="([^"]+)" y="([^"]+)" text-anchor="([^"]+)" font-size="(\d+)" fill="([^"]+)" font-weight="(\d+)">([^<]*)<\/text>/g,
    (_, x, y, anchor, size, color, weight, escaped) => {
      const label = String(escaped).replace(/&(amp|lt|gt|quot|apos);/g, (_, key) => entities[key])
      let advance = 0
      let paths = ''
      for (const ch of label) {
        const [width, d] = glyphs[ch] || glyphs['?']
        if (d) paths += '<path transform="translate(' + advance + ' 0)" d="' + d + '"/>'
        advance += width
      }
      const scale = Number(size) / 1000
      const left =
        Number(x) - (anchor === 'middle' ? (advance * scale) / 2 : anchor === 'end' ? advance * scale : 0)
      const stroke =
        Number(weight) >= 600 ? ' stroke="' + color + '" stroke-width="31" stroke-linejoin="round"' : ''
      return (
        '<g aria-label="' +
        escaped +
        '" transform="translate(' +
        left +
        ' ' +
        y +
        ') scale(' +
        scale +
        ')" fill="' +
        color +
        '"' +
        stroke +
        '><title>' +
        escaped +
        '</title>' +
        paths +
        '</g>'
      )
    },
  )
}

module.exports = outlineText
