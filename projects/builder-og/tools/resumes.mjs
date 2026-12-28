// Draws the sample resume of each brand in the Budapest template of the design system, in one of the template's own accent colours.
// Writes src/resume/<name>.webp. Run after a change here: NODE_PATH=$(npm root -g) node projects/builder-og/tools/resumes.mjs [name ...]   (needs Playwright, and Python with Pillow)
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { css, sheet } from "../../proofread-landing/src/budapest.mjs";

const SRC = path.join(import.meta.dirname, "../src"), LANDING = path.join(import.meta.dirname, "../../proofread-landing");
const { chromium } = createRequire(import.meta.url)(path.join(process.env.NODE_PATH ?? "", "playwright"));

// The names, companies and numbers are invented. The portraits are AI pictures, the same ones as on the Proofread landing.
const PEOPLE = {
  done: {
    accent: "rgb(40, 43, 50)", city: "New York", first: "Emily", last: "Carter", title: "Senior Brand Designer",
    address: "New York, NY 10019", phone: "+1 212-555-0193", site: "emily-carter",
    sum: "Senior brand designer who shapes identity, packaging and digital products. Experienced in leading small design teams from first sketch to launch.",
    jobs: [
      ["Northbeam Studio", "Mar 2022 - Present", "Senior Brand Designer", ["Led identity work for 14 clients in three years.", "Directed the relaunch across digital, print and packaging.", "Mentor two junior designers every season."]],
      ["Halden Rowe", "Jun 2019 - Feb 2022", "Digital Designer", ["Created onboarding motion for the mobile app.", "Ran A/B tests on landing pages and emails.", "Built the first shared icon library."]],
      ["Fieldhouse", "Jul 2016 - Apr 2019", "Junior Brand Designer", ["Drew logo and packaging concepts for retail clients.", "Prepared print files and checked proofs."]]],
    edu: [["Pratt Institute", "2016", "Master of Arts in Visual Communication", ["Specialized in brand systems and typography.", "Graduated with honors."]], ["Queens College", "2014", "Bachelor of Fine Arts", ["Foundation in drawing, print and layout."]]],
    skills: ["Figma", "Illustrator", "WordPress", "Typography", "Packaging", "Motion"], langs: ["English", "French", "Spanish"],
    hobbies: "Art, Traveling, Photography, Movies", pub: ["Visual identity in digital branding", "Design Notes", "01 May 2021"],
  },
  dream: {
    accent: "rgb(88, 49, 147)", city: "Austin", first: "Maya", last: "Robinson", title: "Project Manager",
    address: "Austin, TX 78704", phone: "+1 512-555-0147", site: "maya-robinson",
    sum: "Project manager for construction and energy teams. Known for calm planning, clear reports and budgets that hold from kick-off to handover. Certified PMP with nine years on site and in the office.",
    jobs: [
      ["Bluebonnet Energy", "Mar 2022 - Present", "Project Manager", ["Delivered 9 projects on time and saved $240,000 in costs.", "Set up a risk management plan used on 9 projects.", "Wrote weekly reports for clients and the board.", "Trained four coordinators, two of whom now lead teams."]],
      ["Lamar Construction", "Jun 2019 - Feb 2022", "Project Coordinator", ["Scheduled crews of up to 45 people across three sites.", "Kept change orders under 2% of the total budget.", "Introduced one shared calendar for every contractor."]],
      ["Hill Country Solar", "Jul 2016 - Apr 2019", "Site Assistant", ["Tracked deliveries and permits for the site office.", "Prepared safety folders for each new building site."]]],
    edu: [["The University of Texas", "2016", "Bachelor of Science in Civil Engineering", ["Graduated with honors, final project on planning.", "Tutored first year students twice a week."]], ["Austin Community College", "2014", "Associate Degree in Business", ["Evening program next to a full time job.", "Organized the yearly careers day."]]],
    skills: ["Budgeting", "MS Project", "Risk planning", "Negotiation", "Scheduling", "Reporting"], langs: ["English", "Spanish", "French"],
    hobbies: "Hiking, Baking, Photography, Pub quizzes", pub: ["Planning a site in the rainy season", "Texas Builders Weekly", "01 May 2021"],
  },
  lite: {
    accent: "rgb(40, 43, 50)", city: "San Diego", first: "Grace", last: "Park", title: "Marketing Manager",
    address: "San Diego, CA 92104", phone: "+1 619-555-0136", site: "grace-park",
    sum: "Marketing manager who turns small budgets into steady sales. Seven years in food and retail, with a newsletter that 40,000 people open and launches that finish on time.",
    jobs: [
      ["Tidewell Coffee", "Mar 2022 - Present", "Marketing Manager", ["Lead a team of 5 and plan 12 launches a year.","Grew the newsletter audience from 9,000 to 40,000.","Write the brand guide for new products."]],
      ["Marlow Outdoor", "Jun 2019 - Feb 2022", "Marketing Specialist", ["Raised sales in the online shop by 18%.","Tested new ads with a group of 200 customers.","Reported results to the sales team every Friday."]],
      ["North Park Prints", "Jul 2016 - Apr 2019", "Marketing Assistant", ["Wrote product texts for 300 prints.","Packed press kits and answered the phone."]]],
    edu: [["San Diego State University", "2016", "Bachelor of Arts in Marketing", ["Ran the student film festival for two years.", "Final project on how small shops advertise."]], ["San Diego City College", "2014", "Certificate in Graphic Design", ["Evening classes next to a job in a bakery."]]],
    skills: ["Email", "Google Ads", "Copywriting", "Analytics", "Budgeting", "Figma"], langs: ["English", "Korean", "Spanish"],
    hobbies: "Surfing, Pottery, Film, Trail running", pub: ["A launch plan on one page", "Small Brand Weekly", "14 Sep 2023"],
  },
  elevator: {
    accent: "rgb(44, 46, 129)", city: "Manchester", first: "Hannah", last: "Whitfield", title: "Operations Manager",
    address: "Manchester M4 6JA", phone: "+44 7700 900182", site: "hannah-whitfield",
    sum: "Operations manager with nine years in warehousing and retail. I keep stock moving, teams safe and costs where they should be, on normal days and in the busy weeks before Christmas.",
    jobs: [
      ["Northgate Logistics", "Mar 2022 - Present", "Operations Manager", ["Introduced a new stock system and trained 30 colleagues.", "Cut late deliveries by a third in one year.", "Planned shifts for two sites and 85 people."]],
      ["Canal Row Retail", "Jun 2019 - Feb 2022", "Warehouse Supervisor", ["Moved 4,000 product lines to a new building.", "Worked 600 days without an accident on site.", "Wrote the handbook for new starters."]],
      ["Pennine Foods", "Jul 2016 - Apr 2019", "Stock Assistant", ["Counted stock every Monday morning.", "Packed and checked orders for 40 shops."]]],
    edu: [["Manchester Metropolitan University", "2016", "BSc in Business Management", ["Placement year in a parcel depot.", "Dissertation on delivery routes in towns."]], ["Manchester College", "2014", "HND in Logistics", ["Forklift licence, renewed every three years."]]],
    skills: ["Excel", "SAP", "Stock control", "Budgeting", "Shift planning", "Negotiation"], langs: ["English", "German", "Polish"],
    hobbies: "Running, Allotment, Vinyl, Football", pub: ["The week before Christmas", "Warehouse Today", "03 Dec 2021"],
  },
  elegant: {
    accent: "rgb(44, 58, 75)", city: "Edinburgh", first: "Isla", last: "Campbell", title: "Events Manager",
    address: "7 Dublin Street Lane, Edinburgh", phone: "+44 7700 900146", site: "isla-campbell",
    sum: "Events manager for conferences, dinners and launches. Calm on the day, exact in the weeks before it, and trusted by clients who come back every year.",
    jobs: [
      ["Thistle and Vale Events", "Mar 2022 - Present", "Events Manager", ["Plan 22 events a year around each client’s needs.", "Book accommodation and catering for 400 guests.", "Negotiate with suppliers and keep every budget."]],
      ["Castle Row Hotel", "Jun 2019 - Feb 2022", "Banqueting Supervisor", ["Ran the banqueting team for 180 weddings.", "Raised the guest score from 8.1 to 9.3 in two years.", "Trained new staff in service and safety."]],
      ["The Meadow House", "Jul 2016 - Apr 2019", "Events Assistant", ["Welcomed guests and speakers at the front desk.", "Prepared name badges, menus and seating plans."]]],
    edu: [["Edinburgh Napier University", "2016", "BA in Events Management", ["First class honours.", "Ran the degree show for three hundred visitors."]], ["Edinburgh College", "2014", "HNC in Hospitality", ["Weekend shifts in a hotel kitchen."]]],
    skills: ["Budgets", "Venue sourcing", "Guest lists", "Catering", "Contracts", "Public speaking"], langs: ["English", "French", "Italian"],
    hobbies: "Ceramics, Opera, Sea swimming, Letters", pub: ["The seating plan, explained", "Scottish Venues", "20 Feb 2023"],
  },
};

