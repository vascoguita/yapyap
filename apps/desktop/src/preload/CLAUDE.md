# Preloads: notes for agents and contributors

These add to the repository's root `CLAUDE.md`, which applies here too.

- WhatsApp's views have one preload, `src/preload/whatsapp/`, which replaces
  the page's `Notification` (ADR 0011). `installNotificationShim` runs in
  WhatsApp's main world as source text, so it may use nothing from outside
  its body; check `out/preload/whatsapp.cjs` after changing it. It has
  four bridges (`bridge.ts`): notifications (show, close, click) and screen
  shares (started, ended, stop), handed to their stand-ins in WhatsApp's
  main world as arguments, never as globals a page script could call
  (#828); and the assistant bar's actions (YapYap's tips' answers
  included) and the chat list divider's two (resize, reset), exposed in
  the adapter's isolated world only. The main process checks everything
  they send.
- The chrome preload gives each page only the parts of `ChromeApi` its
  file lists in `CHROME_PAGE_APIS` (`src/shared/api/chrome-api.ts`), and
  `registerChromeHandlers` refuses a channel whose part the calling page
  does not own. A page that starts using another part adds it there.
