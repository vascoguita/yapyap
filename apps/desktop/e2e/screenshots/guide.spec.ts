import type { ElectronApplication, Page } from '@playwright/test';
import { existsSync } from 'node:fs';
import { mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { allowAllChats, claudeAnswer, readyClaude } from '../assistant-helpers.ts';
import { chromePage, clickMenu, showSettingsPage } from '../chrome-helpers.ts';
import { startFakeWhatsApp } from '../fake-whatsapp-server.ts';
import { closeApp, expect, launchApp, seedHints, test } from '../fixtures.ts';
import {
  captureScreen,
  capturePage,
  captureWindow,
  find,
  focusMainWindow,
  keep,
  OUT,
  painted,
  personalPage,
  preparePersonas,
  SCALE,
  seed,
} from './showcase.ts';

/**
 * The user guide's pictures (#783), one for each feature and each page of
 * Settings, taken on the showcase page with invented people, as the
 * website's are. They go to `docs/public/screenshots/guide/`.
 */
const guide = (name: string): string => `guide/${name}`;

/** Whether the guide's picture `name` was written, for the website. */
const saved = (name: string): boolean => existsSync(join(OUT, `${guide(name)}.webp`));

interface Options {
  readonly firstRun?: boolean;
  /** Tips YapYap has not shown yet, which a fresh profile would show. */
  readonly tips?: boolean;
}

/** Starts YapYap on the showcase page with the Personal and Work accounts, then runs `use`. */
async function withShowcase(
  profile: string,
  use: (app: ElectronApplication) => Promise<void>,
  { firstRun = false, tips = false }: Options = {},
): Promise<void> {
  const showcase = await startFakeWhatsApp('showcase.html');
  if (!firstRun) {
    await seed(profile, 'light');
    await preparePersonas(showcase.origin, profile);
  }
  if (tips) {
    await seedHints(profile, ['blurWhenIdle', 'closeToTray']);
  }
  const app = await launchApp(
    showcase.origin,
    profile,
    [`--force-device-scale-factor=${String(SCALE)}`],
    { firstRun },
  );
  try {
    await use(app);
  } finally {
    await closeApp(app);
    await showcase.close();
  }
}

/** Every page of Settings, in the window's order, and the picture of each. */
const SETTINGS_PAGES = [
  ['General', 'settings-general'],
  ['Appearance', 'settings-appearance'],
  ['Notifications & privacy', 'settings-notifications'],
  ['Spelling', 'settings-spelling'],
  ['Downloads', 'settings-downloads'],
  ['Keyboard shortcuts', 'settings-shortcuts'],
  ['AI Assistant', 'settings-assistant'],
  ['Agents', 'settings-agents'],
  ['Network', 'settings-network'],
  ['Custom code', 'settings-custom-code'],
  ['Advanced', 'settings-advanced'],
  ['Backup', 'settings-backup'],
] as const;

/**
 * Makes a YapYap window tall enough to show a whole page of options, as a
 * person would by dragging its edge; the default height cuts most pages short.
 */
async function tall(app: ElectronApplication, path: string): Promise<void> {
  await app.evaluate(({ BrowserWindow }, wanted) => {
    const window = BrowserWindow.getAllWindows().find((each) =>
      (each.webContents.getURL().split('#')[0] ?? '').endsWith(wanted),
    );
    const [width = 0] = window?.getContentSize() ?? [];
    window?.setContentSize(width, 1000);
  }, path);
}

/** Nothing focused and the page at its top, as someone who just opened it sees it. */
async function atRest(page: Page): Promise<void> {
  await page.evaluate(() => {
    (document.activeElement as HTMLElement | null)?.blur();
    document.querySelector('main')?.scrollTo(0, 0);
  });
}

test('Every page of Settings', async ({ profile }) => {
  test.setTimeout(180_000);
  await withShowcase(profile, async (app) => {
    // The AI Assistant page shows Claude ready, as it is once set up.
    const settings = await readyClaude(app, claudeAnswer('Yes!'));
    await tall(app, '/settings.html');
    for (const [title, name] of SETTINGS_PAGES) {
      await showSettingsPage(settings, title);
      await atRest(settings);
      await tidyFolders(settings);
      await captureWindow(app, '/settings.html', guide(name), ['webp']);
      expect(saved(name)).toBe(true);
    }
  });
});

test('A new AI agent token', async ({ profile }) => {
  await withShowcase(profile, async (app) => {
    await clickMenu(app, 'Settings…');
    const settings = await chromePage(app, '/settings.html');
    await tall(app, '/settings.html');
    await showSettingsPage(settings, 'Agents');
    const agents = settings.getByRole('main');
    await agents.getByRole('switch', { name: 'Let AI agents connect' }).check();
    await agents.getByRole('button', { name: 'Create Token…' }).click();
    await agents.getByRole('textbox', { name: /^Name/ }).fill('Claude Code');
    await agents.getByRole('button', { name: 'Read and Draft' }).click();
    await atRest(settings);
    await captureWindow(app, '/settings.html', guide('agent-token'), ['webp']);
    expect(saved('agent-token')).toBe(true);
  });
});

test('The welcome', async ({ profile }) => {
  await withShowcase(
    profile,
    async (app) => {
      const welcome = await chromePage(app, '/welcome.html', 30_000);
      await expect(welcome.getByRole('heading', { name: 'Welcome to YapYap' })).toBeVisible();
      await tall(app, '/welcome.html');
      await atRest(welcome);
      await captureWindow(app, '/welcome.html', guide('welcome'), ['webp']);
    },
    { firstRun: true },
  );
});

test('The Accounts, Downloads and Report a Problem windows', async ({ profile }) => {
  await withShowcase(profile, async (app) => {
    await downloadSome(app, profile);
    for (const [label, path, name] of [
      ['Manage Accounts…', '/accounts.html', 'accounts'],
      ['Downloads…', '/downloads.html', 'downloads'],
      ['Report a Problem…', '/report.html', 'report'],
    ] as const) {
      await clickMenu(app, label);
      const window = await chromePage(app, path);
      await atRest(window);
      await captureWindow(app, path, guide(name), ['webp']);
      await window.close();
    }
  });
});

/**
 * Shows the dictionaries folder where Linux keeps it, rather than the test's
 * throwaway profile, so the picture shows what a reader would see.
 */
async function tidyFolders(settings: Page): Promise<void> {
  await settings.evaluate(() => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      node.textContent = (node.textContent ?? '').replace(
        /\/tmp\/[^\s,]*?\/Dictionaries/,
        '~/.config/YapYap/Dictionaries',
      );
    }
  });
}

