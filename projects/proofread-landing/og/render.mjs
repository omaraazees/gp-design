// node projects/proofread-landing/og/render.mjs [brand or id ...]: draws the share image of each brand and language, or of those given, from the hero of the built page (run node serve.mjs first).
// Resumedone shows only the demo, so it needs no translation. The other brands are in English only and show their hero with its headline. Run it again for a new brand or language. CHROME sets the browser.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { brands, pages } from "../project.mjs";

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
  const hero = document.querySelector(".hx");
  document.querySelectorAll(".pr-header, .hx-crumbs, .hx ~ *, .pr-footer, .hx .pr-ctas, .pr-sticky").forEach((el) => el.remove());
  document.documentElement.style.setProperty("--head", "0px");
  hero.style.setProperty("--landing-cta-height", "0px"); // the buttons are gone, so is their place
  await document.fonts.ready;
  await Promise.all([...hero.querySelectorAll("img")].map((x) => x.decode()));
  await new Promise((ok) => setTimeout(ok, 4000)); // until the mistakes in the resume are corrected
})()` : `(async () => {
  const demo = document.querySelector("[data-demo]");
  document.body.replaceChildren(demo);
  document.body.style.cssText = "height:630px;display:grid;place-items:center;overflow:hidden;background:var(--dashboard-bg)";
  demo.style.cssText = "width:1364px;height:716px;margin:0;border-radius:0;box-shadow:none;zoom:.88";
  demo.querySelector("[data-list]").style.scrollbarWidth = "none";
  await document.fonts.ready;
})()`);
const { data } = await send("Page.captureScreenshot", { format: "jpeg", quality: 88 });
fs.writeFileSync(OUT, Buffer.from(data, "base64"));
console.log(`${brand} ${path.basename(OUT)}: ${Math.round(fs.statSync(OUT).size / 1024)} KB`);
}
chrome.kill();
process.exit();
