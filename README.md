# Event horizon: a deep-space theme for Claude

![Event horizon theme in the Claude desktop app](screenshots/theme.png)

A dark, cinematic theme for the Claude desktop app's Code tab. An animated black hole with a glowing accretion disk sits behind your conversation, with drifting stars, slow wandering nebula clouds, occasional shooting stars and dust orbiting the black hole. Panels are lightly frosted so the scene shows through, and messages sit on dark glass so text stays readable.

The nebulas run on the GPU and the app pauses the animation automatically if it ever runs too slowly. Under Reduce Motion the scene is shown still.

This is an unofficial fan-made theme inspired by the look of space films. It is not affiliated with any film studio or with Anthropic.

## Install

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

## Uninstall

```
claude plugin uninstall event-horizon
```
