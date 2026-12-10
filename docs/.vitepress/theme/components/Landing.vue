<script setup lang="ts">
import DownloadButton from './DownloadButton.vue';

/**
 * The home page (#383): for people who want more from WhatsApp on their
 * computer first, then for people who like to tinker, then for developers. Every claim
 * here must be true of the released app; planned features say so, and the
 * comparison lists only facts anyone can check.
 */
const shot = (name: string): string => `/screenshots/${name}.webp`;

interface Highlight {
  readonly title: string;
  readonly text: string;
  /** The guide that explains it, so every claim leads somewhere (#783). */
  readonly link: string;
}

const everyday: readonly Highlight[] = [
  {
    title: 'Unread counts everywhere',
    text: 'On your dock, your tray and each account in the sidebar, across every number you run.',
    link: '/guide/notifications#see-unread-counts',
  },
  {
    title: 'Notifications done right',
    text: 'Headed by the account, answerable from the notification on macOS and Windows, and gone once you have read everything.',
    link: '/guide/notifications',
  },
  {
    title: 'Do not disturb, your way',
    text: 'Silence everything in one click, or mute just one account and keep the rest.',
    link: '/guide/notifications#turn-on-do-not-disturb',
  },
  {
    title: 'Keyboard shortcuts',
    text: 'Ctrl+1 to 9 switches accounts. One key shows or hides YapYap from anywhere.',
    link: '/guide/shortcuts',
  },
  {
    title: 'A proxy per account',
    text: 'Route each number through its own HTTP or SOCKS proxy, with passwords kept by your system’s keychain.',
    link: '/guide/proxy',
  },
  {
    title: 'Spell check in your languages',
    text: 'Write in up to ten languages at once, with dictionaries that stay on your computer.',
    link: '/guide/spelling',
  },
  {
    title: 'Calls and screen sharing',
    text: 'Voice and video calls in their own window, and you pick exactly which screen or window to share.',
    link: '/guide/calls',
  },
  {
    title: 'Your own CSS and JavaScript',
    text: 'Restyle WhatsApp, previewed as you type, for every account or just one. Light, dark, or your system’s theme too.',
    link: '/guide/custom-code',
  },
  {
    title: 'Runs on a server',
    text: 'Headless mode needs no window or display: link an account by scanning a QR code in the terminal.',
    link: '/guide/headless',
  },
  {
    title: 'Fixes itself',
    text: 'A stuck or blank WhatsApp gets a recovery screen and a repair that keeps you logged in.',
    link: '/guide/troubleshooting',
  },
  {
    title: 'Always up to date',
    text: 'Signed apt, dnf and pacman repositories, Homebrew, and built-in updates on Windows, macOS and the AppImage.',
    link: '/guide/updates',
  },
  {
    title: 'Settings that move with you',
    text: 'Export your settings to a file and import them on your next computer, without your keys or chats.',
    link: '/guide/settings#backup',
  },
];

/** YapYap against the official desktop app, only on points anyone can verify. */
const comparison: readonly string[] = [
  'A desktop app for Linux, as well as Windows and macOS',
  'A built-in AI assistant with the model you choose, even one on your own computer',
  'AI agents that work in the chats you allow, over MCP',
  'Open source',
];

const faqs: readonly { readonly question: string; readonly answer: string }[] = [
  {
    question: 'Is YapYap made by WhatsApp?',
    answer:
      'No. YapYap is an independent, open-source app, not affiliated with WhatsApp or Meta. Inside, it runs the official WhatsApp Web, unchanged, so your chats stay end-to-end encrypted exactly as in your browser.',
  },
  {
    question: 'Is it safe for my account?',
    answer:
      'You link YapYap with the QR code, like any browser. YapYap never automates your account on its own, and its AI assistant only writes drafts for you to send. Only an AI agent you allow can send, and only to the chats you pick for it.',
  },
  {
    question: 'What does YapYap send about me?',
    answer:
      'Nothing. No telemetry, no analytics, no sign-up. The AI assistant sends only the chats you choose, to the provider you pick, or to no one at all with a model on your own computer.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Nothing, and no ads. YapYap is free and MIT-licensed. If it makes your day better, sponsor its development on GitHub.',
  },
];
</script>

