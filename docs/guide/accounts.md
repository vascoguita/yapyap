# Accounts

YapYap can run several WhatsApp accounts side by side, such as a personal
and a work number. Each one is linked on its own and keeps its own login and
data; nothing is shared between them.

![The Accounts window, where each account has a name and a color](/screenshots/guide/accounts.webp)

## Add an account

1. Open **Account → Add Account**. You can also click **Add Account** in the
   sidebar or in the Accounts window.
2. YapYap shows a new QR code.
3. On the phone with that number, open WhatsApp and go to **Linked
   devices**: on Android, tap **⋮** (More options); on iPhone, tap
   **Settings**.
4. Tap **Link a device** and scan the code.

The first account is called **WhatsApp**, the next ones **WhatsApp 2**,
**WhatsApp 3** and so on. Each gets the next color in turn. You can change
both, as described below.

## Switch between accounts

Pick whichever way suits you:

- Click the account in the sidebar.
- Choose it in the **Account** menu.
- Press <kbd>Ctrl</kbd>+<kbd>1</kbd> for the first account,
  <kbd>Ctrl</kbd>+<kbd>2</kbd> for the second, and so on up to 9
  (<kbd>⌘</kbd><kbd>1</kbd> and so on, on macOS).
- With two or more accounts running, pick one in the tray menu.

Switching never reloads an account. Every account keeps running in the
background, so its messages keep arriving while you look at another one.

## Use the account sidebar

With two or more accounts running, a sidebar on the left lists them.

![The account sidebar, with each account's photo, name and unread chats](/screenshots/guide/sidebar.webp)

- Each account shows its WhatsApp profile photo, ringed in the account's
  color. Until the photo loads, it shows the account's first letter.
- A number counts the account's unread chats. Above 99 it shows **99+**.
- A muted account shows a crossed-out bell instead of a number.
- A moon at the bottom says **Do not disturb** is on.
- **Add Account** at the bottom adds another account.
- The arrow button shrinks the sidebar to photos only, or brings the names
  back. **Compact account sidebar** in **Settings → Appearance** does the
  same.
- While an account shares its screen in a call, a red **Sharing** button
  marks it. Click it to stop sharing.

## Rename an account or change its color

1. Open **Account → Manage Accounts…**.
2. Click the account in the list.
3. Under **Profile**, type a new **Name**, or click a **Color**: Green,
   Blue, Purple, Orange, Red or Teal.
4. Click **Save**.

Changes apply only when you click **Save**. **Cancel** takes them back. If
you close the window with <kbd>Esc</kbd>, or pick another account, with
changes you have not saved, YapYap asks whether to discard them.

## Turn an account off

An account you turn off keeps its login and data on this computer, but
receives no messages until you turn it on again.

1. Open **Account → Manage Accounts…** and click the account.
2. Under **Running and notifications**, turn off **Run this account**.
3. Click **Save**.

To turn it on again, do the same and turn **Run this account** back on. At
least one account must keep running, so YapYap will not turn off the last
one.

## Mute an account

A muted account shows no notifications and plays no sounds while it is not
on screen. Its unread counts keep updating.

- To mute the account on screen, choose **Account → Mute This Account**.
  Choose it again to unmute.
- To mute any account, open **Account → Manage Accounts…**, click the
  account, turn on **Mute this account**, and click **Save**.

The tray menu and the sidebar mark muted accounts. To silence every
account at once, use [Do Not Disturb](/guide/notifications#turn-on-do-not-disturb).

## Check an account's permissions

The Accounts window shows what each running account may use, under
**Permissions**:

- **Camera** and **Microphone**: **Allowed until YapYap quits** once you
  allowed them, or **Asks first**.
- **Notifications**: always allowed. Mute the account to silence them.
- **Screen sharing**: asks every time.

To make YapYap ask again before an account uses the camera or microphone,
click **Ask Again for Camera and Microphone**. See
[Calls and screen sharing](/guide/calls).

## Remove an account

Removing an account logs it out and deletes its WhatsApp data on this
computer. Its chats stay on your phone. YapYap also forgets the chats the
AI assistant could read in it, and agent tokens stop listing it; a token
made for that account alone is revoked.

1. Open **Account → Manage Accounts…** and click the account. (Or switch to
   the account and choose **Account → Remove Account…**.)
2. Under **Remove**, click **Remove Account…**.
3. YapYap asks first. Click **Remove Account** to confirm.

The last running account cannot be removed.

## Options

Each account has these choices in **Account → Manage Accounts…**, in this
order:

| Option                | What it does                                                                                                         | Default                 |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| **Name**              | The name in the sidebar, the menus, the tray and notifications.                                                      | WhatsApp, WhatsApp 2, … |
| **Color**             | The ring around the account's photo in the sidebar.                                                                  | The next color in turn  |
| **Run this account**  | Off keeps the login and data, but the account receives no messages.                                                  | On                      |
| **Mute this account** | No notifications or sounds while the account is not on screen.                                                       | Off                     |
| **Proxy**             | A proxy (a server your connections go through) for this account alone. Empty uses the one in **Settings → Network**. | Empty: same as Settings |

See [Proxy](/guide/proxy) for the proxy.

## Good to know

- Each account uses one of WhatsApp's linked-device slots for its number.
  WhatsApp limits how many devices can be linked to one number.
- YapYap holds up to 32 accounts.
- The window title follows the account you are looking at.
- The unread count on YapYap's icon adds up every account.

## Related

- [Notifications](/guide/notifications)
- [Calls and screen sharing](/guide/calls)
- [Proxy](/guide/proxy)
- [When WhatsApp misbehaves](/guide/troubleshooting)
