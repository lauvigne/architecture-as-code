---
type: Guide
title: Écrire une documentation vivante
description: Déclaration des modèles, chemins et vues Markdown.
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
