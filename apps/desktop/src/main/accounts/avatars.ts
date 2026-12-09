import { runInAdapterWorld, type AdapterPage } from '../../adapter/world.ts';
import { OWN_AVATAR } from '../../adapter/own-avatar.ts';
import { isSameOrigin } from '../navigation/link-policy.ts';

/** An account's WhatsApp page, as reading its profile photo needs it. */
export interface AvatarPage extends AdapterPage {
  /** The account's own session, so the photo comes with its login, not the default one. */
  readonly session: { fetch(url: string): Promise<Response> };
  isDestroyed(): boolean;
}

export interface AvatarDependencies<Timer = unknown> {
  /** WhatsApp's origin, from which a photo may also come (the fake page in tests). */
  readonly home: string;
  /** The image as a small square data URL, or undefined when it is not one. */
  readonly toDataUrl: (bytes: Uint8Array) => string | undefined;
  readonly now: () => number;
  /** A photo appeared, changed or went away, so the sidebar shows it. */
  readonly onChange: () => void;
  readonly schedule: (callback: () => void, ms: number) => Timer;
  readonly cancel: (timer: Timer) => void;
}

/** Each account's profile photo, which the sidebar shows instead of its initial (#87). */
export interface AccountAvatars {
  /** Reads the account's photo again, if it is due; never throws. */
  readonly refresh: (id: string, page: AvatarPage) => Promise<void>;
  readonly avatarOf: (id: string) => string | undefined;
  readonly forget: (id: string) => void;
  /**
   * A picture the page names, such as a chat's in a notification, fetched
   * under the same rules as the account's own photo; never throws.
   */
  readonly picture: (page: Pick<AvatarPage, 'session'>, url: string) => Promise<string | undefined>;
}

/**
 * Until a photo is found, WhatsApp may still be loading, so the wait before
 * reading again doubles from a second to a minute. The first read comes with
 * the page's first title, which is often before its body is there, and a
 * photo that loads a moment later should not take a minute to show.
 */
const FIRST_RETRY_MS = 1000;
const RETRY_MS = 60_000;
/** Once found, a photo rarely changes. */
const REFRESH_MS = 1_800_000;
/**
 * Reads in a row without a photo before YapYap waits for the page title to
 * change again, which may take hours: about nine minutes of reads.
 */
const RETRIES = 15;
/** WhatsApp's profile photos are a few tens of kilobytes; nothing bigger is read. */
const MAX_BYTES = 2 * 1024 * 1024;

/**
 * Whether the page's photo may be fetched: over HTTPS from WhatsApp's media
 * hosts, or from the page's own origin. Anything else the page names stays
 * unfetched, so a changed page cannot make YapYap request other addresses.
 */
export function isAvatarUrl(url: string, home: string): boolean {
  if (!URL.canParse(url)) {
    return false;
  }
  const { protocol, hostname } = new URL(url);
  const media = protocol === 'https:' && hostname.endsWith('.whatsapp.net');
  return media || isSameOrigin(url, home);
}

type ImageDependencies = Pick<AvatarDependencies, 'home' | 'toDataUrl'>;

async function fetchImage(
  page: Pick<AvatarPage, 'session'>,
  src: unknown,
  deps: ImageDependencies,
): Promise<string | undefined> {
  if (typeof src !== 'string' || !isAvatarUrl(src, deps.home)) {
    return undefined;
  }
  const response = await page.session.fetch(src);
  const bytes = response.ok ? await readUpTo(response, MAX_BYTES) : undefined;
  return bytes === undefined ? undefined : deps.toDataUrl(bytes);
}

/**
 * The response's bytes, or undefined once they pass `limit`: reading stops
 * there, so a huge or endless answer never fills memory (#823).
 */
async function readUpTo(response: Response, limit: number): Promise<Uint8Array | undefined> {
  // Response.body is typed loosely; its chunks are bytes.
  const reader: ReadableStreamDefaultReader<Uint8Array> | undefined = response.body?.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (let read = await reader?.read(); read?.done === false; read = await reader?.read()) {
    size += read.value.byteLength;
    if (size > limit) {
      await reader?.cancel();
      return undefined;
    }
    chunks.push(read.value);
  }
  return Buffer.concat(chunks);
}

async function readAvatar(page: AvatarPage, deps: ImageDependencies): Promise<string | undefined> {
  return fetchImage(page, await runInAdapterWorld(page, OWN_AVATAR), deps);
}

/** Reads again after each miss, sooner at first, up to {@link RETRIES} misses in a row. */
function retries<Timer>(deps: Pick<AvatarDependencies<Timer>, 'schedule' | 'cancel'>) {
  const misses = new Map<string, number>();
  const timers = new Map<string, Timer>();
  const stop = (id: string): void => {
    const timer = timers.get(id);
    if (timer !== undefined) {
      deps.cancel(timer);
      timers.delete(id);
    }
  };
  return {
    stop: (id: string): void => {
      stop(id);
      misses.delete(id);
    },
    /**
     * After a read: found resets the count, a miss schedules `again` unless it
     * is time to wait. Returns how long until the account's next read is due.
     */
    after: (id: string, found: boolean, page: AvatarPage, again: () => void): number => {
      const missed = found ? 0 : (misses.get(id) ?? 0) + 1;
      misses.set(id, missed);
      stop(id);
      if (found) {
        return REFRESH_MS;
      }
      const wait = Math.min(RETRY_MS, FIRST_RETRY_MS * 2 ** (missed - 1));
      if (missed < RETRIES && !page.isDestroyed()) {
        timers.set(id, deps.schedule(again, wait));
      }
      return wait;
    },
  };
}

export function accountAvatars<Timer>(deps: AvatarDependencies<Timer>): AccountAvatars {
  const avatars = new Map<string, string>();
  const due = new Map<string, number>();
  const retry = retries(deps);
  const store = (id: string, avatar: string | undefined): void => {
    if (avatar === avatars.get(id)) {
      return;
    }
    if (avatar === undefined) {
      avatars.delete(id);
    } else {
      avatars.set(id, avatar);
    }
    deps.onChange();
  };
  const refresh = async (id: string, page: AvatarPage): Promise<void> => {
    if (deps.now() < (due.get(id) ?? 0)) {
      return;
    }
    const avatar = await readAvatar(page, deps).catch(() => undefined);
    const wait = retry.after(id, avatar !== undefined, page, () => void refresh(id, page));
    due.set(id, deps.now() + wait);
    store(id, avatar);
  };
  return {
    refresh,
    avatarOf: (id) => avatars.get(id),
    forget: (id) => {
      retry.stop(id);
      avatars.delete(id);
      due.delete(id);
    },
    picture: (page, url) => fetchImage(page, url, deps).catch(() => undefined),
  };
}

/** An image as Electron's `nativeImage` holds it. */
interface ShrinkableImage {
  isEmpty(): boolean;
  resize(options: { width: number; height: number; quality: 'good' }): { toDataURL(): string };
}

/**
 * The photo as a 64-pixel PNG data URL: enough for the sidebar's avatar at
 * any scale, and nothing else of the downloaded image survives. Undefined
 * when the bytes were no image.
 */
export function shrinkAvatar(image: ShrinkableImage): string | undefined {
  return image.isEmpty()
    ? undefined
    : image.resize({ width: 64, height: 64, quality: 'good' }).toDataURL();
}
