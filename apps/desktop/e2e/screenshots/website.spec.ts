import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { allowAllChats, CLAUDE_ANSWER, claudeAnswer, readyClaude } from '../assistant-helpers.ts';
import { startFakeWhatsApp } from '../fake-whatsapp-server.ts';
import { closeApp, expect, launchApp, test } from '../fixtures.ts';
import {
  captureScreen,
  captureWindow,
  focusMainWindow,
  OUT,
  painted,
  personalPage,
  preparePersonas,
  SCALE,
  seed,
} from './showcase.ts';
import { chromePage, clickMenu } from '../chrome-helpers.ts';

/**
 * Screenshots for the README, the website (#384) and the app stores, taken
 * on the showcase page with invented people, never on a real account.
 */
test('Settings window', async ({ profile }) => {
  const showcase = await startFakeWhatsApp('showcase.html');
  await seed(profile, 'light');
  const app = await launchApp(showcase.origin, profile, [
    `--force-device-scale-factor=${String(SCALE)}`,
  ]);
  try {
    await clickMenu(app, 'Settings…');
    // The assistant has a picture of its own; this one shows the page Settings opens at.
    const settings = await chromePage(app, '/settings.html');
    await expect(settings.getByRole('heading', { level: 1, name: 'General' })).toBeVisible();
    await captureWindow(app, '/settings.html', 'settings', ['png']);
  } finally {
    await closeApp(app);
    await showcase.close();
  }
});

test('Accounts window, for the get-started guide (#385)', async ({ profile }) => {
  const showcase = await startFakeWhatsApp('showcase.html');
  await seed(profile, 'light');
  await preparePersonas(showcase.origin, profile);
  const app = await launchApp(showcase.origin, profile, [
    `--force-device-scale-factor=${String(SCALE)}`,
  ]);
  try {
    await clickMenu(app, 'Manage Accounts…');
    await captureWindow(app, '/accounts.html', 'accounts', ['webp']);
    expect(existsSync(join(OUT, 'accounts.webp'))).toBe(true);
  } finally {
    await closeApp(app);
    await showcase.close();
  }
});

test('AI Assistant settings', async ({ profile }) => {
  const showcase = await startFakeWhatsApp('showcase.html');
  await seed(profile, 'light');
  await preparePersonas(showcase.origin, profile);
  const app = await launchApp(showcase.origin, profile, [
    `--force-device-scale-factor=${String(SCALE)}`,
  ]);
  try {
    const settings = await readyClaude(app, CLAUDE_ANSWER);
    await expect(settings.getByText('Ready. Using Claude (Anthropic).')).toBeVisible();
    // Saving the key scrolled to it and kept focus on its button; the shot starts at the top.
    await settings.evaluate(() => {
      (document.activeElement as HTMLElement | null)?.blur();
      document.querySelector('main')?.scrollTo(0, 0);
    });
    await captureWindow(app, '/settings.html', 'assistant', ['png', 'webp']);
  } finally {
    await closeApp(app);
    await showcase.close();
  }
});

/** Three replies to the open chat's last message, from Inês. */
const REPLIES = claudeAnswer('Amazing, thanks Inês! 🙌\nSee you at 10!\nI’ll bring snacks');

test('Main window, with the AI Assistant', async ({ profile }) => {
  const showcase = await startFakeWhatsApp('showcase.html');
  await seed(profile, 'light');
  await preparePersonas(showcase.origin, profile);
  const app = await launchApp(showcase.origin, profile, [
    `--force-device-scale-factor=${String(SCALE)}`,
  ]);
  try {
    const settings = await readyClaude(app, REPLIES, REPLIES, REPLIES);
    await allowAllChats(settings);
    const page = await personalPage(app);
    await focusMainWindow(app);
    // Suggestions come by themselves when the chat opens. They draw in a
    // closed shadow root, so the run waits for them.
    await page.waitForTimeout(3000);
    // Nothing focused, so no focus ring draws on the page.
    await page.evaluate(() => {
      (document.activeElement as HTMLElement | null)?.blur();
    });
    await painted(page);
    await captureScreen('main', ['png', 'webp']);
  } finally {
    await closeApp(app);
    await showcase.close();
  }
});
