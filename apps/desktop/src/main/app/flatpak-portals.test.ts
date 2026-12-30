import { describe, expect, it, vi } from 'vitest';
import { useFlatpakPortals } from './flatpak-portals.ts';

const commandLine = (features = '') => ({
  getSwitchValue: vi.fn((name: string) => (name === 'enable-features' ? features : '')),
  appendSwitch: vi.fn(),
});

describe('useFlatpakPortals', () => {
  it('reaches the camera and the keychain through portals inside Flatpak', () => {
    const switches = commandLine();
    useFlatpakPortals(switches, { FLATPAK_ID: 'org.guita.YapYap' });
    expect(switches.appendSwitch).toHaveBeenCalledExactlyOnceWith(
      'enable-features',
      'WebRtcPipeWireCamera,SecretPortalKeyProviderUseForEncryption',
    );
  });

  it('keeps the features named on the command line', () => {
    const switches = commandLine('Vulkan,UseOzonePlatform');
    useFlatpakPortals(switches, { FLATPAK_ID: 'org.guita.YapYap' });
    expect(switches.appendSwitch).toHaveBeenCalledExactlyOnceWith(
      'enable-features',
      'Vulkan,UseOzonePlatform,WebRtcPipeWireCamera,SecretPortalKeyProviderUseForEncryption',
    );
  });

  it('leaves both alone outside Flatpak', () => {
    const switches = commandLine();
    useFlatpakPortals(switches, {});
    useFlatpakPortals(switches, { FLATPAK_ID: '' });
    expect(switches.appendSwitch).not.toHaveBeenCalled();
  });
});
