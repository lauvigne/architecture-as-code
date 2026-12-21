---
type: Exemple
title: Contrats
description: Vues générées sur un modèle déclaratif.
archimate:
  model: services.json
---

# Souscription
Les deux vues interrogent les mêmes concepts. La seconde limite le périmètre au point de vue applicatif.

```archimate
{"view":"services","title":"Du contrat à l’assuré"}
```

```archimate
{"include":["*"],"viewpoint":"application_cooperation","title":"Coopération applicative","routing":"spline"}
```
