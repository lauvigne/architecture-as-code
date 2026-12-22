# Project Guidelines

- Preserve documented behavior and reference renders. See the [provenance notes](docs/provenance.md) for the origin of the code and resources.
- Run `npm run verify` after a code or data change. Run `npm run sync:c4` after changing the C4 renderer or shared code to update the compatibility distribution.
- Regenerate the schema with `npm run schema` after a contract or ArchiMate catalog change. Use `npm run examples` to update the reference SVGs when a rendering change is expected.
- Set the common version in the root `package.json`. The build uses this version in manifests and packages.
- Preserve the licenses and notices for imported resources.
- Write project documentation, code comments, and user-facing messages in English. Preserve proper names, original titles, and standard technical terms.
- Use commit messages that conform to Conventional Commits.
