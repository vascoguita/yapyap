import { describe, expect, it, vi } from 'vitest';
import type { OpeningWiring, WindowPort } from '../app/start-types.ts';
import { accountIndicators } from './account-indicators.ts';

describe('accountIndicators', () => {
  it('docks the sidebar at once, and shows nothing in it until the accounts run', () => {
    const sidebar = vi.fn();
    const attachSidebar = vi.fn(() => sidebar);
    const createSidebar = vi.fn();
    // Only the parts used before `follow`: the rest would show the accounts.
    const wiring = {
      deps: { createSidebar },
      chrome: { attachSidebar },
      window: {},
    } as unknown as OpeningWiring<WindowPort>;
    const indicators = accountIndicators(wiring);
    expect(attachSidebar).toHaveBeenCalledOnce();
    indicators.refresh();
    indicators.setUnread(3);
    indicators.accountsChanged();
    indicators.screenChanged();
    expect(sidebar).not.toHaveBeenCalled();
    expect(createSidebar).not.toHaveBeenCalled();
  });
});
