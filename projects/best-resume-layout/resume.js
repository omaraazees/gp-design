// Resume engine of the prototype: the Budapest template in six layouts, real pagination, and a fit search.
// Nothing here is faked: page counts, text sizes and section shares are measured in the browser.

export const MIN_TEXT = 11; // px, smallest body text a generated layout may use. The product default is 12.
export const PAPER = { a4: { name: "A4", w: 794, h: 1123 }, letter: { name: "US Letter", w: 816, h: 1056 } };

const job = (role, org, place, dates, bullets) => ({ role, org, place, dates, bullets });
const base = {
  name: "Alex Morgan", title: "Chief Product Officer",
  contact: ["alex.morgan@example.com", "+33 1 23 45 67 89", "Paris, France", "linkedin.com/in/alexmorgan"],
  summary: "Product leader with more than ten years of experience building digital products, leading multidisciplinary teams and improving customer experience. Comfortable moving between strategy, research and delivery.",
  experience: [
    job("Chief Product Officer", "Northstar", "Paris", "2022 - Present", [
      "Lead a product team of 25 across design, analytics and engineering.",
      "Defined a multi-year roadmap and moved delivery to a six-week cycle.",
      "Improved customer retention with focused experimentation.",
      "Set up a shared research practice used by every squad.",
    ]),
    job("Senior Product Manager", "GrowthLab", "Paris", "2018 - 2022", [
      "Launched a new onboarding experience for self-serve customers.",
      "Aligned product and business priorities across four teams.",
      "Managed high-impact research and growth projects.",
      "Coached three product managers into lead roles.",
    ]),
    job("Product Manager", "Fielday", "Lyon", "2015 - 2018", [
      "Owned the booking flow from discovery to release.",
      "Rebuilt the reporting dashboard with the data team.",
      "Ran weekly customer interviews and shared the findings.",
    ]),
    job("Associate Product Manager", "Fielday", "Lyon", "2014 - 2015", [
      "Prepared specifications and release notes for the mobile team.",
      "Tracked adoption of new features with the data team.",
    ]),
  ],
  education: [
    { role: "MSc, Management", org: "University of Paris", dates: "2013 - 2015" },
    { role: "BSc, Computer Science", org: "University of Lyon", dates: "2010 - 2013" },
  ],
  achievements: [
    "Delivered new products, improved cross-functional collaboration and expanded product adoption.",
    "Speaker at two European product conferences.",
  ],
  skills: ["Product strategy", "Roadmapping", "Data analysis", "Growth and retention", "Agile leadership", "User research"],
  tools: ["Jira", "Notion", "Figma", "Amplitude"],
  languages: ["French, native", "English, fluent"],
};
const older = [
  job("Product Owner", "Mapwise", "Lyon", "2012 - 2014", [
    "Prioritised the backlog for a team of eight engineers and two designers.",
    "Introduced usability testing before every major release.",
    "Moved the support team onto a shared feedback board.",
    "Wrote the release notes and trained the sales team on each launch.",
  ]),
  job("Business Analyst", "Orbit Consulting", "Grenoble", "2011 - 2012", [
    "Mapped order and billing processes for six retail clients.",
    "Built the reporting pack used in monthly client reviews.",
    "Prepared requirements and acceptance tests for two platform migrations.",
    "Presented findings to client leadership teams.",
  ]),
  job("Junior Analyst", "Orbit Consulting", "Grenoble", "2010 - 2011", [
    "Collected and cleaned survey data for customer studies.",
    "Supported senior analysts in workshops and interviews.",
    "Documented processes in the shared knowledge base.",
  ]),
];
export const CV = { standard: base, long: { ...base, experience: [...base.experience.map((e) => ({ ...e, bullets: [...e.bullets, "Reported progress, risks and results to the leadership team every month.", "Worked with legal, support and marketing to prepare every launch in three countries.", "Kept the hiring plan, budget and quarterly goals for the area up to date with finance."] })), ...older] } };

