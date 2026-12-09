import { followSettings, type SettingsService } from '../settings/service.ts';

export interface ThrottledContents {
  setBackgroundThrottling(allowed: boolean): void;
  once(event: 'destroyed', listener: () => void): unknown;
}

/**
 * WhatsApp marks messages in the open chat as read only while its page is
 * visible. Chromium reports a hidden or minimized window's page as hidden
 * only while background throttling is on, so keeping it on keeps chats
 * unread while YapYap is out of sight. Turning the setting off makes the page
 * count as visible, and its timers run at full speed, even when hidden.
 */
export function followHiddenReadsSetting(
  contents: ThrottledContents,
  settings: Pick<SettingsService, 'current' | 'onChange'>,
): void {
  const stop = followSettings(settings, (current) => {
    contents.setBackgroundThrottling(current.privacy.unreadWhileHidden);
  });
  // A closed account's page must not hear later changes (#824).
  contents.once('destroyed', stop);
}
