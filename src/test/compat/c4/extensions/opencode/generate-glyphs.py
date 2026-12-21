"""Régénération facultative avec fontTools et InterVariable.ttf fourni par OpenCode."""
import json
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

root = Path(__file__).parent
fonts = Path(sys.argv[1]) if len(sys.argv)>1 else Path('/Applications/OpenCode.app/Contents/Resources/fonts')
font = TTFont(fonts / 'InterVariable.ttf')
glyphs = font.getGlyphSet(location={'wght': 450, 'opsz': 14})
scale = 1000 / font['head'].unitsPerEm
table = {}
for code, name in sorted(font.getBestCmap().items()):
    if not (32 <= code <= 126 or 160 <= code <= 383 or chr(code) in '–—…’‘“”→←↔↑↓€✓•−≠≤≥�'):
        continue
    glyph = glyphs[name]
    pen = SVGPathPen(glyphs, ntos=lambda n: str(round(n)))
    glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, 0, 0)))
    table[chr(code)] = [round(glyph.width * scale), pen.getCommands()]

data = json.dumps(table, ensure_ascii=True, indent=2)
(root / 'glyphs.js').write_text(
    '// Inter 450 · SIL OFL 1.1 · voir Inter-LICENSE.txt et generate-glyphs.py\n'
    '/** @type {Record<string, [number, string]>} */\nmodule.exports = ' + data + '\n'
)
(root / 'Inter-LICENSE.txt').write_bytes((fonts / 'Inter-LICENSE.txt').read_bytes())
