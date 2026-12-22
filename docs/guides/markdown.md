---
type: Guide
title: Écrire une documentation vivante
description: Déclaration des modèles, chemins et intégration du lecteur web.
---

# Référencer un modèle partagé

Le [document mixte](../examples/mixed/architecture.md) charge deux modèles dans son en-tête. Les chemins partent du répertoire du document.

````markdown
---
architecture:
  c4: ../c4/bigbank.json
  archimate: ../archimate/Archisurance.archimate
---

~~~archimate
{"id":"couches","view":"Layered View"}
~~~

~~~c4
{"id":"contexte","$include":"../c4/context.json","direction":"TB"}
~~~
````

Pour une seule notation, employer aussi `archimate` ou `c4` à la racine de l’en-tête avec une sous-clé `model`. La clé `specification` indique le fichier de styles C4. Le lecteur reconnaît ces chemins simples sur des lignes indentées.

Un document autonome peut déclarer son JSON dans un bloc `archimate-model` ou `c4-model` et ses styles dans `c4-spec`. Un seul bloc de chaque sorte est accepté. Pour externaliser une partie de la déclaration, placer `"$include":"chemin.json"` à la racine de l’objet du bloc. Les objets locaux complètent ceux du fichier inclus et les tableaux locaux remplacent les tableaux inclus. Les inclusions imbriquées sont relatives à leur propre fichier.

## Combiner vues Archi et vues dynamiques

Enregistrer le modèle et les vues mises en page dans Archi dans un fichier `modele.archimate`. Ajouter les vues calculées dans un fichier JSON voisin, par exemple `vues.json`.

```json
{
  "$include": "modele.archimate",
  "views": {
    "services-dynamiques": {
      "include": ["type:ApplicationService"],
      "direction": "LR"
    }
  }
}
```

Référencer `vues.json` dans l’en-tête du document avec `archimate.model`. Dans un bloc `archimate`, utiliser `{"view":"services-dynamiques"}` pour calculer la sélection ou le nom unique d’une vue d’Archi pour reprendre son placement enregistré. Choisir des identifiants distincts de ceux du modèle natif. Le chargement du JSON et le rendu laissent le fichier natif intact.

## Intégrer le lecteur web

Copier les distributions de `target/dist/` dans le même dossier que cette page et servir le tout en HTTP. Le lecteur charge `archimate-import.js` au premier modèle natif.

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
