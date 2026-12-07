import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromePage } from './chrome-helpers.ts';
import { closeApp, expect, launchApp, test, whatsAppPage } from './fixtures.ts';

test('greets the first launch with a welcome whose choices apply at once, and never again', async ({
  fakeWhatsApp,
  profile,
}) => {
  const first = await launchApp(fakeWhatsApp.origin, profile, [], { firstRun: true });
  try {
    // The welcome opens once WhatsApp's first load ends, which a cold Windows
    // runner can take longer than an expectation's timeout to reach (#507).
    await (await whatsAppPage(first)).waitForLoadState('load');
    const welcome = await chromePage(first, '/welcome.html');
    await expect(welcome.getByRole('heading', { name: 'Welcome to YapYap' })).toBeVisible();
    await welcome.getByRole('radio', { name: 'Dark', exact: true }).check();
    await expect
      .poll(() => first.evaluate(({ nativeTheme }) => nativeTheme.themeSource))
      .toBe('dark');
    // Starting closes the welcome, which can end the click before Playwright
    // sees it finish (#800); the window closing is what shows it worked.
    await Promise.all([
      welcome.waitForEvent('close'),
      welcome
        .getByRole('button', { name: 'Start Using YapYap' })
        .click()
        .catch(() => undefined),
    ]);
  } finally {
    await closeApp(first);
  }
  const again = await launchApp(fakeWhatsApp.origin, profile, [], { firstRun: true });
  try {
    await (await whatsAppPage(again)).waitForLoadState('load');
    expect(again.windows().some((page) => page.url().endsWith('/welcome.html'))).toBe(false);
  } finally {
    await closeApp(again);
  }
});

// macOS checks spelling itself, on from the start, and lists no languages.
test(
  'turns spell checking on when the welcome picks a language (#706)',
  { tag: '@not-macos' },
  async ({ fakeWhatsApp, profile }) => {
    // Picking a language makes Chromium fetch its dictionary; a dead proxy
    // keeps the test off the network, while loopback still reaches the fake page.
    const app = await launchApp(
      fakeWhatsApp.origin,
      profile,
      ['--proxy-server=http://127.0.0.1:1'],
      {
        firstRun: true,
      },
    );
    try {
      await (await whatsAppPage(app)).waitForLoadState('load');
      const welcome = await chromePage(app, '/welcome.html');
      const spelling = welcome.getByRole('switch', { name: 'Check spelling' });
      await expect(spelling).not.toBeChecked();
      await welcome.getByRole('checkbox', { name: /Portuguese \(Portugal\)/ }).check();
      await expect(spelling).toBeChecked();
      await expect(async () => {
        const saved = JSON.parse(await readFile(join(profile, 'settings.json'), 'utf8')) as {
          spelling?: { enabled?: boolean; languages?: string[] };
        };
        expect(saved.spelling).toEqual({ enabled: true, languages: ['pt-PT'] });
      }).toPass();
    } finally {
      await closeApp(app);
    }
  },
);
