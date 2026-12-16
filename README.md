<p align="center">
  <img src="assets/banner.png" alt="Paper themes for Claude. Twelve cut-paper scenes as strips, each with its pixel mascot standing on a chat box, and the command /start-theme 0." width="100%">
</p>

<p align="center">
  <b>English</b> · <a href="README.id.md">Bahasa Indonesia</a>
</p>

# theme-claude-mod

If you keep the Claude desktop app open all day, you look at the same plain window all day. This mod puts a papercraft scene behind it, redraws the chat bubbles as objects from that scene, and adds a small pixel mascot that stands on the message box.

```
/start-theme        The Great Wave
/start-theme 5      Koi pond
/start-theme off    back to Claude's own look
```

## The themes

![All twelve themes, each shown as a small chat window with its bubbles and mascot](assets/themes.jpg)

These are renders made from the mod's own drawings, not screenshots of the app. Every theme comes in light and dark. The picture alternates between the two.

| No. | Theme | Your message | Claude's reply | What moves |
| --- | --- | --- | --- | --- |
| 0 | The Great Wave | indigo paper with a wave pattern | washi sheet with a porcelain seal | waves, boats and spray |
| 1 | Red Fuji | luggage tag | pop-up card | the clouds |
| 2 | Snow at Kanbara | paper lantern | snowy house | falling snow, the walkers |
| 3 | Sea diorama | clownfish | aquarium | fish and seaweed |
| 4 | Torii and sakura | ema, a wooden prayer plaque | torii gate | falling petals |
| 5 | Koi pond | lily pad | bamboo frame | the koi |
| 6 | Kirigami valley | card with folded pines | box of layered hills | the clouds |
| 7 | Origami cranes | folded red paper | folded sheet with a crane | the cranes |
| 8 | Mega Mendung | blue batik cloud | red and gold batik cloud | the clouds, a pattern from Cirebon |
| 9 | Ukiyo-e wave | a piece of sea | woodblock print | two waves and a cloud |
| 10 | Memphis pop | comic balloon | 1980s computer window | two zigzags |
| 11 | Scrapbook table | sticky note | taped paper | nothing, this one is still |

## The mascots

![The twelve mascots, switching between idle, thinking, using a tool and writing](assets/mascots.gif)

The mascot shows what Claude is doing. It has one routine for thinking, one for using a tool and one for writing. When nothing is running it breathes, blinks, looks around and has a habit of its own.

| No. | Mascot | What it is | While Claude uses a tool |
| --- | --- | --- | --- |
| 0 | Chidori | a plover | pecks at a paper scroll |
| 1 | Nasubi | an eggplant, lucky to dream about in Japan | swings a pickaxe at a rock |
| 2 | Yuki-usagi | a snow rabbit | shovels snow |
| 3 | Tako | an octopus with a headband | repairs a tiny submarine |
| 4 | Kitsune | a shrine fox | sweeps up petals |
| 5 | Kappa | a river creature with water on its head | fishes for koi |
| 6 | Tanuki | a raccoon dog with a leaf on its head | waters a pine until it grows |
| 7 | Mike-neko | a calico cat | folds a paper crane |
| 8 | Liman | an elephant in a batik head cloth | draws batik with a canting |
| 9 | Kujira | a small whale | lifts a boat on its spout |
| 10 | Tivi | a robot with a TV for a head | stacks blocks |
| 11 | Selo | a snail with a roll of tape for a shell | cuts a paper star |

- **Drag** it anywhere above the message box. It remembers the spot and turns to face the chat.
- **Click** it and it walks home and switches to the next color mode.

## Color modes

![The same theme in light, dark, and the two mixed modes](assets/modes.jpg)

Each click on the mascot moves to the next of five modes: follow the app, dark, light, dark app over a light scene, light app over a dark scene.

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
- Your last theme, color mode and mascot position are remembered. New sessions start with them, including `off`.
- A number that does not exist changes nothing and prints the list.

