# pi-distrobox-status

A pi extension that shows the current distrobox container name in the status bar.

## Project Structure

- `distrobox-status.ts` — single-file pi extension
- `package.json` — pi package manifest (for npm/git distribution)
- `LICENSE` — Apache 2.0
- `README.md` — docs
- `AGENTS.md` — this file

## How It Works

The extension registers a handler on `session_start` and `turn_start` that:

1. Checks the `DISTROBOX_ENTER_PATH` env var to detect if we're inside a distrobox
2. Resolves the container name via `DISTROBOX_CONTAINER_NAME` → `/run/.containerenv` → `HOSTNAME`
3. Calls `ctx.ui.setStatus("distrobox", ...)` to show/hide the themed indicator in pi's footer

It also registers a `/distrobox` command for manual queries.

## Key Dependencies

- `@earendil-works/pi-coding-agent` — types (`ExtensionAPI`)
- `node:fs/promises` — reading `/run/.containerenv`

## Theme Integration

The status text is styled with `ctx.ui.theme.fg("muted", ...)` so it matches other status bar items (model, cwd, context usage). No raw color codes.

## Development

Edit `distrobox-status.ts`, then run `/reload` inside pi or restart pi to test changes.

The extension is symlinked at `~/.pi/agent/extensions/distrobox-status.ts` pointing to this repo.

## Commits

Use [conventional commits](https://www.conventionalcommits.org/):

| Prefix   | When to use                     |
|----------|----------------------------------|
| `feat:`  | New features                    |
| `fix:`   | Bug fixes                       |
| `refactor:` | Code restructuring          |
| `docs:`  | Documentation changes           |
| `chore:` | Tooling, formatting, config     |
| `build:` | Build system, dependencies      |
| `test:`  | Tests                           |

Example: `feat: add distrobox status indicator in footer`
