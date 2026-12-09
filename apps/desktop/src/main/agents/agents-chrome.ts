import { agentServer } from './server.ts';
import { agentsHandlers } from './settings-handlers.ts';
import type { AgentAccounts } from './tool-steps.ts';
import type { ChromeHandler } from '../ipc/chrome.ts';
import type { AccountsSlot, ChromeFeatureDependencies } from '../chrome/feature.ts';

/** The accounts as AI agents reach them, once they are open. */
function agentAccounts(accounts: AccountsSlot): AgentAccounts | undefined {
  const menu = accounts.current;
  return (
    menu && {
      list: () => menu.entries.map(({ id, name }) => ({ id, name })),
      page: menu.agentPage,
    }
  );
}

/** The MCP server for AI agents and Settings › Agents' operations (ADR 0019). */
export function agentsOf(
  deps: ChromeFeatureDependencies,
  accounts: AccountsSlot,
  warn: (message: string) => void,
): ChromeHandler[] {
  const { agents } = deps;
  const reach = (): AgentAccounts | undefined => agentAccounts(accounts);
  const server = agentServer({
    ...agents,
    settings: deps.settings,
    accounts: reach,
    notify: deps.notify,
    warn,
  });
  return agentsHandlers({
    server,
    tokens: agents.tokens,
    accounts: reach,
    writeClipboard: deps.writeClipboard,
  });
}
