import { isSet, type Environment } from '../support/environment.ts';

/** Chromium's command line, as far as features go. */
export interface FeatureSwitches {
  getSwitchValue(name: string): string;
  appendSwitch(name: string, value?: string): void;
}

/**
 * The Flatpak sandbox has no camera devices, so video calls reach the camera
 * through the desktop's Camera portal and PipeWire, which ask the user first
 * (#78). It has no keyring either: the Secret portal gives YapYap a key of its
 * own, where access to the keyring would open every password in it. Chromium
 * asks that portal by itself, but encrypts with its key only when told to
 * (#878).
 */
const PORTAL_FEATURES = ['WebRtcPipeWireCamera', 'SecretPortalKeyProviderUseForEncryption'];

/**
 * Reaches the camera and the keychain through portals inside Flatpak. Outside
 * it, Chromium keeps using both directly, which works without a portal.
 * Features already named on the command line stay: Chromium keeps only the
 * last `--enable-features`.
 */
export function useFlatpakPortals(commandLine: FeatureSwitches, env: Environment): void {
  if (!isSet(env, 'FLATPAK_ID')) {
    return;
  }
  const named = commandLine.getSwitchValue('enable-features');
  commandLine.appendSwitch(
    'enable-features',
    [...(named === '' ? [] : [named]), ...PORTAL_FEATURES].join(','),
  );
}