// The same page in other accent colours of the template, for the colour choice of Elegant CV and the board of CV Lite.
Object.assign(PEOPLE, {
  elegantViolet: { ...PEOPLE.elegant, accent: "rgb(88, 49, 147)", photo: "elegant" },
  elegantGreen: { ...PEOPLE.elegant, accent: "rgb(99, 161, 67)", photo: "elegant" },
  liteRed: { ...PEOPLE.lite, accent: "rgb(192, 32, 43)", photo: "lite" },
});
const only = process.argv.slice(2);

function html(name) {
  const p = PEOPLE[name], f = { "{first}": p.first, "{last}": p.last, "{title}": p.title, "{address}": p.address, "{phone}": p.phone, "{email}": `${p.site.replace("-", ".")}@example.com`, "{sum}": p.sum, "{hob}": p.hobbies, "{pub.t}": p.pub[0], "{pub.c}": p.pub[1], "{pub.d}": p.pub[2], "{e.0.l}": p.city, "{d.0.l}": p.city, "{w.0.n}:": "LinkedIn:", "{w.0.u}": `linkedin.com/in/${p.site}`, "{w.1.n}:": "Website:", "{w.1.u}": `${p.site}.example.com` };
  for (const [key, h] of Object.entries({ summary: "Summary", links: "Links", langs: "Languages", hobbies: "Hobbies", pubs: "Publications", work: "Work experience", edu: "Education", skills: "Skills" })) f[`{^h.${key}}`] = h;
  p.langs.forEach((x, i) => (f[`{g.${i}}`] = x));
  p.skills.forEach((x, i) => (f[`{s.${i}}`] = x));
  // The template has two bullets for each entry. The page below adds or removes some, "@" stands between them.
  const entry = (k, i, [company, dates, title, bullets], d) => { Object.assign(f, { [`{${k}.${i}.c}`]: company, [`{${k}.${i}.${d}}`]: dates, ...(k === "e" && !i ? {} : { [`{${k}.${i}.t}`]: title }), [`{${k}.${i}.b.0}`]: bullets[0], [`{${k}.${i}.b.1}`]: `@${bullets.slice(1).join("@")}` }); };
  p.jobs.forEach((x, i) => entry("e", i, x, "d"));
  p.edu.forEach((x, i) => entry("d", i, x, "y"));
  const colour = p.accent ? `.bp .t21,.bp .t58 :is(.t6,.t82){color:${p.accent}}.bp .t62 path.t10,.bp :is(.t77,.t29) circle{fill:${p.accent}}.bp :is(.t18,.t87,.t40){border-bottom-color:${p.accent}}` : "";
  return `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:white;-webkit-font-smoothing:antialiased}${css(null, false, p.accent)}${colour}</style>${sheet({ fields: f, mark: () => "", photo: p.photo ?? name })}`;
}

