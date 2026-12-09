import { contextBridge, ipcRenderer } from 'electron';
import { createChromeBridge, pageBridge } from './bridge.ts';

contextBridge.exposeInMainWorld(
  'yapyap',
  pageBridge(
    createChromeBridge(
      (channel, ...args) => ipcRenderer.invoke(channel, ...args),
      // The page gets the payload alone, never the IPC event.
      (event, listener) => {
        const heard = (_event: unknown, payload: unknown): void => {
          listener(payload as Parameters<typeof listener>[0]);
        };
        ipcRenderer.on(event, heard);
        return () => {
          ipcRenderer.removeListener(event, heard);
        };
      },
    ),
    // The preload has no DOM types, but runs in the page's window.
    (globalThis as unknown as { location: { pathname: string } }).location.pathname,
  ),
);
