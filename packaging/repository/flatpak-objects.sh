#!/usr/bin/env bash
# Shared by the release's Flatpak job, the package site and its test (#866):
# Cloudflare Pages serves no file over 25 MiB, and Electron's binary alone is
# an OSTree object of about 100 MB, so the release uploads each object over
# the limit and the site redirects to that copy.
#
# Usage: flatpak-objects.sh import <bundle> <repository>
#          Imports a bundle into an archive repository, making it if needed.
#        flatpak-objects.sh large <repository>
#          Lists the objects too large for the site, one path per line.
set -euo pipefail

# Below Pages' 25 MiB, so an object's size never sits on the edge.
limit=20M

case $1 in
  import)
    bundle=$2 repo=$3
    # The repository that `ostree init --mode=archive` makes, written out
    # here because the image the release builds the Flatpak in has no
    # `ostree` command.
    if [[ ! -f $repo/config ]]; then
      mkdir -p "$repo"/{objects,refs/heads,refs/mirrors,refs/remotes,state,tmp,extensions}
      printf '[core]\nrepo_version=1\nmode=archive-z2\n' >"$repo/config"
    fi
    flatpak build-import-bundle --no-update-summary "$repo" "$bundle" >/dev/null
    ;;
  large)
    find "$2/objects" -type f -size "+$limit" | sort
    ;;
  *)
    echo "Unknown command: $1" >&2
    exit 2
    ;;
esac
