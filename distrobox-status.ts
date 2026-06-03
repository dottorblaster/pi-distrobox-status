/**
 * Distrobox Status Extension
 *
 * Displays the current distrobox container name in pi's status bar.
 * Shows nothing when not inside a distrobox.
 *
 * Detection order:
 *   1. DISTROBOX_CONTAINER_NAME env var (set by distrobox)
 *   2. /run/.containerenv file (container runtime metadata)
 *   3. HOSTNAME env var (often set to container name)
 *
 * Place in ~/.pi/agent/extensions/ for auto-discovery.
 * Run `/reload` inside pi after adding.
 *
 * Copyright 2026
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { readFile } from "node:fs/promises";

export default function (pi: ExtensionAPI) {
	const updateStatus = async (ctx: {
		ui: {
			setStatus: (key: string, value: string | undefined) => void;
			theme: { fg: (token: string, text: string) => string };
		};
	}) => {
		try {
			// Check if we're inside a distrobox container
			// Distrobox always sets DISTROBOX_ENTER_PATH when entering a container
			if (!process.env.DISTROBOX_ENTER_PATH) {
				// Not in a distrobox, clear status
				ctx.ui.setStatus("distrobox", undefined);
				return;
			}

			// Get the container name — try several sources in order of reliability
			let name = process.env.DISTROBOX_CONTAINER_NAME;

			if (!name) {
				// Parse from /run/.containerenv (present in all container runtimes)
				try {
					const containerenv = await readFile("/run/.containerenv", "utf8");
					const match = containerenv.match(/^name="([^"]+)"/m);
					if (match) name = match[1];
				} catch {
					// File not accessible
				}
			}

			if (!name) {
				// Fallback to hostname
				name = process.env.HOSTNAME || "distrobox";
			}

			ctx.ui.setStatus("distrobox",
				ctx.ui.theme.fg("muted", `📦 ${name.trim()}`),
			);
		} catch {
			// On any error, clear the status silently
			ctx.ui.setStatus("distrobox", undefined);
		}
	};

	// Check on session start
	pi.on("session_start", async (_event, ctx) => {
		await updateStatus(ctx);
	});

	// Re-check on turn start to stay in sync with potential re-enters
	pi.on("turn_start", async (_event, ctx) => {
		await updateStatus(ctx);
	});

	// Register a /distrobox command to manually query status
	pi.registerCommand("distrobox", {
		description: "Show current distrobox container name",
		handler: async (_args, ctx) => {
			if (process.env.DISTROBOX_ENTER_PATH) {
				const name = process.env.DISTROBOX_CONTAINER_NAME
					|| process.env.HOSTNAME
					|| "distrobox";
				ctx.ui.notify(
					ctx.ui.theme.fg("muted", `📦 Inside distrobox: ${name.trim()}`),
					"info",
				);
			} else {
				ctx.ui.notify(
					ctx.ui.theme.fg("dim", "Not inside a distrobox container"),
					"info",
				);
			}
		},
	});
}
