// Draws the resumes of Dream Resume, CV Lite, CV Elevator and Elegant CV in the Budapest template of the design system, once with the mistakes and once corrected.
// Writes the pictures to assets/photo, the page without words for the share image to og/resumes, and the places of the mistakes to src/brands/resumes.json, which parts.mjs reads.
// Run after a change here or in the template: NODE_PATH=$(npm root -g) node projects/proofread-landing/tools/resumes.mjs [brand ...]   (needs Playwright, and cwebp or Python with Pillow)
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { css, sheet } from "../src/budapest.mjs";
import { bars } from "../og/bars.mjs";

const HERE = path.dirname(new URL(import.meta.url).pathname), LANDING = path.join(HERE, ".."), PHOTO = path.join(LANDING, "assets/photo"), PLACES = path.join(LANDING, "src/brands/resumes.json");
const { chromium } = createRequire(import.meta.url)(path.join(process.env.NODE_PATH ?? "", "playwright"));

// The names, companies and numbers are invented. [[wrong|right]] is a mistake. `accent` is one of the accent colours of the template (resume-accent in tokens.css), `boxes` are the close-ups: x, y, width, height on the page of 794 by 1123, `order` is the order of the mistakes on the landing page.
const PEOPLE = {
  dream: {
    accent: null, boxes: [[534, 48, 260, 113], [394, 238, 392, 148], [394, 238, 392, 148]], city: "Austin", first: "Maya", last: "Robinson", title: "Project Manager",
    address: "[[Austin, Austin|Austin]], TX 78704", phone: "+1 512-555-0147", site: "maya-robinson",
    sum: "Project manager for construction and energy teams. Known for calm planning, clear reports and budgets that hold from kick-off to handover. Certified PMP with nine years on site and in the office.",
    jobs: [
      ["Bluebonnet Energy", "Mar 2022 - Present", "Project Manager", ["Delivered 9 projects on time and [[save|saved]] $240,000 in costs.", "Set up a risk [[managment|management]] plan used on 9 projects.", "Wrote weekly reports for clients and the board.", "Trained four [[coordinator|coordinators]], two of whom now lead teams."]],
      ["Lamar Construction", "Jun 2019 - Feb 2022", "Project Coordinator", ["Scheduled crews of up to 45 people across three sites.", "Kept change orders under 2% of the total budget.", "Introduced one shared calendar for every contractor."]],
      ["Hill Country Solar", "Jul 2016 - Apr 2019", "Site Assistant", ["Tracked deliveries and permits for the site office.", "Prepared safety folders for each new building site."]]],
    edu: [["The University of Texas", "2016", "Bachelor of Science in Civil Engineering", ["Graduated with honors, final project on planning.", "Tutored first year students twice a week."]], ["Austin Community College", "2014", "Associate Degree in Business", ["Evening program next to a full time job.", "Organized the yearly careers day."]]],
    skills: ["Budgeting", "MS Project", "Risk planning", "Negotiation", "Scheduling", "Reporting"], langs: ["English", "Spanish", "French"],
    hobbies: "Hiking, Baking, Photography, Pub quizzes", pub: ["Planning a site in the rainy season", "Texas Builders Weekly", "01 May 2021"],
  },
  lite: {
    accent: null, boxes: [[0, 222, 254, 148], [262, 340, 440, 126], [394, 238, 352, 110]], city: "San Diego", first: "Grace", last: "Park", title: "Marketing Manager",
    address: "San Diego, CA 92104", phone: "+1 619-555-0136", site: "grace-park",
    sum: "Marketing manager who [[turn|turns]] small budgets into steady sales. Seven years in food and retail, with [[an|a]] newsletter that 40,000 people open and launches that finish on time.",
    jobs: [
      ["Tidewell Coffee", "Mar 2022 - Present", "Marketing Manager", ["Lead a team of 5 and plan 12 launches a year.", "Grew the newsletter [[audiance|audience]] from 9,000 to 40,000.", "Write the brand guide for new products."]],
      ["Marlow Outdoor", "Jun 2019 - Feb 2022", "Marketing Specialist", ["Raised sales in the online shop by 18%.", "Tested new ads with a group of 200 customers.", "[[Report|Reported]] results to the sales team every Friday."]],
      ["North Park Prints", "Jul 2016 - Apr 2019", "Marketing Assistant", ["Wrote product texts for 300 prints.", "Packed press kits and answered the phone."]]],
    edu: [["San Diego State University", "2016", "Bachelor of Arts in Marketing", ["Ran the student film festival for two years.", "Final project on how small shops advertise."]], ["San Diego City College", "2014", "Certificate in Graphic Design", ["Evening classes next to a job in a bakery."]]],
    skills: ["Email", "Google Ads", "Copywriting", "Analytics", "Budgeting", "Figma"], langs: ["English", "Korean", "Spanish"],
    hobbies: "Surfing, Pottery, Film, Trail running", pub: ["A launch plan on one page", "Small Brand Weekly", "14 Sep 2023"],
  },
  elevator: {
    accent: null, boxes: [[0, 178, 384, 165], [410, 24, 384, 165], [394, 236, 384, 165], [394, 380, 384, 165]], city: "Manchester", first: "Hannah", last: "Whitfield", title: "Operations Manager",
    address: "[[Manchester, Manchester|Manchester]] M4 6JA", phone: "+44 7700 900182", site: "hannah-whitfield",
    sum: "Operations manager with nine years in warehousing and [[retial|retail]]. I keep stock moving, teams safe and costs where they should be, on normal days and in the busy weeks before Christmas.",
    jobs: [
      ["Northgate Logistics", "Mar 2022 - Present", "Operations Manager", ["Introduced a new stock system and trained 30 [[collegues|colleagues]].", "Cut late deliveries by a third in one year.", "Planned shifts for two sites and 85 people."]],
      ["Canal Row Retail", "Jun 2019 - Feb 2022", "Warehouse Supervisor", ["Moved 4,000 product lines to a new building.", "Worked 600 days [[with out|without]] an accident on site.", "Wrote the handbook for new starters."]],
      ["Pennine Foods", "Jul 2016 - Apr 2019", "Stock Assistant", ["Counted stock every Monday morning.", "Packed and checked orders for 40 shops."]]],
    edu: [["Manchester Metropolitan University", "2016", "BSc in Business Management", ["Placement year in a parcel depot.", "Dissertation on delivery routes in towns."]], ["Manchester College", "2014", "HND in Logistics", ["Forklift licence, renewed every three years."]]],
    skills: ["Excel", "SAP", "Stock control", "Budgeting", "Shift planning", "Negotiation"], langs: ["English", "German", "Polish"],
    hobbies: "Running, Allotment, Vinyl, Football", pub: ["The week before Christmas", "Warehouse Today", "03 Dec 2021"],
  },
  elegant: {
    accent: null, boxes: [[421, 267, 300, 30], [421, 291, 300, 30], [421, 315, 300, 30], [421, 429, 300, 30]], city: "Edinburgh", first: "Isla", last: "Campbell", title: "Events Manager",
    address: "7 Dublin Street Lane, Edinburgh", phone: "+44 7700 900146", site: "isla-campbell",
    sum: "Events manager for conferences, dinners and launches. Calm on the day, exact in the weeks before it, and trusted by clients who come back every year.",
    jobs: [
      ["Thistle and Vale Events", "Mar 2022 - Present", "Events Manager", ["Plan 22 events a year around each [[clients|client’s]] needs.", "Book [[accomodation|accommodation]] and catering for 400 guests.", "[[Negotiates|Negotiate]] with suppliers and keep every budget."]],
      ["Castle Row Hotel", "Jun 2019 - Feb 2022", "Banqueting Supervisor", ["Ran the banqueting team for 180 weddings.", "Raised the guest score from 8.1 to 9.3 in two years.", "Trained new [[stuff|staff]] in service and safety."]],
      ["The Meadow House", "Jul 2016 - Apr 2019", "Events Assistant", ["Welcomed guests and speakers at the front desk.", "Prepared name badges, menus and seating plans."]]],
    edu: [["Edinburgh Napier University", "2016", "BA in Events Management", ["First class honours.", "Ran the degree show for three hundred visitors."]], ["Edinburgh College", "2014", "HNC in Hospitality", ["Weekend shifts in a hotel kitchen."]]],
    skills: ["Budgets", "Venue sourcing", "Guest lists", "Catering", "Contracts", "Public speaking"], langs: ["English", "French", "Italian"],
    hobbies: "Ceramics, Opera, Sea swimming, Letters", pub: ["The seating plan, explained", "Scottish Venues", "20 Feb 2023"],
  },
};