/** Three files downloaded from a chat, into the test's profile rather than the real Downloads folder. */
async function downloadSome(app: ElectronApplication, profile: string): Promise<void> {
  const folder = join(profile, 'Downloads');
  await mkdir(folder);
  await app.evaluate(({ app: electronApp }, path) => {
    electronApp.setPath('downloads', path);
  }, folder);
  const page = await personalPage(app);
  for (const name of ['Lisbon trip.pdf', 'Tour tickets.png', 'Climbing gym map.jpg']) {
    await page.evaluate((suggested) => {
      const link = document.createElement('a');
      link.href = `/__download?name=${encodeURIComponent(suggested)}`;
      document.body.append(link);
      link.click();
    }, name);
  }
  await expect(async () => {
    expect(await readdir(folder)).toHaveLength(3);
  }).toPass();
}

/** Where an element of the showcase page is, in the page's own pixels. */
async function box(page: Page, selector: string): Promise<Electron.Rectangle> {
  const found = await page.locator(selector).boundingBox();
  if (found === null) {
    throw new Error(`Nothing at ${selector}.`);
  }
  return {
    x: Math.round(found.x),
    y: Math.round(found.y),
    width: Math.round(found.width),
    height: Math.round(found.height),
  };
}

/** The open chat's lowest `height` pixels: the message box and what YapYap shows above it. */
async function captureComposer(page: Page, app: ElectronApplication, name: string, height: number) {
  const chat = await box(page, '#main');
  const rect = { ...chat, y: chat.y + chat.height - height, height };
  await painted(page);
  await keep(await capturePage(app, page.url(), rect), guide(name), ['webp']);
}

