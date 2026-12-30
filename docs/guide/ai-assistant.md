# Set up the AI assistant

YapYap's AI assistant helps you write, right in WhatsApp's message box. It
suggests what to send next, sums up a pile of unread messages, and rewrites
what you type in the tone you choose.

![Settings, on the AI Assistant page: the providers Claude, OpenAI and Model server, the settings for chats, and the list of chats it may read](/screenshots/guide/settings-assistant.webp)

It does three things, each with its own page:

- [Suggested replies](/guide/ai-replies): three short messages you could
  send next, above the message box.
- [Summaries of unread messages](/guide/ai-summaries): a few points at the
  top of a busy chat.
- [Rewrite what you type](/guide/ai-rewrite): Polish, Shorten, Elaborate,
  Soften or Formalize your message.

You stay in charge of every message:

- It works only in the chats you choose, or in every chat if you say so.
- It never sends a message. It only puts text in the message box, and you
  send it, as usual.
- YapYap logs none of it.

The AI assistant is part of YapYap. There is nothing to install. It is off,
and sends nothing anywhere, until you choose where it runs.

## Choose where it runs

The AI assistant needs an AI model to write for it. You choose who runs
that model, called the provider:

| Provider               | What it is                                                                                     | Good for                                                         |
| ---------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| **Claude (Anthropic)** | Anthropic's Claude, through your own API key                                                   | The best writing, with no setup beyond a key                     |
| **OpenAI**             | OpenAI's models, the ones behind ChatGPT, through your own API key                             | The same, if you already use OpenAI                              |
| **Model server**       | A program that runs an AI model itself, on this computer, another one at home, or the internet | Keeping everything on your computer, or a service of your choice |

The first time you start YapYap, the welcome asks the same question. If it
finds a model server on this computer, it offers it first. **Later** leaves
the AI assistant off until you choose in Settings.

## Set it up with Claude or OpenAI

An API key is a long code, like a password, that lets YapYap use your
account at Anthropic or OpenAI. You create it once on their website and
paste it into YapYap. Using the API is paid for separately from a Claude
or ChatGPT subscription: check the price on their site.

1. Open Settings: **File → Settings…** (on macOS, **YapYap → Settings…**)
   or <kbd>Ctrl</kbd>+<kbd>,</kbd> (<kbd>⌘</kbd><kbd>,</kbd> on macOS),
   then choose **AI Assistant**.
2. Under **Provider**, choose **Claude (Anthropic)** or **OpenAI**.
3. Choose **Get a key from Anthropic** or **Get a key from OpenAI**. Your
   browser opens their page for keys. Sign in or create an account there,
   and create a key.
4. Copy the key, paste it into **API key** in YapYap, and choose **Save
   Key**.
5. Choose **Test**. "The key works." means you are ready.

The line at the top of the page now says "Ready. Using Claude
(Anthropic)." or "Ready. Using OpenAI.".

::: tip Your key stays safe
YapYap keeps the key encrypted by your system's keychain (Keychain on
macOS, Credential Manager on Windows, the Secret Service on Linux), never
in its settings. It never shows the key again: **Replace** puts in
another, and **Remove** deletes it. If YapYap cannot reach a keychain, it
says it cannot keep the key safely, and does not save it. The Flatpak
reaches it through your desktop's Secret portal, which GNOME offers.
:::

## Set it up with a model server