export const SECTIONS = { summary: "Summary", experience: "Work experience", education: "Education", achievements: "Achievements", skills: "Skills", tools: "Tools", languages: "Languages" };
const side = ["summary", "tools", "languages"], main = ["experience", "education", "achievements", "skills"];
const all = ["summary", ...main, "tools", "languages"];
// Six layouts of the user's own template, Budapest. "classic" is the template as it ships. "stacked" entries drop the date column.
export const LAYOUTS = {
  classic: { name: "Sidebar left", feel: "Timeline with dates", columns: 2, plan: { side, main } },
  mirror: { name: "Sidebar right", feel: "Skills beside work", columns: 2, plan: { main: ["experience", "education", "achievements"], side: ["summary", "skills", "tools", "languages"] } },
  slim: { name: "Slim sidebar", feel: "Wider text", columns: 2, stacked: true, plan: { side, main } },
  banner: { name: "Dark header", feel: "Timeline with dates", columns: 1, plan: { main: all } },
  margin: { name: "Side headings", feel: "Easy to scan", columns: 1, stacked: true, plan: { main: all } },
  compact: { name: "Compact", feel: "Small header", columns: 1, stacked: true, plan: { main: all } },
};
export const TEMPLATE = { name: "Budapest", fonts: ["Bebas Neue", "Lato"], accents: ["40 43 50", "44 58 75", "88 49 147", "44 46 129", "99 161 67", "192 32 43"] };

// px, except lh. DEFAULTS are the builder's own values for a new resume. ph is the photo.
export const DEFAULTS = { f: 12, lh: 1.5, sg: 36, eg: 18, bg: 6, mx: 36, my: 32, ph: 142 };
const mix = (a, b, t) => Math.round((a + (b - a) * t) * 10) / 10;
const whole = (a, b, t) => Math.round(a + (b - a) * t);
const dense = (t) => ({ f: mix(12.5, MIN_TEXT, t), lh: 1.5 - 0.17 * t, sg: whole(30, 14, t), eg: whole(14, 7, t), bg: whole(5, 1, t), mx: whole(36, 28, t), my: whole(32, 22, t), ph: whole(132, 88, t) });
const roomy = (t) => ({ f: mix(12, 14, t), lh: 1.5 + 0.12 * t, sg: whole(28, 40, t), eg: whole(12, 22, t), bg: whole(5, 9, t), mx: 36, my: whole(32, 44, t), ph: 142 });

const el = (cls, text) => { const n = document.createElement("div"); n.className = cls; if (text) n.textContent = text; return n; };
const block = (cls, key, keep, ...kids) => { const n = el(`b ${cls}`); n.dataset.k = key; if (keep) n.dataset.keep = 1; n.append(...kids); return n; };
const LEVEL = [100, 90, 85, 90, 80, 80];
const ICONS = {
  mail: '<polygon points="21.07,31.48 36.59,45.44 21.07,58.53"/><polygon points="45,48.97 23.68,29.79 66.32,29.79"/><path d="M 38.842 47.465 l 5.155 4.637 c 0.286 0.257 0.645 0.385 1.003 0.385 s 0.718 -0.128 1.003 -0.385 l 5.155 -4.637 l 15.1 12.743 H 23.741 L 38.842 47.465 z"/><polygon points="53.41,45.44 68.93,31.48 68.93,58.53"/>',
  phone: '<path d="M 57.332 70.088 c -1.955 0.001 -4.074 -0.313 -6.32 -0.946 c -6.303 -1.777 -12.904 -5.885 -18.586 -11.568 c -5.682 -5.682 -9.79 -12.283 -11.568 -18.586 c -1.84 -6.528 -0.978 -11.999 2.429 -15.406 c 0.124 -0.124 0.25 -0.244 0.38 -0.36 c 0.033 -0.046 0.07 -0.09 0.112 -0.131 l 1.819 -1.819 c 0.877 -0.877 2.042 -1.36 3.282 -1.36 c 1.24 0 2.405 0.483 3.282 1.36 l 6.976 6.977 c 1.809 1.809 1.809 4.754 0 6.563 L 36.149 37.8 c -0.753 0.753 -0.753 1.979 0 2.732 L 49.468 53.85 c 0.729 0.729 2.002 0.729 2.732 0 l 2.988 -2.988 c 1.809 -1.808 4.755 -1.81 6.564 -0.001 l 6.977 6.977 c 0.876 0.876 1.359 2.042 1.359 3.281 s -0.483 2.405 -1.359 3.281 l -1.819 1.819 c -0.042 0.042 -0.087 0.08 -0.133 0.114 c -0.117 0.13 -0.236 0.256 -0.36 0.379 C 64.182 68.948 61.058 70.088 57.332 70.088 z"/>',
  place: '<path d="M 45 34.022 c -2.998 0 -5.436 2.438 -5.436 5.436 s 2.438 5.436 5.436 5.436 c 2.997 0 5.435 -2.438 5.435 -5.436 S 47.997 34.022 45 34.022 z"/><path d="M 45 24 c -8.867 0 -16.081 7.214 -16.081 16.081 c 0 3.796 1.356 7.487 3.82 10.39 L 45 64.91 l 12.26 -14.44 c 2.463 -2.902 3.819 -6.592 3.819 -10.39 c 0 -4.295 -1.672 -8.333 -4.709 -11.37 S 49.296 24 45 24 z M 45 48.894 c -5.203 0 -9.436 -4.233 -9.436 -9.436 s 4.233 -9.436 9.436 -9.436 c 5.203 0 9.435 4.233 9.435 9.436 S 50.203 48.894 45 48.894 z"/>',
  link: '<g transform="translate(24 24) scale(1.75)" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></g>',
};
const contact = (cv) => {
  const n = el("contact");
  ["mail", "phone", "place", "link"].forEach((k, i) => { const r = el("ci"); r.innerHTML = `<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="45"/><g>${ICONS[k]}</g></svg>`; r.append(el("", cv.contact[i])); n.append(r); });
  return n;
};

