---
type: Example
title: Architecture of two organizations
description: Two independent notations on the same page.
architecture:
  c4: ../c4/bigbank.json
  archimate: ../archimate/Archisurance.archimate
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/examples/mixed/architecture.md"
    title: "Repository Markdown before the OKF migration"
  - id: archisurance-model
    resource: /examples/archimate/Archisurance.archimate
    title: Native Archisurance model
  - id: bank-model
    resource: /examples/c4/bigbank.json
    title: Big Bank C4 model
  - id: bank-view
    resource: /examples/c4/context.json
    title: Big Bank context view
---

# Archisurance
Select the **CIS** service, then open **Business Cooperation View** in the explorer.[^previous-doc][^archisurance-model]

```archimate
{"id":"assurance","view":"Layered View"}
```

# Big Bank
This C4 view retains its own zoom while navigating the insurance model.[^bank-model][^bank-view]

```c4
{"id":"banque","$include":"../c4/context.json"}
```

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/examples/mixed/architecture.md`.
[^archisurance-model]: Native Archisurance model.
[^bank-model]: Big Bank C4 model.
[^bank-view]: Big Bank context view.
