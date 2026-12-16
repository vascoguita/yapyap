# Download and install

YapYap is free for Linux, Windows and macOS. The button picks the right
download for your computer:

<DownloadButton />

On Linux, the [repositories](#linux-repositories) below are the easiest way;
the [Flatpak and AppImage](#flatpak-and-appimage) work everywhere else. On
macOS, you can also install YapYap with [Homebrew](#package-managers).
[All formats](#all-formats) lists every download.

## System requirements

- **macOS** 13 Ventura or later, on Apple silicon or Intel.
- **Windows** on x64 or Arm.
- **Linux** on x86_64 or arm64. The Arch Linux repository has x86_64
  packages only.

## Linux repositories {#linux-repositories}

On Debian, Ubuntu, Fedora and Arch Linux, add YapYap's repository once and
your package manager installs and updates YapYap like any other app. The repositories at
`packages.guita.org` are signed with YapYap's key, and the packages
themselves download from YapYap's GitHub releases.

YapYap's repository key has this fingerprint; after importing it, you can
compare it with `gpg --show-keys /etc/apt/keyrings/yapyap.gpg` (apt) or
`rpm -qi gpg-pubkey-2e01721e` (dnf):

```
789C C8E9 F293 6C76 5224  918B 6773 94EA 2E01 721E
```

::: code-group

```sh [Debian and Ubuntu]
sudo install -d -m 0755 /etc/apt/keyrings
sudo curl -fsSLo /etc/apt/keyrings/yapyap.gpg https://packages.guita.org/yapyap.gpg
sudo curl -fsSLo /etc/apt/sources.list.d/yapyap.sources https://packages.guita.org/yapyap.sources
sudo apt update
sudo apt install yapyap
```

```sh [Fedora]
sudo dnf config-manager addrepo --from-repofile=https://packages.guita.org/yapyap.repo
sudo dnf install YapYap
```

```sh [Arch Linux (x86_64)]
curl -fsSL https://packages.guita.org/yapyap.asc -o /tmp/yapyap.asc
sudo pacman-key --add /tmp/yapyap.asc
sudo pacman-key --lsign-key 789CC8E9F2936C765224918B677394EA2E01721E
curl -fsSL https://packages.guita.org/yapyap.pacman.conf | sudo tee -a /etc/pacman.conf
sudo pacman -Syu yapyap-bin
```

:::

On Fedora, dnf asks you to trust YapYap's key the first time, and stops
instead of using the repository if its signature ever fails to check. On
Arch Linux, the repository requires signatures on its database and every
package, even where pacman's defaults would accept an unsigned database.

**Betas.** The beta repository has betas as well as releases, so you move
to each release once it is newer than your beta. Switch to it like this:

- **apt:** download `https://packages.guita.org/yapyap-beta.sources` to
  `/etc/apt/sources.list.d/yapyap.sources`, replacing the file there.
- **dnf:** remove `/etc/yum.repos.d/yapyap.repo`, then add
  `https://packages.guita.org/yapyap-beta.repo` as above.
- **pacman:** in `/etc/pacman.conf`, change `/arch/stable/` to `/arch/beta/`
  in the `[yapyap]` section's `Server` line.

To go back to releases only, do the same the other way round. Your package
manager offers the next release when it comes out.

Both channels keep their five latest versions, so you can install an older
one to roll back.

## Flatpak and AppImage {#flatpak-and-appimage}

Both run on most Linux distributions, on x86_64 and arm64.

- **Flatpak:** add YapYap’s Flatpak repository once, and `flatpak update`,
  GNOME Software or Discover keep YapYap up to date:

  ```sh
  flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
  flatpak remote-add --user --if-not-exists yapyap https://packages.guita.org/yapyap.flatpakrepo
  flatpak install --user yapyap org.guita.YapYap
  ```

  Or open [`yapyap.flatpakref`](https://packages.guita.org/yapyap.flatpakref)
  with GNOME Software or Discover, which does all three steps. The runtime
  comes from Flathub, and the repository is signed with the same key as the
  Linux repositories. For betas, install `org.guita.YapYap//beta` instead (or
  open [`yapyap-beta.flatpakref`](https://packages.guita.org/yapyap-beta.flatpakref));
  it moves to each release once it is newer. To go back, install
  `org.guita.YapYap//stable` and uninstall `org.guita.YapYap//beta`. Each
  release also has a bundle, `yapyap-x86_64.flatpak` or
  `yapyap-aarch64.flatpak`, to install with `flatpak install --user`; a
  bundle doesn’t update itself.

- **AppImage:** from a [release](https://github.com/vascoguita/yapyap/releases/latest),
  download `YapYap-<version>-linux-x86_64.AppImage` or
  `…-linux-arm64.AppImage`, make it executable with `chmod +x`, and open it.
  It updates itself. On Ubuntu 24.04 and later, read
  [the AppImage won’t start](./troubleshooting#sandbox) first.

## Homebrew, winget and Scoop {#package-managers}

On macOS, YapYap is in its own [Homebrew tap](https://github.com/vascoguita/homebrew-yapyap),
and on Windows in its own [Scoop bucket](https://github.com/vascoguita/scoop-yapyap).
winget is coming: YapYap's release workflow is ready for it, and it starts
with the first release after it is set up. Like the Linux repositories, all
of them download YapYap from its GitHub releases.

On macOS, these commands install YapYap. For each beta as well as each
release, install `yapyap@beta` instead; you can have only one of the two:

```sh
brew tap vascoguita/yapyap
brew trust vascoguita/yapyap
brew install --cask yapyap
```

Homebrew installs the same signed and notarized build as the DMG, which
updates itself, so `brew upgrade` leaves it alone; `brew upgrade --greedy`
updates it through Homebrew anyway.

On Windows, these commands install YapYap with Scoop. For each beta as
well as each release, install `yapyap/yapyap-beta` instead:

```sh
scoop bucket add yapyap https://github.com/vascoguita/scoop-yapyap
scoop install yapyap/yapyap
```

Scoop installs the portable build for your PC (x64 or arm64), and
`scoop update yapyap` updates it. Your accounts and settings stay in
`%APPDATA%\YapYap`, outside Scoop’s folder.

**Not available yet:** once winget is set up, `winget install YapYap.YapYap`
will install YapYap, and `YapYap.YapYap.Beta` its betas.

## All formats {#all-formats}

YapYap is available in these formats:

| Platform       | Format                          | Updates                                  |
| -------------- | ------------------------------- | ---------------------------------------- |
| Linux          | Flatpak repository, or a bundle | Through Flatpak; a bundle alone, by hand |
| Linux          | AppImage (x86_64, arm64)        | Built-in updater                         |
| Debian, Ubuntu | The apt repository, or a DEB    | Through apt; a DEB alone, by hand        |
| Fedora         | The dnf repository, or an RPM   | Through dnf; an RPM alone, by hand       |
| openSUSE       | RPM                             | Download each release                    |
| Arch Linux     | The pacman repository (x86_64)  | Through pacman                           |
| Arch Linux     | PKGBUILD (x86_64, aarch64)      | Build each release                       |
| Windows        | Installer (x64, arm64)          | Built-in updater                         |
| Windows        | Portable (x64, arm64)           | Notifies you of new versions             |
| Windows        | Scoop; winget (coming)          | Through Scoop or winget                  |
| macOS          | Universal DMG                   | Built-in updater                         |
| macOS          | Homebrew cask                   | Built-in updater                         |

Releases are published on
[GitHub](https://github.com/vascoguita/yapyap/releases).

On Arch Linux, use the [pacman repository](#linux-repositories), or download
`yapyap-bin.PKGBUILD` from a release, save it as `PKGBUILD` in an empty
folder, and run `makepkg -si` there. On aarch64 the PKGBUILD is the way, as
the repository has x86_64 packages only. YapYap will be published to the AUR
as `yapyap-bin` once AUR account registration reopens.

## First launch on Windows {#unsigned}

YapYap's macOS builds are signed with a Developer ID and notarized by
Apple, so they open normally and update themselves. Its Windows builds are
not code-signed yet: a signing certificate costs money every year, and
YapYap is free. Windows warns you the first time you open it. Before you
allow it, you can
[check that your download is genuine](#verify-a-download).
[Sponsoring YapYap](https://github.com/sponsors/vascoguita) helps pay for
signing.

SmartScreen shows "Windows protected your PC". Click **More info**, then
**Run anyway**. YapYap still updates itself, and checks each update's hash
before installing it.

Linux packages need none of this.

## Verify a download

Every release includes `SHA256SUMS`, a CycloneDX software bill of materials,
and signed build provenance attestations, so you can check that a file is
exactly what YapYap's release workflow built:

```sh
sha256sum --check --ignore-missing SHA256SUMS
gh attestation verify YapYap-<version>-linux-x86_64.AppImage --repo vascoguita/yapyap
```

On macOS, `shasum -a 256 <file>` prints a file’s hash, and on Windows
`Get-FileHash <file>` in PowerShell does; compare it with the file’s line
in `SHA256SUMS`.

Releases from v0.2.0 on also carry the signed provenance itself, as
`yapyap-v<version>.sigstore.json` (a Sigstore bundle) and
`yapyap-v<version>.intoto.jsonl` (its in-toto envelope), so you can check a
file offline or with other tools:

```sh
gh attestation verify YapYap-<version>-linux-x86_64.AppImage --repo vascoguita/yapyap \
  --bundle yapyap-v<version>.sigstore.json
```

## Beta versions {#betas}

Every release is first published as a beta, so testers can catch problems
before everyone gets the update. Betas are pre-releases on the
[releases page](https://github.com/vascoguita/yapyap/releases), tagged like
`v0.2.0-beta.1`, and are built, tested and signed like releases.

- **AppImage, Windows installer and portable, macOS:** turn on **Get beta
  updates** under Settings → General. YapYap then offers or announces each
  beta as it does releases. Turning it off never goes back to an older
  version: you keep the beta until the next release.
- **Flatpak, DEB, RPM and Arch Linux:** these get updates from your system,
  so the setting isn't there. Use the beta repository (see
  [Linux repositories](#linux-repositories)) or the Flatpak repository's
  `beta` branch (see [Flatpak](#flatpak-and-appimage)), or download the
  beta's package from its pre-release and install it by hand; the next
  release replaces it.

Found a problem? Choose **Help → Report a Problem…**, whose diagnostics
name the beta you run, or [open an issue](https://github.com/vascoguita/yapyap/issues/new/choose)
yourself.

## Flatpak permissions

The Flatpak runs in a sandbox with only the access it needs:

| Permission                                | Why                                                        |
| ----------------------------------------- | ---------------------------------------------------------- |
| Network                                   | WhatsApp Web and the AI assistant's connections            |
| Wayland, or X11 as a fallback; GPU        | Drawing the window with hardware acceleration              |
| PulseAudio                                | Voice and video calls, voice messages, notification sounds |
| Notifications and StatusNotifier on D-Bus | Native notifications and the tray icon                     |
| Downloads folder                          | Saving files there automatically when you turn that on     |

Everything else, such as choosing where to save a file or picking a screen to
share, goes through desktop portals, so YapYap never sees the rest of your files.

## Uninstall

Remove YapYap the way you installed it:

::: code-group

```sh [apt]
sudo apt remove yapyap
sudo rm /etc/apt/sources.list.d/yapyap.sources /etc/apt/keyrings/yapyap.gpg
```

```sh [dnf]
sudo dnf remove YapYap
sudo rm /etc/yum.repos.d/yapyap*.repo
```

```sh [pacman]
sudo pacman -R yapyap-bin
```

```sh [Flatpak]
flatpak uninstall org.guita.YapYap
# If you added YapYap’s Flatpak repository:
flatpak remote-delete --user yapyap
```

```sh [Homebrew]
brew uninstall --cask yapyap
```

:::

With pacman, also delete the `[yapyap]` section from `/etc/pacman.conf`. On
Windows, uninstall YapYap from **Settings → Apps**; the portable build is
just its file. An AppImage, or the app on macOS, is deleted like any file.

Uninstalling leaves your accounts and settings on your computer. To delete
them too, remove YapYap’s folder as [Privacy](/privacy#what-yapyap-stores) explains; with
Homebrew, `brew uninstall --zap --cask yapyap` does that for you.
