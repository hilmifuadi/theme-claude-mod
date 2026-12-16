<p align="center">
  <img src="assets/banner.png" alt="Paper themes for Claude. Twelve cut-paper scenes shown as strips, with The Great Wave opened and the command /start-theme 0." width="100%">
</p>

<p align="center">
  <b>English</b> · <a href="README.id.md">Bahasa Indonesia</a>
</p>

# theme-claude-mod

If you keep the Claude desktop app open all day, you look at the same plain window all day. This mod puts a papercraft scene behind it and recolors the app to match: sidebar, text, message bubbles and headings.

```
/start-theme        The Great Wave
/start-theme 5      Koi pond
/start-theme off    back to Claude's own look
```

## The themes

![All twelve themes in light mode, numbered 0 to 11](assets/themes.png)

These are renders of the backgrounds, not screenshots of the app. In the app, Claude's panels sit on top of them.

| No. | Theme | What moves |
| --- | --- | --- |
| 0 | The Great Wave | waves, boats and spray, sheet by sheet |
| 1 | Red Fuji | the clouds |
| 2 | Snow at Kanbara | falling snow, the walkers |
| 3 | Sea diorama | fish and seaweed |
| 4 | Torii and sakura | falling petals |
| 5 | Koi pond | the koi |
| 6 | Kirigami valley | the clouds |
| 7 | Origami cranes | the cranes |
| 8 | Mega Mendung | the clouds, a batik pattern from Cirebon |
| 9 | Ukiyo-e wave | two waves and a cloud |
| 10 | Memphis pop | two zigzags |
| 11 | Scrapbook table | nothing, this one is still |

Every theme has a light and a dark version and follows the mode Claude is in.

## Install

**In the desktop app:** click **+** next to the prompt box, then **Plugins**, then **Add marketplace**. Enter `hilmifuadi/theme-claude-mod`, then choose **Add plugin**.

**In a terminal Claude Code session:**

```
/plugin install great-wave-papercraft --marketplace hilmifuadi/theme-claude-mod
```

**With git**, straight into your skills folder (PowerShell):

```powershell
git clone https://github.com/hilmifuadi/theme-claude-mod "$HOME\.claude\skills\great-wave-papercraft"
```

Then restart Claude or start a new session. The Great Wave appears on its own.

## Use

- `/start-theme N` switches the session you are in, with N from 0 to 11.
- Your last choice is remembered. New sessions start with it, including `off`.
- A number that does not exist changes nothing and prints the list.

The command answers in Indonesian. The numbers and `off` work the same in any language.

## How heavy is it?

The movement runs on the graphics card at 30 frames per second. An earlier version used CSS animation, and the CPU paid for it.

| Measured in a headless browser | CSS animation | This version |
| --- | --- | --- |
| CPU, themes 1 to 10 | 99 to 173% of one core | 16 to 22% of one core |

I measured this on one Windows laptop at 1530 x 1030, in Microsoft Edge and not inside Claude, so expect different numbers on your machine. Switching themes 132 times in the same setup did not make memory keep growing.

## Privacy and cost

The mod makes no network calls and reads none of your messages. It stores one value, the number of your last theme. Switching themes does not call the model.

## Limits

- Made for the Claude desktop app, and tried only on Windows. macOS, Linux and mobile are untested.
- Installing from the marketplace works with `claude plugin install` on Windows. The desktop app buttons have not been tried yet. I use the skills folder myself.
- On some graphics cards the app may decide to show the still picture.
- The code comments are in Indonesian.

## FAQ

<details>
<summary>Nothing changed after I installed it</summary>

Close Claude completely and open it again. Themes load when a session starts, so a session that was already open keeps its old look. If it still looks plain, type `/start-theme 0`.

</details>

<details>
<summary>The picture is there but it does not move</summary>

Number 11 never moves. For the others, wait a few seconds first, because the app shows the still picture before it starts the movement.

If it stays still, the app may have paused it. When Claude is closed while the background is moving, the app can read that as a graphics crash and hold the movement back for five minutes. Wait five minutes, then open the session again.

</details>

<details>
<summary>How do I run the git command? I have never used PowerShell</summary>

1. Press the Windows key, type `powershell`, and press Enter. A window with text opens.
2. Type `git --version` and press Enter. If you see a version number, continue. If you see an error, install Git from [git-scm.com](https://git-scm.com), then open PowerShell again.
3. Copy the `git clone` line from the Install section, right-click in the PowerShell window to paste it, and press Enter.
4. Restart Claude.

</details>

<details>
<summary>How do I remove it?</summary>

If you only want the plain look back, type `/start-theme off`.

If you installed it with git, delete the folder `.claude\skills\great-wave-papercraft` inside your user folder and restart Claude. If you installed it as a plugin, remove it from the Plugins list.

</details>

<details>
<summary>Can I use my own picture?</summary>

There is no option for that. Claude's themes accept vector drawings and not photos, so each scene here was cut and traced into shapes first.

</details>

## Credits

- Themes 0 and 1 come from prints by Katsushika Hokusai, theme 2 from a print by Utagawa Hiroshige. The scans are from [The Met's Open Access collection](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access). Each of the three shows its credit in the corner.
- `hooks/make-colors.js` is the color helper that ships with Claude Code for mods to copy.

This is an independent project, not made by Anthropic.

## License

[MIT](LICENSE)
