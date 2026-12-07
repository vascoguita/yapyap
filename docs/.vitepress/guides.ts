/**
 * Every user guide, in the groups and order people meet them. The sidebar
 * and the cards on the guides' home page both come from this one list, so
 * the two can never disagree (#789).
 */
interface Guide {
  /** The guide's name, the same as its page's heading. */
  readonly title: string;
  /** One line on what the guide helps with, for its card. */
  readonly text: string;
  readonly link: string;
}

export interface GuideGroup {
  readonly title: string;
  readonly guides: readonly Guide[];
}

export const GUIDE_GROUPS: readonly GuideGroup[] = [
  {
    title: 'Start here',
    guides: [
      {
        title: 'Download and install',
        text: 'YapYap for Linux, Windows and macOS, in the format you prefer.',
        link: '/guide/install',
      },
      {
        title: 'Get started',
        text: 'Link your phone, add a second account and meet the AI assistant, in five steps.',
        link: '/guide/get-started',
      },
    ],
  },
  {
    title: 'AI assistant',
    guides: [
      {
        title: 'Set up the AI assistant',
        text: 'Choose Claude, OpenAI or a model on your own computer, and the chats it may read.',
        link: '/guide/ai-assistant',
      },
      {
        title: 'Suggested replies',
        text: 'Three ideas for what to send next, right above the message box.',
        link: '/guide/ai-replies',
      },
      {
        title: 'Summaries of unread messages',
        text: 'Catch up on a busy chat in a few lines.',
        link: '/guide/ai-summaries',
      },
      {
        title: 'Rewrite what you type',
        text: 'Polish, shorten, elaborate, soften or formalize your message before you send it.',
        link: '/guide/ai-rewrite',
      },
      {
        title: 'AI agents (MCP)',
        text: 'Let AI agents such as Claude Code read and write in the chats you allow.',
        link: '/guide/ai-agents',
      },
    ],
  },
  {
    title: 'Accounts and chats',
    guides: [
      {
        title: 'Accounts',
        text: 'Run several WhatsApp numbers side by side, and switch with one click.',
        link: '/guide/accounts',
      },
      {
        title: 'Notifications',
        text: 'See who wrote, reply, mute one account or silence them all.',
        link: '/guide/notifications',
      },
      {
        title: 'Calls and screen sharing',
        text: 'Voice and video calls, your camera and microphone, and sharing your screen.',
        link: '/guide/calls',
      },
      {
        title: 'Downloads and files',
        text: 'Where files go, the Downloads window, and pasting pictures.',
        link: '/guide/files',
      },
      {
        title: 'Open chat links',
        text: 'Open wa.me and WhatsApp links straight in YapYap.',
        link: '/guide/chat-links',
      },
    ],
  },
  {
    title: 'Make it yours',
    guides: [
      {
        title: 'Appearance',
        text: 'Light or dark, bigger or smaller, and a wider chat list.',
        link: '/guide/appearance',
      },
      {
        title: 'The window and the tray',
        text: 'Keep YapYap running when you close it, and start it when you log in.',
        link: '/guide/window-and-tray',
      },
      {
        title: 'Keyboard shortcuts',
        text: 'Every shortcut, and how to change them.',
        link: '/guide/shortcuts',
      },
      {
        title: 'Spell checking',
        text: 'Catch typos in the languages you write in.',
        link: '/guide/spelling',
      },
    ],
  },
  {
    title: 'Privacy and security',
    guides: [
      {
        title: 'Privacy',
        text: 'What YapYap keeps on your computer, and what it never sends.',
        link: '/privacy',
      },
      {
        title: 'Privacy screen',
        text: 'Blur your chats when someone looks over your shoulder, or when you step away.',
        link: '/guide/privacy-screen',
      },
    ],
  },
  {
    title: 'Settings and updates',
    guides: [
      {
        title: 'All settings',
        text: 'Each page of Settings, every option, and what it does.',
        link: '/guide/settings',
      },
      {
        title: 'Back up your settings',
        text: 'Save your settings to a file, and bring them to another computer.',
        link: '/guide/settings#backup',
      },
      {
        title: 'Updates and betas',
        text: 'How YapYap stays up to date, and how to try new versions first.',
        link: '/guide/updates',
      },
    ],
  },
  {
    title: 'Help',
    guides: [
      {
        title: 'Troubleshooting',
        text: 'Fix a stuck WhatsApp or graphics problems, and report a bug.',
        link: '/guide/troubleshooting',
      },
      {
        title: 'FAQ',
        text: 'Is it safe? Is it free? Does my phone need to stay online?',
        link: '/guide/faq',
      },
    ],
  },
  {
    title: 'Advanced',
    guides: [
      {
        title: 'Custom CSS and JavaScript',
        text: 'Restyle WhatsApp with code of your own.',
        link: '/guide/custom-code',
      },
      {
        title: 'Proxy',
        text: 'Connect through a proxy, for all accounts or just one.',
        link: '/guide/proxy',
      },
      {
        title: 'Headless mode',
        text: 'Run YapYap on a server, with no window at all.',
        link: '/guide/headless',
      },
    ],
  },
];
