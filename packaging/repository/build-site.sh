#!/usr/bin/env bash
# Builds and signs the package site's indexes and its Flatpak repository in
# Debian and Arch Linux containers, so the host needs none of the packaging
# tools (#344, #350, #866).
# The release workflow and test.sh both run it.
#
# Usage: build-site.sh <site directory> <GNUPGHOME holding the signing key>
#
# The signing key is the only secret key in the GNUPGHOME.
set -euo pipefail

here=$(dirname "$(realpath "$0")")
site=$(realpath "$1")
gnupg=$(realpath "$2")
# Docker first: CI runners have both, and the release workflow imports the
# key with docker, whose root-owned files rootless podman cannot read.
runtime=$(command -v docker || command -v podman)

# Docker runs the container as root, so the site is handed back to the caller
# afterwards; rootless podman's root already is the caller.
owner=''
if [[ $(basename "$runtime") == docker ]]; then
  owner="$(id -u):$(id -g)"
fi

# The index script reads the key's fingerprint from the GNUPGHOME it is given.
# shellcheck disable=SC2016 # Expanded inside the container.
"$runtime" run --rm -v "$site:/site:Z" -v "$gnupg:/gnupg:Z" -v "$here:/scripts:ro,Z" \
  -e GNUPGHOME=/gnupg -e OWNER="$owner" docker.io/library/debian:13 bash -c '
    set -euo pipefail
    apt-get update -qq
    DEBIAN_FRONTEND=noninteractive apt-get install -qq -y apt-utils createrepo-c flatpak gpg ostree >/dev/null
    REPOSITORY_KEY=$(gpg --batch --list-secret-keys --with-colons | awk -F: "/^fpr/ { print \$10; exit }")
    export REPOSITORY_KEY
    bash /scripts/index.sh /site
    bash /scripts/index-flatpak.sh /site
    if [[ -n $OWNER ]]; then chown -R "$OWNER" /site; fi'

# repo-add comes with pacman, so the pacman repositories are built on Arch
# Linux (#350), from the same image the AUR smoke test uses.
# shellcheck disable=SC2016 # Expanded inside the container.
"$runtime" run --rm -v "$site:/site:Z" -v "$gnupg:/gnupg:Z" -v "$here:/scripts:ro,Z" \
  -e GNUPGHOME=/gnupg -e OWNER="$owner" \
  docker.io/library/archlinux:base-devel@sha256:0ccc8b2e55c0c26a6e501e892cc6b1cdea7cfdf77e432941320148b4dabd2bff bash -c '
    set -euo pipefail
    REPOSITORY_KEY=$(gpg --batch --list-secret-keys --with-colons | awk -F: "/^fpr/ { print \$10; exit }")
    export REPOSITORY_KEY
    bash /scripts/index-pacman.sh /site
    if [[ -n $OWNER ]]; then chown -R "$OWNER" /site; fi'
