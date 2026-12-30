---
type: Specification
title: ArchiMate Models and Views
description: JSON contract for models, relationships, and three rendering modes.
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/specifications/archimate.md"
    title: "Repository Markdown before the OKF migration"
  - id: model-validation
    resource: "../../src/main/archimate/model.js"
    title: ArchiMate model validation
  - id: native-import
    resource: "../../src/main/importers/index.js"
    title: Native ArchiMate importer
  - id: exchange-export
    resource: "../../src/main/cli/open-exchange.js"
    title: Open Exchange exporter
  - id: archi-uuid
    resource: "https://github.com/archimatetool/archi/blob/master/com.archimatetool.model/src/com/archimatetool/model/util/UUIDFactory.java"
    title: Archi UUID factory
generated:
  by: "codex/gpt-6"
  at: "2026-12-30T11:23:22Z"
---

# ArchiMate models and views

Start with the [policy enrollment model](../examples/archimate/services.json). The [JSON Schema](../../src/main/resources/archimate/model.schema.json) describes the recommended declarative format. The engine exposes its 61 types of elements, 11 relationships and 25 viewpoints in `ArchiMate.catalog`.[^previous-doc]

Describe items in `elements` with `id`, `type`, `name`, and optional `documentation`, `properties`, `tags`, `parent`, and `style`. Use `figureType: 1` for the alternative figure. A `Junction` accepts `and` or `or` as its `junctionType`.

Each entry in `relationships` has an `id`, `type`, `from` source, and `to` target. Endpoints can reference other relationships. The `Relationship` suffix is optional. Declare the access mode in `accessType` (0 write, 1 read, 2 unspecified, 3 both), the influence strength in `strength`, and the association direction in `directed`.

## Identifiers

Use stable, non-empty strings for IDs. Elements, relationships, views, saved diagram nodes, and saved diagram connections share one ID namespace within a model. The comparison is case-sensitive, and duplicate labels are allowed. Archi generates IDs with an `id-` prefix followed by a random UUID with its hyphens removed. JSON IDs can also be readable strings such as `policy-enrollment`.[^model-validation][^archi-uuid]

Run `architecture-cli.js validate model.json --json` to check JSON IDs or pass a native `.archimate` file to check its IDs. Duplicates are errors and cause validation to exit with status 1. Native import retains the first declaration and assigns collision-free temporary IDs to later declarations so diagrams remain available for inspection. References using the original duplicated ID still use that ID. Correct the IDs and any affected references in the source model before sharing it.[^model-validation][^native-import]

## Define a view

| Purpose | ArchiMate block |
| --- | --- |
| Keep the saved layout of an existing view | `{"view":"Application Cooperation View"}` |
| Recompute the layout of the same occurrences | `{"view":"Application Cooperation View","layout":"auto","direction":"LR"}` |
| Generate a view from a selection of concepts | `{"include":["layer:application"],"viewpoint":"application_cooperation","routing":"ortho"}` |

A view can also be declared in the model's `views` dictionary and referenced by its key. For an imported view, use its unique ID or name. The engine accepts `TB` and `LR`, with `ortho` or `spline` routing.

Occurrences of concepts imported from Archi place their label at the top when `textPosition` is omitted. The renderer honors explicit positions (top, middle, or bottom) even when it recomputes the layout.

The renderer evaluates label expressions before layout and preserves explicit line breaks. It wraps a line only when its estimated width exceeds the space available inside the figure after accounting for padding and the icon.

For a generated view, `include` defaults to `["*"]`. The `exclude` list removes items. Selectors accept ID, unique name, `type:ApplicationService`, `layer:business`, `tag:public`, `id.*` for children, `id.**` for descendants, `->id` for concept and its sources, and `id->` for concept and its targets. The parent serves as a group when it appears in the selection.

The viewpoint filters concepts by default. With `"viewpointMode":"validate"`, incompatible concepts remain visible and produce a warning. The [catalog rules](../../src/main/resources/archimate/model/data/viewpoints.js) always let groups and junctions through.

Aggregation respects endpoints, direction, type, profiles, and semantic attributes. A relationship targeted by another remains distinct. Use `"aggregate":false` to expand all relationships or `"expand":["r1"]` to isolate a relationship. `labels` keys and `excludeEdges` values are relationship identifiers. Connections of saved views remain individual.

In a generated or imported view, nesting a direct child in its parent hides the aggregation or composition line between these occurrences by default. Connections used as endpoints of another connection remain visible. Add `"showNestedRelationships":true` to the view to show those lines. The model and Open Exchange export retain the relationships.

## Diagnostics

`ArchiMateImport.load(bytes)` returns a native model. `ArchiMate.computeView(model, view)` produces a scene with diagnostics in `issues`. `ArchiMate.toSVG(scene)` renders the diagram. `ArchiMate.validate(model)` checks references, junctions, and allowed relationships in the [relationship matrix](../../src/main/resources/archimate/model/data/relations-matrix.js). When reading a model, the renderer retains objects it can use. An unreadable file or a view not found produces an explicit error.

## Open Exchange export

`architecture-cli.js export-open-exchange model.json` writes an Open Exchange model to standard output. The declared views become diagrams with their occurrences, dimensions, connections, and computed waypoints. The relationships remain individual so that they can be changed in Archi. The file includes elements and relationships with their names, documentation, and properties, as well as the model name and metadata of the supported views. Archi applies its styles when importing.

| Information | Export behavior |
| --- | --- |
| Model documentation and properties | Omitted. |
| Viewpoint associated with a diagram | Omitted. |
| Declarative tags | Omitted. Custom relationship labels in a view have no representation in the generated export. |
| Native model folders | The folder hierarchy is omitted. Elements and relationships are exported to their respective collections. |
| Presentation and native resources | Position and dimensions of occurrences, connections, waypoints and text of notes are exported. Styles, images and text settings are not included. Coordinates are rounded and can be translated. |
| Identifiers and names | Duplicate source object IDs block export. The exporter reserves compatible element, relationship, and view IDs, generates unique IDs for the remaining XML objects, and emits references to the exported IDs. An unnamed element is exported without a `name` tag.[^exchange-export] |
| Property definitions | Properties with a key are exported. Their definitions are declared as strings. |

To re-integrate changes in Archi, import the XML into a working model and apply the accepted changes to the authoritative native model.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/specifications/archimate.md`.
[^model-validation]: [ArchiMate normalization and validation](../../src/main/archimate/model.js).
[^native-import]: [Native ArchiMate importer](../../src/main/importers/index.js).
[^exchange-export]: [Open Exchange exporter](../../src/main/cli/open-exchange.js).
[^archi-uuid]: [Archi UUID factory](https://github.com/archimatetool/archi/blob/master/com.archimatetool.model/src/com/archimatetool/model/util/UUIDFactory.java).
