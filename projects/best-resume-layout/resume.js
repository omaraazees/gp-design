// Resume engine of the prototype: six templates, real pagination, and a fit search.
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
const two = { side: ["contact", "skills", "tools", "languages"], main: ["summary", "experience", "education", "achievements"] };
const one = { main: ["summary", "experience", "education", "achievements", "skills", "tools", "languages"] };
export const TEMPLATES = {
  vienna: { name: "Vienna", feel: "Balanced", columns: 2, fonts: ["Montserrat", "Lato"], plan: { side: ["contact", "skills", "tools", "languages"], main: two.main }, accents: ["46 61 79", "44 32 24", "30 48 56", "30 58 42", "74 28 40", "43 43 43"] },
  madrid: { name: "Madrid", feel: "Dark sidebar", columns: 2, fonts: ["Montserrat", "Lato"], plan: { main: two.main, side: ["skills", "tools", "languages"] }, accents: ["44 58 75", "47 110 106", "40 54 101", "46 46 46", "36 90 67", "110 34 51"] },
  cannes: { name: "Cannes", feel: "Light sidebar", columns: 2, fonts: ["Montserrat", "Lato"], plan: two, accents: ["245 245 245", "235 234 231", "243 243 243", "249 238 241", "237 242 247", "234 244 245"] },
  geneva: { name: "Geneva", feel: "Centered", columns: 1, fonts: ["Lato", "Open Sans"], plan: one, accents: ["43 43 43", "31 58 95", "123 44 58", "47 93 58"] },
  tokyo: { name: "Tokyo", feel: "Highlighted", columns: 1, fonts: ["Lato", "Montserrat"], plan: one, accents: ["236 243 255", "232 232 228", "216 226 220", "255 241 230", "233 237 201", "255 229 236"] },
  gibraltar: { name: "Gibraltar", feel: "Compact", columns: 1, fonts: ["IBM Plex Sans", "IBM Plex Sans"], plan: one, accents: ["10 10 10", "67 56 202", "17 94 89", "136 19 55", "74 64 99", "74 30 44"] },
};

// px, except lh. DEFAULTS are the builder's own values for a new resume.
export const DEFAULTS = { f: 12, lh: 1.5, sg: 28, eg: 18, bg: 8, mx: 48, my: 48 };
const mix = (a, b, t) => Math.round((a + (b - a) * t) * 10) / 10;
const whole = (a, b, t) => Math.round(a + (b - a) * t);
const dense = (t) => ({ f: mix(12.5, MIN_TEXT, t), lh: 1.55 - 0.2 * t, sg: whole(26, 12, t), eg: whole(14, 7, t), bg: whole(6, 2, t), mx: whole(48, 34, t), my: whole(40, 26, t) });
const roomy = (t) => ({ f: mix(12, 14, t), lh: 1.5 + 0.15 * t, sg: whole(24, 34, t), eg: whole(12, 20, t), bg: whole(5, 9, t), mx: 48, my: whole(40, 52, t) });

const el = (cls, text) => { const n = document.createElement("div"); n.className = cls; if (text) n.textContent = text; return n; };
const block = (cls, key, keep, ...kids) => { const n = el(`b ${cls}`); n.dataset.k = key; if (keep) n.dataset.keep = 1; n.append(...kids); return n; };

function blocks(cv, section, inline) {
  const out = [];
  const head = (label) => out.push(block("h", section, true, el("ht", label)));
  if (section === "contact") { head("Contact"); cv.contact.forEach((c) => out.push(block("li", section, false, el("", c)))); return out; }
  head(SECTIONS[section]);
  if (section === "summary") out.push(block("p", section, false, el("", cv.summary)));
  else if (section === "experience") cv.experience.forEach((e) => {
    const top = el("er"); top.append(el("role", e.role), el("date", e.dates));
    out.push(block("e", section, true, top, el("org", `${e.org}, ${e.place}`)));
    e.bullets.forEach((b) => out.push(block("bu", section, false, el("", b))));
  });
  else if (section === "education") cv.education.forEach((e) => {
    const top = el("er"); top.append(el("role", e.role), el("date", e.dates));
    out.push(block("e", section, false, top, el("org", e.org)));
  });
  else if (section === "achievements") cv.achievements.forEach((b) => out.push(block("bu", section, false, el("", b))));
  else if (inline) out.push(block("p", section, false, el("", cv[section].join("  |  "))));
  else cv[section].forEach((s) => out.push(block("li", section, false, el("", s))));
  return out;
}