const text = (s, right) => s.split(/\[\[(.*?)\]\]/).map((x, i) => (i % 2 ? { mark: x.split("|")[right] } : x)).filter((x) => x !== "");
function html(name, right) {
  const p = PEOPLE[name], f = { "{first}": p.first, "{last}": p.last, "{title}": p.title, "{address}": p.address, "{phone}": p.phone, "{email}": `${p.site.replace("-", ".")}@example.com`, "{sum}": p.sum, "{hob}": p.hobbies, "{pub.t}": p.pub[0], "{pub.c}": p.pub[1], "{pub.d}": p.pub[2], "{e.0.l}": p.city, "{d.0.l}": p.city, "{w.0.n}:": "LinkedIn:", "{w.0.u}": `linkedin.com/in/${p.site}`, "{w.1.n}:": "Website:", "{w.1.u}": `${p.site}.example.com` };
  for (const [key, h] of Object.entries({ summary: "Summary", links: "Links", langs: "Languages", hobbies: "Hobbies", pubs: "Publications", work: "Work experience", edu: "Education", skills: "Skills" })) f[`{^h.${key}}`] = h;
  p.langs.forEach((x, i) => (f[`{g.${i}}`] = x));
  p.skills.forEach((x, i) => (f[`{s.${i}}`] = x));
  // The template has two bullets for each entry. The page below adds or removes some, "@" stands between them.
  const entry = (k, i, [company, dates, title, bullets], d) => { Object.assign(f, { [`{${k}.${i}.c}`]: company, [`{${k}.${i}.${d}}`]: dates, ...(k === "e" && !i ? {} : { [`{${k}.${i}.t}`]: title }), [`{${k}.${i}.b.0}`]: bullets[0], [`{${k}.${i}.b.1}`]: `@${bullets.slice(1).join("@")}` }); };
  p.jobs.forEach((x, i) => entry("e", i, x, "d"));
  p.edu.forEach((x, i) => entry("d", i, x, "y"));
  const marks = [], fields = Object.fromEntries(Object.entries(f).map(([k, v]) => [k, text(v, right).map((x) => (x.mark === undefined ? x : marks.push(x.mark) - 1))]));
  const colour = p.accent ? `.bp .t21,.bp .t58 :is(.t6,.t82){color:${p.accent}}.bp .t62 path.t10,.bp :is(.t77,.t29) circle{fill:${p.accent}}.bp :is(.t18,.t87,.t40){border-bottom-color:${p.accent}}` : "";
  return `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:white;-webkit-font-smoothing:antialiased}${css(null, false, p.accent)}${colour}.bp [data-e]{white-space:nowrap}</style>${sheet({ fields, mark: (i) => `<span data-e>${marks[i]}</span>`, photo: name })}`;
}

