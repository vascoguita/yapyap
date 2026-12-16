#!/usr/bin/env bash
# Builds and signs the Flatpak repository of the package site (#866).
#
# Usage: index-flatpak.sh <site directory>
#
# Reads the plan `package-repository.ts` wrote: .plan/flatpak has a
# `<channel> <tag>` line for each branch, and pool/<tag>/ holds that release's
# bundles. REPOSITORY_KEY names the signing key in GNUPGHOME. Needs flatpak,
# ostree and gpg.
set -euo pipefail

here=$(dirname "$(realpath "$0")")
site=$(realpath "$1")
key=${REPOSITORY_KEY:?REPOSITORY_KEY must name the signing key}
cd "$site"

if [[ ! -s .plan/flatpak ]]; then
  echo 'No release has a Flatpak repository yet.'
  exit 0
fi

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
# A fresh repository each time, as for apt and dnf: Flatpak only ever
# installs the newest commit of a branch, so older ones would only take room.
rm -rf flatpak
ostree --repo=flatpak init --mode=archive
sign=(--gpg-sign="$key" --gpg-homedir="$GNUPGHOME")

while read -r channel tag; do
  for bundle in pool/"$tag"/yapyap-*.flatpak; do
    arch=$(basename "$bundle" .flatpak)
    arch=${arch#yapyap-}
    imported="$work/$tag-$arch"
    if [[ ! -d $imported ]]; then
      bash "$here/flatpak-objects.sh" import "$bundle" "$imported"
    fi
    # A bundle holds a single ref, which flatpak-builder names `master`; the
    # repository's own commit is signed and named after the channel.
    flatpak build-commit-from --no-update-summary "${sign[@]}" --src-repo="$imported" \
      --src-ref="$(ostree --repo="$imported" refs)" \
      flatpak "app/org.guita.YapYap/$arch/$channel"
  done
done <.plan/flatpak

flatpak build-update-repo --title=YapYap --default-branch=stable "${sign[@]}" flatpak

# Every object over the size limit must have a redirect to its copy on
# GitHub, or users could not install it once the deploy drops it.
missing=0
while read -r object; do
  if ! grep -q "^/$object " _redirects; then
    echo "No copy on GitHub for $object" >&2
    missing=1
  fi
done < <(bash "$here/flatpak-objects.sh" large flatpak)
((missing == 0))

key_line="GPGKey=$(gpg --batch --export "$key" | base64 -w0)"
for file in yapyap.flatpakrepo yapyap*.flatpakref; do
  [[ -e $file ]] && echo "$key_line" >>"$file"
done
echo "Built the Flatpak repository, signed by $key."
