const ui = require('@opencode/ui')
const outline = require('./outlines.js')
module.exports = function diagrams(ctx, images, changed) {
  const dialog = ctx.GetService('Dialog')
  let active
  ctx.AddDialog({
    id: 'diagram',
    title: 'Architecture',
    size: 'fullscreen',
    onDismiss: () => {
      active = null
    },
    render(view) {
      const version = changed.Version()
      return view.Memo('full', version, () =>
        active
          ? ui.col({ scrollY: true, h: 'full', pt: 32, px: 12 }, [render(active, 1400, 950, true)])
          : ui.text('Vue fermée'),
      )
    },
  })
  function close() {
    if (active) {
      active = null
      dialog.Close()
    }
  }
  function render(item, width, height, full = false) {
    const session = item.session
    // Dans Desktop 2.6.4 les coordonnées normalisées incluent parfois les marges.
    // Reconstituer le rectangle centré de fit:contain à partir de la surface réelle.
    function position(e) {
      if (!(e.width > 0 && e.height > 0)) return e.inside ? [e.nx, e.ny] : null
      const w = Math.min(e.width, e.height / item.ratio),
        h = w * item.ratio
      const x = 0.5 + (e.x - e.width / 2) / w,
        y = 0.5 + (e.y - e.height / 2) / h
      return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? [x, y] : null
    }
    function update(fn) {
      try {
        fn()
        const image = images.FromSvg(outline(session.markup()))
        if (image == null) throw Error('Image non disponible')
        images.Release(item.image)
        item.image = image
        item.ratio = session.scene.h / session.scene.w
        item.error = ''
      } catch (e) {
        item.error = e.message
      }
      changed.Fire()
    }
    const button = (text, action) => ui.button({ text, onPress: () => update(action) })
    const trail = session.trail,
      info = session.info()
    const items = [
      ui.row({ wrap: true, gap: 5 }, [
        ...trail.map((text, i) =>
          i === trail.length - 1 ? ui.text(text) : button(text + ' ›', () => session.back(i)),
        ),
        button('−', () => session.magnify(0.8)),
        button('+', () => session.magnify(1.25)),
        button('Ajuster', session.reset),
        ui.button({
          text: full ? 'Quitter' : 'Plein écran',
          onPress() {
            if (full) close()
            else {
              active = item
              dialog.Open('diagram')
            }
          },
        }),
      ]),
      ui.surface({
        image: item.image,
        fit: 'contain',
        w: 'full',
        shrink: false,
        cursor: 'pointer',
        h: Math.max(100, Math.min(height * 0.83, (width - 36) * item.ratio)),
        onPointerDown(e) {
          item.start = position(e)
        },
        onPointerUp(e) {
          const start = item.start
          item.start = null
          const end = position(e)
          if (!start || !end) return
          const dx = end[0] - start[0],
            dy = end[1] - start[1]
          update(() => (Math.hypot(dx, dy) > 0.008 ? session.pan(dx, dy) : session.hit(end[0], end[1])))
        },
      }),
    ]
    if (item.error) items.push(ui.text(item.error))
    for (const d of session.scene.issues || []) items.push(ui.text(d.id + ' · ' + d.message))
    if (info) {
      items.push(
        ui.row({ wrap: true, gap: 6 }, [
          ui.text(info.name + ' · ' + info.type + ' · ' + info.id),
          button('Fermer', () => session.select(null)),
        ]),
      )
      if (info.sources.length > 1)
        items.push(
          ui.row(
            { wrap: true },
            info.sources.map((id) => button(id, () => session.select(id))),
          ),
        )
      if (info.documentation) items.push(ui.text(info.documentation))
      for (const p of info.properties) items.push(ui.text(p.key + ' · ' + p.value))
      for (const [title, links] of [
        ['Entrantes', info.incoming],
        ['Sortantes', info.outgoing],
      ]) {
        if (links.length)
          items.push(
            ui.text(title),
            ui.row(
              { wrap: true, gap: 5 },
              links.map((l) =>
                button(l.type + ' · ' + l.name + (l.visible ? '' : ' (hors vue)'), () =>
                  session.select(l.id, true),
                ),
              ),
            ),
          )
      }
      if (info.views.length)
        items.push(
          ui.text('Autres vues'),
          ui.row(
            { wrap: true, gap: 5 },
            info.views.map((v) => button(v.name, () => session.open(v.id, info.id))),
          ),
        )
    }
    return ui.col({ w: 'full', gap: 6, shrink: false }, items)
  }
  return { render, close }
}
