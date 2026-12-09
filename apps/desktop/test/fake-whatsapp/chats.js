// Opens a chat from the chat list, as WhatsApp does when the cell inside
// its row is pressed; events on the row itself do nothing (#848): the header names the chat, and its unread badge goes, as
// WhatsApp marks the messages read, with what its title holds besides the
// name (#705). The messages stay, so a message
// sent next still lands after the last one (compose.js).
const header = document.querySelector(
  '#main header [data-testid="conversation-info-header-chat-title"]',
);
for (const row of document.querySelectorAll('#pane-side [role="row"]')) {
  row.querySelector('[data-testid="cell-frame-container"]').addEventListener('mousedown', () => {
    header.textContent = row.querySelector(
      '[data-testid="cell-frame-title"] span[title]',
    ).textContent;
    row.querySelector('[data-testid="icon-unread-count"]')?.remove();
    row.querySelector('[data-testid="cell-frame-title"] span[hidden]')?.remove();
  });
}

// WhatsApp's link to a number opens that number's chat, under the name the
// contact is saved as, or the number itself.
const SAVED = { 447700900123: 'Test Chat Two' };
const [, phone] =
  /^\/send\?(?:.*&)?phone=(\d+)/.exec(document.location.pathname + document.location.search) ?? [];
if (phone !== undefined) {
  header.textContent = SAVED[phone] ?? `+${phone}`;
}
