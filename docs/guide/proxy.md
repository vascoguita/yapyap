# Proxy

A proxy is a server your connections go through on their way to the
internet. You might need one at work or school, or want one to hide your
address. Most people never need to change this setting.

![Settings, on the Network page, with the Proxy choice and the Proxy address field](/screenshots/guide/settings-network.webp)

## Use a proxy for YapYap

1. Open Settings: **File → Settings…** (on macOS, **YapYap → Settings…**)
   or <kbd>Ctrl</kbd>+<kbd>,</kbd> (<kbd>⌘</kbd><kbd>,</kbd> on macOS).
2. Choose **Network**.
3. Under **Proxy**, choose **Custom**.
4. In **Proxy address**, type the address you were given, such as
   `socks5://127.0.0.1:1080` or `http://proxy.example.org:3128`. It starts
   with `http://`, `https://` or `socks5://`, then a host and a port.
5. Click outside the field. The address is saved, and YapYap uses it at
   once.

Your network administrator or proxy provider can tell you the address.

## Sign in to a proxy

When a proxy asks for a username and password, a **Sign In to the Proxy**
window names it and asks for them.

1. Type your **Username** and **Password**.
2. To skip this next time, tick **Remember on this computer**. YapYap keeps
   them encrypted by your system's keychain.
3. Choose **Sign In**.

If the proxy refuses them, YapYap asks again. If you cancel, it waits a
minute before asking again.

## Use a proxy for one account

An account can have a proxy of its own, such as a work account that must go
through the office proxy.

1. Open **Account → Manage Accounts…**.
2. Click the account in the list.
3. Fill in **Proxy** with the proxy's address, in the same form as above.
4. Choose **Save**.

That account then connects only through its proxy, calls included. The
other accounts keep using the proxy in Settings. Leave **Proxy** empty to
use Settings again.

## Stop using a proxy

Under **Settings → Network → Proxy**, choose **System** to connect the way
your computer is set up, or **None** to connect directly.

## Options

| Option            | What it does                                                                                                                                    | Default |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| **Proxy**         | **System** connects the way your computer is set up, its proxy included. **None** connects directly. **Custom** goes through the proxy you name | System  |
| **Proxy address** | The proxy to use with **Custom**: `http://`, `https://` or `socks5://`, a host and a port                                                       | Empty   |

## Good to know

- Changes apply at once. Connections made before them are closed.
- If a custom proxy has no address, or YapYap cannot use it, YapYap stops
  connecting rather than going around it.
- With a custom proxy, calls also go only through it. That keeps your
  address hidden, but can make calls slower or stop them from connecting.
- Update checks use the same proxy.
- On a Linux desktop without a keychain, YapYap cannot keep a proxy
  password safely, so it asks each time.
- Started with one of Chromium's own proxy options, YapYap follows that
  instead of **System**. See the [command line](/developers/reference).

## Related

- [Accounts](/guide/accounts)
- [Calls and screen sharing](/guide/calls)
- [Every setting](/guide/settings)
- [Privacy](/privacy)
