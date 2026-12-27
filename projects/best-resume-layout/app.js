import { CV, DEFAULTS, MIN_TEXT, PAPER, TEMPLATES, fit, generate, kept, layout } from "./resume.js";

const $ = (id) => document.getElementById(id), pane = $("pane"), out = $("pane-in");
const icon = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const s = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const start = () => ({ view: "idle", open: false, free: false, cv: "standard", now: layout("standard", "vienna", "a4", DEFAULTS), list: null, sel: 0, page: 0, asked: null, back: null, target: null, keepOver: false, peek: false });
let S, timer, pressed;

// ---- choices ----
const choice = () => ({ pages: val("pages"), columns: val("columns"), paper: val("paper") });
const val = (n) => document.querySelector(`input[name=${n}]:checked`).value;
const choose = (o) => { for (const [k, v] of Object.entries(o)) document.querySelector(`input[name=${k}][value="${v}"]`).checked = true; };
const line = (o) => [o.pages === "any" ? "any length" : s(+o.pages, "page"), o.columns === "any" ? "1 or 2 columns" : s(+o.columns, "column"), PAPER[o.paper].name].join(" · ");

// ---- resume pages on screen ----
function sheet(node, w, paper) {
  const P = PAPER[paper], box = document.createElement("div"), k = w / P.w, copy = node.cloneNode(true);
  box.className = "fit"; box.style.cssText = `width:${w}px;height:${Math.round(P.h * k)}px`;
  copy.style.transform = `scale(${k})`; box.append(copy);
  return box;
}
const label = (box, text) => { box.setAttribute("role", "img"); box.setAttribute("aria-label", text); return box; };

// ---- right side ----
function draw(enter = false) {
  const W = out.clientWidth - 2 * parseFloat(getComputedStyle(out).paddingLeft);
  out.className = `pane-in${enter ? " enter" : ""}`;
  pane.classList.toggle("show", S.view !== "idle" || S.peek);
  const small = matchMedia("(max-width:979px)").matches;
  $("form").inert = small && (S.view !== "idle" || S.peek);
  out.replaceChildren();
  ({ idle, loading, results, nofit, error })[S.view](W);
}
const html = (t) => { out.insertAdjacentHTML("beforeend", t); return out.lastElementChild; };
const closeBtn = (l) => `<button type="button" class="icon-btn pane-close" data-act="leave" aria-label="${l}">${icon("close")}</button>`;

