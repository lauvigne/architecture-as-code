---
type: Example
title: Access to accounts
description: Model and specification built into a stand-alone document.
---

# Access to accounts

```c4-spec
{"types":{"service":{"label":"Service","color":"#6541a2","shape":"component"}}}
```

```c4-model
{"nodes":[{"id":"user","type":"person","label":"Client"},{"id":"api","type":"service","label":"API bancaire"},{"id":"db","type":"database","label":"Comptes"}],
 "edges":[{"from":"user","to":"api","label":"HTTPS"},{"from":"api","to":"db","label":"SQL"}]}
```

The customer consults his accounts through the banking API.

```c4
{"id":"accounts","direction":"LR","include":["*"]}
```
