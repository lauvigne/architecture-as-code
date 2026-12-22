---
type: Example
title: Architecture of two organizations
description: Two independent notations on the same page.
architecture:
  c4: ../c4/bigbank.json
  archimate: ../archimate/Archisurance.archimate
---

# Archisurance
Select the **CIS** service, then open **Business Cooperation View** in the explorer.

```archimate
{"id":"assurance","view":"Layered View"}
```

# Big Bank
This C4 view retains its own zoom while navigating the insurance model.

```c4
{"id":"banque","$include":"../c4/context.json"}
```