function nowPages(W, cls = "") {
  const box = html(`<div class="now ${cls}"></div>`), w = Math.round(Math.min(W, Math.max(W * 0.79, 320), 640));
  S.now.pages.forEach((p, i) => box.append(label(sheet(p, w, S.now.paper), `Your resume, page ${i + 1} of ${S.now.count}`)));
}
function idle(W) {
  if (S.peek) html(`<div class="pane-head now-close"><span></span>${closeBtn("Close preview")}</div><div class="applied">${icon("tick")}<p>${TEMPLATES[S.now.id].name} applied: ${s(S.now.count, "page")}, ${PAPER[S.now.paper].name}</p><span><button type="button" class="link" data-act="undo">Undo</button></span></div>`);
  if (S.target && S.now.count > S.target && !S.keepOver) html(`<div class="over" role="alert">${icon("warn")}<p>Your CV now runs to ${s(S.now.count, "page")}. Nothing was cut.</p><span><button type="button" class="link" data-act="refit">Fit to ${s(S.target, "page")} again</button><button type="button" class="link" data-act="keep">Keep ${s(S.now.count, "page")}</button></span></div>`);
  nowPages(W);
  if (S.peek) html(`<div class="done"><button type="button" class="btn wide" data-act="leave">Continue editing</button></div>`);
}
function loading(W) {
  html(`<div class="pane-head"><div><h2>Creating 3 layouts for your CV…</h2><p>Your current CV stays as it is.</p></div><button type="button" class="link" data-act="cancel">Cancel</button></div>`);
  html(`<div class="thumbs wait" aria-hidden="true">${`<div class="thumb"><div class="sk" style="width:88px;height:124px"></div><div class="tx" style="flex:1;width:100%"><div class="sk" style="height:14px;width:80%"></div><div class="sk" style="height:12px;width:60%;margin-top:4px"></div></div></div>`.repeat(3)}</div>`);
  nowPages(W, "dim");
}
function results(W) {
  const r = S.list[S.sel], one = S.list.every((x) => x.count === S.list[0].count);
  html(`<div class="pane-head"><div><h2 tabindex="-1" id="res-title">Your layout options</h2><p>3 layouts tailored to your resume · ${line(S.asked)}</p></div>${closeBtn("Close layout options")}</div>`);
  if (JSON.stringify(S.asked) !== JSON.stringify(choice())) html(`<p class="stale">You changed your choices. Generate again to update these layouts.</p>`);
  const t = html(`<div class="thumbs" role="radiogroup" aria-label="Layout options"></div>`);
  S.list.forEach((x, i) => {
    const n = document.createElement("label"); n.className = "thumb";
    n.innerHTML = `<input type="radio" name="layout" value="${i}"${i === S.sel ? " checked" : ""}><span class="stack${x.count > 1 ? " two" : ""}" aria-hidden="true"></span><span class="tx"><b>${TEMPLATES[x.id].name}</b>${TEMPLATES[x.id].feel}<span class="tags"><span class="tag">${s(x.count, "page")}</span><span class="tag">${s(TEMPLATES[x.id].columns, "column")}</span></span></span>`;
    n.children[1].append(sheet(x.pages[0], 88, x.paper)); t.append(n);
  });
  const c = html(`<div class="compare"><div class="big" id="big"></div><div class="side-card"><div class="pager" id="pager"></div><h3 id="why-t">Why this layout</h3><ul class="why" id="why"></ul><div class="acts"><button type="button" class="btn" data-act="use">Use this layout</button><button type="button" class="btn line" data-act="continue">Continue editing</button></div></div></div>`);
  c.dataset.w = W; big();
}
function big(fade) {
  const r = S.list[S.sel], k = kept(r), T = TEMPLATES[r.id], a = S.asked, W = +out.querySelector(".compare").dataset.w;
  const w = Math.round(W + 48 > 600 ? Math.min(W - 16 - 212, 620) : Math.min(W, 480));
  const box = label(sheet(r.pages[S.page], w, r.paper), `${T.name} layout, page ${S.page + 1} of ${r.count}`);
  $("big").replaceChildren(box);
  if (fade) box.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 160, easing: "ease" });
  $("pager").innerHTML = `<button type="button" data-act="prev" aria-label="Previous page"${S.page ? "" : " disabled"}>${icon("left")}</button><span>${S.page + 1} / ${r.count}</span><button type="button" data-act="next" aria-label="Next page"${S.page + 1 < r.count ? "" : " disabled"}>${icon("right")}</button>`;
  const why = [
    a.pages === "any" ? `Fits on ${s(r.count, "page")}` : `Matches your ${a.pages}-page preference`,
    a.columns === "any" ? `Uses ${s(T.columns, "column")}` : `Uses ${s(T.columns, "column")} as requested`,
    `Body text is ${r.set.f}px. The minimum is ${MIN_TEXT}px`,
    ...(k.ok ? [`Keeps all your content: ${k.sections} sections, ${k.bullets} bullet points`] : []),
  ];
  $("why").innerHTML = why.map((x) => `<li>${icon("tick")}<span>${x}</span></li>`).join("");
}
function nofit(W) {
  const t = S.tight, want = +S.asked.pages;
  html(`<div class="message" role="alert"><div class="top">${icon("warn")}<div><h2>Your current content can't fit on ${s(want, "page")} without making it hard to read.</h2><p>At our smallest text size, ${t.set.f}px, it runs about ${s(t.linesOver, "line")} over. We didn't cut or change anything.</p></div></div>
    <div class="space"><h3>What takes the most space</h3><ul>${t.share.slice(0, 3).map(([k, v]) => `<li><span>${{ experience: "Work experience", education: "Education", summary: "Summary", achievements: "Achievements", skills: "Skills", contact: "Contact", tools: "Tools", languages: "Languages" }[k]}</span><i style="width:${v}%"></i><em>${v}%</em></li>`).join("")}</ul></div>
    <div class="acts"><button type="button" class="btn" data-act="two">Try 2 pages</button><button type="button" class="btn line" data-act="review">Review my content</button></div></div>`);
  nowPages(W);
}
function error(W) {
  html(`<div class="message" role="alert"><div class="top">${icon("warn")}<div><h2>We couldn't create your layout options right now.</h2><p>Your CV and your choices are unchanged.</p></div></div><div class="acts"><button type="button" class="btn" data-act="again">Try again</button><button type="button" class="btn line" data-act="cancel">Continue editing</button></div></div>`);
  nowPages(W);
}

