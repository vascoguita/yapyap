import type { AccountSummary } from '../../shared/api/chrome-api.ts';
import type { RunningAccounts } from './running.ts';
import type { OpenedAccount } from '../app/start-types.ts';

/** Every account, marking the one on screen. */
export function summaries(running: RunningAccounts<OpenedAccount>): AccountSummary[] {
  const active = running.active().account.id;
  return running.list().map((account) => ({
    ...account,
    muted: account.muted === true,
    proxy: account.proxy ?? '',
    active: account.id === active,
  }));
}

export function pageOf(
  running: RunningAccounts<OpenedAccount>,
  id: string,
): OpenedAccount | undefined {
  return running.opened().find(({ account }) => account.id === id)?.page;
}
