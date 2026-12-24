#!/usr/bin/env bash
set -euo pipefail

tag=${1:?Specify the release tag.}
[[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]
[[ "$GITHUB_EVENT_NAME" == push && "$GITHUB_REF" == "refs/tags/$tag" ]]
staging=target/release-staging
assets="$staging/assets"
distribution="$staging/distribution.tar.gz"

verify_attestation() {
  gh attestation verify "$1" --repo "$GITHUB_REPOSITORY" \
    --signer-workflow "$GITHUB_REPOSITORY/.github/workflows/release-skill.yml" \
    --source-ref "$GITHUB_REF" --source-digest "$GITHUB_SHA" --deny-self-hosted-runners
}

shopt -s nullglob
files=("$assets/"*.zip "$assets/"*.vsix "$assets/SHA256SUMS")
if (( ${#files[@]} != 9 )); then
  echo 'Expected eight release archives and their SHA256SUMS file.' >&2
  exit 1
fi
(cd "$assets" && sha256sum --strict --check SHA256SUMS)
for file in "${files[@]}" "$distribution"; do
  verify_attestation "$file"
done

release="target/releases/$tag"
mkdir -p "$release"
tar -xzf "$distribution" -C "$release"
test -f "$release/distribution/opencode/index.json"

# Complete a draft from this build without replacing existing assets.
if ! state=$(gh release view "$tag" --json isDraft,assets); then
  gh release create "$tag" --draft --verify-tag --generate-notes --title "Architecture as Code $tag"
  state=$(gh release view "$tag" --json isDraft,assets)
fi

temp_dir=$(mktemp -d)
trap 'rm -rf "$temp_dir"' EXIT
if [[ $(jq '.assets | length' <<< "$state") != 0 ]]; then
  gh release download "$tag" --pattern '*' --dir "$temp_dir"
  for existing in "$temp_dir/"*; do
    if ! cmp -s "$existing" "$assets/${existing##*/}"; then
      echo "Release asset ${existing##*/} differs from the attested build." >&2
      exit 1
    fi
  done
fi
missing=()
for file in "${files[@]}"; do
  if [[ ! -f "$temp_dir/${file##*/}" ]]; then
    missing+=("$file")
  fi
done
if [[ $(jq -r '.isDraft' <<< "$state") == true ]]; then
  if (( ${#missing[@]} )); then
    gh release upload "$tag" "${missing[@]}"
  fi
  gh release edit "$tag" --verify-tag --draft=false
elif (( ${#missing[@]} )); then
  echo 'The published release is missing assets from the attested build.' >&2
  exit 1
fi

# Keep Git credentials scoped to publishing the generated distribution branch.
git_auth=$(printf 'x-access-token:%s' "$GH_TOKEN" | base64 -w 0)
echo "::add-mask::$git_auth"
GIT_CONFIG_COUNT=1 \
GIT_CONFIG_KEY_0=http.https://github.com/.extraheader \
GIT_CONFIG_VALUE_0="AUTHORIZATION: basic $git_auth" \
  bash src/build/publish-skill.sh "$tag"
