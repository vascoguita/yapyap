/** @vitest-environment happy-dom */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fakeChromeApi } from '../../../test/chrome-api.ts';
import type { DownloadEntry } from '../../shared/api/chrome-api.ts';
import { Downloads, IDLE_REFRESH_MS, REFRESH_MS, sizeOf } from './Downloads.tsx';

const entry = (overrides: Partial<DownloadEntry>): DownloadEntry => ({
  id: 1,
  name: 'photo.jpg',
  state: 'completed',
  received: 2048,
  total: 2048,
  canResume: false,
  ...overrides,
});

function api(entries: readonly DownloadEntry[]) {
  return fakeChromeApi({
    downloads: {
      list: vi.fn(() => Promise.resolve(entries)),
      act: vi.fn(() => Promise.resolve()),
      clear: vi.fn(() => Promise.resolve()),
    },
  });
}

const button = (name: string) => screen.getByRole('button', { name });

describe('sizeOf', () => {
  it('writes sizes as people read them', () => {
    expect(sizeOf(512)).toBe('512 B');
    expect(sizeOf(3.25 * 1024 * 1024)).toBe('3.3 MB');
    expect(sizeOf(5 * 1024 ** 4)).toBe('5,120 GB');
  });
});

describe('Downloads', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('shows each download with what it can do, and acts on it', async () => {
    const yapyap = api([
      entry({ id: 4, name: 'video.mp4', state: 'progressing', received: 1024, total: 4096 }),
      entry({ id: 3, name: 'song.mp3', state: 'paused', received: 1024, canResume: true }),
      entry({ id: 2, name: 'late.zip', state: 'interrupted', canResume: true }),
      entry({ id: 1, name: 'photo.jpg' }),
      entry({ id: 5, name: 'gone.pdf', state: 'cancelled' }),
      entry({ id: 6, name: 'stream.bin', state: 'progressing', received: 300, total: 0 }),
    ]);
    render(<Downloads api={yapyap} />);
    expect(await screen.findByText('1 KB of 4 KB')).toBeTruthy();
    expect(screen.getByRole('progressbar', { name: 'video.mp4' })).toBeTruthy();
    expect(screen.getByText('Paused at 1 KB')).toBeTruthy();
    expect(screen.getByText('Failed')).toBeTruthy();
    expect(screen.getByText('Done')).toBeTruthy();
    expect(screen.getByText('Canceled')).toBeTruthy();
    expect(screen.getByText('300 B')).toBeTruthy();
    expect(screen.getAllByRole('button').map((each) => each.textContent)).toEqual([
      'Pause',
      'Cancel',
      'Resume',
      'Cancel',
      'Resume',
      'Show in Folder',
      'Pause',
      'Cancel',
      'Clear Finished',
    ]);
    // Each row's buttons say which file they act on.
    expect(
      screen
        .getAllByRole('button', { name: /^Cancel / })
        .map((each) => each.getAttribute('aria-label')),
    ).toEqual(['Cancel video.mp4', 'Cancel song.mp3', 'Cancel stream.bin']);
    fireEvent.click(button('Show in Folder photo.jpg'));
    expect(yapyap.downloads.act).toHaveBeenCalledExactlyOnceWith(1, 'show');
    fireEvent.click(button('Clear Finished'));
    expect(yapyap.downloads.clear).toHaveBeenCalledOnce();
  });

  it('says when nothing was downloaded, and keeps up with new downloads', async () => {
    vi.useFakeTimers();
    const yapyap = api([]);
    render(<Downloads api={yapyap} />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(screen.getByText('Nothing downloaded yet in this session.')).toBeTruthy();
    // With nothing in progress, it looks for new downloads only now and then.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(IDLE_REFRESH_MS / 2);
    });
    expect(yapyap.downloads.list).toHaveBeenCalledOnce();
    yapyap.downloads.list.mockResolvedValue([entry({ name: 'new.pdf', state: 'progressing' })]);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(IDLE_REFRESH_MS / 2);
    });
    expect(screen.getByText('new.pdf')).toBeTruthy();
    // Once one moves, it keeps up with it.
    const moving = yapyap.downloads.list.mock.calls.length;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(REFRESH_MS);
    });
    expect(yapyap.downloads.list.mock.calls).toHaveLength(moving + 1);
    yapyap.downloads.list.mockResolvedValue([entry({ name: 'new.pdf', state: 'interrupted' })]);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(REFRESH_MS);
    });
    expect(screen.queryByRole('button', { name: 'Resume' })).toBeNull();
    const ended = yapyap.downloads.list.mock.calls.length;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(IDLE_REFRESH_MS / 2);
    });
    expect(yapyap.downloads.list.mock.calls).toHaveLength(ended);
    cleanup();
    await vi.advanceTimersByTimeAsync(IDLE_REFRESH_MS * 2);
    expect(yapyap.downloads.list.mock.calls).toHaveLength(ended);
  });

  it('says so while loading, when the list cannot be read, and when an action fails', async () => {
    vi.useFakeTimers();
    const yapyap = api([entry({ id: 1, name: 'photo.jpg' })]);
    const list = yapyap.downloads.list;
    let answer = (): void => undefined;
    list.mockReturnValueOnce(
      new Promise((resolve) => {
        answer = () => {
          resolve([entry({ id: 1, name: 'photo.jpg' })]);
        };
      }),
    );
    render(<Downloads api={yapyap} />);
    expect(screen.getByText('Loading…')).toBeTruthy();
    answer();
    yapyap.downloads.act.mockRejectedValueOnce(new Error('gone'));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    fireEvent.click(button('Show in Folder photo.jpg'));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(screen.getByText('That did not work. Try again.')).toBeTruthy();
    // Polling a list that fails says so each time, rather than throwing.
    list.mockRejectedValue(new Error('gone'));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(IDLE_REFRESH_MS);
    });
    expect(
      screen.getByText('The downloads could not be read. Close this window and try again.'),
    ).toBeTruthy();
  });
});