// ---- left side ----
function form() {
  const T = TEMPLATES[S.now.id], done = S.back && S.target;
  $("card").setAttribute("aria-expanded", S.open);
  $("fold").classList.toggle("open", S.open); $("fold").inert = !S.open;
  $("card-text").className = done ? "ok" : "";
  $("card-text").innerHTML = done ? `${icon("tick")}${T.name} applied` : "Generate tailored layout options for your CV";
  $("card-go").classList.toggle("lock", S.free);
  $("card-go").firstElementChild.setAttribute("href", S.free ? "#i-lock" : "#i-go");
  $("card").setAttribute("aria-label", `Best resume layout. ${done ? `${T.name} applied` : "Generate tailored layout options for your CV"}${S.free ? ". For subscribers" : ""}`);
  const g = $("generate"), busy = S.view === "loading";
  g.setAttribute("aria-disabled", busy);
  g.innerHTML = busy ? `<i class="spin"></i><span>Creating 3 layouts…</span>` : S.free ? `${icon("lock")}<span>Upgrade to generate</span>` : `${icon("spark")}<span>Generate my best layouts</span>`;
  $("helper").textContent = S.free ? "Best resume layout is for subscribers. We keep your choices while you upgrade." : "You can keep editing fonts, spacing, colors and content after choosing a layout.";
  const seen = S.view === "idle" && S.list;
  $("applied").hidden = !(S.view === "idle" && (done || S.list));
  $("applied-text").textContent = done ? `${T.name} applied: ${s(S.now.count, "page")}, ${s(T.columns, "column")}, ${PAPER[S.now.paper].name}` : "Your 3 layouts are ready";
  $("undo").hidden = !done;
  $("see").hidden = !seen; $("see").textContent = done ? "See other layouts" : "See layouts";
  $("f-template").innerHTML = Object.entries(TEMPLATES).map(([id, x]) => `<option value="${id}"${id === S.now.id ? " selected" : ""}>${x.name}</option>`).join("");
  $("f-title").firstElementChild.textContent = `${T.fonts[0]} (default)`; $("f-body").firstElementChild.textContent = `${T.fonts[1]} (default)`;
  $("accents").innerHTML = T.accents.map((c, i) => `<button type="button" data-accent="${i}" aria-label="Accent color ${i + 1}" aria-pressed="${i === S.now.accent}" class="${c.split(" ")[0] > 200 ? "pale" : ""}" style="background:rgb(${c})"><svg viewBox="0 0 14.9 12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.9 5.8l3.8 3.8 7.8-8.1"/></svg></button>`).join("");
  for (const k of ["f", "sg", "eg"]) { $(`s-${k}`).value = S.now.set[k]; $(`o-${k}`).textContent = `${S.now.set[k]}px`; }
  $("entries").innerHTML = CV[S.cv].experience.map((e) => `<li><span><b>${e.role}</b><small>${e.org}, ${e.dates}</small></span><em>${s(e.bullets.length, "bullet point")}</em></li>`).join("");
}
const render = (enter) => { form(); draw(enter); };
const say = (t) => { $("live").textContent = t; };

