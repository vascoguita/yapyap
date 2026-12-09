# AI agents (MCP)

AI agents such as Claude Code can connect to YapYap over MCP, the Model
Context Protocol. With a token you create, an agent can read your unread
chats and the open chat, write drafts in the message box and, only if you
allow it, send messages.

![Settings, on the Agents page: Let AI agents connect, the address agents connect to, the tokens and recent activity](/screenshots/guide/settings-agents.webp)

It is off until you turn it on, and only your own computer can reach it:
nothing on the network can connect. To run it on a server with no display,
see [Headless mode](/guide/headless).

## Turn it on

1. Open Settings: **File → Settings…** (on macOS, **YapYap → Settings…**)
   or <kbd>Ctrl</kbd>+<kbd>,</kbd> (<kbd>⌘</kbd><kbd>,</kbd> on macOS).
2. Choose **Agents**.
3. Turn on **Let AI agents connect**. YapYap shows the address agents
   connect to, such as `http://127.0.0.1:51234/mcp`, with **Copy**.

YapYap keeps the same port from then on. If another program uses it,
YapYap says so: choose **Pick Another Port**.

## Create a token

Every agent needs a token, which says exactly what that agent may do.

![The New token form: Name, Accounts, What it can do, Chats, Limits and Expires](/screenshots/guide/agent-token.webp)

1. Choose **Create Token…**.
2. Give it a **Name**, such as "Claude Code on this laptop".
3. Under **Accounts**, tick the WhatsApp accounts it may use.
4. Under **What it can do**, choose **Read Only** or **Read and Draft**, or
   tick what it may do yourself.
5. Under **Chats**, choose **All chats** or **Only these chats**, and list
   them (see [List chats](#list-chats)).
6. Set its **Limits** and when it **Expires**.
7. Choose **Create Token**.

YapYap shows the token once, with the command that adds it to Claude Code:

```bash
claude mcp add --transport http yapyap http://127.0.0.1:51234/mcp --header "Authorization: Bearer yapyap_mcp_…"
```

Copy it now: YapYap keeps only a fingerprint of the token and cannot show
it again. Other MCP clients connect over HTTP with the same
`Authorization` header.

## List chats

A token that opens chats or sends messages must list the chats it may
reach. For each chat:

1. Type its name exactly as WhatsApp shows it, its international number,
   such as `+44 7700 900123`, or both. **Use the Open Chat** fills in the
   name of the chat open in YapYap.
2. Choose **Add**.

Give a number when you can. With it, the agent opens the chat wherever it
is in WhatsApp, archived included, through WhatsApp's own chat link. That
reloads WhatsApp, so it takes a few seconds. With a name too, the agent can
find the chat when you ask about that person, such as "send Vasco a
message".

Anyone can add you to a group and name it like someone you know. So an
agent never opens a chat by a name that more than one chat has, and it
sends only to chats listed by their number.

## Let an agent send messages

A token with **Send messages, without asking you** sends without a click.
Before you allow it, know that:

::: warning
A message someone sends you can trick an agent into sending things you did
not want, and WhatsApp may ban numbers that send automatically. List only
the chats you trust it with: the list is what limits the harm.
:::

A token that sends must list its chats, at least one by its number, and
expires within 30 days. It sends only to the chats listed by number. By
default, YapYap notifies you each time it sends.

## Take access away

- Take a scope, an account or a chat away from a token with its **×**. A
  token can only be narrowed: for more, create a new one.
- **Revoke** ends a token at once.
- **Stop AI Agents** in the tray menu turns the server off at once.

## Options

The token form, in the order it shows:

| Option                           | What it does                                                                                                              | Default           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| **Name**                         | What you call the token, so you know it in the list                                                                       | Empty             |
| **Accounts**                     | The WhatsApp accounts it may use                                                                                          | The first account |
| **What it can do**               | Any of: see unread chats, read the open chat, open a chat it lists, read the message box, write drafts, and send messages | **Read Only**     |
| **Chats**                        | **All chats**, or **Only these chats**, by name, number or both. Up to 100                                                | All chats         |
| **Calls a minute**               | How often the agent may ask YapYap anything                                                                               | 60                |
| **Messages sent a minute**       | For a token that sends                                                                                                    | 5                 |
| **Messages sent a day**          | For a token that sends                                                                                                    | 100               |
| **Notify me each time it sends** | A notification each time the agent sends a message                                                                        | On                |
| **Expires**                      | **In 1 day**, **In 7 days**, **In 30 days**, **In 90 days** or **Never**                                                  | In 30 days        |

**Read Only** lets the agent see unread chats and read the open chat.
**Read and Draft** adds reading the message box and writing drafts. Each
limit can be **Unlimited**. You can keep up to 20 tokens.

## What agents can do

| Tool            | What it does                                                                          |
| --------------- | ------------------------------------------------------------------------------------- |
| `list_accounts` | Lists the accounts the token may use                                                  |
| `list_chats`    | Lists, or searches, the chats the token lists, with their numbers                     |
| `list_unread`   | Lists unread chats the token may reach                                                |
| `read_chat`     | Reads the open chat's latest messages, opening a listed chat first, by name or number |
| `read_draft`    | Reads what is typed in the message box                                                |
| `write_draft`   | Writes a draft in the message box, without sending it                                 |
| `send_message`  | Sends a message to a chat the token lists by its number                               |

An agent never sees a tool its token does not allow, and YapYap checks
every call against the token, whatever the agent asks for.

## Good to know

- When you ask an agent to message someone, it searches the token's chats
  with `list_chats`. When several match, such as two people called Vasco,
  it should ask you which one. YapYap never gives an agent a number you did
  not list.
- An agent never overwrites or sends what you are typing: if the message
  box has something in it, the agent has to wait.
- **Recent activity** lists what agents did since YapYap started: when,
  which token, which tool, in which account, and how it went. It is kept
  only until YapYap quits, and never with what agents read or wrote.
- [Headless mode](/guide/headless) keeps the server on for the whole run.
- The design and its security reasoning are in
  [ADR 0019](/adr/0019-mcp-server).

## Related

- [Headless mode](/guide/headless)
- [The AI assistant](/guide/ai-assistant)
- [Privacy](/privacy)