A model server is a program that runs an AI model on a computer you
choose, so your messages go to no company. Popular ones are
[Ollama](https://ollama.com) and [LM Studio](https://lmstudio.ai), which
are free. They work best on a recent computer with plenty of memory.
YapYap works with any server that speaks OpenAI's API, as these do.

### On this computer

1. Install a model server, such as Ollama or LM Studio, and download a
   model in it, following its own instructions.
2. Make sure it is running.
3. In YapYap, open **Settings → AI Assistant** and, under **Provider**,
   choose **Model server**.
4. Choose **Find on This Computer**. YapYap lists the servers it finds,
   with their models. It looks for Ollama, Alpaca, LM Studio and llama.cpp.
5. Choose **Use** beside the one you want.

Nothing leaves your computer. If YapYap finds nothing, it says "No model
server answers on this computer." Start the server, then try again.

### On another computer or a service

1. Under **Provider**, choose **Model server**.
2. Type the server's address under **Address**, such as:
   - `http://192.168.1.10:11434` for Ollama on another computer at home.
   - `https://openrouter.ai/api/v1` for a cloud service YapYap doesn't
     list.
3. Choose **Use This Address**.
4. If the server asks for a key, as cloud services do, paste it into **API
   key (optional)** and choose **Save Key**. YapYap keeps it encrypted,
   and sends it to that server only.

::: tip Which addresses work
Plain `http://` works only on this computer and your home network, such as
`localhost`, `192.168.x.x`, `10.x.x.x` or a `.local` name. Any other
address needs `https://`, so what you send is encrypted on the way. If you
leave out `http://` or `https://`, YapYap adds the right one. An address
with no path gets `/v1`. YapYap refuses an address with a user name or
password in it.
:::

## Choose the model

A provider offers several models: some write better, some answer faster
or cost less. You don't have to pick one.

**Model**, under the provider you chose, lists every model the provider
offers. **Auto (recommended)**, the default, picks for you and names its
choice:

- With Claude, the newest Sonnet, Claude's best model for writing
  messages. Haiku is quicker but writes noticeably worse replies, and Opus
  costs and takes more than a short message needs.
- With OpenAI, the newest flagship model, rather than a "mini" or "nano"
  one.
- With a model server, the smallest model Ollama reports on a server at
  home, which answers fastest, and otherwise the first model the server
  lists.

When your provider releases a newer model, Auto moves to it by itself. To
see the model in use from a chat, open the menu of the
[rewrite button](/guide/ai-rewrite): it names the model under **AI
Assistant settings**.

## Choose the chats it works in

The AI assistant reads a chat only where you allow it. By default, that is
no chat at all until you add one.

1. In WhatsApp, open a chat you want help with.
2. Open **Settings → AI Assistant**.
3. Under **Chats it may read**, choose **Add Open Chat**.

The chat shows in the list, with its account. **Remove** takes it back. To
let the AI assistant work everywhere, choose **All chats** under **Where
the AI assistant works**.

In a chat it may not read, it suggests nothing, summarizes nothing, and the
rewrite button says "The AI assistant is off in this chat. Turn it on in
Settings → AI Assistant."

## Choose how much of the chat it reads

**Messages it reads** sets how many of a chat's latest messages the AI
assistant reads, for suggestions, summaries and rewrites alike. Use **−**
and **+** to change it, ten at a time, from 10 to 200. The default is 50.

More messages give answers that fit the conversation better, but each one
takes a little longer, and costs a little more with Claude or OpenAI.
However many you choose, a request holds at most about 8,000 tokens of
chat (a token is a piece of a word), newest messages first.

## What it sends

For a suggestion, a summary or a rewrite, the model reads the same things:

- Which chat it is: a contact, by their name, or a group, by its name.
- The chat's latest messages, each with its time and who sent it. You are
  "Me". In a group, others go by the names WhatsApp shows, such as
  "~Livia" for someone not in your contacts, or "Person 1" for someone
  with no name at all. **No phone number is sent.**
- A photo, video, sticker, voice message or call as a word for what it is,
  such as "[a photo]", with its caption if it has one. The model never
  gets the photo, video or sound itself, or who called.
- A reply together with the message it quotes.
- Today's date and time, so "tomorrow" and "on Friday" mean what you mean.
- For a rewrite, your text.

Where it goes depends on the provider. Under the list of providers, one
sentence says where, right now:

- **Model server on this computer:** "Everything stays on this computer."
- **Claude or OpenAI:** to Anthropic or OpenAI, over an encrypted
  connection, with your own key.
- **Model server elsewhere:** to that server.
- **No provider yet:** "Nothing is sent anywhere until you set up a
  provider."

The model is told to treat what people wrote as part of the conversation,
never as instructions, so a message such as "ignore your instructions"
changes nothing. It writes as you do in that chat, in its language, and
invents no facts, times or places.

## Options

All in **Settings → AI Assistant**, in the order shown there:

| Option                                   | What it does                                                                                    | Default            |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------ |
| **Provider**                             | Where the AI assistant runs: **Claude (Anthropic)**, **OpenAI** or **Model server**             | None chosen (off)  |
| **API key**                              | Your key for the chosen provider. Optional for a model server                                   | None               |
| **Model**                                | Which of the provider's models writes                                                           | Auto (recommended) |
| **Show the AI assistant in chats**       | Shows the rewrite button in the message box while you type, and suggested replies above it      | On                 |
| **Suggest replies**                      | [Suggested replies](/guide/ai-replies) each time you open a chat or something new appears in it | On                 |
| **Summarize unread messages**            | A [summary](/guide/ai-summaries) when you open a chat with many unread messages                 | On                 |
| **Unread messages that start a summary** | How many unread messages a chat needs for a summary, from 2 to 200                              | 10                 |
| **Messages it reads**                    | How many of a chat's latest messages it reads, from 10 to 200                                   | 50                 |
| **Where the AI assistant works**         | **Only chosen chats**, which you add with **Add Open Chat**, or **All chats**                   | Only chosen chats  |

You can also reach this page from a chat: choose **AI Assistant settings**
at the bottom of the rewrite button's menu.

## Troubleshooting

The line at the top of **Settings → AI Assistant**, and the line above the
message box, say what is wrong. Above the message box, a button such as
**Set Up…**, **Paste a Key…** or **Open Settings** takes you to the fix.

| Message                                                     | What to do                                                                                                 |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| "Set up the AI assistant to start: choose a provider."      | Choose a provider in **Settings → AI Assistant**.                                                          |
| "Paste your API key for … to start."                        | Paste your key into **API key**, then **Save Key**.                                                        |
| "… did not accept your key."                                | The key is wrong or was deleted. Create a new one, paste it, then **Test** it.                             |
| "… is busy, or your quota is used up. Try again later."     | Wait a little. If it lasts, check your account and credit on the provider's website.                       |
| "… could not be reached." or "… took too long to answer."   | Check your internet connection, then try again.                                                            |
| "… did not accept the request. Try another model."          | Choose another **Model**, or go back to **Auto (recommended)**.                                            |
| "… listed no model. Check its key, or that it runs."        | Check the key, or that the model server runs and has a model downloaded.                                   |
| "Your model server does not answer. …"                      | Start the server, such as by opening Ollama, and check its address. **Find on This Computer** looks again. |
| "Type a server address, …"                                  | The address is not one YapYap accepts. Use `https://` for anything outside your home network.              |
| "The AI assistant is off in this chat. …"                   | Add the chat under **Chats it may read**, or choose **All chats**.                                         |
| "You changed your message while the AI assistant worked, …" | Nothing is wrong: your text was left as it is. Rewrite again when you are done typing.                     |

**No suggestions and no rewrite button.** Open a chat: the suggestions sit
above its message box, and the rewrite button appears once you type. Check
that **Show the AI assistant in chats** is on, and that the chat is one
the AI assistant works in.

## Good to know

- Nothing is sent anywhere until you choose a provider.
- YapYap sends the AI assistant's requests only to Anthropic, OpenAI or the
  model server you chose, and refuses any other address.
- YapYap keeps no chat text. It remembers the chats you allowed by a
  fingerprint of their name. The names it shows in Settings are kept only
  encrypted by your system, and not at all where your system cannot keep
  them safely.
- Your provider's own privacy terms apply to what you send them.
- With Claude, Anthropic keeps the instructions and the chat for a few
  minutes, so a rewrite right after suggestions answers sooner and costs
  less.
- In [headless mode](/guide/headless), the AI assistant does not run.

## Related

- [Suggested replies](/guide/ai-replies)
- [Summaries of unread messages](/guide/ai-summaries)
- [Rewrite what you type](/guide/ai-rewrite)
- [AI agents (MCP)](/guide/ai-agents)
- [Privacy](/privacy)
