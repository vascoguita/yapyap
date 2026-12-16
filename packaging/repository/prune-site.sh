#!/usr/bin/env bash
# Leaves only what the package site serves itself (#344, #350, #866): the
# signed indexes and signatures, and the Flatpak repository's small objects.
# Packages and the large Flatpak objects are redirected to GitHub Releases,
# where they are counted and where Pages' file size limit does not apply.
# The deploy and test.sh both run it, so the test serves what users get.
#
# Usage: prune-site.sh <site directory>
set -euo pipefail

here=$(dirname "$(realpath "$0")")
site=$(realpath "$1")
cd "$site"

if [[ -d flatpak ]]; then
  bash "$here/flatpak-objects.sh" large flatpak | xargs -r rm -f
  # OSTree's working state, which clients never read.
  rm -rf flatpak/tmp flatpak/state
fi
rm -rf .plan pool rpm/*/pool arch/*/x86_64/*.pkg.tar.zst
