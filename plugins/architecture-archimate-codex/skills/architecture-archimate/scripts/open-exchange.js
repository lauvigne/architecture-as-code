const namespace = 'http://www.opengroup.org/xsd/archimate/3.0/'
const inheritedAttributes = {
  Access: (r) => ({ accessType: ['Write', 'Read', 'Access', 'ReadWrite'][r.accessType ?? 0] }),
  Association: (r) => ({ isDirected: r.directed }),
  Influence: (r) => ({ modifier: r.strength || undefined }),
}
const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }
const compatibleIdentifier = /^[A-Za-z_][A-Za-z0-9_.-]*$/

function escape(value) {
  const text = String(value)
  if (/[^\u0009\u000a\u000d\u0020-\ud7ff\ue000-\ufffd\u{10000}-\u{10ffff}]/u.test(text))
    throw Error('Character not allowed in XML 1.0')
  return text.replace(/[&<>"']/g, (char) => escapes[char])
}

function xml(tag, attrs, body = '') {
  const attributes = Object.entries(attrs)
    .filter(([, value]) => value != null)
    .map(([key, value]) => ' ' + key + '="' + escape(value) + '"')
    .join('')
  return body ? '<' + tag + attributes + '>' + body + '</' + tag + '>' : '<' + tag + attributes + '/>'
}

function check(issues) {
  const errors = issues.filter((issue) => issue.severity === 'error')
  if (errors.length) throw Error(errors.map(({ id, message }) => id + ': ' + message).join('\n'))
}

function exportOpenExchange(input, engine) {
  check(engine.validate(input))
  const model = engine.normalize(input)
  const elements = Object.values(model.elements)
  const relations = Object.values(model.relationships)
  const views = Object.values(model.views)
  const objects = [...elements, ...relations, ...views]
  const used = new Set(objects.map(({ id }) => id).filter((id) => compatibleIdentifier.test(id)))
  function identifier(preferred) {
    const base = compatibleIdentifier.test(preferred) ? preferred : 'id'
    let id = base
    for (let n = 2; used.has(id); n++) id = base + '-' + n
    used.add(id)
    return id
  }
  const ids = new Map(objects.map(({ id }) => [id, compatibleIdentifier.test(id) ? id : identifier(id)]))
  const modelId = identifier(model.info.id || 'model')
  const propertyIds = new Map()
  function description(object, name = object.name) {
    const fields = (name ? xml('name', {}, escape(name)) : '') +
      (object.documentation ? xml('documentation', {}, escape(object.documentation)) : '')
    const properties = (object.properties || []).filter(({ key }) => key).map(({ key, value }) => {
      if (!propertyIds.has(key)) propertyIds.set(key, identifier('prop-' + propertyIds.size))
      return xml('property', { propertyDefinitionRef: propertyIds.get(key) },
        xml('value', {}, escape(value ?? '')))
    })
    return fields + (properties.length ? xml('properties', {}, properties.join('')) : '')
  }

  const elementXml = elements.map((e) => {
    const type = e.type === 'Junction' ? (e.junctionType === 'or' ? 'OrJunction' : 'AndJunction') : e.type
    return xml('element', { identifier: ids.get(e.id), 'xsi:type': type }, description(e))
  })
  const relationXml = relations.map((r) => {
    const type = r.type.replace(/Relationship$/, '')
    return xml('relationship', {
      identifier: ids.get(r.id), 'xsi:type': type, source: ids.get(r.sourceId), target: ids.get(r.targetId),
      ...inheritedAttributes[type]?.(r),
    }, description(r))
  })

  const diagrams = views.map((view) => {
    const scene = engine.computeView(input, {
      view: view.id,
      aggregate: false,
      showNestedRelationships: true,
    })
    check(scene.issues)
    const graphicalIds = new Map([...scene.nodes, ...scene.edges].map(({ id }, index) => [
      id, identifier(ids.get(view.id) + '-object-' + (index + 1)),
    ]))
    const offsetX = Math.max(0, -Math.floor(scene.x))
    const offsetY = Math.max(0, -Math.floor(scene.y))
    const location = ({ x, y }) => ({
      x: Math.max(0, Math.round(x + offsetX)),
      y: Math.max(0, Math.round(y + offsetY)),
    })
    function nodeXml(node) {
      const elementRef = ids.get(node.elementId)
      const type = elementRef ? 'Element' : node.nodeType === 'group' ? 'Container' : 'Label'
      const label = !elementRef && node.title ? xml('label', {}, escape(node.title)) : ''
      return xml('node', {
        identifier: graphicalIds.get(node.id), 'xsi:type': type, elementRef,
        ...location(node), w: Math.max(1, Math.round(node.w)), h: Math.max(1, Math.round(node.h)),
      }, label + scene.nodes.filter((child) => child.parent === node.id).map(nodeXml).join(''))
    }
    const nodes = scene.nodes.filter((node) => !node.parent).map(nodeXml)
    const connections = scene.edges.map((edge) => {
      const relationshipRef = ids.get(edge.relationshipId)
      return xml('connection', {
        identifier: graphicalIds.get(edge.id), 'xsi:type': relationshipRef ? 'Relationship' : 'Line',
        relationshipRef, source: graphicalIds.get(edge.from), target: graphicalIds.get(edge.to),
      }, edge.points.slice(1, -1).map((point) => xml('bendpoint', location(point))).join(''))
    })
    return xml('view', { identifier: ids.get(view.id), 'xsi:type': 'Diagram' },
      description(view, scene.title) + nodes.join('') + connections.join(''))
  })

  const definitions = [...propertyIds].map(([key, id]) =>
    xml('propertyDefinition', { identifier: id, type: 'string' }, xml('name', {}, escape(key))))
  const body = xml('name', {}, escape(model.info.name || 'ArchiMate')) +
    (elementXml.length ? xml('elements', {}, elementXml.join('\n')) : '') +
    (relationXml.length ? xml('relationships', {}, relationXml.join('\n')) : '') +
    (definitions.length ? xml('propertyDefinitions', {}, definitions.join('\n')) : '') +
    (diagrams.length ? xml('views', {}, xml('diagrams', {}, diagrams.join('\n'))) : '')
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    xml('model', { xmlns: namespace, 'xmlns:xsi': 'http://www.w3.org/2001/XMLSchema-instance',
      identifier: modelId }, body) + '\n'
}

module.exports = { exportOpenExchange }
