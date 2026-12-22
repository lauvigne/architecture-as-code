---
type: Example
title: Banking services
description: Two views of a shared JSON model.
c4:
  model: bigbank.json
  specification: ../specifications/c4.json
---

# Banking services

The portal and mobile app share an API.

```c4
{"id":"channels","include":["spa","mobile","api"],"direction":"LR","hierarchy":"parent"}
```

## Security

These components ensure login and password change.

```c4
{"id":"security","include":["tag:security"],"hierarchy":"parent","routing":"ortho"}
```
