<p align="center"><img src="apps/desktop/build/icon.svg" alt="YapYap icon" width="96" height="96"></p>

# YapYap

[![CI](https://github.com/vascoguita/yapyap/actions/workflows/ci.yml/badge.svg)](https://github.com/vascoguita/yapyap/actions/workflows/ci.yml)
[![CodeQL](https://github.com/vascoguita/yapyap/actions/workflows/codeql.yml/badge.svg)](https://github.com/vascoguita/yapyap/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/vascoguita/yapyap/badge)](https://scorecard.dev/viewer/?uri=github.com/vascoguita/yapyap)
[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/15759/badge)](https://www.bestpractices.dev/projects/15759)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Downloads](https://img.shields.io/endpoint?url=https%3A%2F%2Fyapyap.guita.org%2Fdownloads-badge.json)](https://github.com/vascoguita/yapyap/releases)

[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=coverage)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Reliability](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=reliability_rating)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Security](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Maintainability](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Duplicated lines](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=duplicated_lines_density)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Bugs](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=bugs)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Vulnerabilities](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Code smells](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Technical debt](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=sqale_index)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)
[![Lines of code](https://sonarcloud.io/api/project_badges/measure?project=vascoguita_yapyap&metric=ncloc)](https://sonarcloud.io/summary/new_code?id=vascoguita_yapyap)

An unofficial WhatsApp desktop app for Linux, Windows and macOS, with a
built-in AI assistant that helps you write: reply ideas, rewrites and
summaries of what you missed, right in WhatsApp, with the AI service or
model server you choose.

<p align="center"><img src="https://github.com/user-attachments/assets/bd83d775-f05b-4a54-8e21-2c6d0ec60129" alt="YapYap with two WhatsApp accounts: the AI Assistant suggests replies, one is picked and sent, a rough draft is rewritten with Elaborate and sent, then a group with 16 unread messages opens and the AI Assistant summarizes them in a box at the top of the chat" width="800"></p>

> **YapYap is unofficial.** It is not affiliated with, endorsed by, or
> sponsored by WhatsApp or Meta. "WhatsApp" is a trademark of its owner.
> YapYap loads the official WhatsApp Web in a hardened desktop shell. It does
> not reimplement WhatsApp's protocol and does not automate your account.

## Install

Download YapYap for Linux, Windows or macOS from the
[releases page](https://github.com/vascoguita/yapyap/releases), or install
it with your package manager:

- **Debian, Ubuntu, Fedora and Arch Linux:** add the apt, dnf or pacman
  repository at `packages.guita.org`.
- **Any Linux:** add the Flatpak repository at `packages.guita.org`, or
  download the AppImage from a release.
- **Windows:** `scoop install yapyap/yapyap` from YapYap's Scoop bucket.
- **macOS:** `brew install --cask yapyap` from YapYap's Homebrew tap.

The [install guide](https://yapyap.guita.org/guide/install) has the commands
for each, then [get started](https://yapyap.guita.org/guide/get-started) in
five steps. Each release's changes are in [`CHANGELOG.md`](CHANGELOG.md).

## Status

YapYap is young and not yet at 1.0. Follow what comes next on the
[project board](https://github.com/users/vascoguita/projects/5) and in
[`docs/progress/`](docs/progress/index.md).

## Highlights

- A built-in AI assistant in the message box: it suggests short replies
  when someone writes to you, and rewrites what you type to polish,
  shorten, elaborate, soften or formalize it. Use Claude or OpenAI with
  your own key, or any model server that speaks OpenAI's API, such as
  Ollama on your computer. It also sums up the unread messages of a busy
  chat. It works only in the chats you choose, and never sends a message
  on its own.
- An opt-in MCP server: AI agents on your computer can read chats, write
  drafts and, only if you allow it, send messages, as far as the token you
  give each one allows
- A headless mode for a home server or container: no window or display,
  with accounts linked by scanning a QR code in the terminal
- Multiple accounts with fully isolated sessions
- Native notifications, tray or menu bar with unread counts, and do-not-disturb
- Recovery tools that fix a stuck session without logging you out
- No telemetry

## Documentation

https://yapyap.guita.org/

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the
[Architecture Decision Records](docs/adr/README.md). Get help through
[SUPPORT.md](SUPPORT.md), and report vulnerabilities privately as described in
[SECURITY.md](SECURITY.md).

## Support YapYap

YapYap is free, with no ads and no telemetry. If it is useful to you, you can
[sponsor its development](https://github.com/sponsors/vascoguita).
Sponsorships pay for what building YapYap costs:

- **Development tools:** a Claude subscription for AI-assisted development.
  A higher plan means fewer pauses when the usage limit runs out.
- **Code signing:** a Windows certificate, so YapYap installs there without
  a security warning, as it already does on macOS.

## Supporters

YapYap's development is supported by [Ensita](https://www.ensita.org/), a
nonprofit that builds free, open-source apps that keep your data yours, and
mentors new developers.

## Contributors

Thanks to everyone who has helped build and test YapYap:

- [Gianmaria Del Monte](https://github.com/gmgigi96) built the
  [MCP server](docs/guide/ai-agents.md) that lets AI agents work with
  WhatsApp (#577), added chats' pictures to message notifications (#573),
  and beta-tests YapYap on Arch Linux.

## License

[MIT](LICENSE) © Vasco Guita
