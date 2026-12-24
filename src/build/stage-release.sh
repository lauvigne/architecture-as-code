#!/usr/bin/env bash
set -euo pipefail

tag=${1:?Specify the release tag.}
[[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]
release="target/releases/$tag"
staging=target/release-staging

archives=(
  "architecture-as-code-skill-ibm-bob-$tag.zip"
  "architecture-as-code-skill-opencode-$tag.zip"
  "architecture-as-code-skill-plugin-claude-code-$tag.zip"
  "architecture-as-code-skill-plugin-codex-$tag.zip"
  "architecture-markdown-preview-intellij-$tag.zip"
  "architecture-markdown-preview-obsidian-$tag.zip"
  "architecture-markdown-preview-opencode-desktop-$tag.zip"
  "architecture-markdown-preview-vscode-$tag.vsix"
)

shopt -s nullglob
built=("$release/"*.zip "$release/"*.vsix)
if (( ${#built[@]} != ${#archives[@]} )); then
  echo 'The release must contain exactly the eight expected archives.' >&2
  exit 1
fi

rm -rf -- "$staging"
mkdir -p "$staging/assets"
for archive in "${archives[@]}"; do
  unzip -tq "$release/$archive"
  cp "$release/$archive" "$staging/assets/"
done
(
  cd "$staging/assets"
  sha256sum "${archives[@]}" > SHA256SUMS
)
# The tarball preserves the hidden marketplace manifests for the Git distribution.
tar -czf "$staging/distribution.tar.gz" -C "$release" distribution
