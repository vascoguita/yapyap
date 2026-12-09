import { describe, expect, it } from 'vitest';
import { changeSection } from './change-section.ts';
import { defaultSettings } from './decode.ts';
import type { Settings } from './schema.ts';

describe('changeSection', () => {
  it('changes the given settings of one section and keeps everything else', () => {
    let saved = defaultSettings();
    changeSection(
      {
        update: (change: (settings: Settings) => Settings) => {
          saved = change(saved);
        },
      },
      'appearance',
      { compactSidebar: true },
    );
    expect(saved).toEqual({
      ...defaultSettings(),
      appearance: { ...defaultSettings().appearance, compactSidebar: true },
    });
  });
});
