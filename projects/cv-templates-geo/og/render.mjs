// node og/render.mjs [output folder]: draws the share images from og.html with the installed Chrome.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const here = import.meta.dirname, out = process.argv[2] || path.join(here, "../assets/og");
const NAMES = { uk: "cv-templates-uk", ae: "cv-templates-uae", us: "resume-templates-us", au: "resume-templates-australia" };
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "og-"));
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const browser = await new Promise((ok) => chrome.stderr.on("data", (d) => { const m = /ws:\/\/\S+/.exec(d); if (m) ok(m[0]); }));
const [tab] = (await (await fetch(`http://${new URL(browser).host}/json`)).json()).filter((t) => t.type === "page");
const ws = new WebSocket(tab.webSocketDebuggerUrl), waiting = new Map(); let id = 0, loaded;
await new Promise((ok) => (ws.onopen = ok));
ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) waiting.get(m.id)(m.result); else if (m.method === "Page.loadEventFired") loaded(); };
const send = (method, params = {}) => new Promise((ok) => { waiting.set(++id, ok); ws.send(JSON.stringify({ id, method, params })); });
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 4, mobile: false });
for (const brand of ["resumedone", "cv-lite", "cv-elevator", "elegant-cv"]) for (const [page, name] of Object.entries(NAMES)) {
  const done = new Promise((ok) => (loaded = ok));
  await send("Page.navigate", { url: `file://${encodeURI(path.join(here, "og.html"))}?page=${page}&brand=${brand}` });
  await done;
  await new Promise((ok) => setTimeout(ok, 400));
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  // Drawn at 4x and reduced to 2x, because Chrome renders tilted text softly at its final size.
  const { result } = await send("Runtime.evaluate", { awaitPromise: true, returnByValue: true, expression: `(async () => {
    const image = new Image(); image.src = "data:image/png;base64,${data}"; await image.decode();
    const canvas = Object.assign(document.createElement("canvas"), { width: 2400, height: 1260 }), draw = canvas.getContext("2d");
    draw.imageSmoothingQuality = "high"; draw.drawImage(image, 0, 0, 2400, 1260);
    return canvas.toDataURL("image/jpeg", 0.92).split(",")[1];
  })()` });
  fs.mkdirSync(path.join(out, brand), { recursive: true });
  fs.writeFileSync(path.join(out, brand, `${name}.jpg`), Buffer.from(result.value, "base64"));
  console.log(`${brand}/${name}.jpg`);
}
ws.close();
chrome.once("exit", () => fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }));
chrome.kill();
