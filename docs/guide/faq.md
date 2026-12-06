# FAQ

Short answers to the questions people ask most. For step-by-step help, see
the [guide](/guide/), or [Troubleshooting](/guide/troubleshooting) when
something goes wrong.

## Can using YapYap get my WhatsApp account banned? {#account-safety}

YapYap is a desktop window for the official WhatsApp Web, the same page you
would open in Chrome. It loads WhatsApp Web unchanged, on the same browser
engine as Chrome, and tells WhatsApp it is that version of Chrome. On its
own, it never sends messages or acts on WhatsApp for you.

- The AI assistant only writes drafts. A message goes out only when you
  send it.
- An [AI agent](/guide/ai-agents) you connect can send only with a token
  that allows it. WhatsApp may ban numbers that send messages
  automatically.
- Custom JavaScript you add yourself runs inside WhatsApp Web, so keep it
  to changes of appearance.

YapYap is not made by WhatsApp or Meta, and nobody but WhatsApp can promise
what WhatsApp will do. What YapYap can promise is that it behaves like a
browser tab you use by hand.

## Is YapYap made by WhatsApp or Meta?

No. YapYap is an independent, open-source project under the MIT license. It
is not affiliated with, endorsed by or sponsored by WhatsApp or Meta.

## Is YapYap free?

Yes. YapYap is free and open source. The AI assistant is free too, but if
you choose Claude or OpenAI, those companies charge you for what you use
with your own key. A model server on your own computer costs nothing. See
[The AI assistant](/guide/ai-assistant).

## Does my phone need to stay online?

No. YapYap is a linked device, like WhatsApp Web in a browser, and keeps
working while your phone is off or offline. WhatsApp logs linked devices
out when the phone has not been used for a long time, so open WhatsApp on
your phone now and then.

## How many accounts can I add?

Up to 32, each kept apart from the others (see
[Accounts](/guide/accounts)). Each account uses one of the linked devices
WhatsApp allows for that phone number.

## Will I get notifications when the window is closed? {#closed-window}

Yes, as long as YapYap keeps running. On Windows and Linux, closing the
window keeps YapYap in the tray, unless you turned off **Close to the
tray**. On macOS, YapYap keeps running in the Dock. To stop YapYap, choose
**Quit** from the tray or the menu. See [The window and the
tray](/guide/window-and-tray).

## Why are there no call buttons? {#calls}

Calls in WhatsApp Web depend on WhatsApp, which turns features on for
accounts and browsers gradually. When WhatsApp Web offers calls to your
account, YapYap supports them: they open in a window of their own (see
[Calls](/guide/calls)). When it does not, YapYap cannot add them, since
it shows WhatsApp Web exactly as WhatsApp serves it.

## Where are my locked chats? {#locked-chats}

Locked chats follow WhatsApp's rules for linked devices, not YapYap's.
WhatsApp Web may hide them, or ask for the secret code you set on your
phone before showing them, depending on what WhatsApp has rolled out to
your account. YapYap shows what WhatsApp Web shows and neither hides nor
reveals anything more. To change which chats are locked, use WhatsApp on
your phone.

## Can YapYap show WhatsApp in my language?

WhatsApp chooses its own language, the same as in a browser. YapYap's own
windows and menus are in English for now, and
[translations](/translations) are welcome.

## Does YapYap collect data about me?

No. YapYap has no telemetry: it sends nothing about you or how you use it
anywhere. The [privacy page](/privacy) lists everything it keeps on your
computer and how to delete it.

## Does the AI assistant read my chats? {#assistant-privacy}

Only the chats you choose in **Settings → AI Assistant**, or every chat if
you choose **All chats**. There, it reads a chat's latest messages to
suggest replies, sum up unread messages, and rewrite what you typed so it
fits the conversation. It never sends a phone number.

- With a model server on your computer, nothing leaves your computer.
- With Claude, OpenAI or a server elsewhere, that text goes to the service
  or server you chose.
- Nothing is sent before you choose one.

See [The AI assistant](/guide/ai-assistant).

## How do I update YapYap?

It depends on how you installed it. Most versions update themselves and
ask before installing; the Linux repositories update YapYap with the rest
of your system. See [Updates and betas](/guide/updates).

## How do I move YapYap to a new computer?

1. On the old computer, open **Settings → Backup** and choose **Export
   Settings…**.
2. [Install YapYap](/guide/install) on the new computer, then choose
   **Import Settings…** in the same place.
3. Link each account again with your phone. Your chats come from your
   phone, so nothing is lost.

The settings file never holds your WhatsApp login. See
[Settings](/guide/settings#backup).

## Something is broken. What should I try first?

Choose **Account → Troubleshoot → Clear Cache and Reload**, which keeps you
logged in. [Troubleshooting](/guide/troubleshooting#when-whatsapp-misbehaves)
lists the other fixes, and explains how to report a problem.

## How do I remove YapYap completely?

Uninstall it the way you installed it, as [Install](/guide/install#uninstall)
explains. Uninstalling keeps your accounts, in case you reinstall. To
remove them too, delete YapYap's data folder, as the [privacy
page](/privacy#what-yapyap-stores) explains.

## Related

- [Troubleshooting](/guide/troubleshooting)
- [Settings](/guide/settings)
- [Privacy](/privacy)