// ---- actions ----
function open(on) {
  if (on && !S.open && !S.list && !S.target) choose({ pages: S.now.count > 1 && fit(S.cv, "vienna", val("paper"), 1) ? 1 : "any" });
  S.open = on; form();
}
function run({ hold = false, fail = false } = {}) {
  clearTimeout(timer);
  S.asked = choice(); S.view = "loading"; S.peek = false; render(); pane.scrollTop = 0; say("Creating 3 layouts for your CV");
  if (!hold) timer = setTimeout(() => finish(fail), 1800);
}
function finish(fail) {
  clearTimeout(timer);
  if (fail) { S.view = "error"; render(); return; }
  const g = generate(S.cv, S.asked);
  S.list = g.list; S.tight = g.tight; S.sel = 0; S.page = 0; S.view = g.list ? "results" : "nofit";
  render(true); pane.scrollTop = 0;
  if (g.list) say(`3 layouts ready. ${line(S.asked)}`);
}
function change(set, extra = {}) { // a manual edit, after or without a generated layout
  const n = { id: S.now.id, paper: S.now.paper, accent: S.now.accent, ...extra };
  S.now = layout(S.cv, n.id, n.paper, { ...S.now.set, ...set }, n.accent);
  if (S.now.count <= (S.target || 0)) S.keepOver = false;
  if (S.view !== "idle" && S.view !== "results") { clearTimeout(timer); S.view = "idle"; }
  form(); if (S.view === "idle") draw();
}
function use() {
  const r = S.list[S.sel], from = out.querySelector(".big .fit").getBoundingClientRect();
  S.back = S.back || { now: S.now }; S.now = r; S.target = r.count; S.keepOver = false; S.view = "idle"; S.peek = matchMedia("(max-width:979px)").matches; S.open = true;
  render(); pane.scrollTop = 0; say(`${TEMPLATES[r.id].name} layout applied`);
  // The chosen page grows into the normal preview, so it is clear that this is now the CV.
  const to = out.querySelector(".now .fit");
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
    const b = to.getBoundingClientRect();
    to.animate([{ transformOrigin: "0 0", transform: `translate(${from.left - b.left}px,${from.top - b.top}px) scale(${from.width / b.width})` }, { transformOrigin: "0 0", transform: "none" }], { duration: 300, easing: "cubic-bezier(.645,.045,.355,1)" });
  }
  if (!S.peek) $("undo").focus({ preventScroll: true });
}
const leave = () => { clearTimeout(timer); S.view = "idle"; S.peek = false; render(); $("card").focus({ preventScroll: true }); };
const acts = {
  use, leave, undo: () => undo(), cancel: leave, continue: leave,
  prev() { S.page--; big(); }, next() { S.page++; big(); },
  again: () => run(),
  two() { choose({ pages: 2 }); run(); },
  review() { leave(); const top = $("exp"); top.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); top.focus({ preventScroll: true }); },
  keep() { S.keepOver = true; draw(); },
  refit() { const r = fit(S.cv, S.now.id, S.now.paper, S.target, S.now.accent); if (r) { S.now = r; render(); say(`Back to ${s(r.count, "page")}`); } else { S.asked = { ...choice(), pages: S.target }; finish(); } },
};
out.addEventListener("click", (e) => { const b = e.target.closest("[data-act]"); if (b) { mark(null); acts[b.dataset.act](); } });
out.addEventListener("pointerdown", () => { pressed = true; }); out.addEventListener("keydown", () => { pressed = false; });
out.addEventListener("change", (e) => { if (e.target.name === "layout") { S.sel = +e.target.value; S.page = 0; big(pressed); say(`${TEMPLATES[S.list[S.sel].id].name}, ${s(S.list[S.sel].count, "page")}`); } });
$("card").onclick = () => { mark(null); open(!S.open); };
$("collapse").onclick = () => { open(false); $("card").focus(); };
$("panel").addEventListener("submit", (e) => {
  e.preventDefault(); if (S.view === "loading") return; mark(null);
  if (S.free) { S.free = false; form(); $("helper").textContent = "Prototype: the existing Checkout opens here. You are now back as a subscriber, with your choices kept."; say($("helper").textContent); return; }
  run();
});
$("panel").addEventListener("change", () => { if (S.view === "results") draw(); });
const undo = () => { S.peek = false; S.now = S.back.now; S.back = null; S.target = null; render(); say("Layout undone"); $("card").focus({ preventScroll: true }); };
$("undo").onclick = undo;
$("see").onclick = () => { S.view = "results"; render(); pane.scrollTop = 0; $("res-title").focus(); };
$("f-template").onchange = (e) => change({}, { id: e.target.value, accent: 0 });
$("accents").onclick = (e) => { const b = e.target.closest("[data-accent]"); if (b) { const i = +b.dataset.accent; change({}, { accent: i }); $("accents").children[i].focus(); } };
$("sizes-toggle").onclick = () => sizes($("sizes").hidden);
const sizes = (on) => { $("sizes").hidden = !on; $("sizes-toggle").setAttribute("aria-expanded", on); $("sizes-toggle").textContent = `${on ? "Hide" : "Show"} font and size settings`; };
for (const k of ["f", "sg", "eg"]) $(`s-${k}`).oninput = (e) => change({ [k]: +e.target.value });
$("sizes").onclick = (e) => { const b = e.target.closest("[data-step]"); if (!b) return; const [k, d] = b.dataset.step.split(","), i = $(`s-${k}`); change({ [k]: Math.min(+i.max, Math.max(+i.min, Math.round((S.now.set[k] + +d) * 10) / 10)) }); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && S.view === "results") leave(); });

