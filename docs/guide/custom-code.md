# Custom CSS and JavaScript

Restyle WhatsApp with CSS, or add small scripts of your own in JavaScript.
This is for people who write code. If that is not you, you can skip this
page.

![Settings, on the Custom code page: the warning, Use custom CSS and JavaScript, Applies to, and the CSS and JavaScript boxes](/screenshots/guide/settings-custom-code.webp)

::: warning Only code you understand
Anything you add here runs in WhatsApp and can read your chats. Only add
code you understand, and never paste code someone sent you.
:::

## Add your own CSS or JavaScript

1. Open Settings: **File → Settings…** (on macOS, **YapYap → Settings…**)
   or <kbd>Ctrl</kbd>+<kbd>,</kbd> (<kbd>⌘</kbd><kbd>,</kbd> on macOS).
2. Choose **Custom code**.
3. Turn on **Use custom CSS and JavaScript**.
4. Under **Applies to**, choose **All accounts** or one account.
5. Type your CSS, your JavaScript, or both, in their boxes.
6. Choose **Save**.

CSS shows in WhatsApp as you type, and is kept only when you save.
JavaScript runs the next time WhatsApp loads: use **View → Reload** to run
it now.

## Give one account its own code

1. Under **Applies to**, choose the account.
2. Type its CSS or JavaScript, and choose **Save**.

The account's own code runs after the code for all accounts. Below its
boxes, **Runs after the code for all accounts** shows what else runs there:
**Show** opens it, and **Edit for All Accounts** goes to it.

## Turn it off

Turn off **Use custom CSS and JavaScript**, and choose **Save**. Your code
stays, ready for when you turn it on again.

## Options

| Option                            | What it does                                                         | Default      |
| --------------------------------- | -------------------------------------------------------------------- | ------------ |
| **Use custom CSS and JavaScript** | Runs your code in WhatsApp, for every account. Applies when you save | Off          |
| **Applies to**                    | Whose code you are editing: **All accounts** or one account          | All accounts |
| **CSS**                           | Styles that change how WhatsApp looks                                | Empty        |
| **JavaScript**                    | A script that runs each time WhatsApp loads                          | Empty        |

## Good to know

- Your JavaScript runs in a world of its own: it sees WhatsApp's page but
  not WhatsApp's own scripts. A script with a mistake stops only itself.
- WhatsApp changes its page often, so code that works today may stop
  working after an update of WhatsApp.
- The code is kept apart from your settings, and never travels in an
  exported settings file.
- If you leave the page, or press <kbd>Esc</kbd>, with changes you have not
  saved, YapYap asks whether to discard them. Leaving the page takes back
  CSS you have not saved.

## Related

- [Appearance](/guide/appearance)
- [Every setting](/guide/settings)
- [Troubleshooting](/guide/troubleshooting)
