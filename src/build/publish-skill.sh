#!/usr/bin/env bash
set -euo pipefail

tag=${1:?Indiquer le tag de la distribution.}
[[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]
distribution="$PWD/target/releases/$tag/distribution"
git_dir=$(git rev-parse --absolute-git-dir)
branch=refs/heads/skill-distribution
temp_dir=$(mktemp -d)
trap 'rm -rf "$temp_dir"' EXIT

# Utiliser un index temporaire pour publier uniquement les fichiers générés.
export GIT_INDEX_FILE="$temp_dir/index"
git -C "$distribution" --git-dir="$git_dir" --work-tree="$distribution" add -f -A -- .
tree=$(git write-tree)

for attempt in 1 2 3; do
  commit_args=(commit-tree "$tree")
  remote_branch=$(git ls-remote --heads origin "$branch")
  if [[ -n "$remote_branch" ]]; then
    git fetch --no-tags origin "$branch"
    parent=$(git rev-parse FETCH_HEAD)
    current=$(git show "$parent:opencode/index.json" | node -p "JSON.parse(require('node:fs').readFileSync(0)).skills[0].version")
    newest=$(printf '%s\n' "$current" "${tag#v}" | sort -V | tail -1)
    if [[ "$newest" != "${tag#v}" ]]; then
      echo "La distribution active reste en version $current."
      exit 0
    fi
    if [[ "$current" == "${tag#v}" ]]; then
      if [[ $(git rev-parse "$parent^{tree}") != "$tree" ]]; then
        echo "La version $current a déjà été publiée avec un contenu différent." >&2
        exit 1
      fi
      exit 0
    fi
    commit_args+=(-p "$parent")
  fi

  commit=$(git "${commit_args[@]}" -m "chore(release): distribuer architecture-archimate $tag")
  if git push origin "$commit:$branch"; then
    exit 0
  fi
  # Un autre tag a pu mettre la branche à jour depuis la lecture précédente.
  if [[ $(git ls-remote --heads origin "$branch") == "$remote_branch" ]]; then
    exit 1
  fi
done
echo "La branche de distribution a changé pendant les trois tentatives." >&2
exit 1
