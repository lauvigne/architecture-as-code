const { expect } = require('@playwright/test')
const fs = require('node:fs/promises')
const path = require('node:path')
const test = require('./preview-fixture')

const article = (page) => page.locator('#document')
const selected = (page) => page.locator('#tree [aria-current="page"]')
const fence = (type, json) => '~~~' + type + '\n' + JSON.stringify(json) + '\n~~~\n\n'

test('CLI-01 à CLI-03, NAV-03 · le paquet démarre dans la racine et survit à la fermeture de l’onglet', async ({ context, project }) => {
  await project.put('README.md', '# Accueil')
  await project.put('index.md', '# Index')
  const preview = await project.launch()
  const first = await context.newPage()
  await first.goto(preview.url)
  await expect(article(first).getByRole('heading', { name: 'Accueil' })).toBeVisible()
  await first.close()
  const reopened = await context.newPage()
  await reopened.goto(preview.url)
  await expect(selected(reopened)).toHaveText('README.md')
  const [code] = await preview.stop()
  if (process.platform !== 'win32') expect(code).toBe(0)
  await expect(fetch(preview.url)).rejects.toThrow()
})

test('NAV-01 à NAV-03 · filtrer, trier et appliquer les trois états d’accueil', async ({ page, project }) => {
  await project.put('.gitignore', 'README.md\n*.draft.md\n')
  await project.put('.git/note.md', '# Privé')
  await project.put('README.md', '# Ignoré')
  await project.put('index.md', '# Index')
  await project.put('b.MD', '# B')
  await project.put('a.markdown', '# A')
  await project.put('guide/.gitignore', 'intérieur.md\n')
  await project.put('guide/intérieur.md', '# Ignoré')
  await project.put('guide/brouillon.MARKDOWN', '# Brouillon')
  await project.put('guide/test.draft.md', '# Ignoré')
  let preview = await project.launch()
  await page.goto(preview.url)
  await expect(selected(page)).toHaveText('index.md')
  await expect(page.locator('#tree > ul > li').first()).toContainText('guide')
  await expect(page.locator('#tree > ul > li > a')).toHaveText(['a.markdown', 'b.MD', 'index.md'])
  await page.locator('#tree summary').click()
  await expect(page.locator('#tree a')).toHaveText(['brouillon.MARKDOWN', 'a.markdown', 'b.MD', 'index.md'])
  await project.put('.gitignore', 'README.md\nindex.md\n*.draft.md\n')
  await page.reload()
  await expect(selected(page)).toHaveText('index.md')
  await preview.stop()
  preview = await project.launch()
  await page.goto(preview.url)
  await expect(article(page)).toContainText('Choisissez un document Markdown.')
  await expect(selected(page)).toHaveCount(0)
})

