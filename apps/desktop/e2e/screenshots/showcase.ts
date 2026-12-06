import type { ElectronApplication, Page } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { ADAPTER_WORLD_ID } from '../../src/adapter/world.ts';
import { chromePage } from '../chrome-helpers.ts';
import { closeApp, expect, launchApp, seedSettings } from '../fixtures.ts';

/**
 * What the README's, website's and app stores' pictures share: two invented
 * accounts on the showcase page, in a window at the screen's corner.
 */
export const SCALE = 2;
export const PERSONAL = '0b6c3f0e-58a4-4a39-9a43-6f0c1c1f6a01';
const WORK = '7d2e9b1c-3f4a-4c5d-8e6f-1a2b3c4d5e6f';

/** The main window's size; wide enough for three suggested replies in a row. */
export const MAIN = { width: 1440, height: 880 };

export async function seed(profile: string, theme: 'light' | 'dark'): Promise<void> {
  // No menu bar, so the main window's pictures show only YapYap and WhatsApp.
  await seedSettings(profile, { appearance: { theme, autoHideMenuBar: true } });
  // The window opens where screenshots want it, as it would where the user left it.
  await writeFile(
    join(profile, 'window-state.json'),
    JSON.stringify({
      bounds: { x: 0, y: 0, ...MAIN },
      maximized: false,
      fullScreen: false,
    }),
  );
  await writeFile(
    join(profile, 'accounts.json'),
    JSON.stringify({
      version: 1,
      active: PERSONAL,
      accounts: [
        { id: PERSONAL, name: 'Personal', color: 'green', enabled: true },
        { id: WORK, name: 'Work', color: 'blue', enabled: true },
      ],
    }),
  );
}

/**
 * Gives the Work account its own persona in its own storage, which outlives
 * a restart, so both accounts load as themselves, photos included, the
 * next time YapYap starts.
 */
export async function preparePersonas(origin: string, profile: string): Promise<void> {
  const app = await launchApp(origin, profile);
  try {
    await expect
      .poll(() =>
        app.evaluate(
          ({ webContents }, work) =>
            webContents
              .getAllWebContents()
              .some(
                (contents) => contents.session.storagePath?.endsWith(`account-${work}`) === true,
              ),
          WORK,
        ),
      )
      .toBe(true);
    await app.evaluate(async ({ webContents }, work) => {
      const page = webContents
        .getAllWebContents()
        .find((contents) => contents.session.storagePath?.endsWith(`account-${work}`) === true);
      await page?.executeJavaScript("localStorage.setItem('showcase-persona', 'work')");
    }, WORK);
  } finally {
    await closeApp(app);
  }
}

/** The Personal account's WhatsApp, which the main window shows, once it has opened. */
export async function personalPage(app: ElectronApplication): Promise<Page> {
  let found: Page | undefined;
  await expect(async () => {
    found = undefined;
    for (const page of app.windows().filter((each) => each.url().startsWith('http'))) {
      const persona = await page.evaluate(() => localStorage.getItem('showcase-persona'));
      found ??= persona === 'work' ? undefined : page;
    }
    expect(found, 'the Personal account’s page').toBeDefined();
  }).toPass({ timeout: 30_000 });
  if (found === undefined) {
    throw new Error('The Personal account has no page.');
  }
  return found;
}

/**
 * Brings the main window forward, as the user's click would: with no window
 * manager, nothing has focus, and the AI Assistant waits for the window to be seen.
 */
export async function focusMainWindow(app: ElectronApplication): Promise<void> {
  await expect(async () => {
    expect(
      await app.evaluate(({ BaseWindow }) => {
        const main = BaseWindow.getAllWindows().find(
          (window) => window.getContentView().children.length > 0,
        );
        main?.focus();
        return main?.isFocused() ?? false;
      }),
    ).toBe(true);
  }).toPass();
}

/** Waits for fonts and two painted frames, so the shot is what a person would see. */
export async function painted(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let frame = 0; frame < 2; frame += 1) {
      await new Promise((done) => requestAnimationFrame(done));
    }
  });
}

/** Where the website's pictures live; the guide's are in its `guide` folder. */
export const OUT = join(
  import.meta.dirname,
  '..',
  '..',
  '..',
  '..',
  'docs',
  'public',
  'screenshots',
);

/** Encodes `png` for the website too, as a much smaller WebP beside it. */
function webp(png: string, name: string): void {
  execFileSync('ffmpeg', [
    ...['-loglevel', 'error', '-y', '-i', png],
    ...['-c:v', 'libwebp', '-quality', '86', join(OUT, `${name}.webp`)],
  ]);
}

/**
 * AppStream metainfo needs PNG, and the website shows the much smaller WebP,
 * so each picture is kept only in the formats something uses.
 */
export type Format = 'png' | 'webp';

