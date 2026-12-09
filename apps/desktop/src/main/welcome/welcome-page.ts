import { en } from '../../shared/messages/en.ts';
import type { ChromePage } from '../chrome/window-opener.ts';
import { WINDOW_SIZES } from '../chrome/window-sizes.ts';

export const WELCOME_PAGE: ChromePage = {
  path: 'welcome.html',
  window: {
    title: en.windows.welcome,
    ...WINDOW_SIZES.medium,
    minimizable: false,
    maximizable: false,
  },
};
