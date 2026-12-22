# Specifications

- [ArchiMate](archimate.md) — declarative syntax and native reading.
- [C4](c4.md) — selectors, hierarchy, and styles.
- [Markdown Preview in CLI](preview.md) – Local navigation and interactive rendering.

## Selectors and defaults

| Expression or Option | C4 | ArchiMate |
| --- | --- | --- |
| `include` omitted or `*` | All the roots. | All elements in a generated view. |
| Identifier or unique name | Identifier of the concept. | Unique ID or name. |
| `id.*` / `id.**` | Direct children / all descendants. | Direct children / all descendants. |
| `->id` / `id->` | Concept and incoming/outgoing neighbors. The `->id->` form selects both. | Concept and incoming/outgoing neighbors. |
| `type:…` / `tag:…` | Type / label. | Type / label. |
| `layer:…` | Indisponible. | Layer ArchiMate. |
| Default Direction | `TB`. | `TB` for computed views. |
| Default Routing | `spline`. | `ortho` for computed views. A native view renders saved paths. |
