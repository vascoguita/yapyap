# Calls and screen sharing

Make WhatsApp voice and video calls from YapYap, and share your screen in
them. YapYap asks before any account uses your camera or microphone, and
before anything on your screen is shared.

## Make or answer a call

Start or answer a call in WhatsApp as usual. The call opens in a window of
its own, which belongs to the account the call is in. The window closes when
you hang up, or when that account is turned off or removed.

## Allow the camera and microphone

The first time an account wants your microphone or camera, YapYap asks, such
as “Work wants to use your microphone.”

1. Click **Allow** to let the call use it, or **Deny** to refuse.
2. On macOS, the system then asks too. Allow YapYap there as well.

YapYap remembers an **Allow** for that account until it quits. After a
**Deny**, it asks again the next time.

::: tip On macOS
If you said no to macOS before, YapYap tells you that macOS does not let it
use your camera or microphone. Allow YapYap in **System Settings → Privacy &
Security**, then try again.
:::

In the Flatpak package, the camera is reached through your desktop's camera
portal, which asks once as well.

## Make YapYap ask again

1. Open **Account → Manage Accounts…** and click the account.
2. Under **Permissions**, click **Ask Again for Camera and Microphone**.

The next call asks again. The same place shows whether each account may use
the **Camera** and **Microphone** (**Allowed until YapYap quits** or **Asks
first**).

## Share your screen

1. In a WhatsApp call, start screen sharing.
2. YapYap asks what to share before anything is captured:
   - On Windows, on Linux with X11, and on macOS before version 15, YapYap's
     own **Choose what to share** window lists your **Screens** and
     **Windows** with previews. Nothing is selected until you choose one.
     On Windows you can also tick **Also share system audio**.
   - On Linux with Wayland, and on macOS 15 and later, your system's own
     picker asks instead.
3. Pick a screen or window and click **Share**.

To share nothing, click **Cancel**, close the picker, or press
<kbd>Esc</kbd>.

## Stop sharing your screen

While you share, YapYap shows it in two places. Either one stops the share
at once:

- The tray menu starts with **Stop Sharing Screen**, followed by the
  account's name. The tray icon's tooltip says YapYap is sharing your
  screen.
- With several accounts, the sidebar marks the sharing account with a red
  **Sharing** button. Click it.

## Good to know

- Screen sharing asks every time. YapYap never remembers a screen choice.
- YapYap leaves echo cancellation, noise suppression and automatic volume
  on, as WhatsApp asks for them.
- If video in calls stutters or shows artifacts, see
  [Troubleshooting](/guide/troubleshooting).

## Related

- [Accounts](/guide/accounts#check-an-account-s-permissions)
- [The window and the tray](/guide/window-and-tray)
- [Troubleshooting](/guide/troubleshooting)