/** Saves `png` as `name` in the formats asked for; `name` may name a folder, such as `guide/x`. */
export async function keep(png: Buffer, name: string, formats: readonly Format[]): Promise<void> {
  const file = join(OUT, `${name}.png`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, png);
  if (formats.includes('webp')) {
    webp(file, name);
  }
  if (!formats.includes('png')) {
    await rm(file);
  }
}

/**
 * What a web contents shows, as Electron renders it, optionally only `rect`.
 * Playwright's own screenshots of these pages emulate a viewport of their
 * own, so the picture would not match the window. Of WhatsApp's pages, the
 * Personal account's is taken.
 */
export async function capturePage(
  app: ElectronApplication,
  url: string,
  rect?: Electron.Rectangle,
): Promise<Buffer> {
  const png = await app.evaluate(
    async ({ webContents }, { wanted, rect }) => {
      for (const page of webContents
        .getAllWebContents()
        .filter((each) => each.getURL() === wanted)) {
        const persona: unknown = await page.executeJavaScript(
          "localStorage.getItem('showcase-persona')",
        );
        if (!wanted.startsWith('http') || persona !== 'work') {
          return (await page.capturePage(rect)).toPNG().toString('base64');
        }
      }
      return undefined;
    },
    { wanted: url, rect },
  );
  if (png === undefined) {
    throw new Error(`No page at ${url}.`);
  }
  return Buffer.from(png, 'base64');
}

/** A YapYap window, such as Settings, as it renders, once its fonts and two frames are painted. */
export async function captureWindow(
  app: ElectronApplication,
  path: string,
  name: string,
  formats: readonly Format[],
): Promise<void> {
  const page = await chromePage(app, path);
  await painted(page);
  await keep(await capturePage(app, page.url()), name, formats);
}

/**
 * The main window as the screen shows it: the account sidebar and WhatsApp
 * are separate views, and the AI Assistant draws inside WhatsApp's page, so
 * only the screen has them together. The window sits at the screen's corner.
 */
export async function captureScreen(name: string, formats: readonly Format[]): Promise<void> {
  const png = join(OUT, `${name}.png`);
  await mkdir(dirname(png), { recursive: true });
  execFileSync('ffmpeg', [
    ...['-loglevel', 'error', '-y', '-f', 'x11grab', '-draw_mouse', '0'],
    ...['-video_size', `${String(MAIN.width * SCALE)}x${String(MAIN.height * SCALE)}`],
    ...['-i', `${String(process.env['DISPLAY'])}+0,0`, '-frames:v', '1', png],
  ]);
  if (formats.includes('webp')) {
    webp(png, name);
  }
  if (!formats.includes('png')) {
    await rm(png);
  }
}

export interface Spot {
  readonly name: string;
  readonly x: number;
  readonly y: number;
}

/** Runs in the adapter's isolated world: where the bar's and the rewrite button's controls are. */
function readControls(): Spot[] {
  interface Kept {
    readonly host: HTMLElement;
    readonly parts: Readonly<Record<string, HTMLElement>>;
  }
  const views = globalThis as { yapyapAssistantBarView?: Kept; yapyapComposerToolView?: Kept };
  const roots = [views.yapyapAssistantBarView, views.yapyapComposerToolView]
    .filter((kept) => kept?.host.isConnected === true)
    .map((kept) => (kept?.parts['bar'] ?? kept?.parts['tool'])?.getRootNode() as ParentNode);
  return roots.flatMap((root) =>
    [...root.querySelectorAll('button')]
      .filter((button) => button.getClientRects().length > 0)
      .map((button) => {
        const box = button.getBoundingClientRect();
        const name =
          button.getAttribute('aria-label') ??
          button.querySelector('.name')?.textContent ??
          button.textContent;
        return { name: name.trim(), x: box.x + box.width / 2, y: box.y + box.height / 2 };
      }),
  );
}

/** Where a control named `name` is, once it shows, in the Personal account's page. */
export async function find(app: ElectronApplication, name: string): Promise<Spot> {
  const deadline = Date.now() + 15_000;
  while (Date.now() < deadline) {
    const spots = (await app.evaluate(
      async ({ webContents }, { id, code, world }) =>
        webContents
          .getAllWebContents()
          .find((page) => page.session.storagePath?.endsWith(`account-${id}`) === true)
          ?.executeJavaScriptInIsolatedWorld(world, [{ code }]) as Promise<unknown> | undefined,
      { id: PERSONAL, code: `(${readControls.toString()})()`, world: ADAPTER_WORLD_ID },
    )) as Spot[] | undefined;
    const spot = spots?.find((each) => each.name === name);
    if (spot !== undefined) {
      return spot;
    }
    await new Promise((done) => setTimeout(done, 100));
  }
  throw new Error(`No ${name} showed.`);
}