// The bullets: one element for each, copied from the second one of the entry.
const bullets = () => {
  const all = [...document.querySelectorAll(".bp *")].filter((el) => el.firstChild?.nodeType === 3 && el.firstChild.data.startsWith("@"));
  for (const el of all) {
    let row = el; while (!row.matches(".t81, .t35")) row = row.parentElement; // a bullet with its dot
    const parts = el.innerHTML.slice(1).split("@");
    parts.slice(1).reverse().forEach((t) => { const c = row.cloneNode(true), at = [...c.querySelectorAll("*"), c].find((x) => x.firstChild?.nodeType === 3 && x.firstChild.data.startsWith("@")); at.innerHTML = t; row.after(c); });
    if (parts[0]) el.innerHTML = parts[0]; else row.remove();
  }
};
const server = http.createServer((req, res) => {
  const page = req.url.match(/^\/page\/(\w+)$/)?.[1];
  if (page) return res.end(html(page));
  const face = req.url.match(/\/resume\/(\w+)\.webp$/)?.[1], file = PEOPLE[face] ? path.join(SRC, `portraits/${face}.webp`) : path.join(LANDING, req.url.replace("/proofread-landing/", ""));
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": { ".woff2": "font/woff2", ".webp": "image/webp" }[path.extname(file)] ?? "" }).end(fs.readFileSync(file));
}).listen(0);
const browser = await chromium.launch();
for (const name of Object.keys(PEOPLE)) {
  if (only.length && !only.includes(name)) continue;
  const tab = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await tab.goto(`http://localhost:${server.address().port}/page/${name}`);
  await tab.evaluate(bullets); await tab.evaluate(() => document.fonts.ready); await tab.waitForTimeout(200);
  const png = path.join(SRC, `resume/${name}.png`);
  await tab.screenshot({ path: png }); await tab.close();
  execFileSync("python3", ["-c", "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=90,method=6)", png, png.replace(/png$/, "webp")]);
  fs.rmSync(png);
}
await browser.close(); server.close();