// One entry: place and dates, a dot on the timeline, then the role. The first two bullets stay with the role, the rest may move to the next page.
function entry(section, e, stacked, first) {
  const left = el("when"), right = el("what"), bullets = e.bullets || [];
  right.append(el("role", e.role));
  if (stacked) right.append(el("org", [e.org, e.place, e.dates].filter(Boolean).join(", ")));
  else { left.append(el("org", e.org)); if (e.place) left.append(el("", e.place)); left.append(el("", e.dates)); }
  bullets.slice(0, 2).forEach((b) => right.append(el("bu", b)));
  const row = (a, b) => { const r = el("row"); r.append(...(stacked ? [b] : [a, b])); return r; };
  return [block(`e${first ? " first" : ""}${bullets.length > 2 ? " runs" : ""}`, section, false, row(left, right)),
    ...bullets.slice(2).map((b) => { const w = el("what"); w.append(el("bu", b)); return block("more", section, false, row(el("when"), w)); })];
}
function blocks(cv, section, L) {
  const row = L.plan.side?.includes("skills") ? 1 : 2; // skills beside each other, one per line in the sidebar
  const out = [block("h", section, true, el("ht", SECTIONS[section]))];
  const put = (cls, ...kids) => out.push(block(cls, section, false, ...kids));
  if (section === "summary") put("p", el("", cv.summary));
  else if (section === "experience" || section === "education") cv[section].forEach((e, i) => out.push(...entry(section, e, L.stacked, !i)));
  else if (section === "achievements") cv.achievements.forEach((b) => put("p", el("bu", b)));
  else if (section === "skills") for (let i = 0; i < cv.skills.length; i += row) put("skill", ...cv.skills.slice(i, i + row).map((s, j) => { const n = el("", s), bar = el("bar"); bar.style.setProperty("--v", `${LEVEL[i + j]}%`); n.append(bar); return n; }));
  else if (L.columns === 1) put("p", el("", cv[section].join("   |   ")));
  else cv[section].forEach((s) => put("li", el("", s)));
  return out;
}

function page(cv, id, paper, set, accent, first) {
  const L = LAYOUTS[id], P = PAPER[paper], n = el(`sheet t-${id}${L.stacked ? " stacked" : ""}${first ? "" : " next"}`);
  n.style.cssText = `width:${P.w}px;height:${P.h}px;--f:${set.f}px;--lh:${set.lh};--sg:${set.sg}px;--eg:${set.eg}px;--bg:${set.bg}px;--mx:${set.mx}px;--my:${set.my}px;--ph:${set.ph}px;--accent:${TEMPLATE.accents[accent]}`;
  const cols = el("cols"), put = {};
  for (const c of Object.keys(L.plan)) { put[c] = el(`col ${c}`); cols.append(put[c]); }
  if (first) {
    const h = el("head"), who = el("who");
    who.append(el("name", cv.name), el("job", cv.title)); h.append(who, contact(cv));
    if (L.columns === 2) { put.side.append(el("photo")); put.main.append(h); } else { h.prepend(el("photo")); n.append(h); }
  }
  n.append(cols);
  return { n, put };
}

