# Intégrer le lecteur web

Lancer `npm run build` depuis la racine du dépôt. Copier les distributions de `target/dist/` dans le même dossier que la page HTML ci-dessous et servir le tout en HTTP. Le lecteur charge `archimate-import.js` au premier modèle natif.

```html
<link rel="stylesheet" href="viewer.css">
<main></main>
<script src="c4-renderer.js"></script>
<script src="archimate-renderer.js"></script>
<script src="architecture-markdown.js"></script>
<script>
ArchitectureMarkdown.watch(document.querySelector('main'), 'architecture.md', {
  onError(error) { if (error) console.error(error.message) }
}).then(stop => window.addEventListener('pagehide', stop, {once:true}))
</script>
```

`watch` vérifie les changements toutes les trois secondes. Pour un rendu ponctuel, appeler `mount(conteneur, texteMarkdown, {base: urlDocument})`. L’option `prose(parent, texte)` permet de confier le texte au lecteur Markdown de l’hôte. Par défaut, la galerie affiche titres et paragraphes en texte brut. Un éditeur peut également utiliser `compile` puis `attach` pour insérer chaque diagramme à sa position.

Cliquer sur un concept pour consulter son explorateur. Utiliser **+**, **−** ou Ctrl et la molette pour zoomer, et glisser pour se déplacer. Le fil d’Ariane restaure aussi la position et la sélection.
