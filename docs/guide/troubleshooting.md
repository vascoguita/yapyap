# Troubleshooting

When something goes wrong, this page helps you fix it, from the quickest
fix to the last resort. If nothing here helps, [report the
problem](#diagnostics) and we'll look into it.

## When WhatsApp misbehaves {#when-whatsapp-misbehaves}

If WhatsApp is stuck, stops updating or looks broken, try these fixes in
order. Each one acts on the account you are looking at.

1. **Reload WhatsApp.** Choose **View → Reload**, or press
   <kbd>Ctrl</kbd>+<kbd>R</kbd> (<kbd>⌘</kbd><kbd>R</kbd> on macOS). This
   loads WhatsApp again, like refreshing a browser tab.
2. **Clear the cache.** Choose **Account → Troubleshoot → Clear Cache and
   Reload**. This removes the files WhatsApp keeps to load faster, then
   reloads. You stay logged in, so this is safe to try. It often helps when
   WhatsApp looks broken or will not update.
3. **Log out and start over.** Choose **Account → Troubleshoot → Log Out
   and Delete Data…**. YapYap asks first. This logs the account out and
   deletes WhatsApp's data on this computer. Your chats stay on your phone:
   link the account again to continue (see [Accounts](/guide/accounts)).

::: tip Your chats are safe
None of these fixes deletes your chats. WhatsApp keeps them on your phone,
and they come back when you link the account again.
:::

## The recovery screen {#recovery-screen}

YapYap watches for WhatsApp failing to load, crashing, or saying the
browser is not supported. When that happens, it covers WhatsApp with a
screen that says what went wrong and what to try.

The screen names one of these problems:

- **WhatsApp says this browser is not supported**
- **WhatsApp did not finish loading**
- **WhatsApp could not be reached** (check your internet connection)
- **WhatsApp keeps stopping**

It offers three buttons:

| Button                        | What it does                                                                       |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| **Try Again**                 | Loads WhatsApp again.                                                              |
| **Clear Cache and Try Again** | Removes WhatsApp's cached files, then loads it again. You stay logged in.          |
| **Copy Diagnostics**          | Copies technical details to the clipboard, to paste into a [report](#diagnostics). |

YapYap also fixes some problems on its own and tells you when it does:

- If WhatsApp stops while you use it, YapYap reloads it and shows a
  notification. If it stops more than three times in five minutes, YapYap
  shows the recovery screen instead.
- If WhatsApp freezes and stays frozen for 30 seconds, YapYap restarts it.
- If WhatsApp keeps using far too much memory, YapYap reloads it, which
  keeps you logged in. It waits while you are typing, so you never lose a
  draft. The [developer reference](/developers/reference#memory-limit)
  explains the limit.

## Graphics problems {#graphics-problems}

If the window flickers, stays blank, or video calls show strange blocks or
colors, your graphics card or its driver may be the cause.

1. Open **Settings → Advanced**. To open Settings, choose **File →
   Settings…** (on macOS, **YapYap → Settings…**) or press
   <kbd>Ctrl</kbd>+<kbd>,</kbd> (<kbd>⌘</kbd><kbd>,</kbd> on macOS).
2. Turn off **Use hardware acceleration** if the whole window misbehaves.
   Turn off **Use hardware video decoding** if only videos and video calls
   do.
3. Choose **Restart Now** at the bottom of the window.

If graphics crash in three separate runs within a day, YapYap starts the
next time without hardware acceleration on its own, and tells you. You can
see which graphics mode YapYap uses in **Help → About YapYap** (on macOS,
**YapYap → About YapYap**).

## Start in safe mode {#safe-mode}

If YapYap cannot even show its window, start it in safe mode. Safe mode
turns off hardware acceleration for that one launch, so you can reach
Settings and change it there.

- **Linux:** right-click YapYap in your app launcher and choose **Start in
  Safe Mode**. Or run `yapyap --safe-mode` in a terminal.
- **Windows:** run `YapYap.exe --safe-mode`, for example from the
  **Run** box (<kbd>Win</kbd>+<kbd>R</kbd>) with the full path to
  YapYap.
- **macOS:** open Terminal and run `open -a YapYap --args --safe-mode`.

YapYap shows a notification to say it started in safe mode. The next
normal start uses your settings again.

## Blank or blurry window on Linux {#display-backend}

On Linux, your desktop draws windows with one of two systems: Wayland
(on most new desktops) or X11 (the older one). YapYap uses Wayland when
your desktop does, and X11 otherwise.

If the window is blank, blurry or in the wrong place, try the other one:

1. Open **Settings → Advanced**.
2. Under **Display backend**, choose **Wayland** or **X11** instead of
   **Automatic**.
3. Choose **Restart Now**.

If YapYap does not start at all, run `yapyap --ozone-platform=x11` (or
`--ozone-platform=wayland`) in a terminal once. Some app launchers choose
for YapYap, and the command line wins over both them and the setting. If
you choose a system your desktop does not have, YapYap ignores the setting
and picks automatically.

## YapYap says it cannot start safely {#sandbox}

YapYap always runs WhatsApp inside a sandbox, a protective wall that keeps
a harmful web page from reaching the rest of your computer. It never runs
without it. If the sandbox cannot start, YapYap shows **YapYap cannot start
safely on this system** and quits.

On Linux, this usually happens with the **AppImage** on Ubuntu 24.04 and
later, and on other distributions that restrict _unprivileged user
namespaces_ through AppArmor. An AppImage cannot bring the helper the
sandbox needs on those systems.

Choose one of these safe options:

- **Use the Flatpak, or the DEB, RPM or Arch Linux package.** The Flatpak
  brings its own sandbox, and the others install the helper, so none of
  them has this problem. See [Install](/guide/install).
- **Allow the AppImage with an AppArmor profile.** Save this as
  `/etc/apparmor.d/yapyap-appimage`, changing the path to where you keep the
  AppImage, then run `sudo apparmor_parser -r /etc/apparmor.d/yapyap-appimage`:

  ```text
  abi <abi/4.0>,
  include <tunables/global>

  profile yapyap-appimage /home/*/Applications/YapYap*.AppImage flags=(unconfined) {
    userns,
  }
  ```

::: danger Never turn the sandbox off
Do not start YapYap with `--no-sandbox`, and do not lift the user-namespace
restriction for your whole system. YapYap refuses to run without its
sandbox, and lifting the restriction weakens every other app too. It also
refuses `--disable-gpu-sandbox`, `--in-process-gpu`, `--single-process` and
`--disable-web-security`, which take down other walls around WhatsApp.
:::

## Report a problem {#diagnostics}

If something is still wrong, tell us. YapYap fills in the technical part of
the report for you.

![The Report a problem window, with a box to describe what went wrong and the list of what the report includes](/screenshots/guide/report.webp)

1. Choose **Help → Report a Problem…**.
2. Under **What happened?**, write what you did, what you expected, and what
   happened instead.
3. Read the text under **What the report includes**. It is the technical
   part of the report.
4. Choose **Copy and Open GitHub**. YapYap copies the report and opens
   GitHub's bug form in your browser, already filled in.
5. Check the report, change anything you like, and submit it on GitHub.

YapYap itself sends nothing. To share the report somewhere else, such as
an email, choose **Copy Report** instead. It copies the report without
opening GitHub.

The report holds:

- YapYap's version and how you installed it
- the versions of the browser parts YapYap is built on (Electron and
  Chromium)
- your operating system
- the graphics mode and a summary of your graphics card
- the last lines of YapYap's log

YapYap removes phone numbers, email addresses, access tokens and the name
of your home folder from its log before it writes a line. It never
logs your messages. Still, read the report before you share it.

::: tip No GitHub account?
You can ask a question in the project's
[discussions](https://github.com/vascoguita/yapyap/discussions), or
paste the report copied with **Copy Report** wherever you were asked for
it.
:::

## If YapYap is slow {#performance-trace}

A performance trace is a short recording of where YapYap spends its time.
It helps us find out why YapYap is slow on your computer.

1. Choose **Help → Report a Problem…**.
2. Under **Is YapYap slow?**, choose **Record a Performance Trace…**.
3. Read what the trace holds, then choose **Choose Where to Save…** and
   pick a folder.
4. For the next 10 seconds, do whatever is slow.
5. When YapYap says **The performance trace is saved.**, attach the file to
   your bug report if you choose to.

The trace holds the addresses of the pages and files YapYap loads, and
which parts of their code ran. It never holds your messages, memory
contents or screenshots, and YapYap sends it nowhere. If you are curious,
you can open it yourself at [ui.perfetto.dev](https://ui.perfetto.dev).

## Crash reports {#crash-reports}

If YapYap closes unexpectedly, a crash report helps find out why. Crash
reports are off until you turn them on.

1. Open **Settings → Notifications & privacy**.
2. Under **Crash reports**, choose one:
   - **Off**: keep nothing. This is the default.
   - **Keep a local report**: after a crash, save a report on this computer.
   - **Keep a report and offer to review it**: also show you the report
     the next time YapYap starts.

When YapYap offers a report, it says **YapYap closed unexpectedly last
time** and shows the whole report. Choose **Report on GitHub…** to open a
filled-in bug report in your browser, which you can read, change and
submit yourself, or **Copy Report** to copy it.

A crash report holds the version, your operating system, graphics details
and the end of the log, with personal details already removed. YapYap
keeps only the latest report, for at most 30 days, and never sends it.
The [privacy page](/privacy) has the details.

## Related

- [Settings](/guide/settings)
- [Updates](/guide/updates)
- [FAQ](/guide/faq)
- [Privacy](/privacy)
- [Developer reference](/developers/reference)
