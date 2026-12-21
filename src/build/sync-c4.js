const fs = require("node:fs")

fs.copyFileSync("target/dist/c4-renderer.js", "src/test/compat/c4/c4-renderer.js")
