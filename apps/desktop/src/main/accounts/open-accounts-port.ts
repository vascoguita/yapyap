import type { AdapterPage } from '../../adapter/world.ts';
import type { AccountSummary } from '../../shared/api/chrome-api.ts';
import type { AgentPage } from '../agents/tool-steps.ts';
import type { AssistantAccounts } from '../assistant/assistant-chrome.ts';
import type { AccountManager } from './accounts-handlers.ts';

/**
 * The accounts once they are open, as YapYap's windows, its menu, the
 * assistant and AI agents reach them: each of those declares the part it
 * uses. A new snapshot replaces it whenever the accounts change.
 */
export interface OpenAccounts extends AccountManager, AssistantAccounts {
  readonly entries: readonly AccountSummary[];
  /** The active account's WhatsApp, which Clear Cache and Reset Session act on, and reports describe. */
  readonly activeContents: () => AdapterPage;
  /** An account's WhatsApp as AI agents reach it (ADR 0019); undefined while it is off. */
  readonly agentPage: (id: string) => AgentPage | undefined;
}
