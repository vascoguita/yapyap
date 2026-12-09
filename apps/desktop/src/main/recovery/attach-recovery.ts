import { diagnostics } from '../crash/diagnostics.ts';
import { createRecovery, type Recovery } from './controller.ts';
import { guardCrashes } from './crash-guard.ts';
import { monitorPage } from './monitor.ts';
import type { ViewRegistry } from '../security/views.ts';
import type { RendererOptions } from '../window/web-preferences.ts';
import type { ChromeDependencies, ChromeRuntime } from '../chrome/feature.ts';

/** Watches a WhatsApp page for failed loads and crashes, and shows its recovery screen. */
export function recoveryAttacher(
  deps: ChromeDependencies,
  renderer: RendererOptions,
  views: ViewRegistry,
  warn: (message: string) => void,
  recoveries: Map<object, Recovery>,
): ChromeRuntime['attachRecovery'] {
  const technicalDetails = () => diagnostics(deps);
  return (contents, origin, createOverlay) => {
    const recovery = createRecovery({
      contents,
      origin,
      views,
      technicalDetails,
      warn,
      createOverlay: () => createOverlay(renderer),
      writeClipboard: deps.writeClipboard,
    });
    recoveries.set(contents, recovery);
    monitorPage(contents, { onFailure: recovery.show, schedule: setTimeout, warn });
    guardCrashes(contents, {
      now: Date.now,
      schedule: setTimeout,
      notify: deps.notify,
      showFailure: recovery.show,
      warn,
    });
    return {
      reconnect: recovery.reconnect,
      detach: () => {
        recoveries.delete(contents);
      },
    };
  };
}