// ---- review bar: every state, reached the way a user reaches it ----
const set = (o = {}) => { clearTimeout(timer); S = { ...start(), ...o }; if (S.cv !== "standard") S.now = layout(S.cv, "vienna", "a4", DEFAULTS); sizes(false); choose({ pages: 1, columns: 2, paper: "a4" }); $("form").scrollTop = 0; };
const toCard = () => { if (matchMedia("(max-width:979px)").matches && S.view === "idle" && !S.peek) $("panel").scrollIntoView({ block: "center" }); };
const go = (o) => { choose(o); S.open = true; S.asked = choice(); finish(); };
const STATES = {
  closed: ["Closed", () => { set(); render(); }],
  options: ["Options", () => { set({ open: true }); render(); }],
  loading: ["Loading", () => { set({ open: true }); run({ hold: true }); }],
  results: ["Results", () => { set(); go({}); }],
  "two-pages": ["2 pages", () => { set(); go({ pages: 2, columns: 1, paper: "letter" }); }],
  "no-fit": ["Can't fit 1 page", () => { set({ cv: "long" }); go({}); }],
  error: ["Error", () => { set({ open: true }); S.asked = choice(); finish(true); }],
  applied: ["Applied", () => { set(); go({}); use(); }],
  "over-limit": ["Edited past 1 page", () => { set(); go({}); use(); sizes(true); change({ f: 13.5 }); $("sizes").scrollIntoView({ block: "center" }); }],
  free: ["Free user", () => { set({ open: true, free: true }); render(); }],
};
$("states").innerHTML = Object.entries(STATES).map(([k, [l]]) => `<button type="button" data-state="${k}">${l}</button>`).join("");
function mark(k) { for (const b of $("states").children) b.setAttribute("aria-pressed", b.dataset.state === k); }
function show(k) { mark(k); STATES[k][1](); toCard(); $("states").querySelector(`[data-state="${k}"]`).scrollIntoView({ block: "nearest", inline: "nearest" }); }
$("states").onclick = (e) => { const k = e.target.dataset.state; if (k) { try { history.replaceState(null, "", `#${k}`); } catch {} show(k); } };
addEventListener("hashchange", () => { const k = location.hash.slice(1); if (STATES[k]) show(k); });

// Page counts depend on the resume fonts, so wait for them.
await Promise.all(["R Montserrat", "R Lato", "R Open", "R Plex"].flatMap((f) => [400, 700].map((w) => document.fonts.load(`${w} 12px "${f}"`)))).catch(() => {});
show(STATES[location.hash.slice(1)] ? location.hash.slice(1) : "closed");
let width = innerWidth;
addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; draw(); } });
