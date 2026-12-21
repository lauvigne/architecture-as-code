---
type: Exemple
title: Services bancaires
description: Deux vues d’un modèle JSON partagé.
c4:
  model: bigbank.json
  specification: ../specifications/c4.json
---

# Services bancaires

Le portail et l’application mobile partagent une API.

```c4
{"id":"channels","include":["spa","mobile","api"],"direction":"LR","hierarchy":"parent"}
```

## Sécurité

Ces composants assurent la connexion et le changement de mot de passe.

```c4
{"id":"security","include":["tag:security"],"hierarchy":"parent","routing":"ortho"}
```
