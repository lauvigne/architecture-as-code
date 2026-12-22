# Spécifications

- [ArchiMate](archimate.md) — syntaxe déclarative et lecture native.
- [C4](c4.md) — sélecteurs, hiérarchie et styles.
- [Aperçu Markdown en CLI](preview.md) — navigation locale et rendu interactif.

## Sélecteurs et valeurs par défaut

| Expression ou option | C4 | ArchiMate |
| --- | --- | --- |
| `include` omis ou `*` | Toutes les racines. | Tous les éléments dans une vue générée. |
| Identifiant ou nom unique | Identifiant du concept. | Identifiant ou nom unique. |
| `id.*` / `id.**` | Enfants directs / tous les descendants. | Enfants directs / tous les descendants. |
| `->id` / `id->` | Concept et voisins entrants / sortants. La forme `->id->` sélectionne les deux. | Concept et voisins entrants / sortants. |
| `type:…` / `tag:…` | Type / étiquette. | Type / étiquette. |
| `layer:…` | Indisponible. | Couche ArchiMate. |
| Direction par défaut | `TB`. | `TB` pour les vues calculées. |
| Routage par défaut | `spline`. | `ortho` pour les vues calculées. Une vue native restitue les tracés enregistrés. |
