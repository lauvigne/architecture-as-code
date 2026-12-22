# Specifications

- [ArchiMate Models and Views](archimate.md) - JSON contract for models, relationships, and three rendering modes.
- [Models and views C4](c4.md) - JSON contract for C4 models, selectors, styles, and views.
- [CLI Markdown Preview](preview.md) - Acceptance criteria for local navigation, interactive diagrams, and PDF printing.

## Selectors and defaults

| Expression or Option | C4 | ArchiMate |
| --- | --- | --- |
| `include` omitted or `*` | All the roots. | All elements in a generated view. |
| Identifier or unique name | Identifier of the concept. | Unique ID or name. |
| `id.*` / `id.**` | Direct children / all descendants. | Direct children / all descendants. |
| `->id` / `id->` | Concept and incoming/outgoing neighbors. The `->id->` form selects both. | Concept and incoming/outgoing neighbors. |
| `type:…` / `tag:…` | Type / label. | Type / label. |
| `layer:…` | Unavailable. | ArchiMate layer. |
| Default Direction | `TB`. | `TB` for computed views. |
| Default Routing | `spline`. | `ortho` for computed views. A native view renders saved paths. |
