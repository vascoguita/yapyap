import { BrowserWindow, type WebContents } from 'electron';

/**
 * The window that shows `contents`, such as one handed over by IPC; null
 * for an account's view, which Electron gives no window of its own.
 */
export function windowOf(contents: object): Electron.BrowserWindow | null {
  return BrowserWindow.fromWebContents(contents as WebContents);
}
