import type { PrivacyScreen } from '../privacy/privacy-screen.ts';

/** What the tray and the application menu both do, made once so the two act alike. */
export interface AppActions {
  readonly switchAccount: (id: string) => void;
  /** Whether the privacy screen covers WhatsApp now. */
  readonly privacyScreen: () => boolean;
  readonly togglePrivacyScreen: () => void;
}

export function appActions(
  switchAccount: (id: string) => void,
  privacy: PrivacyScreen,
): AppActions {
  return {
    switchAccount,
    privacyScreen: privacy.covered,
    togglePrivacyScreen: privacy.toggle,
  };
}
