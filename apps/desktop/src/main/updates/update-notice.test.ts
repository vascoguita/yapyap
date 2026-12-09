import { describe, expect, it, vi } from 'vitest';
import {
  isNewer,
  LATEST_RELEASE_API,
  NOTICE_INTERVAL_MS,
  newestRelease,
  parseLatestRelease,
  RECENT_RELEASES_API,
  releaseFetcher,
  showHeldNotice,
  type NoticeNotification,
  watchForReleases,
} from './update-notice.ts';

describe('isNewer', () => {
  it.each([
    ['0.2.0', '0.1.0'],
    ['1.0.0', '0.9.9'],
    ['0.1.1', '0.1.0'],
    ['0.10.0', '0.9.0'],
    ['0.1.0', '0.1.0-beta.2'],
    ['v0.2.0', '0.1.0'],
    ['99999.0.0', '0.99999.99999'],
    ['0.2.1-beta.2', '0.2.1-beta.1'],
    ['0.2.1-beta.10', '0.2.1-beta.9'],
    ['0.2.1-rc.1', '0.2.1-beta.2'],
    ['0.2.1-beta.1', '0.2.0'],
  ])('%s is newer than %s', (candidate, current) => {
    expect(isNewer(candidate, current)).toBe(true);
  });

  it.each([
    ['0.1.0', '0.1.0'],
    ['0.1.0', '0.2.0'],
    ['0.1.0-beta.2', '0.1.0'],
    ['0.9.0', '0.10.0'],
    ['1.0', '0.1.0'],
    ['0.2.0', 'development'],
    ['123456.0.0', '0.1.0'],
    ['0.2.1-beta.1', '0.2.1-beta.2'],
    ['0.2.1-beta.2', '0.2.1-beta.2'],
    ['0.2.1-beta..2', '0.2.1-beta.1'],
    ['0.2.0', '0.2.1-beta.1'],
  ])('%s is not newer than %s', (candidate, current) => {
    expect(isNewer(candidate, current)).toBe(false);
  });
});

describe('parseLatestRelease', () => {
  it('takes the version and builds the release page itself', () => {
    expect(
      parseLatestRelease({
        tag_name: 'v0.2.0',
        draft: false,
        prerelease: false,
        html_url: 'https://evil.example/download',
      }),
    ).toEqual({
      version: '0.2.0',
      url: 'https://github.com/vascoguita/yapyap/releases/tag/v0.2.0',
    });
  });

  it.each([
    null,
    'v0.2.0',
    { tag_name: 1, draft: false, prerelease: false },
    { tag_name: 'v0.2.0', draft: true, prerelease: false },
    { tag_name: 'v0.2.0', draft: false, prerelease: true },
    { tag_name: 'v0.2.0', prerelease: false },
    { tag_name: 'v0.2.0-beta.1', draft: false, prerelease: false },
    { tag_name: 'latest', draft: false, prerelease: false },
  ])('ignores %j', (value) => {
    expect(parseLatestRelease(value)).toBeUndefined();
  });
});

describe('newestRelease', () => {
  const entry = (tag: string, prerelease: boolean, draft = false) => ({
    tag_name: tag,
    prerelease,
    draft,
  });

  it.each([
    ['oldest first', ['v0.1.0', 'v0.2.0-beta.1', 'v0.1.1', 'v0.2.0-beta.2']],
    ['newest first', ['v0.2.0-beta.2', 'v0.2.0-beta.1', 'v0.1.1', 'v0.1.0']],
  ])('picks the newest release, betas included, listed %s', (_order, tags) => {
    expect(newestRelease(tags.map((tag) => entry(tag, tag.includes('-'))))?.version).toBe(
      '0.2.0-beta.2',
    );
  });

  it('prefers a release over its own betas', () => {
    expect(newestRelease([entry('v0.2.0-beta.3', true), entry('v0.2.0', false)])?.version).toBe(
      '0.2.0',
    );
  });

  it('skips drafts and tags that lie about being a beta', () => {
    expect(
      newestRelease([
        entry('v0.9.0', false, true),
        entry('v0.8.0-beta.1', false),
        entry('v0.7.0', true),
        entry('v0.1.0', false),
      ])?.version,
    ).toBe('0.1.0');
  });

  it('finds nothing in anything but a list', () => {
    expect(newestRelease({ message: 'Not Found' })).toBeUndefined();
    expect(newestRelease([])).toBeUndefined();
  });
});

describe('releaseFetcher', () => {
  it('asks GitHub for JSON and returns it', async () => {
    const fetch = vi.fn(() => Promise.resolve(Response.json({ tag_name: 'v1.0.0' })));
    await expect(releaseFetcher(fetch)(LATEST_RELEASE_API)).resolves.toEqual({
      tag_name: 'v1.0.0',
    });
    expect(fetch).toHaveBeenCalledWith(LATEST_RELEASE_API, {
      headers: { accept: 'application/vnd.github+json' },
    });
  });

  it('fails on any other status', async () => {
    const fetch = () => Promise.resolve(new Response('rate limited', { status: 403 }));
    await expect(releaseFetcher(fetch)(LATEST_RELEASE_API)).rejects.toThrow('GitHub answered 403.');
  });
});