function page(cv, id, paper, set, accent, first) {
  const T = TEMPLATES[id], P = PAPER[paper], n = el(`sheet t-${id}${first ? "" : " next"}`);
  n.style.cssText = `width:${P.w}px;height:${P.h}px;--f:${set.f}px;--lh:${set.lh};--sg:${set.sg}px;--eg:${set.eg}px;--bg:${set.bg}px;--mx:${set.mx}px;--my:${set.my}px;--accent:${T.accents[accent] || T.accents[0]}`;
  const cols = el("cols"), put = {};
  for (const c of Object.keys(T.plan)) { put[c] = el(`col ${c}`); cols.append(put[c]); }
  if (first) {
    const h = el("head"); h.append(el("name", cv.name), el("job", cv.title));
    if (!Object.values(T.plan).flat().includes("contact")) h.append(el("line", cv.contact.join("   |   ")));
    if (id === "cannes") put.side.append(h); else if (id === "madrid") put.main.append(h); else n.append(h);
  }
  n.append(cols);
  return { n, put };
}

let bench;
// Lays the CV out and cuts it into pages. A heading or a job title is never left alone at the bottom of a page.
export function layout(cvName, id, paper, set, accent = 0) {
  if (!bench) { bench = el("bench"); bench.setAttribute("aria-hidden", "true"); document.body.append(bench); }
  const cv = CV[cvName], T = TEMPLATES[id], H = PAPER[paper].h, pages = [], share = {};
  const probe = page(cv, id, paper, set, accent, true), later = page(cv, id, paper, set, accent, false);
  probe.n.style.height = "auto";
  bench.replaceChildren(probe.n, later.n);
  const flows = {};
  for (const [c, plan] of Object.entries(T.plan)) { flows[c] = plan.flatMap((s) => blocks(cv, s, T.columns === 1)); probe.put[c].append(...flows[c]); }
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
    list.forEach((b, i) => { const k = b.dataset.k; share[k] = (share[k] || 0) + ((box[i + 1]?.a ?? box[i].z) - box[i].a) * (T.columns === 2 && c === "side" ? 0.5 : 1); });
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

const POOL = { 1: ["geneva", "tokyo", "gibraltar"], 2: ["vienna", "madrid", "cannes"], any: ["vienna", "geneva", "madrid"] };
// Three proposals that respect every fixed choice, or the reason why there are none.
export function generate(cvName, { pages, columns, paper }) {
  const ids = POOL[columns], wants = pages === "any" ? [1, 2, 1] : ids.map(() => Number(pages));
  const list = ids.map((id, i) => fit(cvName, id, paper, wants[i]) || (pages === "any" ? fit(cvName, id, paper, wants[i] === 1 ? 2 : 1) : null));
  if (list.every(Boolean)) return { list };
  const tight = ids.map((id) => layout(cvName, id, paper, dense(1))).sort((a, b) => a.linesOver - b.linesOver)[0];
  return { list: null, tight, some: list.filter(Boolean) };
}

const bullets = (cv) => cv.experience.reduce((n, e) => n + e.bullets.length, 0) + cv.achievements.length;
// Counted from the finished pages, not assumed.
export function kept(r) {
  const cv = CV[r.cv], all = r.pages.map((p) => [...p.querySelectorAll(".b")]).flat();
  const heads = all.filter((b) => b.classList.contains("h") && b.dataset.k !== "contact").length, bu = all.filter((b) => b.classList.contains("bu")).length;
  return { sections: heads, bullets: bu, ok: heads === Object.keys(SECTIONS).length && bu === bullets(cv) };
}
