# pi-distrobox-status

A [pi](https://github.com/earendil-works/pi) extension that displays the current [distrobox](https://github.com/89luca89/distrobox) container name in pi's status bar.

When inside a distrobox container, shows `📦 container-name` styled with the active theme's `muted` color — matching the look of other status items (model name, cwd, context usage).

When outside a distrobox, nothing is shown.

## Installation

### Via pi install (recommended for published packages)

```bash
pi install git:github.com/dottorblaster/pi-distrobox-status
```

Or after publishing to npm:

```bash
pi install npm:pi-distrobox-status
```

Then run `/reload` inside pi.

### Local development (symlink)

```bash
ln -s ~/projects/pi-distrobox-status/distrobox-status.ts ~/.pi/agent/extensions/distrobox-status.ts
```

Then run `/reload` inside pi, or restart pi.

### Via settings.json

Add to `~/.pi/settings.json` or `.pi/settings.json`:

```json
{
  "extensions": ["~/projects/pi-distrobox-status/distrobox-status.ts"]
}
```

## Detection

The extension checks for distrobox in this order:

1. `DISTROBOX_CONTAINER_NAME` env var — set by distrobox itself
2. `/run/.containerenv` — parses the container runtime metadata file
3. `HOSTNAME` env var — fallback

## Commands

- `/distrobox` — shows a notification with the current container status

## Publishing

This is a [pi package](https://pi.dev/packages). Publish to npm:

```bash
npm publish
```

Then anyone can install it:

```bash
pi install npm:pi-distrobox-status
```

## Files

- `distrobox-status.ts` — the extension
- `package.json` — pi package manifest for distribution
- `README.md` — this file
- `LICENSE` — Apache 2.0
- `AGENTS.md` — agent context
