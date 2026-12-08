#!/usr/bin/env node
/**
 * Capture project screenshots from live URLs using your installed Chrome/Edge.
 * No dependencies. Requires Node 22+ (global WebSocket).
 *
 *   npm run shots -- complygh=https://my-app.vercel.app omniguard=https://other.example.com
 *
 * Each `slug=url` writes public/projects/<slug>.jpg (1440x900 viewport, top of the page).
 * Then reference it in src/content/site.ts:  image: "/projects/complygh.jpg", liveUrl: "https://..."
 *
 * Options (env): WIDTH=1440 HEIGHT=900 WAIT_MS=3000 QUALITY=82 CHROME_PATH=/path/to/chrome
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const WIDTH = Number(process.env.WIDTH || 1440);
const HEIGHT = Number(process.env.HEIGHT || 900);
const WAIT_MS = Number(process.env.WAIT_MS || 3000);
const QUALITY = Number(process.env.QUALITY || 82);
const OUT_DIR = resolve("public", "projects");

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chromePath = CANDIDATES.find((p) => existsSync(p));
if (!chromePath) fail("Chrome or Edge not found. Set CHROME_PATH to its executable.");

const jobs = process.argv.slice(2).map((arg) => {
  const eq = arg.indexOf("=");
  if (eq < 1) fail(`Bad argument "${arg}". Use slug=https://url`);
  const slug = arg.slice(0, eq);
  const url = arg.slice(eq + 1);
  if (!/^[a-z0-9][a-z0-9-_]*$/i.test(slug)) fail(`Invalid slug "${slug}". Use letters, numbers, - or _.`);
  if (!/^https?:\/\//i.test(url)) fail(`"${url}" must start with http:// or https://`);
  return { slug, url };
});
if (jobs.length === 0) fail("Usage: npm run shots -- slug=https://url [slug2=https://url2 ...]");

mkdirSync(OUT_DIR, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9222 + Math.floor(Math.random() * 700);
const profile = join(tmpdir(), `shots-profile-${port}`);
const chrome = spawn(
  chromePath,
  ["--headless=new", `--remote-debugging-port=${port}`, "--no-first-run", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${profile}`, "about:blank"],
  { stdio: "ignore" }
);

async function main() {
  let wsUrl;
  for (let i = 0; i < 100 && !wsUrl; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      wsUrl = list.find((t) => t.type === "page")?.webSocketDebuggerUrl;
    } catch {
      /* browser still starting */
    }
    if (!wsUrl) await sleep(200);
  }
  if (!wsUrl) fail("Could not connect to the browser.");

  const ws = new WebSocket(wsUrl);
  await new Promise((r, j) => {
    ws.addEventListener("open", r);
    ws.addEventListener("error", j);
  });

  let id = 0;
  const pending = new Map();
  const loadWaiters = [];
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
    if (m.method === "Page.loadEventFired") loadWaiters.splice(0).forEach((w) => w());
  });
  const send = (method, params = {}) =>
    new Promise((r) => {
      const i = ++id;
      pending.set(i, r);
      ws.send(JSON.stringify({ id: i, method, params }));
    });

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });

  for (const { slug, url } of jobs) {
    process.stdout.write(`${slug}: ${url} ... `);
    const loaded = new Promise((r) => loadWaiters.push(r));
    await send("Page.navigate", { url });
    await Promise.race([loaded, sleep(25000)]);
    await sleep(WAIT_MS); // let fonts, hero animations and lazy content settle
    const res = await send("Page.captureScreenshot", { format: "jpeg", quality: QUALITY });
    if (!res.result?.data) {
      console.log("failed");
      continue;
    }
    const file = join(OUT_DIR, `${slug}.jpg`);
    writeFileSync(file, Buffer.from(res.result.data, "base64"));
    console.log(`saved public/projects/${slug}.jpg`);
  }
  ws.close();
}

function cleanup() {
  chrome.kill();
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {
    /* profile may still be locked on Windows; harmless temp data */
  }
}

function fail(msg) {
  console.error(msg);
  try {
    chrome?.kill();
  } catch {
    /* not started */
  }
  process.exit(1);
}

main()
  .catch((e) => console.error(e))
  .finally(() => {
    cleanup();
    process.exit(0);
  });
