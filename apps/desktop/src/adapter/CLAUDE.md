# WhatsApp adapter: notes for agents and contributors

These add to the repository's root `CLAUDE.md`, which applies here too.

- Code that inspects WhatsApp's page lives in `src/adapter/` and runs in the
  adapter's isolated world (`ADAPTER_WORLD_ID`). Probes return plain flags,
  never page text, which can contain chats. Only the assistant's readers
  (`active-chat.ts`, `unread-summary.ts`) return page text, when the user
  asks the assistant for something; their results are never logged. Code
  runs on demand and never adds observers.
- The parts YapYap draws in the page (the assistant's bar, its rewrite
  button, the chat list's divider) are `pagePart`s (`page-part.ts`): their
  code goes into the world once, and each render sends only the content.
- Selectors live only in `LANDMARKS` (`src/adapter/page-state.ts`):
  change one together with the fake page, and bump `LANDMARKS_VERSION`.