let bench;
// Lays the CV out and cuts it into pages. A heading or a job title is never left alone at the bottom of a page.
export function layout(cvName, id, paper, set, accent = 0) {
  if (!bench) { bench = el("bench"); bench.setAttribute("aria-hidden", "true"); document.body.append(bench); }
  const cv = CV[cvName], L = LAYOUTS[id], H = PAPER[paper].h, pages = [], share = {};
  const probe = page(cv, id, paper, set, accent, true), later = page(cv, id, paper, set, accent, false);
  probe.n.style.height = "auto";
  bench.replaceChildren(probe.n, later.n);
  const flows = {};
  for (const [c, plan] of Object.entries(L.plan)) { flows[c] = plan.flatMap((s) => blocks(cv, s, L)); probe.put[c].append(...flows[c]); }
  const top0 = probe.n.getBoundingClientRect().top, topN = later.n.getBoundingClientRect().top;
  let over = 0;
  const cuts = {};
  for (const [c, list] of Object.entries(flows)) {
    const box = list.map((b) => { const r = b.getBoundingClientRect(); return { a: r.top - top0, z: r.bottom - top0 }; });
    const nextTop = later.put[c].getBoundingClientRect().top - topN + parseFloat(getComputedStyle(later.put[c]).paddingTop);
    const limit = H - set.my, cut = [0];
    let shift = 0;
    for (let i = 0; i < list.length; i++) {
      if (box[i].z - shift <= limit + 0.5) continue;
      let s = i; while (s > cut.at(-1) + 1 && list[s - 1].dataset.keep) s--;
      cut.push(s); shift = box[s].a - nextTop;
    }
    cuts[c] = cut;
    over = Math.max(over, box.at(-1).z - limit);
    list.forEach((b, i) => { const k = b.dataset.k; share[k] = (share[k] || 0) + ((box[i + 1]?.a ?? box[i].z) - box[i].a) * (L.columns === 2 && c === "side" ? 0.5 : 1); });
  }
  const count = Math.max(...Object.values(cuts).map((c) => c.length));
  for (let p = 0; p < count; p++) {
    const s = page(cv, id, paper, set, accent, p === 0);
    for (const [c, list] of Object.entries(flows)) if (cuts[c][p] !== undefined) s.put[c].append(...list.slice(cuts[c][p], cuts[c][p + 1]));
    pages.push(s.n);
  }
  // How far down the last page the text runs, 0 to 1.
  bench.replaceChildren(pages.at(-1));
  const lt = pages.at(-1).getBoundingClientRect().top, last = Math.max(...[...pages.at(-1).querySelectorAll(".b")].map((b) => b.getBoundingClientRect().bottom - lt)) / H;
  bench.replaceChildren();
  const total = Object.values(share).reduce((a, b) => a + b, 0);
  return { cv: cvName, id, paper, set, accent, pages, count, last, linesOver: Math.max(0, Math.ceil(over / (set.f * set.lh))),
    share: Object.entries(share).map(([k, v]) => [k, Math.round((v / total) * 100)]).sort((a, b) => b[1] - a[1]) };
}

// want: 1 or 2 pages. Returns null when the CV can't meet it at MIN_TEXT or larger.
export function fit(cvName, id, paper, want, accent = 0) {
  if (want === 1) {
    for (let t = 0; t <= 1.001; t += 0.1) { const r = layout(cvName, id, paper, dense(t), accent); if (r.count === 1) return r; }
    return null;
  }
  // Two pages: the roomiest setting that stays on two, so page 2 is not left with three lines.
  for (let t = 1; t >= -0.001; t -= 0.2) { const r = layout(cvName, id, paper, roomy(t), accent); if (r.count === want) return r; }
  for (let t = 0; t <= 1.001; t += 0.1) { const r = layout(cvName, id, paper, dense(t), accent); if (r.count === want) return r; }
  return null;
}

const POOL = { 1: ["banner", "margin", "compact"], 2: ["classic", "mirror", "slim"], any: ["classic", "banner", "slim"] };
// Three proposals that respect every fixed choice, or the reason why there are none.
export function generate(cvName, { pages, columns, paper }, accent = 0) {
  const ids = POOL[columns], wants = pages === "any" ? [1, 2, 1] : ids.map(() => Number(pages));
  const list = ids.map((id, i) => fit(cvName, id, paper, wants[i], accent) || (pages === "any" ? fit(cvName, id, paper, wants[i] === 1 ? 2 : 1, accent) : null));
  if (list.every(Boolean)) return { list };
  const tight = ids.map((id) => layout(cvName, id, paper, dense(1))).sort((a, b) => a.linesOver - b.linesOver)[0];
  return { list: null, tight, some: list.filter(Boolean) };
}

const bullets = (cv) => cv.experience.reduce((n, e) => n + e.bullets.length, 0) + cv.achievements.length;
// Counted from the finished pages, not assumed.
export function kept(r) {
  const cv = CV[r.cv], all = r.pages.map((p) => [...p.querySelectorAll(".b")]).flat();
  const heads = all.filter((b) => b.classList.contains("h")).length, bu = r.pages.reduce((n, p) => n + p.querySelectorAll(".bu").length, 0);
  return { sections: heads, bullets: bu, ok: heads === Object.keys(SECTIONS).length && bu === bullets(cv) };
}
