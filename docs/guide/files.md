# Downloads and files

Files you download from WhatsApp go straight to your Downloads folder, and
YapYap tells you when each one is done. You can pick another folder, be
asked each time, and follow your downloads in a window of their own.

![Settings, Downloads page](/screenshots/guide/settings-downloads.webp)

## Download a file

Download a photo, video or document in WhatsApp as usual. YapYap saves it to
your Downloads folder and shows a notification when it is done, such as
“Downloaded report.pdf to your Downloads folder.” If a download fails, the
notification says so.

A file is never replaced. If your folder already has a `photo.jpg`, the new
one is saved as `photo (1).jpg`.

## Save files to another folder

1. Open **File → Settings…** (on macOS, **YapYap → Settings…**), or press
   <kbd>Ctrl</kbd>+<kbd>,</kbd> (<kbd>⌘</kbd><kbd>,</kbd> on macOS).
2. Choose **Downloads**.
3. Next to **Save files to**, click **Change…** and pick a folder.

To go back to your Downloads folder, click **Use Downloads Folder**. If the
folder you picked is ever gone, files go to your Downloads folder again.

## Choose where to save each file

1. Open **Settings → Downloads**.
2. Turn on **Ask where to save each file**.

Now every download shows a save window first, starting in the folder you
last chose.

## Open files when they finish

1. Open **Settings → Downloads**.
2. Turn on **Open files when they finish downloading**.

YapYap then opens PDFs, pictures, sound, video and plain text in their usual
app. Anything else is only saved, including programs, scripts, installers
and office documents. That way, a file someone sends you can never start a
program by itself.

## Follow your downloads

Open **Window → Downloads…**, or press <kbd>Ctrl</kbd>+<kbd>J</kbd>
(<kbd>⇧</kbd><kbd>⌘</kbd><kbd>J</kbd> on macOS).

![The Downloads window listing this session's downloads](/screenshots/guide/downloads.webp)

The **Downloads** window lists this session's downloads with their
progress. For each one you can:

- **Pause** or **Resume** it while it downloads.
- **Cancel** it while it downloads.
- **Show in Folder** once it is done.

**Clear Finished** empties the list. The files stay where they are. YapYap
keeps the list only while it runs.

## Paste images into a chat

Paste images straight into a chat with <kbd>Ctrl</kbd>+<kbd>V</kbd>
(<kbd>⌘</kbd><kbd>V</kbd> on macOS):

- screenshots,
- images copied in a browser,
- and, on Linux, image files copied in your file manager.

## Play voice notes and videos

Voice notes, videos, GIFs and status videos play with sound in every YapYap
package, including the AppImage and Flatpak. There is nothing extra to
install: YapYap brings what WhatsApp needs.

## Options

These are in **Settings → Downloads**, in this order:

| Option                                      | What it does                                                                                                     | Default               |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------- |
| **Ask where to save each file**             | Off saves files straight to the folder below. On asks each time, starting in the folder you last chose.          | Off                   |
| **Save files to**                           | Where files go when YapYap does not ask. **Change…** picks a folder.                                             | Your Downloads folder |
| **Open files when they finish downloading** | Opens PDFs, pictures, sound, video and text in their usual app. Anything that could run a program is only saved. | Off                   |

**Save files to** shows faded while **Ask where to save each file** is on,
since YapYap then asks instead.

## Good to know

- File names are cleaned up so they are safe on every system: folder parts,
  and characters Windows does not allow, are removed.
- WhatsApp cannot read your clipboard. It can only copy to it while you use
  its window, as when you copy a message.
- YapYap itself only writes to the clipboard when you click one of its
  **Copy** buttons.

## Related

- [Keyboard shortcuts](/guide/shortcuts)
- [Every setting](/guide/settings)
