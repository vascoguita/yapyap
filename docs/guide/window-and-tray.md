# The window and the tray

YapYap keeps running in the tray (on macOS, the menu bar) when you close its
window, so your messages keep coming. This page covers closing and quitting,
starting YapYap when you log in, the tray icon and its menu, and the menus
of the window.

![Settings, General page, with the startup choices](/screenshots/guide/settings-general.webp)

## Close the window without quitting

On Windows and Linux, closing the window keeps YapYap running in the tray,
so notifications keep coming. The first time you close it, a notification
says so.

To bring the window back, click the tray icon, or choose **Show YapYap** in
its menu. On Linux desktops without a tray, start YapYap again: it brings
the open window back instead of starting a second copy.

To make closing the window quit YapYap instead:

1. Open **File → Settings…**, or press <kbd>Ctrl</kbd>+<kbd>,</kbd>.
2. On the **General** page, turn off **Close to the tray**.

::: tip On macOS
Closing the window keeps YapYap running, as other Mac apps do: click its
Dock icon to bring the window back. With **Close to the menu bar** on (in
**YapYap → Settings… → General**), closing the window also takes YapYap off
the Dock, so it lives in the menu bar alone. Showing the window again from
the menu bar icon brings the Dock icon back.
:::

## Quit YapYap

Choose any of these:

- **Quit YapYap** in the tray menu.
- **File → Quit** (**File → Exit** on Windows; on macOS, **YapYap → Quit YapYap**).
- <kbd>Ctrl</kbd>+<kbd>Q</kbd> on Linux, <kbd>⌘</kbd><kbd>Q</kbd> on macOS.

## Start YapYap when you log in

1. Open **Settings → General**.
2. Turn on **Start at login**.
3. To have it start out of the way, also turn on **Start in the
   background**. YapYap then starts in the tray, without its window. On
   macOS, it starts in the menu bar alone, with no window and no Dock icon.

**Start in the background** only acts at login: when you open YapYap
yourself, the window shows. It stays faded in Settings while **Start at
login** is off.

YapYap uses your system's login items, so removing YapYap there turns the
setting off too. In the Flatpak package, your desktop asks first whether
YapYap may start at login, and the setting changes only if you agree.

## Use the tray menu

Open the tray icon's menu, usually by right-clicking the icon (on macOS,
click the menu bar icon). From top to bottom, it has:

- **Stop Sharing Screen**, followed by the account's name, only while you
  share your screen in a call.
- **Show YapYap** or **Hide YapYap**.
- Your running accounts, when you have two or more. Pick one to switch to
  it. Muted ones say “(muted)”.
- **Do Not Disturb**, ticked while it is on. See
  [Notifications](/guide/notifications#turn-on-do-not-disturb).
- **Privacy Screen**, ticked while it is on. See
  [Privacy screen](/guide/privacy-screen).
- **Stop AI Agents**, only while AI agents can connect. See
  [AI agents](/guide/ai-agents).
- **Settings…**
- **Quit YapYap**

On Windows and Linux, clicking the icon itself brings the window forward.
The icon's tooltip says how many chats have unread messages, and on macOS
the number also shows next to the icon.

## Change the tray icon

The tray icon is YapYap's colorful app icon at first. You can swap it for a
one-color icon that matches the other icons of your panel.

1. Open **Settings → Appearance**.
2. Under **Tray icon** (on macOS, **Menu bar icon**), pick one:
   - **App icon**: YapYap's colorful icon.
   - **One color, automatic**: a light or dark shade, whichever stands out
     against your panel, following your color scheme (on Windows, the
     taskbar's own setting).
   - **One color, light**
   - **One color, dark**

On macOS, every one-color choice becomes a menu bar icon that macOS colors
itself.

## Hide the menu bar

On Windows and Linux, you can hide the menus at the top of the window.

1. Open **Settings → Appearance**.
2. Turn on **Hide the menu bar**.

Press <kbd>Alt</kbd> to show the menus when you need them.
<kbd>Ctrl</kbd>+<kbd>,</kbd> opens Settings either way.

## Find your way around the menus

- **File**: **Settings…**, **Close Window** (<kbd>Ctrl</kbd>+<kbd>W</kbd>)
  and **Quit** (**Exit** on Windows). On macOS, **Settings…** and **Quit YapYap** are in the
  **YapYap** menu, and **File** holds **Close Window**.
- **Account**: your accounts, **Add Account**, **Manage Accounts…**,
  **Remove Account…**, **Do Not Disturb**, **Mute This Account**, and
  **Troubleshoot**. See [Accounts](/guide/accounts).
- **Edit**: undo, redo, cut, copy, paste, paste as plain text and select
  all.
- **View**: **Actual Size**, **Zoom In**, **Zoom Out**, **Privacy Screen**,
  full screen, **Reload**, and, when YapYap was started with `--devtools`,
  the developer tools.
- **Window**: **Minimize** and **Downloads…**.
- **Help**: **About YapYap**, **Keyboard Shortcuts…** and **Report a
  Problem…**. On macOS, **About YapYap** is in the **YapYap** menu.

## Options

| Option                                                   | Where                 | What it does                                                                                      | Default          |
| -------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------- | ---------------- |
| **Start at login**                                       | Settings → General    | Starts YapYap when you log in to this computer.                                                   | Off              |
| **Start in the background**                              | Settings → General    | At login, starts in the tray (on macOS, the menu bar alone), without the window.                  | Off              |
| **Close to the tray** (macOS: **Close to the menu bar**) | Settings → General    | Closing the window keeps YapYap running in the tray. On macOS, it also takes YapYap off the Dock. | On; off on macOS |
| **Hide the menu bar**                                    | Settings → Appearance | Hides the menus until you press <kbd>Alt</kbd>. Windows and Linux only.                           | Off              |
| **Tray icon** (macOS: **Menu bar icon**)                 | Settings → Appearance | The colorful app icon, or a one-color icon.                                                       | App icon         |

## Good to know

- YapYap reopens where you left it, at the same size, and maximized or full
  screen if it was. If that spot is on a monitor that is no longer
  connected, it opens at its default size instead.
- The window title ends in “(offline)” while your computer has no internet
  connection. When the connection returns, YapYap reloads every account.
- Only one YapYap runs at a time: starting it again brings the open window
  back.
- The tray icon is there whenever YapYap runs, however it started.
- On a Mac with a notch, macOS hides menu bar icons that do not fit beside
  the menus of the app in front, and YapYap's menus are wide. Switch to
  another app, or turn on **Close to the menu bar**, to see the icon.

::: tip The tray on Linux
Most Linux desktops show the tray icon, including KDE Plasma, Xfce and
Cinnamon, on both Wayland and X11. GNOME shows it only with the
**AppIndicator and KStatusNotifierItem Support** extension, which Ubuntu
installs by default. On other GNOME systems, install it from your
distribution or from extensions.gnome.org.
:::

## Related

- [Notifications](/guide/notifications)
- [Appearance](/guide/appearance)
- [Keyboard shortcuts](/guide/shortcuts)
- [All settings](/guide/settings)
