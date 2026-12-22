# Historical compatibility C4

This folder contains the entry points of the old C4 prototype that are used for non-regression tests. The tests run the engines, the Markdown publication and the historical plugin based on their own reference resources.

From the repository root, `npm run sync:c4` rebuilds the engine and here refreshes the historical distribution. `npm run verify` checks the correspondence between the two files and runs the compatibility suites.

The historical publication is used with `node src/test/compat/c4/c4-cli.js build` and the verification with `node src/test/compat/c4/c4-cli.js check`. The engine and the Architecture as Code commands are described in the [Starter Guide](../../../../README.md).
