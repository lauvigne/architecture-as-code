# Contributing to Architecture as Code

Use this guide to build the project locally and verify a change before opening a pull request.

## Set up the repository

Install Node.js 22.22.0 or later and run these commands from the repository root.

```sh
npm ci
npm run verify
```

`npm run verify` builds the distributions, runs the repository and C4 compatibility tests, and checks the reference SVGs and the ArchiMate JSON schema. To build without running the tests, use `npm run build`. Use `npm run clean` to remove generated output under `target/`. The source examples and models stay in the repository.

## Verify your change

Run `npm run verify` after code or data changes. When the expected output changes, run the applicable commands below before the final verification and review the generated diffs.

| Change | Command |
| --- | --- |
| C4 renderer or shared code | `npm run sync:c4` refreshes `src/test/compat/c4/c4-renderer.js`. |
| ArchiMate catalog or schema contract | `npm run schema` regenerates the ArchiMate JSON schema. |
| Expected changes to rendered diagrams | `npm run examples` regenerates the three ArchiMate reference SVGs. |

### Browser preview

To test the browser preview end to end, install Playwright's Chromium and run the preview test suite.

```sh
npx playwright install chromium
npm run test:preview
```

The suite installs the packaged CLI in a temporary directory, exercises the preview in Chromium, and checks generated PDFs.

### Editor extensions

Plugin tests simulate the host in a VM. For OpenCode Desktop changes, also run the checks in the native application. [OpenCode Desktop host checks](extensions/opencode/README.md#checking-in-the-host)

### Documentation

For changes under `docs/`, follow the project's Open Knowledge Format conventions and validate the bundle with Python 3.9 or later and PyYAML.

```sh
python3 .agents/skills/okf-generate/scripts/validate.py docs
```

The validator reports `W120` for `docs/README.md`, the GitHub landing page outside the concept index. [Project guidelines](AGENTS.md)

## Open a pull request

For a feature request, record the scope and acceptance criteria. Record significant architecture decisions in an ADR. Include the checks you ran in the pull request and use Conventional Commits for commit messages, such as `fix:` or `docs:`. [Feature requests and architecture decisions](docs/guides/feature-requests-and-adrs.md)

For versioning, packaging, and publishing, see the [release guide](docs/guides/releasing.md).
