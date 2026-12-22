#!/usr/bin/env bash
set -euo pipefail

version=$(node -p "require('./package.json').version")
tag=${1:-v$version}
npm run package -- "$tag"

release="$PWD/target/releases/$tag"
(
  cd target/extensions/architecture-preview-vscode
  npx --yes @vscode/vsce@4.1.1 package --allow-missing-repository \
    --out "$release/architecture-preview-$version.vsix"
)
(
  cd target/extensions
  zip -q -r "$release/architecture-preview-opencode-$version.zip" architecture-preview
)

gradle --no-daemon -p extensions/intellij buildPlugin verifyPluginStructure
cp "extensions/intellij/build/distributions/architecture-intellij-$version.zip" "$release/"
