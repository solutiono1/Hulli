/* Captures the landing page's product shot from the real running app.
 *
 * The shot on the landing page has to be the real /preview route rendered by
 * the real components, not a drawing of a dashboard. Chrome's one-shot
 * --screenshot flag never returns against the dev server, because the HMR
 * socket keeps the page from ever going idle, so this drives Chrome over the
 * DevTools Protocol and captures after a fixed settle delay instead.
 *
 * Usage (dev server must already be running):
 *   node scripts/shoot-preview.mjs [url] [outfile]
 */

import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const URL_TO_SHOOT = process.argv[2] ?? "http://localhost:3000/preview";
const OUT = process.argv[3] ?? "public/images/app-preview.png";
const PORT = 9333;
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    `--remote-debugging-port=${PORT}`,
    "--remote-allow-origins=*",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1.5",
    "--window-size=1920,1000",
    "--user-data-dir=" + process.env.TEMP + "/hulli-shot-profile",
    "about:blank",
  ],
  { stdio: "ignore" },
);

let ws;
try {
  let target;
  for (let i = 0; i < 40; i++) {
    await sleep(500);
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const targets = await res.json();
      target = targets.find((t) => t.type === "page");
      if (target) break;
    } catch {
      // Chrome is not listening yet.
    }
  }
  if (!target) throw new Error("Chrome never exposed a page target.");

  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    const resolver = pending.get(msg.id);
    if (resolver) {
      pending.delete(msg.id);
      resolver(msg.result);
    }
  });

  function send(method, params = {}) {
    const id = nextId++;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve) => pending.set(id, resolve));
  }

  await send("Page.enable");
  await send("Page.navigate", { url: URL_TO_SHOOT });
  // Fixed settle instead of waiting for idle: fonts, the sparkline and the
  // wallet polling all keep the network busy indefinitely in dev.
  await sleep(8000);

  const { data } = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
  });
  if (!data) throw new Error("Chrome returned no screenshot data.");

  writeFileSync(OUT, Buffer.from(data, "base64"));
  console.log(`Wrote ${OUT}`);
} finally {
  ws?.close();
  chrome.kill();
}
