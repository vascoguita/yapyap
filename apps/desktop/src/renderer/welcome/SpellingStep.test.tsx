/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fakeChromeApi } from '../../../test/chrome-api.ts';
import type { SettingsSnapshot, SpellingLanguages } from '../../shared/api/chrome-api.ts';
import { SpellingStep } from './SpellingStep.tsx';

function api(available: readonly string[]) {
  const state: SpellingLanguages = {
    available,
    chosen: [],
    inUse: [],
    dictionaries: {},
    folder: '/profile/Dictionaries',
    unused: 0,
  };
  const choose = vi.fn((chosen: readonly string[]) =>
    Promise.resolve({ ...state, chosen, inUse: chosen }),
  );
  return fakeChromeApi({
    spelling: {
      languages: vi.fn(() => Promise.resolve(state)),
      choose,
      retry: vi.fn(() => Promise.resolve(state)),
    },
  });
}

const snapshot = (enabled: boolean, platform = 'linux'): SettingsSnapshot => ({
  values: { 'spelling.enabled': enabled },
  restartPending: false,
  platform,
  problems: {},
});

function show(available: readonly string[], enabled: boolean, platform?: string) {
  const yapyap = api(available);
  const onChange = vi.fn();
  render(<SpellingStep api={yapyap} snapshot={snapshot(enabled, platform)} onChange={onChange} />);
  return { yapyap, onChange };
}

afterEach(() => {
  cleanup();
});

describe('SpellingStep', () => {
  it('turns spell checking on when the user picks a language, which is the consent (#706)', async () => {
    const t = show(['en-GB', 'pt-PT'], false);
    expect(
      await screen.findByText(/Choose the languages you write in/, { selector: 'section > p' }),
    ).toBeTruthy();
    fireEvent.click(await screen.findByRole('checkbox', { name: /Portuguese/ }));
    expect(t.yapyap.spelling.choose).toHaveBeenCalledWith(['pt-PT']);
    // Only once the pick is saved, so the languages asked for again include it.
    expect(t.onChange).not.toHaveBeenCalled();
    await waitFor(() => {
      expect(t.onChange).toHaveBeenCalledExactlyOnceWith('spelling.enabled', true);
    });
    expect(screen.getByRole<HTMLInputElement>('checkbox', { name: /Portuguese/ }).checked).toBe(
      true,
    );
  });

  it('only changes the languages once spell checking is on', async () => {
    const t = show(['en-GB', 'pt-PT'], true);
    fireEvent.click(await screen.findByRole('checkbox', { name: /Portuguese/ }));
    expect(t.yapyap.spelling.choose).toHaveBeenCalledWith(['pt-PT']);
    await waitFor(() => {
      expect(screen.getByRole<HTMLInputElement>('checkbox', { name: /Portuguese/ }).checked).toBe(
        true,
      );
    });
    expect(t.onChange).not.toHaveBeenCalled();
  });

  it('leaves spell checking off, and says so, when the pick cannot be saved', async () => {
    const t = show(['en-GB', 'pt-PT'], false);
    vi.mocked(t.yapyap.spelling.choose).mockRejectedValueOnce(new Error('gone'));
    fireEvent.click(await screen.findByRole('checkbox', { name: /Portuguese/ }));
    expect((await screen.findByRole('alert')).textContent).toBe('That did not work. Try again.');
    expect(t.onChange).not.toHaveBeenCalled();
  });

  it('lists no languages on macOS, which checks spelling itself', async () => {
    show([], true, 'darwin');
    expect(await screen.findByText(/in the languages macOS checks/)).toBeTruthy();
    expect(screen.getByRole('switch', { name: 'Check spelling' })).toBeTruthy();
    expect(screen.queryByRole('checkbox')).toBeNull();
  });
});