<template>
  <div class="landing">
    <section class="hero">
      <p class="eyebrow">The open-source WhatsApp desktop app with AI built in</p>
      <!-- A non-breaking hyphen keeps "co-writer" whole on narrow screens. -->
      <h1>WhatsApp, <span>with an AI co&#8209;writer.</span></h1>
      <p class="lead">
        Reply ideas the moment a message lands, a summary of every busy group, and one click to make
        anything you type sound just right. Plus every WhatsApp number you have, in one window.
      </p>
      <DownloadButton />
      <p class="downloads" data-downloads hidden></p>
      <p class="hero-links">
        New to YapYap? <a href="/guide/get-started">Get started in five steps</a>
      </p>
      <figure class="stage">
        <div class="window">
          <div class="window-bar" aria-hidden="true"><span /><span /><span /></div>
          <img
            :src="shot('main')"
            width="1920"
            height="869"
            alt="YapYap running WhatsApp with two accounts, Personal and Work, in its sidebar, each with a photo and an unread count, beside an open chat."
          />
        </div>
        <figcaption>Names, photos and messages replaced with invented ones.</figcaption>
      </figure>
    </section>

    <ul class="proof" aria-label="At a glance">
      <li>Claude, OpenAI or a local model</li>
      <li>Up to 32 accounts</li>
      <li>Linux · Windows · macOS</li>
      <li>Zero tracking</li>
      <li>No sign-up</li>
    </ul>

    <section class="feature">
      <div class="feature-text">
        <p class="kicker">AI Assistant</p>
        <h2>Never stuck for words again.</h2>
        <p>
          Get reply ideas as messages arrive, and put one in the message box with a click. Catch up
          on a busy group in a few lines. Bring Claude, OpenAI, or a model that runs on your own
          machine and never leaves it.
        </p>
        <ul>
          <li>Built in: set it up once in Settings, no install</li>
          <li>Works with Claude, OpenAI, or your own model server, such as Ollama</li>
          <li>Works only in the chats you choose, and never sends a message for you</li>
          <li>Suggested replies right above the message box</li>
          <li>A summary of a busy chat’s unread messages, at the top of the chat</li>
        </ul>
        <a class="more" href="/guide/ai-assistant">Set up the AI assistant</a>
      </div>
      <div class="feature-stack">
        <img
          class="feature-shot"
          :src="shot('guide/summary')"
          width="1472"
          height="840"
          alt="A busy group chat with a summary of its 16 unread messages at the top: who asked what, in three short points."
        />
        <img
          class="feature-shot"
          :src="shot('guide/suggestions')"
          width="1472"
          height="380"
          alt="Three suggested replies above the message box: Amazing, thanks Inês!, See you at 10! and I’ll bring snacks."
        />
      </div>
    </section>

    <section class="feature reverse">
      <div class="feature-text">
        <p class="kicker">Rewrite</p>
        <h2>Say it just right, in one click.</h2>
        <p>
          Type it the way it comes to you, then let the assistant fix it before you send. The button
          beside the message box rewrites your draft in place, and one more click undoes it.
        </p>
        <ul>
          <li><strong>Polish</strong> fixes mistakes and keeps your words</li>
          <li>
            <strong>Shorten</strong> it, or <strong>Elaborate</strong> with what the chat says
          </li>
          <li>
            <strong>Soften</strong> for a friendlier tone, <strong>Formalize</strong> for work
          </li>
        </ul>
        <a class="more" href="/guide/ai-rewrite">Rewrite your first draft</a>
      </div>
      <img
        class="feature-shot"
        :src="shot('guide/rewrite-menu')"
        width="1472"
        height="920"
        alt="The rewrite menu open above the message box: Polish, Shorten, Elaborate, Soften and Formalize, for a draft about booking a fado place."
      />
    </section>

    <section class="feature">
      <div class="feature-text">
        <p class="kicker">AI agents</p>
        <h2>Let your AI agent answer for you.</h2>
        <p>
          Boarding in five minutes? Ask Claude to tell everyone who is waiting on you. AI agents
          connect to YapYap over MCP, on your own computer, and do only what you allow.
        </p>
        <ul>
          <li>Works with Claude Code, or any other agent that speaks MCP</li>
          <li>A token for each agent: which accounts, which chats, what it may do, for how long</li>
          <li>It sends only if you allow it, and only to people you list by number</li>
          <li>Off until you turn it on, and nothing on the network can reach it</li>
        </ul>
        <a class="more" href="/guide/ai-agents">Connect an AI agent</a>
      </div>
      <img
        class="feature-shot"
        :src="shot('agent-claude')"
        width="1610"
        height="1320"
        alt="Claude, asked to reply to everyone waiting on WhatsApp before boarding, used YapYap to message Mum, Priya and Tomás, and sums up what each wanted."
      />
    </section>

    <section class="feature reverse">
      <div class="feature-text">
        <p class="kicker">Multiple accounts</p>
        <h2>Every number. One window.</h2>
        <p>
          Personal, work, the side business: run them all at once, each in its own sealed-off
          session, each with its photo and unread count in the sidebar. Nothing waits for you to
          switch.
        </p>
        <ul>
          <li>Jump between accounts with <kbd>Ctrl</kbd>+<kbd>1</kbd> to <kbd>9</kbd></li>
          <li>Mute one, keep the others ringing</li>
          <li>Its own name, color and proxy for each</li>
        </ul>
        <a class="more" href="/guide/accounts">Add your accounts</a>
      </div>
      <img
        class="feature-shot"
        :src="shot('guide/accounts')"
        width="1640"
        height="1280"
        alt="The Accounts window: Personal and Work, each with a name, a color, and switches to run or mute it."
      />
    </section>

    <section class="feature">
      <div class="feature-text">
        <p class="kicker">Privacy</p>
        <h2>Zero tracking. Zero compromise.</h2>
        <p>
          YapYap collects nothing about you, ever. It runs locked down, keeps your keys in your
          system’s keychain, and hides your chats from anyone looking over your shoulder.
        </p>
        <ul>
          <li>A privacy screen that blurs every chat when you step away</li>
          <li>Notifications that can hide who wrote and what</li>
          <li>Crash reports only if you turn them on, and only sent by you</li>
        </ul>
        <a class="more" href="/privacy">See exactly what stays on your computer</a>
      </div>
      <img
        class="feature-shot"
        :src="shot('privacy')"
        width="1920"
        height="869"
        alt="YapYap with its privacy screen on: every chat is blurred."
      />
    </section>

    <section class="compare">
      <h2>What the official app can’t do.</h2>
      <table>
        <thead>
          <tr>
            <th scope="col"><span class="visually-hidden">Feature</span></th>
            <th scope="col">YapYap</th>
            <th scope="col">Official desktop app</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="feature in comparison" :key="feature">
            <th scope="row">{{ feature }}</th>
            <td><span class="yes">Yes</span></td>
            <td><span class="no">No</span></td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="everyday">
      <h2>And everything else a power user expects.</h2>
      <div class="grid">
        <a v-for="item in everyday" :key="item.title" :href="item.link">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </a>
      </div>
    </section>

    <section class="guides">
      <h2>A guide for everything.</h2>
      <p>
        Every feature has a step-by-step guide with pictures, written for everyone, not just the
        technical. Start with the basics, or jump to what you need.
      </p>
      <a class="button" href="/guide/">Browse the guides</a>
    </section>

    <section class="faq">
      <h2>Questions</h2>
      <details v-for="item in faqs" :key="item.question">
        <summary>{{ item.question }}</summary>
        <p>{{ item.answer }}</p>
      </details>
      <a class="more" href="/guide/faq">More questions</a>
    </section>

    <section class="closing">
      <h2>Your AI co-writer is one download away.</h2>
      <DownloadButton />
      <p class="links">
        <a href="/guide/get-started">Get started</a> ·
        <a href="https://github.com/vascoguita/yapyap">Star it on GitHub</a> ·
        <a href="https://github.com/sponsors/vascoguita">Sponsor</a>
      </p>
      <p class="disclaimer">
        YapYap is unofficial and not affiliated with, endorsed by, or sponsored by WhatsApp or Meta.
      </p>
    </section>
  </div>
</template>