describe('watchForReleases', () => {
  function setup(
    policy: 'notify' | 'self-update' | 'system' | 'manual',
    answers: unknown[],
    betas = false,
    currentVersion = '0.1.0',
  ) {
    let tick: (() => void) | undefined;
    const deps = {
      policy,
      betas: () => betas,
      currentVersion,
      fetchJson: vi.fn(() => {
        const answer = answers.shift();
        return answer instanceof Error ? Promise.reject(answer) : Promise.resolve(answer);
      }),
      every: vi.fn((callback: () => void) => {
        tick = callback;
      }),
      showNotice: vi.fn(),
      warn: vi.fn(),
    };
    watchForReleases(deps);
    return { deps, tick: () => tick?.() };
  }

  const release = (tag: string) => ({ tag_name: tag, draft: false, prerelease: false });
  const flush = () => new Promise((resolve) => setTimeout(resolve));

  it.each(['self-update', 'system', 'manual'] as const)(
    'makes no request at all under the %s policy',
    (policy) => {
      const t = setup(policy, []);
      expect(t.deps.fetchJson).not.toHaveBeenCalled();
      expect(t.deps.every).not.toHaveBeenCalled();
    },
  );

  it('checks now and daily, and tells the user about a new release once', async () => {
    const t = setup('notify', [release('v0.2.0'), release('v0.2.0'), release('v0.3.0')]);
    await flush();
    expect(t.deps.fetchJson).toHaveBeenCalledWith(LATEST_RELEASE_API);
    expect(t.deps.every).toHaveBeenCalledWith(expect.any(Function), NOTICE_INTERVAL_MS);
    expect(t.deps.showNotice).toHaveBeenCalledExactlyOnceWith(
      'YapYap 0.2.0 is available. Click to open its download page.',
      'https://github.com/vascoguita/yapyap/releases/tag/v0.2.0',
    );
    t.tick();
    await flush();
    expect(t.deps.showNotice).toHaveBeenCalledOnce();
    t.tick();
    await flush();
    expect(t.deps.showNotice).toHaveBeenLastCalledWith(
      expect.stringContaining('0.3.0'),
      'https://github.com/vascoguita/yapyap/releases/tag/v0.3.0',
    );
  });

  it('stays quiet when the latest release is not newer or not readable', async () => {
    const t = setup('notify', [release('v0.1.0'), { message: 'Not Found' }]);
    await flush();
    t.tick();
    await flush();
    expect(t.deps.showNotice).not.toHaveBeenCalled();
    expect(t.deps.warn).not.toHaveBeenCalled();
  });

  it('tells a beta tester about the newest beta from the list of recent releases', async () => {
    const t = setup(
      'notify',
      [[release('v0.1.1'), { tag_name: 'v0.2.0-beta.1', draft: false, prerelease: true }]],
      true,
    );
    await flush();
    expect(t.deps.fetchJson).toHaveBeenCalledWith(RECENT_RELEASES_API);
    expect(t.deps.showNotice).toHaveBeenCalledWith(
      expect.stringContaining('0.2.0-beta.1'),
      'https://github.com/vascoguita/yapyap/releases/tag/v0.2.0-beta.1',
    );
  });

  it('tells a tester on a beta about the next beta of the same release', async () => {
    const beta = (tag: string) => ({ tag_name: tag, draft: false, prerelease: true });
    const t = setup(
      'notify',
      [[beta('v0.2.1-beta.1'), beta('v0.2.1-beta.2')]],
      true,
      '0.2.1-beta.1',
    );
    await flush();
    expect(t.deps.showNotice).toHaveBeenCalledExactlyOnceWith(
      expect.stringContaining('0.2.1-beta.2'),
      'https://github.com/vascoguita/yapyap/releases/tag/v0.2.1-beta.2',
    );
  });

  it('logs a failed check and keeps checking', async () => {
    const t = setup('notify', [new Error('offline'), release('v0.2.0')]);
    await flush();
    expect(t.deps.warn).toHaveBeenCalledExactlyOnceWith(
      'Could not check for a new YapYap version.',
    );
    t.tick();
    await flush();
    expect(t.deps.showNotice).toHaveBeenCalledOnce();
  });
});

describe('showHeldNotice', () => {
  function notice() {
    const listeners = new Map<string, () => void>();
    return {
      on: vi.fn((event: 'click' | 'close', listener: () => void) => {
        listeners.set(event, listener);
      }),
      show: vi.fn(),
      fire: (event: string) => listeners.get(event)?.(),
    };
  }

  it('holds the notice until it is clicked, then opens the release (#826)', () => {
    const held = new Set<NoticeNotification>();
    const open = vi.fn();
    const shown = notice();
    showHeldNotice(shown, 'https://example.org/r', open, held);
    expect(shown.show).toHaveBeenCalledOnce();
    expect(held.has(shown)).toBe(true);
    shown.fire('click');
    expect(open).toHaveBeenCalledExactlyOnceWith('https://example.org/r');
    expect(held.size).toBe(0);
  });

  it('lets go of a notice closed unclicked', () => {
    const held = new Set<NoticeNotification>();
    const shown = notice();
    showHeldNotice(shown, 'https://example.org/r', vi.fn(), held);
    shown.fire('close');
    expect(held.size).toBe(0);
  });
});
