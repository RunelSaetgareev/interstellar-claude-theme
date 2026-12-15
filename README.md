# Event horizon for Codex and Claude

A deep-space theme with amber accents, cool white text and a near-black background. Codex desktop uses a static palette. Claude adds an animated black hole and drifting stars.

## Codex desktop

Open [event-horizon.toml](codex/event-horizon.toml) and merge it into `~/.codex/config.toml` (or `$CODEX_HOME/config.toml` if set). Back up your existing appearance settings first.

If you already have a `[desktop]` section, set `appearanceTheme = "dark"` inside it. Add the `[desktop.appearanceDarkChromeTheme]` block at the end of the file, replacing any previous version of that block. Keep other desktop settings intact.

Restart the app if the colors don't change immediately. This preset changes the desktop interface, including diff and skill colors. It leaves terminal and syntax highlighting settings alone.

To undo, restore your previous appearance settings or remove the added theme block and `appearanceTheme` line.

## Claude

![Event horizon theme in the Claude desktop app](screenshots/theme.png)

A dark, cinematic theme for the Claude desktop app's Code tab. An animated black hole with a glowing accretion disk sits behind your conversation, with drifting stars, slow wandering nebula clouds, occasional shooting stars and dust orbiting the black hole. Panels are lightly frosted so the scene shows through, and messages sit on dark glass so text stays readable.

The nebulas run on the GPU and the app pauses the animation automatically if it ever runs too slowly. Under Reduce Motion the scene is shown still.

This is an unofficial fan-made theme inspired by the look of space films. It is not affiliated with any film studio, Anthropic or OpenAI.

### Install

At the prompt of a terminal Claude Code session:

```
/plugin install event-horizon --marketplace RunelSaetgareev/interstellar-claude-theme
```

Answer `y` to add the marketplace, then press Enter to install it for your user. From a shell instead:

```
claude plugin install event-horizon --marketplace RunelSaetgareev/interstellar-claude-theme
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `RunelSaetgareev/interstellar-claude-theme`, then Add plugin.

The theme applies to every new session after installing. It draws in the desktop and mobile apps; the terminal does not show themes.

### Uninstall

```
claude plugin uninstall event-horizon
```