The command answers in Indonesian. The numbers and `off` work the same in any language.

## How heavy is it?

The background moves only while Claude is working. It starts and stops over four seconds, then the app goes back to a still picture.

| What the Claude app uses in total | CPU | GPU |
| --- | --- | --- |
| Theme off, idle | 2.8% | 0.3% |
| Theme on, idle | 2.2% | 0.5% |
| Theme on, Claude working | 11% | 34 to 45% |
| Theme on, Claude working, power efficiency mode | 6 to 12% | 3 to 6% |

Measured on one Windows laptop, a Core i7-1165G7 with Iris Xe graphics, in a few short runs. The figures cover all of Claude, not only the theme. Expect different numbers on yours.

On Windows the background also stays still when the power mode is **Best power efficiency** or the battery saver is on. Plug the charger in or out while Claude is working and it adjusts within about ten seconds. The mascot keeps moving.

## Privacy and cost

The mod makes no network calls and does not read or store your messages. It stores three values on your computer: theme, color mode and mascot position. On Windows it reads the power settings every five seconds while Claude is working. Switching themes does not call the model.

## Limits

- Made for the Claude desktop app, and tried only on Windows. macOS, Linux and mobile are untested.
- The stop in power efficiency mode was tested on a real laptop. The battery saver check has only passed its automated test.
- Installing from the marketplace works with `claude plugin install` on Windows. The desktop app buttons have not been tried yet. I use the skills folder myself.
- In the two mixed color modes, some small text that the app draws straight on the scene can be hard to read.
- In a very short or narrow window the mascot hides.
- On some graphics cards the app may decide to show the still picture.
- The code comments are in Indonesian.

## FAQ

<details>
<summary>Nothing changed after I installed it</summary>

Close Claude completely and open it again. Themes load when a session starts, so a session that was already open keeps its old look. If it still looks plain, type `/start-theme 0`.

</details>

<details>
<summary>The picture is there but it does not move</summary>

The background is meant to be still until Claude starts working, so send a message first. Number 11 never moves. On Windows, check that the power mode is not **Best power efficiency** and that the battery saver is off.

If it still does not move, the app may have paused it. When Claude is closed while the background is moving, the app can read that as a graphics crash and hold the movement back for five minutes. Wait five minutes, then open the session again.

</details>

<details>
<summary>Can I hide the mascot?</summary>

There is no switch for that yet. You can drag it out of your way, and it stays where you leave it.

</details>

<details>
<summary>How do I run the git command? I have never used PowerShell</summary>

1. Press the Windows key, type `powershell`, and press Enter. A window with text opens.
2. Type `git --version` and press Enter. If you see a version number, continue. If you see an error, install Git from [git-scm.com](https://git-scm.com), then open PowerShell again.
3. Copy the `git clone` line from the Install section, right-click in the PowerShell window to paste it, and press Enter.
4. Restart Claude.

</details>

<details>
<summary>How do I update or remove it?</summary>

If you installed it with git, update it with this command, then restart Claude:

```powershell
git -C "$HOME\.claude\skills\great-wave-papercraft" pull
```

To go back to the plain look, type `/start-theme off`. To remove a git install, delete the folder `.claude\skills\great-wave-papercraft` inside your user folder and restart Claude. If you installed it as a plugin, remove it from the Plugins list.

</details>

<details>
<summary>Can I use my own picture?</summary>

There is no option for that. Claude's themes accept vector drawings and not photos, so each scene here was cut and traced into shapes first.

</details>

## Credits

- Themes 0 and 1 come from prints by Katsushika Hokusai, theme 2 from a print by Utagawa Hiroshige. The scans are from [The Met's Open Access collection](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access). In the app, each of the three shows its credit in the corner.
- `hooks/make-colors.js` is the color helper that ships with Claude Code for mods to copy.

This is an independent project, not made by Anthropic.

## License

[MIT](LICENSE)
