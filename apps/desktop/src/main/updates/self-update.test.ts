import { describe, expect, it, vi } from 'vitest';
import { fakeEmitter } from '../../../test/emitter.ts';
import { NOTICE_INTERVAL_MS } from './update-notice.ts';
import { startSelfUpdates } from './self-update.ts';

function fakeUpdater(check: () => Promise<unknown> = () => Promise.resolve()) {
  const { on, fire } = fakeEmitter();
  return {
    autoDownload: false,
    autoInstallOnAppQuit: true,
    allowPrerelease: true,
    allowDowngrade: true,
    checkForUpdates: vi.fn(check),
    on,
    quitAndInstall: vi.fn(),
    emit: fire,
  };
}

function deps(policy: 'self-update' | 'notify' | 'system' | 'manual', agree = true) {
  return {
    policy,
    betas: vi.fn(() => false),
    askToInstall: vi.fn(() => Promise.resolve(agree)),
    signed: vi.fn(() => Promise.resolve(true)),
    every: vi.fn(),
    warn: vi.fn(),
  };
}

const flush = () => new Promise((resolve) => setTimeout(resolve));

describe('startSelfUpdates', () => {
  it.each(['notify', 'system', 'manual'] as const)('does nothing under the %s policy', (policy) => {
    const updater = fakeUpdater();
    const d = deps(policy);
    const create = vi.fn(() => Promise.resolve(updater));
    startSelfUpdates(create, d);
    expect(create).not.toHaveBeenCalled();
    expect(updater.checkForUpdates).not.toHaveBeenCalled();
    expect(updater.on).not.toHaveBeenCalled();
    expect(updater.autoInstallOnAppQuit).toBe(true);
  });

  it('downloads only stable upgrades and never installs on its own', async () => {
    const updater = fakeUpdater();
    const d = deps('self-update');
    startSelfUpdates(() => Promise.resolve(updater), d);
    await flush();
    expect(updater).toEqual(
      expect.objectContaining({
        autoDownload: true,
        autoInstallOnAppQuit: false,
        allowPrerelease: false,
        allowDowngrade: false,
      }),
    );
    expect(updater.checkForUpdates).toHaveBeenCalledOnce();
    expect(d.every).toHaveBeenCalledExactlyOnceWith(expect.any(Function), NOTICE_INTERVAL_MS);
    (d.every.mock.calls[0]?.[0] as () => void)();
    expect(updater.checkForUpdates).toHaveBeenCalledTimes(2);
  });

  it('offers betas only while the user asks for them, checked before each download', async () => {
    const updater = fakeUpdater();
    const d = deps('self-update');
    d.betas.mockReturnValue(true);
    startSelfUpdates(() => Promise.resolve(updater), d);
    await flush();
    expect(updater.allowPrerelease).toBe(true);
    d.betas.mockReturnValue(false);
    (d.every.mock.calls[0]?.[0] as () => void)();
    expect(updater.allowPrerelease).toBe(false);
    expect(updater.allowDowngrade).toBe(false);
  });

  it('installs a downloaded update only after the user agrees to restart', async () => {
    const updater = fakeUpdater();
    const d = deps('self-update');
    startSelfUpdates(() => Promise.resolve(updater), d);
    await flush();
    updater.emit('update-downloaded', {
      version: '0.2.0',
      downloadedFile: '/cache/YapYap-0.2.0-win-setup.exe',
    });
    await flush();
    expect(d.signed).toHaveBeenCalledExactlyOnceWith('0.2.0', '/cache/YapYap-0.2.0-win-setup.exe');
    expect(d.askToInstall).toHaveBeenCalledExactlyOnceWith('0.2.0');
    expect(updater.quitAndInstall).toHaveBeenCalledOnce();
  });

  it('never offers an update its release did not sign (#822)', async () => {
    const updater = fakeUpdater();
    const d = deps('self-update');
    d.signed.mockResolvedValueOnce(false);
    startSelfUpdates(() => Promise.resolve(updater), d);
    await flush();
    updater.emit('update-downloaded', { version: '0.2.0', downloadedFile: '/cache/x' });
    await flush();
    expect(d.askToInstall).not.toHaveBeenCalled();
    expect(updater.quitAndInstall).not.toHaveBeenCalled();
    expect(d.warn).toHaveBeenCalledExactlyOnceWith(
      'A downloaded YapYap update does not match its signed checksums; it was not installed.',
    );
  });

  it('keeps running the current version when the user says later', async () => {
    const updater = fakeUpdater();
    const d = deps('self-update', false);
    startSelfUpdates(() => Promise.resolve(updater), d);
    await flush();
    updater.emit('update-downloaded', {
      version: '0.2.0',
      downloadedFile: '/cache/YapYap-0.2.0-win-setup.exe',
    });
    await flush();
    expect(updater.quitAndInstall).not.toHaveBeenCalled();
  });

  it('logs failed checks, updater errors and a prompt that could not open', async () => {
    const updater = fakeUpdater(() => Promise.reject(new Error('offline')));
    const d = deps('self-update');
    d.askToInstall.mockRejectedValueOnce(new Error('no display'));
    startSelfUpdates(() => Promise.resolve(updater), d);
    await flush();
    updater.emit('error', new Error('bad signature'));
    updater.emit('update-downloaded', {
      version: '0.2.0',
      downloadedFile: '/cache/YapYap-0.2.0-win-setup.exe',
    });
    await flush();
    expect(d.warn.mock.calls).toEqual([
      ['Could not check for or download a YapYap update.'],
      ['Could not check for or download a YapYap update.'],
      ['Could not ask about installing a YapYap update.'],
    ]);
    expect(updater.quitAndInstall).not.toHaveBeenCalled();
  });

  it('logs an updater that could not load, and checks nothing', async () => {
    const d = deps('self-update');
    startSelfUpdates(() => Promise.reject(new Error('missing module')), d);
    await flush();
    expect(d.warn).toHaveBeenCalledExactlyOnceWith('Could not load the YapYap updater.');
    expect(d.every).not.toHaveBeenCalled();
  });
});
