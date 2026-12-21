---
type: Exemple
title: Accès aux comptes
description: Modèle et spécification intégrés à un document autonome.
---

# Accès aux comptes

```c4-spec
{"types":{"service":{"label":"Service","color":"#6541a2","shape":"component"}}}
```

```c4-model
{"nodes":[{"id":"user","type":"person","label":"Client"},{"id":"api","type":"service","label":"API bancaire"},{"id":"db","type":"database","label":"Comptes"}],
 "edges":[{"from":"user","to":"api","label":"HTTPS"},{"from":"api","to":"db","label":"SQL"}]}
```

Le client consulte ses comptes par l’intermédiaire de l’API bancaire.

```c4
{"id":"accounts","direction":"LR","include":["*"]}
```
