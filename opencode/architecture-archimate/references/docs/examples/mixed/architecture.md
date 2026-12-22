---
type: Exemple
title: Architecture de deux organisations
description: Deux notations indépendantes dans une même page.
architecture:
  c4: ../c4/bigbank.json
  archimate: ../archimate/Archisurance.archimate
---

# Archisurance
Sélectionnez le service CIS, puis ouvrez Business Cooperation View dans l’explorateur.

```archimate
{"id":"assurance","view":"Layered View"}
```

# Big Bank
Cette vue C4 conserve son propre zoom pendant la navigation dans le modèle d’assurance.

```c4
{"id":"banque","$include":"../c4/context.json"}
```
