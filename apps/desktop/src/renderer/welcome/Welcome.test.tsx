/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fakeChromeApi } from '../../../test/chrome-api.ts';
import type { ChromeApi, SettingsSnapshot } from '../../shared/api/chrome-api.ts';
import { Welcome } from './Welcome.tsx';

const SNAPSHOT: SettingsSnapshot = {
  values: {
    'appearance.theme': 'system',
    'spelling.enabled': false,
    'general.autostart': false,
    'privacy.notificationSender': true,
    'privacy.notificationText': true,
  },
  restartPending: false,
  platform: 'linux',
  problems: {},
};

function setup(get: () => Promise<SettingsSnapshot> = () => Promise.resolve(SNAPSHOT)) {
  const settings = {
    get: vi.fn(get),
    set: vi.fn<ChromeApi['settings']['set']>(() =>
      Promise.resolve({ ...SNAPSHOT, values: { ...SNAPSHOT.values, 'appearance.theme': 'dark' } }),
    ),
  };
  const assistant = {
    view: vi.fn(() => new Promise<never>(() => undefined)),
    findServers: vi.fn(() => new Promise<never>(() => undefined)),
  };
  const spelling = { languages: vi.fn(() => new Promise<never>(() => undefined)) };
  render(<Welcome api={fakeChromeApi({ settings, assistant, spelling })} />);
  return { settings };
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Welcome', () => {
  it('offers the first choices, leaving out what this platform lacks', async () => {
    setup();
    await screen.findByRole('heading', { name: 'Welcome to YapYap' });
    expect(screen.getByText(/YapYap is in English for now/)).toBeTruthy();
    expect(
      screen
        .getByRole('link', { name: 'New to YapYap? Read the five-step guide' })
        .getAttribute('href'),
    ).toBe('https://yapyap.guita.org/guide/get-started');
    expect(screen.getByRole('switch', { name: 'Check spelling' })).toBeTruthy();
    expect(screen.getByRole('radiogroup', { name: 'Theme' })).toBeTruthy();
    expect(screen.getByLabelText('Start at login')).toBeTruthy();
    // Close to the tray is not in the snapshot, as on macOS.
    expect(screen.queryByLabelText('Close to the tray')).toBeNull();
    expect(screen.getByText(/your system may ask/)).toBeTruthy();
  });

  it('applies each choice as it is made', async () => {
    const t = setup();
    fireEvent.click(await screen.findByRole('radio', { name: 'Dark' }));
    expect(t.settings.set).toHaveBeenCalledWith('appearance.theme', 'dark');
    expect(await screen.findByRole('radio', { name: 'Dark' })).toHaveProperty('checked', true);
  });

  it('closes when the user is ready', async () => {
    setup();
    const close = vi.spyOn(window, 'close').mockImplementation(() => undefined);
    fireEvent.click(await screen.findByRole('button', { name: 'Start Using YapYap' }));
    expect(close).toHaveBeenCalledOnce();
  });

  it('says so while the settings load, and when they cannot be read, and still closes', async () => {
    setup(() => new Promise<never>(() => undefined));
    expect(screen.getByText('Loading…')).toBeTruthy();
    expect(screen.getByRole('main').getAttribute('aria-busy')).toBe('true');
    cleanup();
    setup(() => Promise.reject(new Error('gone')));
    const failed = await screen.findByText(
      'Your choices could not be loaded. You can make them later in Settings.',
    );
    expect(failed.getAttribute('role')).toBe('alert');
    const close = vi.spyOn(window, 'close').mockImplementation(() => undefined);
    fireEvent.click(screen.getByRole('button', { name: 'Start Using YapYap' }));
    expect(close).toHaveBeenCalledOnce();
  });
});