test('LIEN-01 à LIEN-04, REN-01 et REN-03 · navigation, HTML passif et ressources locales', async ({ page, project }) => {
  await project.put('.gitignore', 'ignoré.md\nimage.svg\n')
  await project.put('ignoré.md', '# Ignoré')
  await project.put('image.svg', '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10"/></svg>')
  await project.put('guide/suite.markdown', '# Guide\n\n## Installation\n\n[Suite](#suite)\n\n## Suite')
  await project.put('README.md', [
    '# Accueil', '[Guide](guide/suite.markdown#installation)', '[Absent](absent.md)', '[Ignoré](ignoré.md)',
    '[Extérieur](../extérieur.md)', '[Annexe](annexe.pdf)', '[Web](https://example.invalid/)',
    '![Locale](image.svg)', '![Distante](https://example.invalid/image.svg)',
    '<details><summary>Détails</summary><p>Contenu</p></details>',
    '<script>document.body.dataset.actif = true</script><iframe src="https://example.invalid"></iframe>',
    '~~~mermaid\ngraph TD\n~~~', '~~~plantuml\n@startuml\n@enduml\n~~~',
  ].join('\n\n'))
  const { url } = await project.launch()
  const remote = []
  await page.route('**/*', (route) => {
    if (route.request().url().startsWith(url)) return route.continue()
    remote.push(route.request().url())
    return route.abort()
  })
  await page.goto(url)
  const main = article(page)
  await expect(main.getByRole('heading', { name: 'Accueil' })).toBeVisible()
  await main.getByText('Détails', { exact: true }).click()
  await expect(main.getByText('Contenu', { exact: true })).toBeVisible()
  await expect(main.locator('iframe, script')).toHaveCount(0)
  await expect(main.locator('code')).toHaveText(['graph TD\n', '@startuml\n@enduml\n'])
  await expect.poll(() => main.getByRole('img', { name: 'Locale' }).evaluate((img) => img.naturalWidth)).toBe(10)
  await expect(main.getByRole('link', { name: 'Ouvrir l’image' })).toHaveAttribute('target', '_blank')
  await expect(main.getByRole('link', { name: 'Web' })).toHaveAttribute('target', '_blank')
  await expect(main.getByText('Annexe')).not.toHaveAttribute('href')
  expect(remote).toEqual([])
  for (const [label, error] of [['Absent', 'introuvable'], ['Ignoré', 'ignoré par le .gitignore'], ['Extérieur', 'hors du projet']]) {
    await main.getByRole('link', { name: label }).click()
    await expect(page.getByRole('status')).toContainText(error)
    await expect(selected(page)).toHaveText('README.md')
  }
  await main.getByRole('link', { name: 'Guide' }).click()
  await expect(page).toHaveURL(/#installation$/)
  await expect(selected(page)).toHaveText('suite.markdown')
  await expect(page.locator('#tree details')).toHaveAttribute('open', '')
  await main.getByRole('link', { name: 'Suite', exact: true }).click()
  await expect(page).toHaveURL(/#suite$/)
  await page.goBack()
  await expect(page).toHaveURL(/#installation$/)
  await expect(selected(page)).toHaveText('suite.markdown')
  await page.goForward()
  await expect(page).toHaveURL(/#suite$/)
  await page.reload()
  await expect(selected(page)).toHaveText('suite.markdown')
  await expect(main.locator('#suite')).toBeInViewport()
  expect(await fs.readFile(path.join(project.root, 'ignoré.md'), 'utf8')).toBe('# Ignoré')
})

test('NAV-04 et LIEN-02 · ajouter, déplacer et supprimer un document pendant la consultation', async ({ page, project }) => {
  await project.put('README.md', '# Accueil')
  const { url } = await project.launch()
  await page.goto(url)
  await expect(selected(page)).toHaveText('README.md')
  await project.put('note.md', '# Note')
  await page.getByRole('link', { name: 'note.md' }).click()
  await expect(article(page)).toContainText('Note')
  await fs.mkdir(path.join(project.root, 'guide'), { recursive: true })
  await fs.rename(path.join(project.root, 'note.md'), path.join(project.root, 'guide', 'nouveau.md'))
  await expect(selected(page)).toHaveText('nouveau.md')
  await expect(page).toHaveURL(/guide%2Fnouveau\.md$/)
  await page.goBack()
  await expect(selected(page)).toHaveText('README.md')
  await page.goForward()
  await expect(selected(page)).toHaveText('nouveau.md')
  await fs.rm(path.join(project.root, 'guide', 'nouveau.md'))
  await expect(article(page)).toContainText('Le document ouvert a été supprimé')
  await expect(selected(page)).toHaveCount(0)
})

test('REN-02 et REN-05 à REN-07 · dépendances, recalcul concurrent et erreur à son emplacement', async ({ context, page, project }) => {
  const view = fence('c4', { id: 'principal', $include: 'vues/vue.json' })
  const src = '# Architecture\n\n' + view + Array.from({ length: 28 }, (_, i) => 'Paragraphe ' + i).join('\n\n')
  await project.put('README.md', src)
  await project.put('autres/note.md', '# Autre')
  await project.put('vues/vue.json', JSON.stringify({ $include: 'titre.json' }))
  await project.put('vues/titre.json', JSON.stringify({ title: 'Version initiale', include: ['*'] }))
  await project.put('modele.json', JSON.stringify({ nodes: [{ id: 'client', label: 'Client', type: 'person' }] }))
  const frontmatter = '---\nc4:\n  model: modele.json\n---\n\n'
  await project.put('README.md', frontmatter + src)
  const { url } = await project.launch()
  let hold = false
  let release
  let markStarted
  const started = new Promise((resolve) => { markStarted = resolve })
  const blocked = new Promise((resolve) => { release = resolve })
  await context.route('**/api/model?*', async (route) => {
    if (hold && new URL(route.request().url()).searchParams.get('file') === 'vues/titre.json') {
      hold = false
      const first = await route.fetch()
      markStarted()
      await blocked
      await route.fulfill({ response: first }).catch(() => {})
    } else await route.continue()
  })
  try {
    await page.goto(url)
    const graphic = article(page).locator('.aac svg')
    const caption = article(page).locator('.aac-crumbs strong')
    await expect(caption).toHaveText('Version initiale')
    const initial = await graphic.getAttribute('viewBox')
    await page.getByRole('button', { name: 'Agrandir' }).click()
    await expect(graphic).not.toHaveAttribute('viewBox', initial)
    await page.locator('#tree summary').filter({ hasText: 'autres' }).click()
    await article(page).getByText('Paragraphe 22', { exact: true }).scrollIntoViewIfNeeded()
    const offset = await page.locator('#viewer').evaluate((viewer) => viewer.scrollTop)
    expect(offset).toBeGreaterThan(0)
    hold = true
    await project.put('vues/titre.json', JSON.stringify({ title: 'Calcul ancien', include: ['*'] }))
    await started
    await expect(caption).toHaveText('Version initiale')
    const temporary = path.join(project.root, 'vues', 'titre.tmp')
    await fs.writeFile(temporary, JSON.stringify({ title: 'Dernier enregistrement', include: ['*'] }))
    await fs.rename(temporary, path.join(project.root, 'vues', 'titre.json'))
    await expect(caption).toHaveText('Dernier enregistrement')
    release()
    await expect(caption).toHaveText('Dernier enregistrement')
    await expect(graphic).toHaveAttribute('viewBox', initial)
    expect(Math.abs(await page.locator('#viewer').evaluate((viewer) => viewer.scrollTop) - offset)).toBeLessThan(3)
    await expect(page.locator('#tree details').filter({ hasText: 'autres' })).toHaveAttribute('open', '')
    await project.put('README.md', frontmatter + src + '\n\n~~~c4\n{\n~~~\n\n## Texte conservé')
    await expect(article(page).locator('.diagram-state.error')).toContainText('Ligne')
    await expect(article(page).getByRole('heading', { name: 'Texte conservé' })).toBeAttached()
    await expect(graphic).toHaveCount(1)
    await project.put('README.md', frontmatter + src + '\n\n' + fence('c4', { id: 'second', include: ['*'] }))
    await expect(article(page).locator('.aac svg')).toHaveCount(2)
    await expect(article(page).locator('.diagram-state.error')).toHaveCount(0)
  } finally {
    release()
  }
})

async function readPdf(buffer) {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const loading = getDocument({ data: new Uint8Array(buffer), useSystemFonts: true })
  try {
    const document = await loading.promise
    const pages = []
    for (let number = 1; number <= document.numPages; number++) {
      const page = await document.getPage(number)
      const content = await page.getTextContent()
      pages.push({ text: content.items.map(({ str }) => str).join(' '), size: page.view.slice(2) })
    }
    return pages
  } finally {
    await loading.destroy()
  }
}

test('PDF-01 à PDF-04 · imprimer les vues entières et garder les légendes sur la page du diagramme', async ({ page, project }) => {
  const nodes = Array.from({ length: 11 }, (_, i) => ({ id: 'n' + i, label: 'ACTEUR-' + i, type: 'person' }))
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }))
  const diagram = (title, direction, include) => fence('c4', { id: title, title, direction, include })
  const lead = Array.from({ length: 28 }, (_, i) => 'Paragraphe ' + (i + 1)).join('\n\n')
  await project.put('README.md', fence('c4-model', { nodes, edges }) +
    '# PETIT-EN-PLACE\n\n' + diagram('CAPTION-NORMALE', 'LR', ['n0']) +
    lead + '\n\n' + diagram('CAPTION-BAS-DE-PAGE', 'LR', ['n0']) +
    '# AVANT-LARGE\n\n' + diagram('CAPTION-LARGE', 'LR', ['*']) +
    '# ENTRE-DEUX\n\n' + diagram('CAPTION-HAUTE', 'TB', ['*']) +
    '# APRES-DIAGRAMMES\n\nFini.')
  const { url } = await project.launch()
  await page.goto(url)
  const diagrams = article(page).locator('.aac svg')
  await expect(diagrams).toHaveCount(4)
  const viewBox = await diagrams.first().getAttribute('viewBox')
  await page.getByRole('button', { name: 'Agrandir' }).first().click()
  await expect(diagrams.first()).not.toHaveAttribute('viewBox', viewBox)
  await page.getByRole('button', { name: 'Imprimer', exact: true }).click()
  await expect(page.locator('#print-warning')).toBeVisible()
  expect(await page.locator('.print-diagram svg').first().getAttribute('viewBox')).toBe(viewBox)
  const figures = await page.locator('.print-diagram').evaluateAll((elements) => elements.map((figure) => {
    const svg = figure.querySelector('svg')
    return {
      dedicated: figure.classList.contains('print-page'),
      view: svg.viewBox.baseVal.width / svg.viewBox.baseVal.height,
      printed: Number(svg.getAttribute('width')) / Number(svg.getAttribute('height')),
      width: Number(svg.getAttribute('width')),
      originalWidth: svg.viewBox.baseVal.width,
    }
  }))
  expect(figures.map((figure) => figure.dedicated)).toEqual([false, false, false, true])
  expect(figures[2].width).toBeLessThan(figures[2].originalWidth)
  expect(figures[0].width).toBe(figures[1].width)
  for (const figure of figures) expect(figure.printed).toBeCloseTo(figure.view, 6)
  await page.getByRole('button', { name: 'Fermer' }).click()

  for (const [format, dimensions] of [['a4', [595, 842]], ['a4-wide', [842, 595]], ['a3', [842, 1191]]]) {
    await page.getByRole('button', { name: 'Imprimer', exact: true }).click()
    await page.getByLabel('Format du PDF').selectOption(format)
    await page.getByRole('button', { name: 'Fermer' }).click()
    const pages = await readPdf(await page.pdf({ preferCSSPageSize: true }))
    for (const { size } of pages) expect(size.map(Math.round)).toEqual(dimensions)
    const pageFor = (text) => pages.findIndex((entry) => entry.text.includes(text))
    expect(pageFor('CAPTION-NORMALE')).toBe(0)
    expect(pageFor('CAPTION-BAS-DE-PAGE')).toBeGreaterThan(0)
    const wide = pageFor('CAPTION-LARGE')
    const tall = pageFor('CAPTION-HAUTE')
    expect(wide).toBeGreaterThanOrEqual(0)
    expect(wide).toBe(pageFor('AVANT-LARGE'))
    expect(tall).toBeGreaterThan(wide)
    expect(pageFor('APRES-DIAGRAMMES')).toBeGreaterThan(tall)
    for (const index of [wide, tall])
      for (const node of nodes) expect(pages[index].text).toContain(node.label)
    expect(pages[tall].text).not.toMatch(/AVANT-LARGE|ENTRE-DEUX|APRES-DIAGRAMMES|Agrandir/)
  }

  const lines = [...Array(36).fill('Texte'), 'DERNIERE-LIGNE'].join('<br>\n')
  await project.put('report.md', fence('c4-model', { nodes, edges }) + lines + '\n\n' +
    diagram('REPORTE-ENTIER', 'LR', ['n0']))
  await page.getByRole('link', { name: 'report.md', exact: true }).click()
  await expect(diagrams).toHaveCount(1)
  await page.getByRole('button', { name: 'Imprimer', exact: true }).click()
  await page.getByLabel('Format du PDF').selectOption('a4')
  await page.getByRole('button', { name: 'Fermer' }).click()
  const [beforeBreak, afterBreak] = await readPdf(await page.pdf({ preferCSSPageSize: true }))
  expect(beforeBreak.text).toContain('DERNIERE-LIGNE')
  expect(beforeBreak.text).not.toContain('ACTEUR-0')
  expect(afterBreak.text).toContain('ACTEUR-0')
  expect(afterBreak.text).toContain('REPORTE-ENTIER')
})

test('REN-02 à REN-04 · le lecteur C4 et ArchiMate fonctionne hors ligne avec le paquet seul', async ({ context, page, project }) => {
  await fs.cp(path.join(project.repo, 'docs', 'examples'), path.join(project.root, 'examples'), { recursive: true })
  const before = (await fs.readdir(project.root, { recursive: true })).sort()
  const { url } = await project.launch()
  const external = []
  await context.route('**/*', (route) => {
    if (route.request().url().startsWith(url)) return route.continue()
    external.push(route.request().url())
    return route.abort()
  })
  await page.goto(url + '?fichier=examples%2Fmixed%2Farchitecture.md')
  const readers = article(page).locator('.aac')
  await expect(readers.locator('svg')).toHaveCount(2)
  const archimate = readers.first()
  await archimate.getByRole('button', { name: 'CIS', exact: true }).click()
  await archimate.getByRole('button', { name: 'Business Cooperation View', exact: true }).click()
  await expect(archimate.locator('.aac-crumbs strong')).toHaveText('Business Cooperation View')
  await archimate.getByRole('button', { name: 'Layered View ›', exact: true }).click()
  await expect(archimate.locator('.aac-crumbs strong')).toHaveText('Layered View')
  expect(external).toEqual([])
  expect((await fs.readdir(project.root, { recursive: true })).sort()).toEqual(before)
})

test('Skill ArchiMate · le ZIP installé ouvre le projet et imprime une vue native', async ({ page, project, skillCli }) => {
  await fs.cp(path.join(project.repo, 'docs', 'examples'), path.join(project.root, 'examples'), { recursive: true })
  await project.put('README.md', '# Dossier de travail\n\n[Architecture](examples/mixed/architecture.md)')
  const { url } = await project.launch(skillCli)
  await page.goto(url)
  await expect(article(page).getByRole('heading', { name: 'Dossier de travail' })).toBeVisible()
  await article(page).getByRole('link', { name: 'Architecture' }).click()
  await expect(article(page).locator('.aac svg')).toHaveCount(2)
  await page.getByRole('button', { name: 'Imprimer', exact: true }).click()
  await page.getByRole('button', { name: 'Fermer' }).click()
  const pages = await readPdf(await page.pdf({ preferCSSPageSize: true }))
  expect(pages.map(({ text }) => text).join('\n')).toContain('Layered View')
})
