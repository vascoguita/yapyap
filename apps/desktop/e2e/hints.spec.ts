import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { ElectronApplication } from '@playwright/test';
import { barTip, clickInBar, focusMain } from './assistant-helpers.ts';
import { closeApp, expect, launchApp, seedHints, test, whatsAppPage } from './fixtures.ts';

const SPELLING = 'Check your spelling as you type? Choose the languages you write in.';
const BLUR = 'Your chats stayed on screen while you were away. Blur them next time?';

/** Starts YapYap with no tip answered yet, which other tests' profiles have (#706). */
async function launchUntipped(origin: string, profile: string): Promise<ElectronApplication> {
  await seedHints(profile, []);
  const app = await launchApp(origin, profile);
  await focusMain(app);
  return app;
}

// macOS checks spelling itself, so it has no spelling tip.
test(
  'tips about spelling as the user first types, and never again on Don’t Show Again (#706)',
  { tag: '@not-macos' },
  async ({ fakeWhatsApp, profile }) => {
    const app = await launchUntipped(fakeWhatsApp.origin, profile);
    try {
      const window = await whatsAppPage(app);
      await window.getByTestId('composer').click();
      expect(await barTip(app)).toBeNull();
      await window.keyboard.type('Helo');
      await expect(async () => {
        expect(await barTip(app)).toBe(SPELLING);
      }).toPass();
      await clickInBar(app, window, 'Don’t Show Again');
      await expect(async () => {
        expect(await barTip(app)).toBeNull();
      }).toPass();
      await expect(window.getByTestId('composer')).toBeFocused();
      const saved = JSON.parse(await readFile(join(profile, 'hints.json'), 'utf8')) as unknown;
      expect(saved).toEqual({ version: 1, never: ['spelling'] });
    } finally {
      await closeApp(app);
    }
  },
);

test(
  'opens Settings › Spelling from the spelling tip, where the user consents (#706)',
  { tag: '@not-macos' },
  async ({ fakeWhatsApp, profile }) => {
    const app = await launchUntipped(fakeWhatsApp.origin, profile);
    try {
      const window = await whatsAppPage(app);
      await window.getByTestId('composer').click();
      await window.keyboard.type('Helo');
      const opened = app.waitForEvent('window');
      await clickInBar(app, window, 'Choose Languages…');
      const settings = await opened;
      await settings.waitForURL('app://chrome/settings.html#spelling');
      await expect(settings.getByRole('switch', { name: 'Check spelling' })).not.toBeChecked();
    } finally {
      await closeApp(app);
    }
  },
);

test('tips about blurring as the user comes back to chats left on screen, and turns it on (#706)', async ({
  fakeWhatsApp,
  profile,
}) => {
  const app = await launchUntipped(fakeWhatsApp.origin, profile);
  try {
    const window = await whatsAppPage(app);
    // The user goes away, then comes back: the system's idle time, as YapYap reads it.
    await app.evaluate(({ powerMonitor }) => {
      powerMonitor.getSystemIdleTime = () => 600;
    });
    await window.waitForTimeout(5500);
    await app.evaluate(({ powerMonitor }) => {
      powerMonitor.getSystemIdleTime = () => 0;
    });
    await expect(async () => {
      expect(await barTip(app)).toBe(BLUR);
    }).toPass({ timeout: 10_000 });
    await clickInBar(app, window, 'Blur When Away');
    await expect(async () => {
      const saved = JSON.parse(await readFile(join(profile, 'settings.json'), 'utf8')) as {
        privacy?: { blurWhenIdle?: boolean };
      };
      expect(saved.privacy?.blurWhenIdle).toBe(true);
      expect(await barTip(app)).not.toBe(BLUR);
    }).toPass();
  } finally {
    await closeApp(app);
  }
});
