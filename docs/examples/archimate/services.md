---
type: Example
title: Contracts
description: Views generated from a declarative model.
archimate:
  model: services.json
---

# Policy enrollment
Both views use the same model. The second limits the selection to the Application Cooperation viewpoint.

```archimate
{"view":"services","title":"From contract to policyholder"}
```

```archimate
{"include":["*"],"viewpoint":"application_cooperation","title":"Application cooperation","routing":"spline"}
```
