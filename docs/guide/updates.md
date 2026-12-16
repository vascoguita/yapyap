# Updates and betas

New versions of YapYap fix problems and keep up with WhatsApp Web. How you
get them depends on how you installed YapYap. Nothing ever installs without
your yes.

## Find out which version you have

1. Choose **Help → About YapYap** (on macOS, **YapYap → About YapYap**).
2. Look at **Version**. The word in brackets says how you installed
   YapYap, such as `appimage` or `deb`.

The [changelog](https://github.com/vascoguita/yapyap/blob/master/CHANGELOG.md)
lists what each version changed.

## How YapYap updates

| You installed                                                 | How you get updates                                                   |
| ------------------------------------------------------------- | --------------------------------------------------------------------- |
| The AppImage, the Windows installer, or the macOS app         | YapYap downloads each new version and asks before it installs it.     |
| The Windows portable version                                  | YapYap tells you when a new version is out. You download it yourself. |
| From the apt, dnf, pacman or Flatpak repository               | Your system updates YapYap along with your other apps.                |
| A Flatpak bundle, or a DEB or RPM file without the repository | YapYap never checks. Download and install each new version yourself.  |

Installed with Homebrew? Homebrew installs the same macOS app, which updates
itself as above. See [Install](/guide/install) for every way to install
YapYap.

## Install an update

On the AppImage, the Windows installer and the macOS app, YapYap checks for
a new version when it starts and then once a day. It downloads the new
version in the background and checks that it is genuine: its checksum must
be in the release's list of checksums, signed with YapYap's own key.
Anything else is never installed. Then it asks:

1. YapYap shows **YapYap _version_ is ready to install**.
2. Choose **Restart and Install** to install it now. YapYap closes to
   install it.
3. Or choose **Later** to keep working. YapYap does not install it while
   you work, nor when you quit.

## Get a new version on the portable build

The Windows portable version cannot update itself. Once a day, it asks
GitHub whether there is a new version.

1. When there is, YapYap shows a notification: **YapYap _version_ is
   available. Click to open its download page.**
2. Click the notification. The download page opens in your browser.
3. Download the new portable version and use it instead of the old one.

## Try betas

Every version is first published as a beta, a test version, a few days
before everyone gets it. Betas help find problems early, but they can be
less stable.

To get betas on the AppImage, the Windows installer or portable, or the
macOS app:

1. Open Settings: choose **File → Settings…** (on macOS, **YapYap →
   Settings…**), or press <kbd>Ctrl</kbd>+<kbd>,</kbd>
   (<kbd>⌘</kbd><kbd>,</kbd> on macOS).
2. Open **General**.
3. Turn on **Get beta updates**.

YapYap then offers each beta the way it offers new versions. On the
Flatpak, DEB, RPM and Arch Linux packages, your system brings updates, so
the setting is not there. Use the beta repository or the Flatpak
repository's `beta` branch instead, as [Install](/guide/install#betas)
explains.

## Stop getting betas

1. Open **Settings → General**.
2. Turn off **Get beta updates**.

YapYap never goes back to an older version. You keep the beta you have
until the next full release, which then replaces it.

## Options

| Option               | Where              | What it does                                                                                            | Default |
| -------------------- | ------------------ | ------------------------------------------------------------------------------------------------------- | ------- |
| **Get beta updates** | Settings → General | Offers each test version a few days before its release. Only on builds that update or announce updates. | Off     |

## Good to know

- YapYap downloads updates only from YapYap's releases on GitHub. Before an
  update installs, YapYap checks that the file is exactly the one
  published, and macOS also checks its signature.
- The check sends nothing about you: no account, no phone number, no usage
  data. See [Privacy](/privacy).
- Headless mode never checks for updates.
- Found a problem in a beta? Choose **Help → Report a Problem…**. The
  report names the beta you run. See [Troubleshooting](/guide/troubleshooting#diagnostics).

## Related

- [Install](/guide/install)
- [Settings](/guide/settings#general)
- [Troubleshooting](/guide/troubleshooting)
- [Privacy](/privacy)