// The bullets: one element for each, copied from the second one of the entry.
const bullets = () => {
  const all = [...document.querySelectorAll(".bp *")].filter((el) => el.firstChild?.nodeType === 3 && el.firstChild.data.startsWith("@") && !el.matches("[data-e]"));
  for (const el of all) {
    let row = el; while (!row.matches(".t81, .t35")) row = row.parentElement; // a bullet with its dot
    const parts = el.innerHTML.slice(1).split("@");
    parts.slice(1).reverse().forEach((t) => { const c = row.cloneNode(true), at = [...c.querySelectorAll("*"), c].find((x) => x.firstChild?.nodeType === 3 && x.firstChild.data.startsWith("@")); at.innerHTML = t; row.after(c); });
    if (parts[0]) el.innerHTML = parts[0]; else row.remove();
  }
};
const places = () => [...document.querySelectorAll("[data-e]")].map((el) => {
  const r = el.getBoundingClientRect(), line = document.createRange(); line.selectNodeContents(el.parentElement);
  const same = [...line.getClientRects()].filter((q) => Math.abs(q.top - r.top) < 4);
  return { box: [r.left, r.top, r.width, r.height].map((v) => +v.toFixed(1)), right: Math.ceil(Math.max(...same.map((q) => q.right))), dark: r.left < 254, height: el.parentElement.getBoundingClientRect().height };
});

