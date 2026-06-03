# pi-distrobox-status

A [pi](https://github.com/earendil-works/pi) extension that displays the current [distrobox](https://github.com/89luca89/distrobox) container name in pi's status bar.

When inside a distrobox container, shows `📦 container-name` styled with the active theme's `muted` color — matching the look of other status items (model name, cwd, context usage).

When outside a distrobox, nothing is shown.

## Installation

### Auto-discovery (symlink)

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

## Files

- `distrobox-status.ts` — the extension
- `README.md` — this file
