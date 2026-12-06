<script setup lang="ts">
/**
 * The guides' home page (#783): every guide as a card, grouped as the
 * sidebar groups them, so people find a feature by what they want to do.
 */
interface Card {
  readonly title: string;
  readonly text: string;
  readonly link: string;
}

interface Group {
  readonly title: string;
  readonly cards: readonly Card[];
}

const groups: readonly Group[] = [
  {
    title: 'Start here',
    cards: [
      {
        title: 'Download and install',
        text: 'YapYap for Linux, Windows and macOS, and how to keep it up to date.',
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
    title: 'Everyday use',
    cards: [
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
        title: 'The window and the tray',
        text: 'Keep YapYap running when you close it, and start it when you log in.',
        link: '/guide/window-and-tray',
      },
      {
        title: 'Appearance',
        text: 'Light or dark, bigger or smaller, and a wider chat list.',
        link: '/guide/appearance',
      },
      {
        title: 'Privacy screen',
        text: 'Blur your chats when someone looks over your shoulder, or when you step away.',
        link: '/guide/privacy-screen',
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
        title: 'Spell checking',
        text: 'Catch typos in the languages you write in.',
        link: '/guide/spelling',
      },
      {
        title: 'Keyboard shortcuts',
        text: 'Every shortcut, and how to change them.',
        link: '/guide/shortcuts',
      },
      {
        title: 'Open chat links',
        text: 'Open wa.me and WhatsApp links straight in YapYap.',
        link: '/guide/chat-links',
      },
    ],
  },
  {
    title: 'AI assistant',
    cards: [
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
        title: 'Summaries',
        text: 'Catch up on a busy chat in a few lines.',
        link: '/guide/ai-summaries',
      },
      {
        title: 'Rewrite what you type',
        text: 'Polish, shorten, soften or formalize your message before you send it.',
        link: '/guide/ai-rewrite',
      },
    ],
  },
  {
    title: 'Settings and help',
    cards: [
      {
        title: 'Every setting',
        text: 'Each page of Settings, every option, and what it does.',
        link: '/guide/settings',
      },
      {
        title: 'Updates and betas',
        text: 'How YapYap stays up to date, and how to try new versions first.',
        link: '/guide/updates',
      },
      {
        title: 'Troubleshooting',
        text: 'Fix a stuck WhatsApp, graphics problems, and report a bug.',
        link: '/guide/troubleshooting',
      },
      {
        title: 'FAQ',
        text: 'Is it safe? Is it free? Does my phone need to stay online?',
        link: '/guide/faq',
      },
      {
        title: 'Privacy',
        text: 'What YapYap keeps on your computer, and what it never sends.',
        link: '/privacy',
      },
    ],
  },
  {
    title: 'Advanced',
    cards: [
      {
        title: 'Proxy',
        text: 'Connect through a proxy, for all accounts or just one.',
        link: '/guide/proxy',
      },
      {
        title: 'Custom CSS and JavaScript',
        text: 'Restyle WhatsApp with code of your own.',
        link: '/guide/custom-code',
      },
      {
        title: 'AI agents (MCP)',
        text: 'Let AI agents such as Claude Code read and write in the chats you allow.',
        link: '/guide/ai-agents',
      },
      {
        title: 'Headless mode',
        text: 'Run YapYap on a server, with no window at all.',
        link: '/guide/headless',
      },
    ],
  },
];
</script>

<template>
  <div class="guide-cards">
    <section v-for="group in groups" :key="group.title">
      <h2 :id="group.title.toLowerCase().replaceAll(' ', '-')">{{ group.title }}</h2>
      <ul>
        <li v-for="card in group.cards" :key="card.link">
          <a :href="card.link">
            <strong>{{ card.title }}</strong>
            <span>{{ card.text }}</span>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.guide-cards h2 {
  margin-top: 40px;
  border-top: none;
  padding-top: 0;
}

.guide-cards ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.guide-cards li {
  margin: 0;
}

.guide-cards a {
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 100%;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: border-color 0.2s;
}

.guide-cards a:hover,
.guide-cards a:focus-visible {
  border-color: var(--vp-c-brand-1);
}

.guide-cards strong {
  color: var(--vp-c-text-1);
  font-size: 16px;
}

.guide-cards span {
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.5;
}

@media (prefers-reduced-motion: reduce) {
  .guide-cards a {
    transition: none;
  }
}
</style>