/** The open chat's top `height` pixels, where a summary shows. */
async function captureChatTop(page: Page, app: ElectronApplication, name: string, height: number) {
  const chat = await box(page, '#main');
  await painted(page);
  await keep(await capturePage(app, page.url(), { ...chat, height }), guide(name), ['webp']);
}

const REPLIES = 'Amazing, thanks Inês! 🙌\nSee you at 10!\nI’ll bring snacks';
const DRAFT = 'i know a fado place in alfama, i can book for 8 if everyone is in';
const SOFTENED =
  'I know a lovely fado place in Alfama. I could book a table for 8, if everyone’s in?';
const SUMMARY = [
  '<summary>',
  'Aiko asks everyone to reply by tonight: who is in for Saturday at 9?',
  'Tomás asks if you can bring your rope again.',
  'They meet at the main entrance; day passes are 12 € with a student card.',
  '</summary>',
].join('\n');

/** Claude, as the test plays it: replies first, then a rewrite of the draft, then a summary. */
const ANSWERS = [
  claudeAnswer(REPLIES),
  { when: 'unread messages in this chat', body: claudeAnswer(SUMMARY) },
  { when: DRAFT.slice(0, 24), body: claudeAnswer(SOFTENED) },
  claudeAnswer(REPLIES),
] as const;

/** Clicks a control YapYap draws in WhatsApp's page, as the user would, with the mouse. */
async function click(page: Page, spot: { readonly x: number; readonly y: number }): Promise<void> {
  await page.mouse.click(spot.x, spot.y);
}

/** Suggested replies, the sidebar and the whole window, once the replies show. */
async function captureSuggestions(app: ElectronApplication, page: Page): Promise<void> {
  await find(app, 'See you at 10!');
  await atRest(page);
  await captureComposer(page, app, 'suggestions', 190);
  await captureWindow(app, '/sidebar.html', guide('sidebar'), ['webp']);
  await captureScreen(guide('main'), ['webp']);
}

/** The rewrite button's menu over a draft, then the draft softened. */
async function captureRewrite(app: ElectronApplication, page: Page): Promise<void> {
  await page.getByTestId('composer').click();
  await page.keyboard.type(DRAFT);
  await click(page, await find(app, 'Choose how to rewrite'));
  await find(app, 'Soften');
  await captureComposer(page, app, 'rewrite-menu', 460);
  await click(page, await find(app, 'Soften'));
  await find(app, 'Undo');
  await page.mouse.move(1, 1);
  await captureComposer(page, app, 'rewritten', 190);
}

test('The AI assistant in a chat', async ({ profile }) => {
  test.setTimeout(180_000);
  await withShowcase(profile, async (app) => {
    const settings = await readyClaude(app, ...ANSWERS);
    await allowAllChats(settings);
    const page = await personalPage(app);
    await focusMainWindow(app);
    await captureSuggestions(app, page);
    await captureRewrite(app, page);
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Delete');
    await page.getByRole('row', { name: /Climbing crew/ }).click();
    await find(app, 'Close Summary');
    await captureChatTop(page, app, 'summary', 420);
  });
});

test('The spelling tip', { tag: '@linux' }, async ({ profile }) => {
  await withShowcase(
    profile,
    async (app) => {
      const page = await personalPage(app);
      await focusMainWindow(app);
      await page.getByTestId('composer').click();
      await page.keyboard.type('Helo');
      await find(app, 'Don’t Show Again');
      await captureComposer(page, app, 'tip', 150);
    },
    { tips: true },
  );
});

test('The privacy screen', async ({ profile }) => {
  await withShowcase(profile, async (app) => {
    const page = await personalPage(app);
    await focusMainWindow(app);
    await clickMenu(app, 'Privacy Screen');
    await expect(async () => {
      expect(
        await page.evaluate(() => getComputedStyle(document.documentElement).filter),
      ).toContain('blur(');
    }).toPass();
    await painted(page);
    await captureScreen(guide('privacy-screen'), ['webp']);
  });
});
