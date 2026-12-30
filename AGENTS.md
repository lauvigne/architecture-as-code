# Project Guidelines

- Preserve documented behavior and reference renders.
- Run `npm run verify` after a code or data change. Run `npm run sync:c4` after changing the C4 renderer or shared code to update the compatibility distribution.
- Regenerate the schema with `npm run schema` after a contract or ArchiMate catalog change. Use `npm run examples` to update the reference SVGs when a rendering change is expected.
- Set the common version in the root `package.json`. The build uses this version in manifests and packages.
- Preserve the licenses and notices for imported resources.
- Write project documentation, code comments, and user-facing messages in English. Preserve proper names, original titles, and standard technical terms.
- Use commit messages that conform to Conventional Commits.
- When asked to prepare a release, update `CHANGELOG.md` and follow the [release guide](docs/guides/releasing.md#prepare-the-version).

## Feature requests and architecture decisions

- Follow the [feature request and ADR workflow](docs/guides/feature-requests-and-adrs.md) to record new requests, define acceptance criteria, and document significant architecture decisions.

## Documentation format

- Use [Open Knowledge Format (OKF) v0.3](.agents/skills/okf-generate/SPEC.md) for Markdown documentation in `docs/`. Treat `docs/` as the bundle root.
- Give each concept a YAML frontmatter `type`, use relative Markdown links between concepts, and record provenance for sourced claims. Use `index.md` for navigation and `log.md` for the update history.
- Follow the repository's [`okf-generate` skill](.agents/skills/okf-generate/SKILL.md) when creating, updating, migrating, or validating OKF content. Preserve diagram blocks, model references, and the behavior of the examples when updating their Markdown.
- Validate changes to the bundle with `python3 .agents/skills/okf-generate/scripts/validate.py docs` using Python 3.9 or later and PyYAML. The validator reports `W120` for `docs/README.md`, the GitHub landing page outside the concept index.
- The local skill and specification come from the [upstream OKF repository at revision `dfef2d1`](https://github.com/open-knowledge-format/open-knowledge-format/tree/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1) and retain their [Apache 2.0 license](.agents/skills/okf-generate/LICENSE.md).
