// SPDX-License-Identifier: Apache-2.0
// Copyright 2026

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
      if (!process.env.DISTROBOX_ENTER_PATH) {
        ctx.ui.setStatus("distrobox", undefined);
        return;
      }

      let name = process.env.DISTROBOX_CONTAINER_NAME;

      if (!name) {
        try {
          const containerenv = await readFile("/run/.containerenv", "utf8");
          const match = containerenv.match(/^name="([^"]+)"/m);
          if (match) name = match[1];
        } catch {
          // file not accessible
        }
      }

      if (!name) {
        name = process.env.HOSTNAME || "distrobox";
      }

      ctx.ui.setStatus(
        "distrobox",
        ctx.ui.theme.fg("muted", `📦 ${name.trim()}`),
      );
    } catch {
      ctx.ui.setStatus("distrobox", undefined);
    }
  };

  pi.on("session_start", async (_event, ctx) => {
    await updateStatus(ctx);
  });

  pi.on("turn_start", async (_event, ctx) => {
    await updateStatus(ctx);
  });

  pi.registerCommand("distrobox", {
    description: "Show current distrobox container name",
    handler: async (_args, ctx) => {
      if (process.env.DISTROBOX_ENTER_PATH) {
        const name =
          process.env.DISTROBOX_CONTAINER_NAME ||
          process.env.HOSTNAME ||
          "distrobox";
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
