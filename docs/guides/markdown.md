---
type: Guide
title: Write living documentation
description: Include models, resolve paths, and declare diagram views in Markdown.
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/guides/markdown.md"
    title: "Repository Markdown before the OKF migration"
---

# Reference a shared model

The [mixed document](../examples/mixed/architecture.md) declares two models in its front matter. Paths are relative to the document directory.[^previous-doc]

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

For a single notation, also use `archimate` or `c4` at the root of the front matter with a `model` subkey. The `specification` key indicates the C4 style file. The reader recognizes these simple paths on indented lines.

A stand-alone document can declare its JSON in an `archimate-model` or `c4-model` block and its styles in `c4-spec`. Only one block of each kind is accepted. To keep part of the declaration in a separate file, place `"$include":"path.json"` at the root of the block object. Local objects complement those in the included file and local arrays replace the included arrays. Nested inclusions are relative to their own file.

## Combine native Archi views with computed views

Save the model and its laid-out views in Archi to a `model.archimate` file. Add the computed views to a neighboring JSON file, such as `views.json`.

```json
{
  "$include": "model.archimate",
  "views": {
    "computed-services": {
      "include": ["type:ApplicationService"],
      "direction": "LR"
    }
  }
}
```

Reference `views.json` in the document front matter under `archimate.model`. In an `archimate` block, use `{"view":"computed-services"}` to compute the selection. Use the unique name of a native Archi view to retain its saved layout. Choose identifiers distinct from those of the native model. Loading the JSON and rendering leave the native file intact.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/guides/markdown.md`.
