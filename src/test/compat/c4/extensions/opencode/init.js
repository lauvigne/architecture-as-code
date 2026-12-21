const plugin = require('@opencode/plugin')
const ui = require('@opencode/ui')
const markdown = require('./c4-markdown.js')
const { createPreview } = require('./preview.js')

module.exports = plugin.defineWindow((ctx) => {
  const workspace = ctx.GetService('Workspace')
  const images = ctx.GetService('Images')
  const layout = ctx.GetService('Layout')
  const changed = ctx.CreateSignal()
  const sessions = ctx.GetService('Sessions')
  const editor = ctx.CreateEditor('')
  /** @param {ReturnType<typeof createPreview>['state']['items']} items @param {number} width @param {number} height */
  function content(items, width, height) {
    return ui.col(
      { scrollY: true, grow: 1, gap: 12, w: 'full', minH: 0 },
      items.map((item) =>
        item.image == null
          ? ui.markdown({ source: item.source })
          : ui.image({
              image: item.image,
              label: item.title,
              fit: 'contain',
              preview: true,
              w: 'full',
              shrink: false,
              h: Math.max(80, Math.min(height * 0.85, (width - 36) * item.ratio)),
            }),
      ),
    )
  }

  // OpenCode 2.6.4 choisit le lecteur par extension avant d'appeler render.
  // Seul le retrait de la contribution rend la main au lecteur intégré.
  /** @type {Contribution | undefined} */
  let viewer
  /** @type {ReturnType<typeof createPreview> | undefined} */
  let current
  let key = ''
  let enabled = true
  let source = false
  let disposed = false

  function withdraw() {
    viewer?.Withdraw()
    viewer = undefined
  }

  function reset() {
    withdraw()
    current?.dispose()
    current = undefined
    source = false
    key = ''
  }

  /** @param {string} path @param {string} directory */
  function relative(path, directory) {
    return workspace.Relative(path, directory)?.replace(/\\/g, '/').replace(/^\.\//, '')
  }

  function selection() {
    const session = sessions.Routed()
    if (!session) return
    const tabs = layout
      .StoredPanels(session.id)
      .filter(
        (tab) =>
          tab.startsWith('file://') && /\.md$/i.test(tab) && layout.PanelState(tab, session.id) === 'visible',
      )
    // Un lecteur par fenêtre. En vue partagée, ne jamais détourner une note ordinaire.
    if (tabs.length !== 1) return
    const path = relative(tabs[0].slice(7), session.directory)
    if (!path || /(^\/|(^|\/)\.\.(\/|$)|:)/.test(path)) return
    return { path, id: JSON.stringify([session.serverId, session.directory, session.id, path]) }
  }

  function notify() {
    if (disposed || !enabled || !current) return
    if (!current.state.hasView) {
      source = false
      withdraw()
      return
    }
    if (!viewer && selection()?.id === key) {
      viewer = ctx.AddFileViewer({
        id: 'markdown',
        title: 'Markdown · C4',
        extensions: ['md'],
        render(view, props) {
          const revision = changed.Version()
          const entry = current
          if (!entry || relative(props.path, props.directory) !== entry.state.path) return ui.text('Lecture…')
          const state = entry.state
          const width = layout.SideWidth() || 720
          return view.Memo('markdown-' + key, revision + ':' + width, () => {
            const raw = source || (!!state.error && !state.items.length)
            return ui.col({ w: 'full', h: 'full', gap: 10, pad: 12 }, [
              ui.row({ gap: 6, wrap: true }, [
                ui.button({
                  text: source ? 'Lecture' : 'Source',
                  onPress: () => {
                    source = !source
                    state.live = false
                    changed.Fire()
                  },
                }),
                ui.button({
                  text: state.live ? 'Lecture' : 'Live Preview',
                  onPress: () => {
                    state.live = !state.live
                    source = false
                    changed.Fire()
                  },
                }),
                ui.button({
                  text: state.dirty ? 'Abandonner le brouillon' : 'Relire',
                  onPress: () => entry.reload(),
                }),
              ]),
              state.external && ui.text('Le fichier a changé sur disque. Le brouillon reste en mémoire.'),
              (state.live || state.dirty) && ui.text('Simulation temporaire · perdue en changeant d’onglet.'),
              state.live &&
                ui.field({ editor, multiline: true, mono: true, lineNumbers: true, w: 'full', h: 230 }),
              state.loading && ui.text('Lecture…'),
              !!state.error && ui.text(state.error + (raw ? '' : ' · Dernier rendu valide affiché.')),
              raw && !state.live
                ? ui.col({ scrollY: true, grow: 1, minH: 0 }, [
                    ui.code({ content: state.source, language: 'markdown', wrap: true }),
                  ])
                : content(state.items, width, 1000),
            ])
          })
        },
      })
    }
    changed.Fire()
  }

  // StoredPanels ne fournit pas de signal pour la sélection latérale. Seules
  // les clés des onglets sont sondées. WatchPath prend le relais pour le contenu.
  function sync() {
    if (!enabled || disposed) return
    const next = selection()
    if (key === (next?.id || '')) return
    reset()
    if (!next) return
    key = next.id
    current = createPreview(workspace, images, editor, notify, markdown)
    return current.open(next.path)
  }
  const timer = setInterval(sync, 300)
  ctx.AddCommand({
    id: 'toggle-files',
    title: 'C4 · Activer ou désactiver le rendu dans les fichiers Markdown',
    run: () => {
      enabled = !enabled
      if (!enabled) reset()
      else return sync()
    },
  })
  task.signal.addEventListener('abort', () => {
    disposed = true
    clearInterval(timer)
    reset()
  })
})
