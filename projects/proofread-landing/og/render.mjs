// node projects/proofread-landing/og/render.mjs [brand or id ...]: draws the share image of each brand and language, or of those given, on the built page (run node serve.mjs first).
// The only words are the ones of the interface: og/bars.mjs turns the text of the resume into bars. Resumedone shows its demo in the language of the page, the other brands a scene of their own: og/scenes.mjs. Run it again for a new brand or language. CHROME sets the browser.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { brands, pages } from "../project.mjs";
import { bars } from "./bars.mjs";
import { scene } from "./scenes.mjs";

const only = process.argv.slice(2), todo = brands.flatMap((brand) => pages.filter((p) => p.brands.includes(brand) && (!only.length || only.includes(brand) || only.includes(p.id))).map((p) => ({ ...p, brand })));
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "og-"));
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, ...(process.env.CHROME_FLAGS || "").split(" ").filter(Boolean), "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const browser = await new Promise((ok) => chrome.stderr.on("data", (d) => { const m = /ws:\/\/\S+/.exec(d); if (m) ok(m[0]); }));
const [tab] = (await (await fetch(`http://${new URL(browser).host}/json`)).json()).filter((t) => t.type === "page");
const ws = new WebSocket(tab.webSocketDebuggerUrl), waiting = new Map(); let id = 0, loaded;
await new Promise((ok) => (ws.onopen = ok));
ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) waiting.get(m.id)(m.result); else if (m.method === "Page.loadEventFired") loaded(); };
const send = (method, params = {}) => new Promise((ok) => { waiting.set(++id, ok); ws.send(JSON.stringify({ id, method, params })); });
const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 2, mobile: false });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] }); // the demo at rest, not waiting for its entrance
for (const { brand, route, og } of todo) {
const OUT = path.join(import.meta.dirname, "../assets/og", brand, og);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
const done = new Promise((ok) => (loaded = ok));
await send("Page.navigate", { url: `http://localhost:4810/proofread-landing/${brand}${route}` });
await done;
await run(brand !== "resumedone" ? `(async () => {
  document.body.innerHTML = ${JSON.stringify(scene(brand, JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "../src", brand + ".json"), "utf8"))))};
  const images = [...document.images]; images.forEach((x) => (x.loading = "eager"));
  await Promise.all([document.fonts.ready, ...images.map((x) => x.decode())]);
  await new Promise((ok) => setTimeout(ok, 200));
})()` : `(async () => {
  const demo = document.querySelector("[data-demo]");
  document.body.replaceChildren(demo);
  document.body.style.cssText = "position:relative;height:630px;overflow:hidden;background:radial-gradient(80% 110% at 85% 0, color-mix(in oklab, var(--bg-brand-solid) 45%, white), transparent 70%), linear-gradient(135deg, var(--bg-brand-solid), color-mix(in oklab, var(--bg-brand-solid) 78%, black))";
  // A window that runs off the page at the bottom and at the end of the line, so the panel and its first correction are large.
  demo.style.cssText = "position:absolute;top:50px;inset-inline-start:60px;width:1260px;height:700px;margin:0;border-radius:16px 0 0 0;box-shadow:0 0 0 1px rgb(20 40 70 / .08),0 40px 90px -20px rgb(6 24 60 / .6);zoom:1.08";
  if (document.documentElement.dir === "rtl") demo.style.borderRadius = "0 16px 0 0";
  demo.querySelector("[data-list]").style.scrollbarWidth = "none";
  await document.fonts.ready; await new Promise((ok) => setTimeout(ok, 200));
  (${bars})(demo.querySelector(".bp"));
})()`);
const { data } = await send("Page.captureScreenshot", { format: "jpeg", quality: 88 });
fs.writeFileSync(OUT, Buffer.from(data, "base64"));
console.log(`${brand} ${path.basename(OUT)}: ${Math.round(fs.statSync(OUT).size / 1024)} KB`);
}
chrome.kill();
process.exit();
