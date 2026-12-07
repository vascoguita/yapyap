# Headless mode

`yapyap --headless` runs YapYap with no window, tray or dialog. On Linux it
needs no X11 or Wayland at all, so it runs on a home server or in a
container. Scripts and AI agents use it through the
[MCP server](/guide/ai-agents), which is on for the whole run.

This page is for people at ease on the command line. On a desktop, you don't
need it.

## Start YapYap headless

On a Linux computer with no X11 or Wayland, such as a server:

```bash
yapyap --headless --ozone-platform=headless
```

`--ozone-platform=headless` tells Chromium itself to need no display, and
only the command line can choose it. Without it and without a display,
YapYap says so and exits. On a desktop, or on macOS and Windows,
`yapyap --headless` is enough: YapYap runs with its window hidden.

YapYap uses the same profile, accounts and settings as when it runs on the
desktop, and only one YapYap runs per profile: a headless launch while
YapYap is open hands over to it and quits. To keep a headless YapYap apart,
give it a profile of its own with `--user-data-dir=<folder>`.

Once it listens, YapYap writes the address agents connect to:

```text
AI agents connect to http://127.0.0.1:51234/mcp
```

<kbd>Ctrl</kbd>+<kbd>C</kbd>, `SIGTERM` or shutting the computer down quits YapYap, and with it
the MCP server. While it runs, the server is on whatever **Settings →
Agents** says, and the setting is left as it was.

## Link an account

An account that is not linked shows WhatsApp's QR code in the terminal:

1. Start `yapyap --headless --ozone-platform=headless` in a terminal.
2. On your phone, open WhatsApp and go to **Settings → Linked devices →
   Link a device**.
3. Scan the code in the terminal. WhatsApp changes it about every 20
   seconds, and YapYap shows each new one.

YapYap says when the account is linked. With several accounts, each code is
headed by the account's name.

The code is shown only in a terminal. When the output goes to a file or a
service manager's log, YapYap writes that the account is not linked
instead, and never the code. Link it once from a terminal; the account stays
linked when YapYap later runs as a service.

## Give agents a token

Agents and scripts need a token from **Settings → Agents** (see
[create a token](/guide/ai-agents#create-a-token)). Tokens cannot be created
from the terminal yet, so create the first one in a desktop session on the
same profile.

## Good to know

Headless, nobody could see or answer a window, so YapYap leaves out:

- the tray, dialogs and notifications. Startup notices, such as safe mode,
  go to the terminal instead.
- the welcome. A first run with `--headless` keeps it for the first
  launch with a window.
- the AI assistant's suggestions, summaries and rewrite button, which live
  in WhatsApp's page.
- the **Show or hide YapYap** shortcut from any app.
- update checks and the review of a crash report, which wait for a launch
  with a window. Update YapYap the way you installed it.

It still refuses to start without Chromium's sandbox, and says why in its
log (see [YapYap says it cannot start safely](/guide/troubleshooting#sandbox)).

## Related

- [AI agents (MCP)](/guide/ai-agents)
- [Download and install](/guide/install)
- [Command line](/developers/reference)