const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PEOPLE);
const type = { ".woff2": "font/woff2", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  const [, kind, name, right] = req.url.match(/^\/(page)\/(\w+)-(\d)$/) ?? [];
  if (kind) return res.end(html(name, +right));
  const portrait = req.url.match(/\/resume\/(\w+)\.webp$/), file = portrait && PEOPLE[portrait[1]] ? path.join(HERE, `portraits/${portrait[1]}.webp`) : path.join(LANDING, req.url.replace("/proofread-landing/", ""));
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": type[path.extname(file)] ?? "" }).end(fs.readFileSync(file));
}).listen(0);
const base = `http://localhost:${server.address().port}`, browser = await chromium.launch(), out = fs.existsSync(PLACES) ? JSON.parse(fs.readFileSync(PLACES, "utf8")) : {};
const tmp = fs.mkdtempSync("/tmp/resumes-");
const save = (png, name, size) => execFileSync("python3", ["-c", "import sys;from PIL import Image;m=Image.open(sys.argv[1]).convert('RGB');s=sys.argv[3].split('x');m.resize((int(s[0]),int(s[1])),Image.LANCZOS).save(sys.argv[2],quality=86,method=6)", png, path.join(PHOTO, `${name}.webp`), size.join("x")]);
for (const name of names) {
  const both = [];
  for (const right of [0, 1]) {
    const tab = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 3 });
    tab.on("response", (r) => r.status() > 399 && !r.url().includes("favicon") && console.error("missing:", r.url()));
    await tab.goto(`${base}/page/${name}-${right}`);
    await tab.evaluate(bullets); await tab.evaluate(() => document.fonts.ready); await tab.waitForTimeout(200);
    both.push(await tab.evaluate(places));
    const shot = async (id, clip, size) => { const png = path.join(tmp, `${id}-${right}.png`); await tab.screenshot({ path: png, clip }); save(png, `${id}-${right}`, size); };
    const clip = ([x, y, width, height]) => ({ x, y, width, height });
    await shot(`${name}-page`, { x: 0, y: 0, width: 794, height: 1123 }, [1300, 1839]);
    for (const [i, b] of PEOPLE[name].boxes.entries()) await shot(PEOPLE[name].together ? `${name}-lines` : `${name}-line-${i}`, clip(b), [b[2] * 3, b[3] * 3]);
    if (!right) { await tab.evaluate(bars, await tab.evaluateHandle(() => document.querySelector(".bp"))); const png = path.join(tmp, `${name}.png`); await tab.screenshot({ path: png }); save(png, `../../og/resumes/${name}`, [1588, 2246]); }
    if (process.env.KEEP) await tab.screenshot({ path: `/tmp/bp-${name}-${right}.png` });
    await tab.close();
  }
  const [was, now] = both;
  was.forEach((w, i) => { if (Math.abs(w.box[1] - now[i].box[1]) > 0.5 || Math.abs(w.box[0] - now[i].box[0]) > 0.5 || w.height !== now[i].height) console.error(`${name}: correction ${i} moves the text`, w, now[i]); });
  const order = PEOPLE[name].order ?? was.map((_, i) => i);
  out[name] = { marks: order.map((i) => [was[i], i]).map(([w, i]) => ({ was: w.box, now: now[i].box, right: Math.max(w.right, now[i].right) + 2, ...(w.dark && { dark: true }) })), boxes: PEOPLE[name].boxes };
  console.log(name, JSON.stringify(out[name]));
}
fs.writeFileSync(PLACES, `${JSON.stringify(out, null, 1).replace(/\[\s+([\d.,\s-]+?)\s+\]/g, (all, x) => `[${x.replace(/\s+/g, " ")}]`)}\n`);
await browser.close(); server.close(); fs.rmSync(tmp, { recursive: true });
