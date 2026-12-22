---
type: Example
title: Contracts
description: Views generated from a declarative model.
archimate:
  model: services.json
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/examples/archimate/services.md"
    title: "Repository Markdown before the OKF migration"
  - id: services-model
    resource: /examples/archimate/services.json
    title: Policy enrollment ArchiMate model
---

# Policy enrollment
Both views use the same model. The second limits the selection to the Application Cooperation viewpoint.[^previous-doc][^services-model]

```archimate
{"view":"services","title":"From contract to policyholder"}
```

```archimate
{"include":["*"],"viewpoint":"application_cooperation","title":"Application cooperation","routing":"spline"}
```

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/examples/archimate/services.md`.
[^services-model]: Policy enrollment ArchiMate model.
