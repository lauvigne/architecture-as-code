// Les figures générées construisent des objets simples. La sortie ne dépend ni de React ni du DOM.
import { esc, width as textWidth, wrap } from '../core/layout'
export const Fragment = 'fragment'
export const Children = {
  map: (v, f) => [v].flat(Infinity).map(f),
  count: (v) => [v].flat(Infinity).filter(Boolean).length,
}
export const isValidElement = (v) => !!v?.props
export const cloneElement = (v, p) => ({ ...v, props: { ...v.props, ...p } })
export function hSvg(type, props, ...children) {
  const p = { ...props }
  if (children.length) p.children = children.length === 1 ? children[0] : children
  return typeof type === 'function' ? type(p) : { type, props: p }
}
export function label(x, y, value, size = 12, fill = '#182940', weight = 400, anchor = 'middle') {
  return (
    '<text x="' +
    Number(x) +
    '" y="' +
    Number(y) +
    '" text-anchor="' +
    anchor +
    '" font-size="' +
    Math.round(size) +
    '" fill="' +
    esc(/url\s*\(/i.test(fill) ? '#182940' : fill) +
    '" font-weight="' +
    esc(weight) +
    '">' +
    esc(value) +
    '</text>'
  )
}
function nativeText({ x = 0, y = 0, width, height, children }) {
  const style = children.props.style || {},
    size = Math.round(style.fontSize || 12)
  const align = style.textAlign || 'center'
  const anchor = align === 'left' ? 'start' : align === 'right' ? 'end' : 'middle'
  const step = size * 1.2
  const available = Math.max(1, ((width - 8) * 17) / size)
  const lines = String(children.props.children ?? '')
    .split(/\r\n?|\n/)
    .flatMap((line) =>
      textWidth(line) > available ? wrap(line, available).filter(Boolean) : [line],
    )
  const top =
    style.justifyContent === 'flex-start'
      ? 3
      : Math.max(2, (height - lines.length * step) / (style.justifyContent === 'flex-end' ? 1 : 2))
  const left = x + (anchor === 'start' ? 4 : anchor === 'end' ? width - 4 : width / 2)
  return (
    '<g font-family="' +
    esc(style.fontFamily || 'Arial') +
    '" font-style="' +
    esc(style.fontStyle || 'normal') +
    '" opacity="' +
    (style.opacity ?? 1) +
    '">' +
    lines
      .map((s, i) => label(left, y + top + size + i * step, s, size, style.color, style.fontWeight, anchor))
      .join('') +
    '</g>'
  )
}
export function serialize(v) {
  if (v == null || typeof v === 'boolean') return ''
  if (Array.isArray(v)) return v.map(serialize).join('')
  if (!v.props) return esc(v)
  const { type, props } = v
  if (type === Fragment) return serialize(props.children)
  if (type === 'foreignObject') return nativeText(props)
  if (type === 'text')
    return label(props.x, props.y, props.children, props.fontSize, props.fill, props.fontWeight, 'start')
  let attrs = ''
  for (const [key, value] of Object.entries(props)) {
    if (value == null || ['style', 'key', 'children'].includes(key)) continue
    if (key === 'href' && !/^data:image\/(?:jpeg|png|gif|bmp|x-icon);base64,[a-z0-9+/=]+$/i.test(value))
      continue
    if (/url\s*\(/i.test(String(value)) && !/^url\(#[\w-]+\)$/.test(value)) continue
    const attr = ['preserveAspectRatio', 'viewBox', 'gradientUnits'].includes(key)
      ? key
      : key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())
    attrs += ' ' + attr + '="' + esc(value) + '"'
  }
  return '<' + type + attrs + '>' + serialize(props.children) + '</' + type + '>'
}
