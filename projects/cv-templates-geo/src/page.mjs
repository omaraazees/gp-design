// CV templates landing: a page for all countries, one page each for the UK, the UAE and Australia, plus a page per filter. Five brands share this file.
// Copy: content.json and filters.json (Resumedone), <brand>.json (the others), live.json (the articles that are already on the live pages). Styles: ../assets.
import { sectionIcon } from "./section-icons.mjs";
import { portrait, drawing as smallPage } from "./drawings.mjs";
import { globalPage } from "./global.mjs";
import fs from "node:fs";
const read = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), "utf8"));
const { templates, templatesByCountry, countries, compareRows } = read("content.json");
const filters = read("filters.json"); // one page per filter and country, and the card that links to it
const OWN_COPY = Object.fromEntries(["cv-lite", "cv-elevator", "elegant-cv", "dream-resume"].map((b) => [b, read(`${b}.json`)])); // brands with their own text, so two domains do not compete with the same page
const OVERVIEWS = Object.fromEntries(["resumedone", "cv-lite", "dream-resume", "cv-elevator", "elegant-cv"].map((b) => [b, read(`${b}-global.json`)])); // the page for all countries, built in global.mjs
const blocks = read("blocks.json"); // the block that only one brand has: employers and licences (Resumedone), lines (CV Elevator), checks (CV Lite), portrait and layout (Elegant CV), first experience (Dream Resume)
const footers = read("footers.json"); // plans, links and company of each live footer (seen 26 Dec 2026). They are four different companies
const notes = read("notes.json"); // small notes of LOOK in the words of one country
const live = read("live.json"); // articles and answers of the live pages, kept word for word
const colors = read("colors.json"); // accent colors of the hero templates of CV Lite, drawn by tools/samples.py
const samples = read("samples.json"); // who is on which sample, and which templates each country starts with
const CAST = { uk: ["Naomi", "Osei", "Chloe Marsh"], ae: ["Shamma", "Obaid", "Celine Mansour"], us: ["Imani", "Brooks", "Camila Moreno"], au: ["Anika", "Sharma", "Chloe Papadakis"] }; // the people on Vladivostok and Riga
const NAMES = read("tokyo.json"); // Tokyo: the name, and where it starts and ends on the 720px picture
const icons = read("icons.json");
const locales = read("locales.json"); // languages of the live /resume-templates pages, per brand and filter

const ASSETS = "/cv-templates-geo/assets";
const UPDATED = { iso: "2026-12-24", us: "December 24, 2026", other: "24 December 2026" };
const OVERVIEW = { id: "global", updated: { iso: "2026-12-28", us: "December 28, 2026" } };
const bySlug = Object.fromEntries(templates.map((t) => [t.name, t]));
const ALL = templates.map((t) => t.name);

const PAGES = {
  uk: { route: "/cv-templates-uk", og: "cv-templates-uk.jpg", locale: "en_GB", short: "UK", links: "UK CV templates" },
  ae: { route: "/cv-templates-uae", og: "cv-templates-uae.jpg", locale: "en_AE", short: "UAE", links: "UAE CV templates" },
  us: { route: null, og: "resume-templates-us.jpg", locale: "en_US", short: "US" }, // the live page for every country, with one section about the US. Its address is brand.hub
  au: { route: "/resume-templates-australia", og: "resume-templates-australia.jpg", locale: "en_AU", short: "Australia", links: "Australian resume templates" },
};
const LABELS = { uk: "United Kingdom", ae: "United Arab Emirates", us: "Global, with US section", au: "Australia" };
const routeOf = (geo, brand) => PAGES[geo].route || brand.hub;

// Every brand has the same sections, built the same way, in an order of its own, plus one block that only this brand has.
// Header, hero and gallery come first, the closing band and the footer last.
const ORDER = {
  resumedone: ["choose", "steps", "kinds", "look", "start", "five", "licences", "employers", "moving", "compare", "faq", "band"],
  "cv-elevator": ["lines", "look", "five", "start", "choose", "steps", "kinds", "moving", "compare", "faq", "band"],
  "cv-lite": ["steps", "checks", "choose", "look", "five", "compare", "start", "kinds", "moving", "faq", "band"],
  "elegant-cv": ["guide", "kinds", "look", "start", "five", "choose", "moving", "compare", "steps", "faq", "band"],
  "dream-resume": ["look", "firsts", "choose", "steps", "five", "kinds", "start", "compare", "moving", "faq", "band"],
};
// The page for all countries starts with its article. The advice for one country sits together in "Applying in the US?", in the order of the brand, where "look" is above.
const APPLY = ["look", "choose", "start", "five", "employers", "moving"];
// The names a brand gives to the small parts.
const LOOK = {
  resumedone: {
    top: ["Good start", "Weak start"], place: ["I'm still abroad", "I just arrived"], heads: ["Template", "Choose it if...", "Columns", "Photo", "Download"], takeaways: "Key takeaways", line: "Line to copy", start: "The top of your",
    swap: ["Which country is your {doc} from?", "changes", "Already right", "Show all four countries in a table"],
    follow: "If the job ad asks for something different, follow the ad.", visaNote: "Visa rules change. Check the official site before you apply.", parse: "Photos, columns, text boxes and headers can cause parsing errors, according to {src}. Check the text of your file before you send it.", atsTable: "ATS {doc} templates with one column", picksTable: "{Doc} templates for {jobs}", habits: "{Doc} habits in the", allRows: "Show the table with all {n} templates", more: "More {doc} templates by category", faq: "{x} FAQ",
  },
  "cv-lite": {
    top: ["Write this", "Not this"], place: ["Not there yet", "Already there"], heads: ["Template", "Take it when", "Layout", "Headshot", "Files"], takeaways: "The short version", line: "Copy this line",
    swap: ["Your {doc} was made for", "to fix", "Leave as it is", "See the full table"],
    follow: "Does the ad ask for something else? Then do what the ad says.", visaNote: "Visa rules can change, so look at the government site first.", parse: "{src} says that photos, columns, text boxes and headers can trip up a parser. Copy the text out of your file once and see what is left.", atsTable: "{Doc} templates for an ATS, compared", picksTable: "First picks for {jobs}", habits: "What goes on a {doc} in the", allRows: "All {n} templates in one table", more: "Other {doc} looks to try", faq: "Quick answers about {x}",
  },
  "cv-elevator": {
    top: ["Rewritten", "First draft"], place: ["Before you move", "After you land"], heads: ["Layout", "Pick it when", "Columns", "Photo slot", "Saves as"], takeaways: "In short", line: "Use this line",
    swap: ["Where did you apply before?", "edits", "No edits", "Open the full table"],
    follow: "The job ad always wins. If it names other sections, use those.", visaNote: "Rules for visas move. Read the government page before you send anything.", parse: "Parsing errors can start with photos, columns, text boxes or headers, says {src}. Paste your file into a plain text editor and read it.", atsTable: "ATS {doc} layouts side by side", picksTable: "{Doc} layouts for {jobs}", habits: "{Doc} differences between the", allRows: "Compare all {n} layouts in a table", more: "Need another kind of {doc} layout?", faq: "Your questions on {x}",
  },
  "elegant-cv": {
    top: ["Composed", "Cluttered"], place: ["Still abroad", "Newly arrived"], heads: ["Design", "It suits you if", "Columns", "Portrait", "Formats"], takeaways: "The essentials", line: "A line to use",
    swap: ["Your present {doc} follows", "to adjust", "May stay", "View the complete table"],
    follow: "Where the advertisement asks for more, let it guide you.", visaNote: "Immigration rules are revised from time to time. Please read the official page first.", parse: "According to {src}, a photograph, a column, a text box or a header can disturb the parsing. Read the plain text of your file once before it leaves.", atsTable: "{Doc} designs an ATS can read", picksTable: "{Doc} designs for {jobs}", habits: "How a {doc} is read in the", allRows: "View all {n} designs side by side", more: "Other styles of {doc} design", faq: "Good to know about {x}",
  },
  "dream-resume": {
    top: ["Much better", "Not yet"], place: ["Still at home", "Just moved"], heads: ["Template", "Take this one if", "Columns", "Photo space", "File"], takeaways: "Before you start", line: "Borrow this line",
    swap: ["Where is your old {doc} from?", "things to change", "Good as it is", "Show everything in one table"],
    follow: "The job ad has the last word.", visaNote: "Visa rules change a lot, so look them up on the government site.", parse: "Photos, columns, text boxes and headers can make a parser stumble, {src} writes. Copy your {doc} into an empty document and read it once.", atsTable: "One-column {doc} templates for beginners", picksTable: "Easy first {doc} templates for {jobs}", habits: "What is normal on a {doc} in the", allRows: "Open the list of all {n} templates", more: "Looking for something else?", faq: "New to {x}? Ask away",
  },
};
// The page drawn next to "What a UK CV looks like". It shows what the paragraph of that brand says: length, order and photo.
const PLAN = {
  uk: { photo: "No", lines: 11, pages: [["Contact details", "Profile", "Work experience"], ["Work experience", "Education", "Skills"]] },
  ae: { photo: "", lines: 9, pages: [["Contact details", "Visa status", "Start date", "Work experience"], ["Education", "Languages"]] },
  us: { photo: "No", lines: 8, pages: [["Contact details", "Summary", "Work experience", "Education"]] },
  au: { photo: "No", lines: 11, pages: [["Contact details", "Career summary", "Work experience"], ["Work experience", "Education", "Referees"]] },
};
const PLAN_SIZE = {
  resumedone: { uk: "Two A4 pages at most", ae: "One or two pages", us: "One page, two for long experience", au: "One to three A4 pages" },
  "cv-lite": { uk: "Two sides of A4 at most", ae: "One or two pages is normal", us: "One page, two with a long record", au: "Two pages, three for long experience" },
  "cv-elevator": { uk: "Up to two A4 pages", ae: "One to two pages is usual", us: "One page is the usual length", au: "Two pages, sometimes three" },
  "elegant-cv": { uk: "Two A4 pages or fewer", ae: "One or two pages is customary", us: "One page, two after a long career", au: "One to three A4 pages, often two" },
  "dream-resume": { uk: "One A4 page to start, two at most", ae: "One page or two", us: "One page for a first resume", au: "One page to start, usually two" },
};
const PLAN_PHOTO = { resumedone: "photo", "cv-lite": "headshot", "cv-elevator": "photo", "elegant-cv": "portrait", "dream-resume": "photo" };

// Where the advice comes from. The copy names a source by its key.
const SRC = {
  ncs: ["National Careers Service", "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"],
  york: ["University of York", "https://www.york.ac.uk/students/work-volunteering-careers/apply-interview/cv/"],
  prospects: ["Prospects", "https://prospects.ac.uk/careers-advice/cvs-and-cover-letters/how-to-write-a-cv"],
  sponsors: ["Register of licensed sponsors", "https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers"],
  rtw: ["GOV.UK", "https://www.gov.uk/prove-right-to-work"],
  uae: ["UAE government", "https://u.ae/en/information-and-services/visa-and-emirates-id/Visa-information/tips-to-avoid-labour-and-visa-fraud"],
  gulftalent: ["GulfTalent", "https://www.gulftalent.com/resources/dubai-jobs-guide/building-your-profile"],
  bayt: ["Bayt", "https://www.bayt.com/en/blog/32538/cv-format-for-uae-jobs-the-complete-2026-guide/"],
  ucdavis: ["UC Davis", "https://careercenter.ucdavis.edu/node/126"],
  osu: ["Oregon State University", "https://blogs.oregonstate.edu/horizons/2025/06/03/resume-clean-up-8-things-to-take-off-your-resume-yes-off/"],
  eeoc: ["EEOC", "https://www.eeoc.gov/pre-employment-inquiries-and-citizenship"],
  uscis: ["USCIS", "https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub"],
  nhs: ["NHS Jobs", "https://faq.nhsbsa.nhs.uk/knowledgebase/article/KA-25611/en-us"],
  homeoffice: ["Home Office Careers", "https://careers.homeoffice.gov.uk/applying/your-application/"],
  creative: ["Prospects", "https://www.prospects.ac.uk/careers-advice/cvs-and-cover-letters/creative-cvs"],
  film: ["Filming in England", "https://www.filminginengland.co.uk/wp-content/uploads/2026/01/FIE-SOME-EXPERIENCE-CV_2026.pdf"],
  bath: ["University of Bath", "https://blogs.bath.ac.uk/careers/2022/01/31/how-to-make-a-uk-recruiter-love-your-cv/"],
  freelance: ["Dubai Media City", "https://www.dmc.ae/offerings/freelance-license"],
  greenhouse: ["Greenhouse", "https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse"],
  sydney: ["University of Sydney", "https://www.sydney.edu.au/careers/students/applying-for-jobs/how-to-write-a-resume.html"],
  uq: ["University of Queensland", "https://employability.uq.edu.au/files/179903/SEED-Careers-ResumeChecklist2022.pdf"],
  anu: ["Australian National University", "https://www.anu.edu.au/students/careers-opportunities/careers/applications-interviews/resumes/resume-structure"],
  study: ["Study Australia", "https://www.studyaustralia.gov.au/en_in/tools-and-resources/tips-and-advice-for-students/the-international-student-s-guide-to-writing-a-great-resume--"],
  vevo: ["Home Affairs", "https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/check-conditions-online"],
  migrant: ["Home Affairs", "https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/migrant-worker-protections/information-for-employers-and-labour-hire-intermediaries"],
};
const cite = (key) => { if (!SRC[key]) throw new Error(`No source "${key}"`); return `<a href="${SRC[key][1]}">${SRC[key][0]}</a>`; };

// The plans in the live footers.
const PLANS = {
  starter: ["Starter plan:", "During the next 3 days, you will have the option of creating as many {doc}s as you want from multiple {doc} templates in our {doc} builder as part of a subscription. The first 3 days are offered as a discovery offer at $0.60, after which the subscription automatically continues at $29.99 per month."],
  savings: ["Advanced savings plan:", "This subscription plan can save you money in the long run. There are multiple advantages to writing a {doc} with this subscription. The subscription starts with a discovery monthly offer of $9.99, followed by an automatic yearly subscription fee of $89.99."],
};
const FOOTER_LINKS = { "Login": "/login", "Contact Us": "/contact-us", "Cancel Subscription": "/cancel-subscription", "Terms & Conditions": "/terms-and-conditions", "Terms of Use": "/terms-and-conditions", "Terms and Conditions of Sale": "/terms-and-conditions-of-sale", "Privacy Policy": "/privacy-policy", "Pricing": "/checkout", "Cookie Policy": "/cookie-policy", "Legal Notice": "/legal-notice", "LinkedIn to CV Converter": "/linkedin-to-cv", "LinkedIn to Resume Converter": "/linkedin-to-resume", "FAQ": "/help" };
// Which templates a filter page shows. The label, icon and copy are in filters.json.
const MATCH = {
  ats: (t) => t.ats,
  word: (t) => t.word,
  simple: (t) => t.style === "simple",
  modern: (t) => t.style === "modern",
  creative: (t) => t.style === "creative",
  "with-photo": (t) => t.photo,
};
const OVERVIEW_MATCH = { ...MATCH, photo: MATCH["with-photo"] }; // the address there is #photo
const PER_VIEW = 12; // cards before "See all"
const GEOS = Object.keys(PAGES);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const each = (list, fn) => list.map(fn).join("\n");
const icon = (name, size = 20, cls = "") => `<svg${cls ? ` class="${cls}"` : ""} width="${size}" height="${size}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
// "templates" is hidden on a phone where the filters share one row (CV Lite)
const chipLabel = (label) => `<span>${label.replace(/ templates$/, `<span class="rd-chip-rest"> templates</span>`)}</span>`;
const bones = (...w) => w.map((x, i) => (x === "h" ? `<i class="rd-sk rd-sk-h" style="--n:${i}"></i>` : x[0] === "n" ? `<i class="rd-sk rd-sk-n" style="--n:${i};width:${x.slice(1)}%"></i>` : `<i class="rd-sk" style="--n:${i};width:${x}%"></i>`)).join("");

const HREFLANG = { "en-GB": "uk", "en-AE": "ae", "en-AU": "au", en: "us" };
// Each page lists the pages that list it back. The page for all countries is the live one, so it keeps every language that page already has.
function alternates(geo, brand, filter, overall) {
  const end = filter ? `/${filter}` : "", exists = (id) => !filter || filters[filter].geos.includes(id);
  const country = Object.entries(HREFLANG).filter(([, id]) => exists(id) && (id === "us" || LOOK[brand.slug])).map(([lang, id]) => [lang, routeOf(id, brand) + end]);
  const other = geo === "us" ? Object.entries(locales[brand.slug + end] || {}).filter(([lang]) => !(lang in HREFLANG)) : [];
  return [...country, ...(overall && LOOK[brand.slug] ? [["en-US", "/resume-templates-us"]] : []), ...other, ...(exists("us") ? [["x-default", brand.hub + end]] : [])].map(([lang, route]) => `<link rel="alternate" hreflang="${lang}" href="${brand.site}${route}">`).join("\n");
}

// The @id values of Organization and WebSite match the ones the live site already uses.
function jsonLd(g, p, order, about, brand, title, description, crumbs) {
  const SITE = brand.site, url = SITE + p.route, org = { "@id": SITE + "/#org" };
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", ...org, name: brand.name, url: SITE + "/" },
    { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: brand.name, publisher: org },
    { "@type": "CollectionPage", "@id": url + "#webpage", url, name: title, description, inLanguage: g.lang, dateModified: (g.updated || UPDATED).iso,
      isPartOf: { "@id": SITE + "/#website" }, publisher: org, primaryImageOfPage: { "@type": "ImageObject", url: SITE + p.og, width: 2400, height: 1260 },
      breadcrumb: { "@id": url + "#breadcrumb" }, mainEntity: { "@id": url + "#templates" } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + item })) },
    { "@type": "ItemList", "@id": url + "#templates", name: g.h1a + " " + g.h1b, numberOfItems: order.length,
      itemListElement: order.map((n, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "CreativeWork", name: `${n} ${g.doc} template`, description: about(n) } })) },
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: g.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
}

// Phosphor file-arrow-up and file-plus as strokes, so the arrow and the plus can move on their own. The inner svg is the window the arrow travels through.
const ctaSvg = (parts) => `<svg class="rd-ci" width="20" height="20" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${parts}</svg>`;
const sheet = `<path d="M200 224H56a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8h96l56 56v128a8 8 0 0 1-8 8ZM152 32v56h56"/>`;
const ctaIcon = {
  upload: ctaSvg(`${sheet}<svg x="88" y="96" width="80" height="112" viewBox="88 96 80 112"><g class="rd-ci-go"><path class="rd-ci-old" d="M104 144l24-24 24 24M128 120v64"/><path class="rd-ci-new" d="M104 240l24-24 24 24M128 216v64"/></g></svg>`),
  create: ctaSvg(`<g class="rd-ci-file">${sheet}<path class="rd-ci-plus" d="M104 152h48M128 128v48"/></g>`),
};
const ctas = (g, brand, where) => `<a href="${brand.site}/upload-resume" class="rd-btn rd-cta" data-cta="${where}_upload">${ctaIcon.upload}${esc(g.ctaUpload)}</a>
            <a href="${brand.site}/onboard/start" class="rd-btn rd-cta-2" data-cta="${where}_create">${ctaIcon.create}Create new ${g.doc}</a>`;

const layoutMock = {
  uk: `<div>${bones("n56", 70, "h", 100, 92, 96, 60, "h", 100, 88, 94, 72)}</div>`,
  ae: `<div class="rd-lp"><div class="rd-lp-side"><i class="rd-ph"></i>${bones(80, 64, 72, 56, 70)}</div><div class="rd-lp-main">${bones("n70", "h", 100, 90, 96, 62, "h", 100, 84, 70)}</div></div>`,
  creative: `<div class="rd-cr"><div class="rd-cr-top">${bones("n60", 40)}</div><div class="rd-cr-side">${bones("h", 100, 72, 88, "h", 100, 64)}</div><div class="rd-cr-main">${bones("h", 100, 92, 68, "h", 100, 84, 60)}</div></div>`,
};

// The page for all countries has another address per brand, so it is listed once per address.
const HUBS = [["/resume-templates", ["resumedone", "cv-lite", "dream-resume"]], ["/cv-templates", ["cv-elevator", "elegant-cv"]]];
// The live address is brand.hub. The file has another name here, because "resume-templates" is the page with the US section, which goes live as /resume-templates-us.
const overviewPages = [["/resume-templates-global", ["resumedone", "cv-lite", "dream-resume"]], ["/cv-templates-global", ["cv-elevator", "elegant-cv"]]].map(([route, brands]) => ({ id: OVERVIEW.id, route, label: "Global", og: `${route.slice(1)}.jpg`, brands }));
export const pages = [...overviewPages, ...GEOS.flatMap((geo) => (PAGES[geo].route ? [[PAGES[geo].route, Object.keys(LOOK)]] : HUBS).flatMap(([route, group]) => [
  { id: geo, route, label: LABELS[geo], og: PAGES[geo].og, brands: group },
  ...Object.entries(filters).filter(([, f]) => f.geos.includes(geo)).map(([id, f]) => ({ id: `${geo}/${id}`, route: `${route}/${id}`, label: `${LABELS[geo]} - ${f.label}`, og: PAGES[geo].og, brands: group.filter((b) => !f.brands || f.brands.includes(b)), parent: route })).filter((x) => x.brands.length),
]))];

const table = (caption, head, rows, cls = "", rowAttrs = () => "") => `<div class="rd-table${cls}" role="region" aria-label="${esc(caption)}" tabindex="0"><table>
          <caption>${esc(caption)}</caption>
          <thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>
${each(rows, ([first, ...rest], i) => `            <tr${rowAttrs(i)}><th scope="row">${first}</th>${rest.map((x) => `<td>${x}</td>`).join("")}</tr>`)}
          </tbody>
        </table></div>`;

export function render(id, brand) {
  const overall = id === OVERVIEW.id, [geo, filter] = overall ? ["us"] : id.split("/"), look = { ...LOOK[brand.slug], ...notes[brand.slug]?.[geo] }, isUS = geo === "us";
  const own = OWN_COPY[brand.slug], shared = countries[geo], ownMain = own?.countries[geo];
  const liveText = isUS ? live[brand.slug]?.[filter || "main"] : null;
  const main = { ...shared, ...ownMain, ...(isUS && { lang: "en" }) };
  // A filter page has its own text, the closing call stays general.
  const filterCopy = (key) => ({ ...filters[key][geo], ...own?.filters[key]?.[geo] });
  const g = { ...main, ...(filter && { ...filterCopy(filter) }) };
  g.faq = (liveText?.faq || (filter ? filterCopy(filter).faq : main.faq) || []).concat((!filter && (own ? ownMain.moreFaq : main.moreFaq)) || []);
  if (!filter && !own) g.faq = [...g.faq, blocks.employers[geo].faq];
  const overview = overall && OVERVIEWS[brand.slug];
  if (overall) Object.assign(g, overview, { h1a: overview.h1.slice(0, 2).join(" ").trim(), h1b: overview.h1[2], updated: OVERVIEW.updated });
  const article = isUS ? liveText || (!filter && g.article) : null;
  // What a layout means for a reader of this country. A template without a line for the country keeps the general one.
  const byCountry = (own || { templatesByCountry }).templatesByCountry?.[geo] || {};
  const about = (n) => { const text = overview?.templates?.[n] || byCountry[n] || own?.templates[n] || bySlug[n].description; return isUS ? text : text.replace(/\b([Cc])olor/g, "$1olour").replace(/\b([Cc])entered\b/g, "$1entred"); };
  const hub = routeOf(geo, brand), p = { ...PAGES[geo], og: overall ? `/og${hub}-global.jpg` : `/og/${PAGES[geo].og}`, route: filter ? `${hub}/${filter}` : hub };
  const SITE = brand.site, url = SITE + p.route, doc = g.doc;
  const say = (text, words = {}) => Object.entries({ doc, Doc: doc === "CV" ? "CV" : "Resume", ...words }).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, v), text); // fills {doc}, {n} and the like in the words of LOOK
  const title = `${g.title} | ${brand.name}`, description = g.description;
  // Every sample shows a photo where the template has a slot. US Letter on the page with the US section.
  const pics = geo, askPhoto = geo === "ae" || geo === "us", letter = pics === "us", SIZE = `width="720" height="${letter ? 931 : 1018}"`;
  const alt = (n) => `${n} ${doc} template: ${bySlug[n].columns === 1 ? "one column" : "two columns"}, ${bySlug[n].photo ? "with a photo" : "no photo"}`;
  // Links inside FAQ answers. The structured data keeps the plain text.
  const linked = (text) => esc(text).replace(/AI (?:CV|resume) translator/, `<a href="${SITE}${brand.translator}">$&</a>`).replace("import your LinkedIn profile", `<a href="${SITE}${brand.linkedin}">$&</a>`);
  // Every brand and country shows the same five filters. Where a filter has no page of its own, main.js sorts the templates on the main page.
  const kinds = Object.entries(filters).filter(([, f]) => f.chip !== false);
  // The filter bar can hold more than the categories: the UAE also filters by photo slot.
  const chips = Object.entries(filters).filter(([, f]) => f.chip !== false || f.chipIn?.includes(geo)).sort(([, a], [, b]) => (b.chipIn ? 1 : 0) - (a.chipIn ? 1 : 0));
  const hasPage = (key) => filters[key].geos.includes(geo) && (!filters[key].brands || filters[key].brands.includes(brand.slug));
  const kindLink = (key) => (hasPage(key) ? `href="${SITE}${hub}/${key}"` : filter ? `href="${SITE}${hub}#${key}"` : `href="#${key}" data-filter="${key}"`);
  const grid = (key) => filters[key].grid[GEOS.indexOf(geo)].replace(/\bCV\b|\bresume\b/, doc);
  const home = own?.countries.us.hub || countries.us.hub; // "Resume templates" or "CV templates"
  const nameOf = (x) => PAGES[x].links || home;
  const crumbs = [["Home", "/"], [home, brand.hub], ...(isUS ? [] : [[filter ? nameOf(geo) : g.country, hub]]), ...(filter ? [[filters[filter].label, p.route]] : [])];
  const more = [
    ...GEOS.filter((x) => x !== geo && (!filter || filters[filter].geos.includes(x))).map((x) => [routeOf(x, brand) + (filter ? `/${filter}` : ""), filter ? `${nameOf(x)} - ${filters[filter].label}` : nameOf(x)]),
    // Live pages without a chip in the filter bar. The links keep them reachable.
    ...(isUS && brand.slug === "resumedone" && filter !== "with-photo" ? [["/resume-templates/with-photo", "Resume templates with photo"]] : []),
    ...(isUS ? brand.more : []),
    ["/resume-samples", doc === "resume" ? "Resume examples by job" : "CV examples by job"],
  ];
  const mine = samples.people[brand.slug]?.[pics] || {}; // samples with a person of this brand
  const img = (n) => `${ASSETS}/templates/${pics}/${mine[n] ? `${brand.slug}/` : ""}${bySlug[n].slug}.webp`;
  const all = g.rec.concat(ALL.filter((n) => !g.rec.includes(n)));
  const atsRows = filterCopy("ats").rows || own?.filters.ats?.rows || filters.ats.rows, chooseRows = filter === "ats" ? atsRows : g.choose?.rows;
  // The ATS page starts with the templates of its table.
  const order = filter === "ats" ? [...new Set([...atsRows.map(([n]) => n), ...ALL.filter((n) => bySlug[n].ats)])] : all.filter((n) => !filter || MATCH[filter](bySlug[n]));

  // Filters are links, so every filter has its own address, title and answers.
  const cols = kinds.length - (filter ? 1 : 0); // category cards, without the page itself
  const bar = [["", { label: "All templates", icon: "filterAll" }, ALL.length], ...chips.map(([k, f]) => [k, f, templates.filter(MATCH[k]).length])];

  const crumbNav = `<nav class="rd-crumbs" aria-label="Breadcrumb"><ol>${crumbs.map(([name, to], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${name}</li>` : `<li><a href="${SITE}${to}" class="rd-crumb rd-hit">${name}</a></li><li aria-hidden="true">/</li>`)).join("")}</ol></nav>`;

  const hero = samples.hero[geo], lite = brand.slug === "cv-lite", lifts = brand.slug === "cv-elevator";
  // CV Lite shows its templates in color. `first` is the color a template starts with, the first one in the list is the picture of the gallery.
  const first = (n) => (lite && colors.start[n]) || 0;
  const paint = (n, i) => (i ? `${ASSETS}/templates/${pics}/cv-lite/${bySlug[n].slug}-${colors.templates[n][i][0]}.webp` : img(n));
  // Closing band: templates the hero did not show. Budapest, Lima and Cali share one layout, so at most one of them appears.
  const twins = ["Budapest", "Lima", "Cali"], used = [...hero], foot = [];
  for (const n of all) {
    if (used.includes(n) || (twins.includes(n) && used.some((u) => twins.includes(u)))) continue;
    used.push(n); foot.push(n);
  }

  const parsed = geo === "ae" ? ["Visa status", "Contact", "Experience", "Skills"] : ["Contact", geo === "uk" ? "Profile" : "Summary", "Experience", "Skills"];
  const art = {
    ats: `<div class="rd-ats"><span class="rd-ats-scan"></span><span class="rd-ats-h">ATS read</span>${parsed.map((x, i) => `<span class="rd-ats-row"><span>${x}</span><svg class="rd-ats-ok" style="animation-delay:${i * 350 + 460}ms" width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="${icons.atsOk}"/></svg></span>`).join("")}</div>`,
    simple: `<div class="rd-pv">${layoutMock.uk}</div>`,
    modern: `<div class="rd-pv">${layoutMock.ae}</div>`,
    creative: `<div class="rd-pv">${layoutMock.creative}</div>`,
    word: `<div class="rd-files" data-enter><span class="rd-file"><span class="rd-file-b rd-file-b-doc">DOCX</span><span class="rd-file-n">My-${g.doc}.docx</span></span><span class="rd-file"><span class="rd-file-b rd-file-b-pdf">PDF</span><span class="rd-file-n">My-${g.doc}.pdf</span></span></div>`,
  };

  const field = (cls, label, value) => `<div class="rd-fld ${cls}"><span class="rd-fld-label">${label}</span><span class="rd-fld-box"><span class="rd-type">${value}</span><span class="rd-caret"></span></span><span class="rd-fld-ok">${icon("fieldOk", 16)}</span></div>`;
  const second = { uk: ["Location", "Manchester"], ae: ["Visa status", "Employment visa"], us: ["Location", "Austin, TX"], au: ["Location", "Brisbane QLD"] }[geo];
  const pair = g.rec.length ? g.rec : g.choose.rows.map(([n]) => n);
  const steps = [
    ["Pick a template", "Start with one of the templates above. You can switch to another one later without retyping anything.",
      `<div class="rd-mock rd-mock-pick"><div class="rd-mock-pair"><img class="rd-dimA" src="${img(pair[0])}" alt="" ${SIZE} loading="lazy" decoding="async"><img class="rd-dimB" src="${img(pair[1])}" alt="" ${SIZE} loading="lazy" decoding="async"><span class="rd-sel"></span><span class="rd-cursor"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.3z" fill="currentColor" stroke="white" stroke-width="1.5" stroke-linejoin="round"/></svg></span></div><span class="rd-mock-chip">${esc(g.recLabel)}</span></div>`],
    [isUS || geo === "au" ? "Add your experience" : "Add your details",
      `Fill in each section in the builder${brand.linkedin ? `, upload your current ${g.doc}, or import your LinkedIn profile` : ` or upload your current ${g.doc}`}. Your content moves into the template you picked.`,
      `<div class="rd-mock rd-mock-form">${field("is-ok", "Job title", "Marketing manager")}${field("is-focus", ...second)}<span class="rd-mock-upload">${icon("uploadSmall", 14)}Upload my ${g.doc}</span></div>`],
    ["Download it", `${isUS ? "Choose your page size in the builder, then download a PDF" : "Download an A4 PDF"}, or a Word file if the template supports it. PDF and Word downloads need a subscription.`,
      `<div class="rd-mock"><div class="rd-dl"><span class="rd-dl-icon rd-dl-pdf">${icon("pdf")}</span><span class="rd-dl-body"><span class="rd-dl-name rd-trunc">My-${g.doc}.pdf</span><span class="rd-dl-state"><span class="rd-ready">${icon("ready", 14)}Ready</span><span class="rd-bar"><span class="rd-fill"></span></span></span></span><span class="rd-dl-go rd-ping">${icon("download", 16)}</span></div><div class="rd-dl rd-dl-line"><span class="rd-dl-icon rd-dl-word">${icon("word")}</span><span class="rd-dl-body"><span class="rd-dl-name rd-trunc">My-${g.doc}.docx</span><span class="rd-dl-meta">Word</span></span><span class="rd-dl-go rd-dl-go-idle">${icon("download", 16)}</span></div></div>`],
  ];

  main.steps?.forEach((text, i) => steps[i].splice(0, 2, ...text));

  const tint = (key) => ` style="--tone:#${colors.stages[key]}"`;
  // A swatch rail in the hero, and pictures of real templates for the steps and categories.
  const pic = (src) => `<img src="${src}" alt="" ${SIZE} loading="lazy" decoding="async">`;
  const rail = (n, i) => { const list = colors.templates[n], one = list.length < 2; return `<div class="lt-rail${i ? "" : " is-on"}${one ? " is-one" : ""}"${i ? " inert" : ""}${colors.pale.includes(n) ? " data-pale" : ""} data-auto="${JSON.stringify(colors.auto[n] || [])}" style="--at:${first(n)}" role="group" aria-label="${n} ${isUS ? "colors" : "colours"}">${list.map(([hex, name], j) => { const label = isUS ? name : name.replace("Gray", "Grey"); return `<button type="button" class="lt-dot" style="--c:#${hex}" data-src="${paint(n, j)}" aria-label="${label}" title="${label}" aria-pressed="${j === first(n)}"></button>`; }).join("")}<span class="lt-ring" aria-hidden="true"></span></div>`; };
  const scene = ["pick", "form", "download"], stage = {};
  if (lite) {
    const [name, x1, x2] = NAMES[brand.slug][geo], tag = (kind) => `<span class="lt-tag lt-tag-${kind}">${{ pdf: "PDF", doc: "DOCX" }[kind]}</span>`;
    scene.splice(0, 3, "shuffle", "name", "save");
    [["layout", `<div class="lt-fan">${[paint("Vienna", 3), paint("Budapest", 3), paint("Tokyo", 5)].map((src, i) => pic(src).replace("<img", `<img data-slot="${i}"`)).join("")}</div>`],
      ["type", `<div class="lt-write"><span class="lt-sheet">${pic(paint("Tokyo", 5))}<span class="lt-cover" style="--from:${(x1 / 7.2).toFixed(2)}%;--to:${((720 - x2) / 7.2).toFixed(2)}%"></span></span><span class="lt-field"><span>Full name</span><b><span class="rd-type">${name}</span><i class="lt-caret"></i></b></span></div>`],
      ["save", `<div class="lt-save">${pic(paint("Budapest", 3))}${tag("pdf")}${tag("doc")}</div>`],
    ].forEach(([key, html], i) => { steps[i][2] = html; steps[i][3] = tint(key); });
    // Every category card acts out its answer. The text on the drawings is hidden from screen readers with the stage.
    const [given, family, writer] = CAST[pics], lines = (n) => "<i></i>".repeat(n);
    const field = (label, value) => `<span class="lt-got"><small>${label}</small><b>${value}${icon("check", 14)}</b></span>`;
    Object.assign(art, {
      ats: `<div class="lt-read"><span class="lt-sheet">${pic(img("Tokyo"))}${lines(3)}<span class="lt-scan"></span></span><span class="lt-gots">${field("Name", name)}${field("Latest job", "Senior Graphic Designer")}${field("Education", "MA Graphic Design")}</span></div>`,
      modern: `<div class="lt-turn"><span class="lt-block"></span><span class="lt-face">${pic(img("Vienna"))}</span><span class="lt-lines lt-lines-a">${lines(4)}</span><span class="lt-lines lt-lines-b">${lines(7)}</span></div>`,
      creative: `<div class="lt-photo">${pic(img("Vladivostok"))}</div><p class="lt-sign"><span>${given}</span><b>${family}</b><small>Photographer</small></p>`,
      simple: `<div class="lt-plain">${pic(img("Tokyo"))}${pic(paint("Tokyo", 5))}</div>`,
      word: `<div class="lt-word"><span class="lt-bar"><b>DOCX</b><span>${writer.toLowerCase().replace(" ", "-")}</span><small>Saved</small></span><span class="lt-tools"><b>B</b><em>I</em><u>U</u>${lines(3)}</span><strong>${writer}</strong><span class="lt-line">Marketing <span class="rd-type">manager</span><i class="lt-caret"></i></span>${lines(3)}</div>`,
    });
    const act = { ats: "read", simple: "plain", modern: "turn", word: "retype" };
    for (const k of Object.keys(art)) stage[k] = `${act[k] ? ` data-scene="${act[k]}"` : ""}${colors.stages[k] ? tint(k) : ""} data-kind="${k}"`;
  }

  // [brackets] in the CV Elevator copy become the marker of the AI writer.
  const marked = (text) => esc(text).replace(/\[(.+?)\]/g, "<mark>$1</mark>");
  if (lifts) {
    const [name] = NAMES[brand.slug][geo], floors = [...new Set([...pair, ...chooseRows.map(([n]) => n), ...hero])].slice(0, 4);
    scene.splice(0, 3, "floors", "draft", "lift");
    [`<div class="ce-floors">${floors.map((n, i) => pic(img(n)).replace("<img", `<img style="--n:${i}"`)).join("")}<span class="ce-frame">${icon("check", 16)}</span></div>`,
      `<div class="ce-draft"><span class="ce-draft-label">Work experience</span><span class="ce-draft-text"><span class="ce-note"><span class="rd-type">${esc(own.draft[0])}</span><i class="ce-caret"></i></span><b class="ce-full">${marked(own.draft[1])}</b></span><span class="ce-draft-go">${icon("arrow", 16, "ce-up")}Rewrite</span></div>`,
      `<div class="ce-out"><span class="ce-out-sheet">${pic(img(pair[0]))}</span><span class="ce-tray"><span class="ce-names"><b>My-${doc}.pdf</b><b>My-${doc}.docx</b></span><span class="ce-tray-go">${icon("arrow", 18, "ce-up")}</span></span></div>`,
    ].forEach((html, i) => { steps[i][2] = html; });
    const row = (label, value, i) => `<span class="ce-row" style="--n:${i}"><small>${label}</small><b>${value}</b>${icon("check", 16)}</span>`;
    art.ats = `<div class="ce-portal"><span class="ce-portal-sheet">${pic(img("Tokyo"))}</span><span class="ce-form">${[["Name", name], ["Latest job", "Senior Graphic Designer"], ["Education", "MA Graphic Design"]].map(([a, b], i) => row(a, b, i)).join("")}</span></div>`;
    stage.ats = ` data-scene="portal"`;
    // Three templates of the category ride past. The Word file comes out of the tray of step 3.
    for (const [k, list] of Object.entries({ simple: ["Tokyo", "Chicago", "Napoli"], modern: ["Oslo", "Berlin", "Rotterdam"], creative: ["Kiev", "Shanghai", "Brunei"] })) {
      art[k] = `<div class="ce-ride">${list.map((n, i) => pic(img(n)).replace("<img", `<img style="--n:${i}"`)).join("")}</div>`;
      stage[k] = ` data-scene="ride" data-kind="${k}"`;
    }
    art.word = `<div class="ce-out"><span class="ce-out-sheet">${pic(img("Riga"))}</span><span class="ce-tray"><b>My-${doc}.docx</b><span class="ce-tray-go">${icon("arrow", 18, "ce-up")}</span></span></div>`;
    stage.word = ` data-scene="dip" data-kind="word"`;
  }

  // Elegant CV: templates of the category hang side by side, like in the hero.
  if (brand.slug === "elegant-cv") for (const [k, list] of Object.entries({ simple: ["Prague", "Tokyo", "Boston"], modern: ["Berlin", "Oslo", "Madrid"], creative: ["Kiev", "Brunei", "Shanghai"], word: ["Riga"] })) {
    art[k] = `<div class="el-hang">${list.map((n) => pic(img(n))).join("")}${k === "word" ? `<b>DOCX</b><b>PDF</b>` : ""}</div>`;
  }

  // Dream Resume: one template of the category on a leaf of the mark.
  const petals = brand.slug === "dream-resume";
  if (petals) for (const [k, n] of Object.entries({ ats: "Tokyo", simple: "Prague", modern: "Berlin", creative: "Kiev", word: "Budapest" })) {
    art[k] = `<div class="dr-leaf">${pic(img(n))}${k === "word" ? "<b>DOCX</b>" : ""}</div>`;
    stage[k] = ` data-kind="${k}"`;
  }

  const useUrl = ({ builder, photo }) => esc(`${SITE}/resume-options?template=${builder[0]}&color=${builder[1]}&uploadPhotoConfirmation=${photo && askPhoto ? "addPhotoNow" : "skipForNow"}`);
  const card = (n, i) => {
    const t = bySlug[n], best = g.rec.includes(n) && !filter;
    const tags = [t.columns + (t.columns === 1 ? " column" : " columns"), t.word ? "PDF, Word" : "PDF", ...(t.photo ? ["Photo slot"] : []), ...(t.ats ? ["ATS"] : [])];
    return `          <li id="t-${t.slug}" data-template="${t.slug}" data-kinds="${chips.map(([k]) => k).filter((k) => MATCH[k](t)).join(" ")}"${i < PER_VIEW ? ` style="view-transition-name:rd-t-${t.slug}"` : " hidden"}>
            <a href="${useUrl(t)}" class="rd-card" data-cta="gallery_use_template" aria-label="${esc(`Use the ${n} template. ${about(n)} ${tags.join(", ")}`)}">
              <span class="rd-prev"><img src="${img(n)}" alt="${alt(n)}" ${SIZE} loading="lazy" decoding="async"><span class="rd-scrim" aria-hidden="true"></span><span class="rd-use" aria-hidden="true">Use template</span></span>
              <h3 class="rd-card-name">${n}</h3>
              <span class="rd-card-desc">${esc(about(n))}</span>
              <span class="rd-tags">${best || (t.badge && !own && isUS) ? `<span class="rd-tag rd-tag-badge">${best ? g.recLabel : t.badge}</span>` : ""}${tags.map((x) => `<span class="rd-tag">${x}</span>`).join("")}</span>
            </a>
          </li>`;
  };

  const gallery = `    <section id="templates" class="rd-section rd-gallery" aria-labelledby="rd-gal">
      <nav class="rd-filters" aria-label="Template filters"><ul>
${each(bar, ([key, f, count]) => { const on = key === (filter || ""); return `        <li><a ${key ? kindLink(key) : `href="${SITE}${hub}"${filter ? "" : ` data-filter=""`}`}${!key || hasPage(key) || filter ? "" : ` data-title="${count} ${grid(key)}" data-hint="${esc((filterCopy(key).card || [, filterCopy(key).hint])[1])}"`} class="rd-chip"${on ? ` aria-current="page"` : ""} data-cta="filter_${key || "all"}">${on ? `<span class="rd-chip-on"></span>` : ""}<span class="rd-chip-in" style="--vt:rd-f-${key || "all"}">${icon(f.icon)}${chipLabel(f.label)}<span class="rd-tnum">${count}</span></span></a></li>`; })}
      </ul></nav>
      <div class="rd-gal-head">
        <h2 id="rd-gal">${filter ? `${order.length} ${grid(filter)}` : g.galH}</h2>
        <p class="rd-hint" aria-live="polite">${esc(filter ? g.hint : g.galP)}</p>
      </div>
      <ul id="rd-gal-list" class="rd-cards">
${each(order, card)}
      </ul>
${order.length > PER_VIEW ? `      <p class="rd-more-row" data-gallery-more><span data-gallery-status>Showing ${PER_VIEW} of ${order.length}.</span> <button type="button" class="rd-more" aria-expanded="false" aria-controls="rd-gal-list"><span data-gallery-action>See all ${order.length} templates</span>${icon("caret", 16)}</button></p>` : ""}
    </section>`;

  const links = `<nav class="rd-links" aria-labelledby="rd-links"><h2 id="rd-links">${g.linksH || "More templates and examples"}</h2><ul>${more.map(([route, label]) => `<li><a href="${SITE}${route}">${label}</a></li>`).join("")}</ul></nav>`;

  // Section heads are h2. Inside "Applying in the US?" the same blocks sit one level lower.
  const head = (level, text, id = "") => `<h${level}${id && ` id="${id}"`}>${esc(text)}</h${level}>`;
  const yes = (x) => (x ? "Yes" : "No");
  const choose = (level) => {
    const rows = chooseRows.map(([n, why]) => { const t = bySlug[n]; return [`<a href="#t-${t.slug}" class="rd-pickname">${n}</a>`, esc(why), t.columns, yes(t.photo), t.word ? "PDF, Word" : "PDF"]; });
    const pickName = chooseRows[0][0]; // the template the answer names first
    const caption = filter ? say(look.atsTable) : say(look.picksTable, { jobs: `${isUS ? "US jobs" : g.country === "United Kingdom" ? "UK jobs" : geo === "ae" ? "UAE jobs" : "jobs in Australia"}` });
    return `<div class="rd-choose">
        <div class="rd-answer" data-answer>
          <div class="rd-headline">${head(level, filter ? g.chooseH : g.choose.h, level === 2 ? "rd-choose" : "")}<p>${esc(filter ? g.answer : g.choose.answer)}</p></div>
          <div class="rd-answer-stage">${chooseRows.map(([n], i) => `<img src="${img(n)}" alt="${i ? "" : alt(n)}" ${SIZE} loading="lazy" decoding="async"${i ? "" : ` class="is-on"`}>`).join("")}</div>
          <a href="${useUrl(bySlug[pickName])}" class="rd-btn rd-cta" data-cta="choose_use_template"><span>Use the <span data-answer-name>${pickName}</span> template</span></a>
          ${table(caption, look.heads, rows, " rd-table-pick", (i) => ` data-use="${useUrl(bySlug[chooseRows[i][0]])}"${i ? "" : ` class="is-on"`}`)}
        </div>
        ${filter ? `<div class="rd-tip" data-play>${sectionIcon("tag")}<p>${esc(g.tip)}</p></div>
        <p class="rd-note">${say(look.parse, { src: cite("greenhouse") })}</p>` : `<p class="rd-note"><a href="#templates" data-gallery-all>See all templates</a></p>`}
      </div>`;
  };
  const mark = (name) => icon(name === "good" ? "check" : "cross", 18);
  // Weak line and better line, struck out and rewritten. [brackets] are the words CV Elevator marks.
  const edit = ([weakHead, goodHead], pairs, cls = "") => `<div class="rd-edit${cls}" data-enter>
          <p class="rd-edit-head" aria-hidden="true"><span>${mark("weak")}${weakHead}</span><span>${mark("good")}${goodHead}</span></p>
          <ul>
${each(pairs, ([weak, good], i) => `            <li style="--i:${i}"><p class="rd-edit-old"><span class="rd-sr">${weakHead}: </span><s>${weak}</s></p><p class="rd-edit-new"><span class="rd-sr">${goodHead}: </span>${good.replace(/\[(.+?)\]/g, "<mark>$1</mark>")}</p></li>`)}
          </ul>
        </div>`;
  const startBlock = (level) => `<div class="rd-start-block">
        <div class="rd-headline">${head(level, g.start.h, level === 2 ? "rd-first" : "")}<p>${esc(g.start.p)}</p></div>
        ${edit([look.top[1], look.top[0]], g.start.good.map((good, i) => [g.start.weak[i], good]))}
      </div>`;
  const LEVEL = (text) => (/^leave/i.test(text) ? "out" : text.split(" ")[0].toLowerCase());
  const five = (level) => `<div class="rd-order">
        ${head(level, g.five.h, level === 2 ? "rd-tips" : "")}
        <ol class="rd-three rd-five">
${each(g.five.items, ([h, tier, text, example, pic, src]) => `          <li data-play>${sectionIcon(pic)}<div class="rd-five-head"><span class="rd-level rd-level-${LEVEL(tier)}">${esc(tier)}</span><h${level + 1}>${esc(h)}</h${level + 1}></div><p>${esc(text)}</p><p class="rd-eg"><span>Example</span>${esc(example)}</p>${src ? `<p class="rd-src">Source: ${cite(src)}</p>` : ""}</li>`)}
        </ol>
        <p class="rd-note rd-follow">${look.follow}</p>
      </div>`;
  const drawing = () => {
    const { photo, lines, pages } = PLAN[geo], word = PLAN_PHOTO[brand.slug], bars = (n) => `<i class="rd-plan-bars">${"<i></i>".repeat(n)}</i>`;
    const part = (x, page) => `<li><span>${x}</span>${bars(x === "Work experience" ? (page ? 5 : lines) : /^(Visa|Start)/.test(x) ? 1 : 2)}</li>`;
    return `<figure class="rd-plan" data-enter><figcaption>${PLAN_SIZE[brand.slug][geo]}</figcaption><div>${pages.map((parts, i) => `<ul class="rd-plan-page">${parts.map((x) => part(x, i)).join("")}${i ? "" : `<li class="rd-plan-photo${photo ? " is-out" : ""}"><span>${photo ? `No ${word}` : `${word[0].toUpperCase()}${word.slice(1)}: optional`}</span></li>`}</ul>`).join("")}</div></figure>`;
  };
  const glance = (level, text, id) => `<div class="rd-glance"><div>${head(level, text, id)}<p class="rd-facts-lead">${esc(g.glanceP)}</p><p class="rd-updated">Updated <time datetime="${UPDATED.iso}">${isUS ? UPDATED.us : UPDATED.other}</time>. ${esc(g.source[0])} ${cite(g.source[1])}.</p></div>${drawing()}</div>`;
  const moving = (level) => {
    const point = ([text, line, src]) => `<li><p>${esc(text)}${src ? ` <span class="rd-src">(${cite(src)})</span>` : ""}</p>${line ? `<div class="rd-line"><p><span>${look.line}</span>${esc(line)}</p><button type="button" class="rd-copy" data-copy="${esc(line)}" aria-label="Copy: ${esc(line)}">${icon("copy", 18, "rd-copy-a")}${icon("check", 18, "rd-copy-b")}</button></div>` : ""}</li>`;
    return `<div class="rd-moving">
        ${head(level, g.moving.h, level === 2 ? "rd-moving" : "")}
        <div class="rd-places">
${each([["abroad", "send"], ["arrived", "stamp"]], ([key, pic], i) => `          <div class="rd-place" data-play><div class="rd-place-head">${sectionIcon(pic)}<h${level + 1}>${esc(look.place[i])}</h${level + 1}></div><ul>${g.moving[key].map(point).join("")}</ul></div>`)}
        </div>
        <div class="rd-moving-end"><a href="${SITE}/upload-resume" class="rd-btn rd-cta" data-cta="moving_upload">${ctaIcon.upload}Upload my ${isUS ? "resume" : doc}</a><p class="rd-note">${look.visaNote}</p></div>
      </div>`;
  };
  const rowsOf = own?.compareRows || compareRows, columns = [geo, ...GEOS.filter((x) => x !== geo)];
  // What to change when a CV from another country goes to the country of this page. A row stays out when the two countries agree:
  // the same words, a name that the new country uses too, or the length in the UK and the UAE (both one to two pages).
  const agrees = ([, by], i, from) => {
    const was = by[from].toLowerCase(), now = by[geo].toLowerCase();
    if (i === 0) return now.includes(was);
    if (i === 1 && [from, geo].every((x) => x === "uk" || x === "ae")) return true;
    return was.replace("resume", "cv") === now.replace("resume", "cv");
  };
  const swap = () => {
    const [ask, unit, keep] = look.swap, from = columns.slice(1).map((x) => ({ x, name: PAGES[x].short, change: rowsOf.filter((r, i) => !agrees(r, i, x)), same: rowsOf.filter((r, i) => agrees(r, i, x)) }));
    return `<div class="rd-swap">
        <fieldset class="rd-from">
          <legend>${esc(ask.replace("{doc}", doc))}</legend>
          <div>${from.map(({ x, name, change }, i) => `<label><input type="radio" name="rd-from" value="${x}"${i ? "" : " checked"}><span>${name}</span><small>${change.length} ${unit}</small></label>`).join("")}</div>
        </fieldset>
        <div class="rd-swap-card">
${each(from, ({ x, name, change, same }) => `          <div class="rd-swap-list"><h3 class="rd-sr">From ${name} to ${PAGES[geo].short}</h3><ul>${change.map(([label, by], n) => `<li style="--n:${n}"><span class="rd-swap-row">${esc(label)}</span><del><span class="rd-sr">Now: </span>${esc(by[x])}</del>${icon("arrow", 20)}<ins><span class="rd-sr">Change to: </span>${esc(by[geo])}</ins></li>`).join("")}</ul>${same.length ? `<p><b>${esc(keep)}:</b> ${same.map(([label], i) => esc(i ? label.toLowerCase() : label)).join(", ")}</p>` : ""}</div>`)}
        </div>
      </div>`;
  };
  const longTable = ([top, ...rows]) => `<details class="rd-more-table"><summary>${icon("caret", 18)}${rows.length > 12 ? say(look.allRows, { n: rows.length }) : "Show the table"}</summary>${table(`All ${rows.length} templates compared`, top, rows.map(([n, ...rest]) => [esc(n), ...rest.map(esc)]))}</details>`;
  const block = ([kind, x]) => (kind === "table" ? (x.length > 12 ? longTable(x) : table(kind === "table" && filter === "ats" ? "The ATS templates compared" : filter === "word" ? "PDF and Word compared" : "Photo habits by country", x[0], x.slice(1).map((r) => r.map(esc)))) : kind === "ul" || kind === "ol" ? `<${kind}>${x.map((li) => `<li>${esc(li)}</li>`).join("")}</${kind}>` : `<${kind}>${esc(x)}</${kind}>`);
  const ownTable = () => `<h2>${esc(article.tableH)}</h2>${longTable([["Template", "Layout", "Headshot", "Files"], ...ALL.map((n) => { const t = bySlug[n]; return [n, t.columns === 1 ? "One column" : "Two columns", t.photo ? "Has a place" : "No place", t.word ? "PDF, Word" : "PDF"]; })])}`;

  // Blocks of one brand. Tables turn into cards on phones, the headings are then written in each cell.
  const cardTable = (caption, [h0, ...heads], rows) => `<div class="rd-table rd-table-cards"><table role="table">
          <caption>${esc(caption)}</caption>
          <thead role="rowgroup"><tr role="row">${[h0, ...heads].map((x) => `<th scope="col" role="columnheader">${esc(x)}</th>`).join("")}</tr></thead>
          <tbody role="rowgroup">
${each(rows, ([first, ...rest]) => `            <tr role="row"><th scope="row" role="rowheader">${first}</th>${rest.map((x, i) => `<td role="cell"><span class="rd-cell-label" aria-hidden="true">${esc(heads[i])}</span>${esc(x)}</td>`).join("")}</tr>`)}
          </tbody>
        </table></div>`;
  const link = ([name, to]) => `<a href="${esc(to)}">${esc(name)}</a>`;
  const employers = (level) => {
    const x = blocks.employers[geo];
    return `<div class="rd-block">
        <div class="rd-headline">${head(level, x.h, level === 2 ? "rd-employers" : "")}<p>${esc(x.p)}</p></div>
        ${cardTable(x.h, blocks.employers.heads, x.rows.map(([name, asks, todo, ...src]) => [`${esc(name)} <span class="rd-src">${link(src)}</span>`, asks, todo]))}
        <p class="rd-note">${esc(isUS ? blocks.employers.note.replace("25 December 2026", "December 25, 2026") : blocks.employers.note)}</p>
      </div>`;
  };
  const licences = () => {
    const x = blocks.licences;
    return `<div class="rd-block">
        <div class="rd-headline">${head(2, x.h, "rd-licences")}<p>${esc(x.p)}</p></div>
        ${cardTable(x.h, x.heads, x.rows.map(([field, ...rest]) => [esc(field), ...rest]))}
        <div class="rd-tip" data-play>${sectionIcon("seal")}<p>${esc(x.tip)}</p></div>
        <p class="rd-note">Sources: ${x.sources.map(link).join(", ")}.</p>
      </div>`;
  };
  const lines = () => {
    const x = blocks.lines[geo];
    return `<div class="rd-block">
        <div class="rd-headline">${head(2, x.h, "rd-lines")}</div>
        ${edit(blocks.lines.heads, x.pairs, " ce-pairs")}
        <p class="rd-note">${esc(blocks.lines.note)}</p>
      </div>`;
  };
  // Plain checkboxes, so they work without an account and without JavaScript. Nothing is stored: autocomplete="off" also stops the browser from keeping the ticks.
  const checks = () => {
    const x = blocks.checks[geo];
    return `<div class="rd-block">
        <div class="rd-headline">${head(2, x.h, "rd-checks")}</div>
        <ol class="lt-checks">
${each(x.items, (item) => `          <li><label><input type="checkbox" autocomplete="off"><svg class="lt-tick" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" pathLength="1"/></svg><span>${esc(item)}</span></label></li>`)}
        </ol>
      </div>`;
  };
  const firsts = () => {
    const x = blocks.firsts[geo], [have, write] = blocks.firsts.heads;
    return `<div class="rd-block">
        <div class="rd-headline">${head(2, x.h, "rd-firsts")}<p>${esc(x.p)}</p></div>
        <ul class="dr-firsts">
${each(x.items, ([h, pic, before, after]) => `          <li data-play><div class="dr-have">${sectionIcon(pic)}<h3>${esc(h)}</h3><p><span class="rd-sr">${have}: </span>${esc(before)}</p></div><p class="dr-write"><span>${write}</span>${esc(after)}</p></li>`)}
        </ul>
        <p class="rd-note">${esc(blocks.firsts.note)}</p>
      </div>`;
  };
  const guide = () => {
    if (geo !== "ae") {
      const x = blocks.layout[geo];
      return `<div class="rd-block">
        <div class="rd-headline">${head(2, x.h, "rd-layout")}</div>
        <ul class="el-guide">
${each(x.items, ([strong, text, pic]) => `          <li>${smallPage(pic)}<div><h3>${esc(strong)}</h3><p>${esc(text)}</p></div></li>`)}
        </ul>
      </div>`;
    }
    const x = blocks.portrait;
    return `<div class="rd-block">
        <div class="rd-headline">${head(2, x.h, "rd-layout")}<p>${esc(x.p)}</p></div>
        <ul class="el-faces" data-enter>
${each(x.cards, ([field, pic, ...values]) => `          <li>${portrait(pic)}<div><h3>${esc(field)}</h3><dl>${values.map((v, i) => `<div><dt>${x.heads[i]}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div></li>`)}
        </ul>
        <div class="el-everyone"><p><b>${esc(x.all[0])}:</b> ${esc(x.all[1])}</p><p>${esc(x.out)}</p></div>
        <p class="rd-note">Source: ${link(x.source)}.</p>
      </div>`;
  };
  const LOOKS = { look: (level) => glance(level, g.applyH || g.glanceH, "rd-advice"), choose, start: startBlock, five, employers, moving };

  const faqItem = ([q, a], i) => `          <details name="rd-faq" class="rd-faq-item"${i ? "" : " open"}><summary class="rd-sum"><h3>${esc(q)}</h3><span class="rd-pm" aria-hidden="true">${icon("faqCaret")}</span></summary><p class="rd-ans">${linked(a)}</p></details>`;
  const band = (x) => `<div class="rd-band">
        <div class="rd-band-copy">
          <p id="rd-close" class="rd-band-title">${esc(x.ctaH)}</p>
          <p class="rd-band-text">${esc(x.ctaP)}</p>
          <div class="rd-ctas">
            ${ctas(g, brand, "footer")}
          </div>
        </div>
        ${petals ? `<div class="dr-foot" data-enter aria-hidden="true">${foot.slice(0, 4).map((n) => `<span><img src="${img(n)}" alt="" ${SIZE} loading="lazy" decoding="async"></span>`).join("")}</div>` : `<div class="rd-foot" data-enter aria-hidden="true">${foot.slice(0, 5).map((n) => `<span class="rd-page"><img src="${img(n)}" alt="" ${SIZE} loading="lazy" decoding="async"></span>`).join("")}</div>`}
      </div>`;
  const SECTIONS = {
    choose: () => ["rd-choose", choose(2)],
    look: () => ["rd-advice", glance(2, g.glanceH, "rd-advice")],
    start: () => ["rd-first rd-advice", startBlock(2)],
    five: () => ["rd-tips rd-advice", five(2)],
    employers: () => (own ? null : ["rd-employers", employers(2)]),
    licences: () => (own || geo !== "ae" ? null : ["rd-licences", licences()]),
    lines: () => ["rd-lines", lines()],
    checks: () => ["rd-checks", checks()],
    firsts: () => ["rd-firsts", firsts()],
    steps: () => ["rd-steps", `<div class="rd-steps-head">
        <h2 id="rd-steps">${g.stepsH}</h2>
        <p>${esc(g.stepsP)}</p>
      </div>
      <ol class="rd-three">
${each(steps, ([h, text, mock, tone = ""], i) => `        <li>
          <div class="rd-step-head"><h3>${h}</h3><span class="rd-tnum">Step ${i + 1}</span></div>
          <p>${esc(text)}</p>
          <div class="rd-step-art rd-loop" data-scene="${scene[i]}"${tone} aria-hidden="true">${mock}</div>
        </li>`)}
      </ol>`],
    kinds: () => cols && ["rd-pick", `<h2 id="rd-pick">${filter ? g.moreH || say(look.more) : g.kindsH || `Browse ${doc} templates by category`}</h2>
      <ul class="rd-kinds rd-kinds-${cols}" style="--cols:${cols}">
${each(kinds.filter(([k]) => k !== filter), ([k]) => { const [h, text] = filterCopy(k).card, n = templates.filter(MATCH[k]).length; return `        <li><a ${kindLink(k)} class="rd-kind" data-cta="category_${k}"><div class="rd-pick-stage rd-loop"${stage[k] || ""} aria-hidden="true">${art[k]}</div><div class="rd-pick-copy"><h3>${esc(h)}</h3><p>${esc(text)}</p><span class="rd-kind-go">See ${n} ${grid(k)}${icon("arrow", 18)}</span></div></a></li>`; })}
      </ul>`],
    guide: () => (filter ? ["rd-guide", `<h2 id="rd-guide">${g.guideH}</h2>
      <ol class="rd-three">
${each(g.guide, ([h, text, pic, src]) => `        <li data-play>${sectionIcon(pic)}<h3>${esc(h)}</h3><p>${esc(text)}${src ? ` <span class="rd-src">(${cite(src)})</span>` : ""}</p></li>`)}
      </ol>`] : ["rd-layout", guide()]),
    apply: () => ["rd-advice rd-apply", ["look", ...ORDER[brand.slug].filter((k) => k !== "look" && APPLY.includes(k))].map((k, i) => LOOKS[k](i ? 3 : 2)).join("\n      ")],
    moving: () => ["rd-moving", moving(2)],
    compare: () => ["rd-compare", `<div class="rd-headline"><h2 id="rd-compare">${esc(g.compare.h)}</h2></div>
      ${swap()}
      <details class="rd-more-table"><summary>${icon("caret", 18)}${look.swap[3]}</summary>${table(`${say(look.habits)} ${columns.slice(0, -1).map((x) => PAGES[x].short).join(", ").replace("the Australia", "Australia")} and ${PAGES[columns.at(-1)].short}`.replace("the Australia", "Australia"), ["", ...columns.map((x) => PAGES[x].short)], rowsOf.map(([label, by]) => [esc(label), ...columns.map((x) => esc(by[x]))]), " rd-table-compare")}</details>`],
    article: () => article && ["rd-article", `<div class="rd-article-in">
        <div class="rd-takeaways"><h2 id="rd-article">${look.takeaways}</h2><ul>${article.takeaways.map((x) => `<li>${icon("check", 18)}<span>${esc(x)}</span></li>`).join("")}</ul></div>
        <div class="rd-prose">
${each(article.blocks, block)}
${article.tableH ? ownTable() : ""}
        </div>
      </div>`],
    band: () => ["rd-close", band(main)],
    faq: () => ["rd-faqs", `<div class="rd-faq">
        <h2 id="rd-faqs">${filter ? (own ? say(look.faq, { x: grid(filter) }) : `${filters[filter].label} ${doc} template FAQ`) : g.faqH || `${doc === "CV" ? "CV" : "Resume"} questions`}</h2>
        <div class="rd-faq-list">
${each(g.faq, faqItem)}
        </div>
        ${links}
      </div>`],
  };
  // White and tinted sections take turns.
  // On the page for all countries the first piece of advice gives its place to "Applying in the US?".
  const brandOrder = ORDER[brand.slug] || [], opens = brandOrder.find((k) => k !== "choose" && APPLY.includes(k)), hubOrder = ["article", ...brandOrder.map((k) => (k === opens ? "apply" : k)).filter((k) => !APPLY.includes(k))];
  const plan = overall ? [] : filter ? [article ? "article" : "guide", ...(filter === "ats" ? ["choose"] : []), "kinds", "faq", "band"] : isUS ? hubOrder : brandOrder;
  let tinted = false;
  const sections = plan.map((key) => {
    const made = SECTIONS[key]();
    if (!made) return "";
    tinted = !tinted;
    const id = made[0].split(" ")[0];
    return `    <section class="rd-section ${made[0]}${tinted ? " rd-tint" : ""}" aria-labelledby="${id}">
      ${made[1]}
    </section>`;
  }).filter(Boolean).join("\n\n");

  const h1 = brand.slug === "elegant-cv" ? `<span>${g.h1a.replace(/^(Elegant|ATS)/, "<em>$1</em>")}</span> ${g.h1b}` : `<span>${g.h1a}</span> ${g.h1b}`;
  // CV Lite: the first words are selected like text in an editor, in the color of the sheet next to them. cv-lite.js keeps the two in step.
  const picked = lite && !filter ? ` class="lt-pick${colors.pale.includes(hero[0]) ? " is-pale" : ""}" style="--tone:#${colors.templates[hero[0]][first(hero[0])][0]}"` : "";
  const copy = `<div class="rd-hero-copy"${filter ? " data-hero-ctas" : ""}>
        ${crumbNav}
        <h1 id="rd-h1"${picked}>${h1}</h1>
        <p class="rd-lead">${esc(g.lead)}</p>${filter ? "" : `
        <div class="rd-ctas" data-hero-ctas>
            ${ctas(g, brand, "hero")}
        </div>`}
      </div>`;
  const proof = filter ? "" : `<ul class="rd-proof">${g.proof.map((x) => `<li>${icon("check", 18)}${esc(x)}</li>`).join("")}</ul>`;
  const row = brand.slug === "elegant-cv"; // the sheets hang side by side, --o is the distance to the one in front
  const sheet = (n, i) => `<span class="rd-sheet${i ? "" : " is-on"}"${row ? ` style="--o:${i === 3 ? -1 : i}"` : ""}><img src="${paint(n, first(n))}" alt="${alt(n)}" ${SIZE} decoding="async" fetchpriority="${i ? "low" : "high"}"></span>`;
  const crops = `<span class="rd-grid" aria-hidden="true"></span>${["a", "b", "c", "d"].map((x) => `<span class="rd-crop rd-c${x}" aria-hidden="true"></span>`).join("")}`;
  // The arrow behind the CV Elevator sheet is the one from its mark.
  // The hero is a sheet with four tabs. What moves on the sheet is the idea of the brand.
  const idea = {
    resumedone: () => ["", crops],
    "cv-lite": () => [`<div class="lt-rails" data-float>${hero.map(rail).join("")}</div>`],
    // A weak line of this sample gives way to the good one that is on it, see "rewrite" in cv-elevator.js.
    "cv-elevator": () => [`<div class="ce-card rd-loop" data-scene="rewrite" data-float>${hero.map((n) => own.heroLines[n]).map(([weak, good], i) => `<div class="ce-pair${i ? "" : " is-on"}">
            <p class="ce-line ce-weak"><span class="ce-tag">${mark("weak")}${look.top[1]}</span><s>${esc(weak)}</s></p>
            <p class="ce-line ce-good"><span class="ce-tag">${mark("good")}${look.top[0]}</span><span>${marked(good)}</span></p>
          </div>`).join("")}</div>`, `<svg class="ce-rise" viewBox="0 0 162 171" aria-hidden="true"><path d="M6.0525 170.154C10.0947 169.467 14.1368 168.991 18.1265 168.093C50.0964 160.798 77.0267 145.363 97.3425 118.987C107.579 105.719 112.409 90.2842 114.456 73.8979C115.086 68.8234 115.296 63.749 115.559 58.6216C115.768 54.8686 114.036 53.1243 110.256 52.9657C107.999 52.86 105.689 53.0186 103.432 52.86C99.9673 52.7014 98.6024 50.0056 100.65 47.2041C109.574 35.0994 118.498 23.0475 127.528 10.9956C129.522 8.29981 131.99 8.35267 134.037 11.0485C143.119 22.8889 152.2 34.7822 161.125 46.7284C161.912 47.7855 162.28 49.847 161.755 51.0099C161.335 51.9614 159.445 52.5957 158.08 52.8071C156.4 53.1243 154.615 52.86 152.83 52.9129C148.001 53.0186 146.216 54.9744 146.268 59.7845C146.478 73.6865 144.064 87.1127 138.814 100.01C130.94 119.304 118.446 134.739 100.965 146.103C90.0456 153.187 78.969 159.9 66.6325 164.181C54.0861 168.516 41.1196 170.26 27.9432 170.736C21.5387 170.947 15.1868 170.947 8.78228 171C7.83736 171 6.94492 170.841 6 170.736C6.0525 170.577 6.0525 170.366 6.0525 170.154Z"/></svg>`],
    "elegant-cv": () => [""],
  };
  // Dream Resume: a page that fills up section by section. Every section has a leaf of the mark, and the last leaf completes the mark behind the page.
  // It is text, so it stays sharp and needs no picture. dream-resume.css fills it once, dream-resume.js opens a section on a click.
  const guided = () => {
    const x = blocks.guided[geo], last = x.parts.length;
    return `<div class="rd-hero-art">
        <div class="dr-guide" data-guide>
          <span class="dr-mark" aria-hidden="true">${"<i></i>".repeat(last)}</span>
          <ol class="dr-page" aria-label="${esc(blocks.guided.label.replace("{doc}", doc))}">
${each(x.parts, ([name, lines], i) => `            <li class="dr-part" style="--n:${i}"><button type="button" class="dr-step" aria-pressed="false"><span class="rd-sr">${esc(name)}</span><span aria-hidden="true">${i + 1}</span></button><div class="dr-text" aria-hidden="true">${i ? `<p class="dr-title">${esc(name)}</p>` : `<p class="dr-name">${esc(x.name)}</p><p class="dr-contact">${x.contact.map((c) => `<span>${esc(c)}</span>`).join("")}</p>`}${(lines || []).map((l) => `<p${/^<b>/.test(l) || i !== 2 ? "" : ` class="dr-dot"`}>${l}</p>`).join("")}</div><span class="dr-bars" aria-hidden="true">${"<i></i>".repeat(i === 2 ? 5 : 2)}</span></li>`)}
          </ol>
          <div class="dr-tips" aria-live="polite">${x.parts.map(([, , tip], i) => `<p style="--n:${i}" hidden>${esc(tip)}</p>`).join("")}<p class="is-on is-done">${icon("check", 18)}${esc(x.done)}</p></div>
        </div>
      </div>`;
  };
  const heroArt = () => {
    if (petals) return guided();
    const [above, below = ""] = idea[brand.slug]();
    return `<div class="rd-hero-art"${lite ? ` style="--tone:#${colors.templates[hero[0]][first(hero[0])][0]}"` : ""}>
        <div class="rd-tbx rd-loop" data-hero-tabs${row ? `="row"` : lifts ? `="lift"` : ""}>
          <div class="rd-doc">${below}<span class="rd-page rd-deck">${hero.map(sheet).join("")}<span class="rd-shade"></span></span>${above}</div>
          <div class="rd-tabs" style="--tabs:${hero.length}" role="group" aria-label="Preview a template"><span class="rd-pill" aria-hidden="true"></span>${hero.map((n, i) => `<button type="button" class="rd-tab" aria-pressed="${i === 0}">${n}</button>`).join("")}</div>
        </div>
      </div>`;
  };
  const body = overall ? globalPage({ g, SITE, ALL, bySlug, updated: OVERVIEW.updated, order: ALL, crumbNav, block, table, icon, chipLabel, esc, each, faqItem, match: OVERVIEW_MATCH, band: brand.slug === "cv-lite" && band(overview), wall: ALL.map((n) => `${ASSETS}/wall/${bySlug[n].slug}.webp`), slug: brand.slug, alt, uploadIcon: ctaIcon.upload, ctas: (where) => ctas(g, brand, where), picture: (n) => `<img src="${paint(n, first(n))}" alt="" ${SIZE} loading="lazy" decoding="async">`,
    // In the category sections a template repeats, so there it has no id, and a template of the hero list shows its second color.
    card: (n, again) => { const html = card(n, 0).replaceAll("Photo slot", "With photo"); return again ? html.replace(/<li [^>]*>/, "<li>").replace(img(n), hero.includes(n) ? paint(n, first(n)) : img(n)).replace("gallery_use", "category_use") : html.replace(/data-kinds="[^"]*"/, `data-kinds="${overview.filters.map(([k]) => k).filter((k) => OVERVIEW_MATCH[k](bySlug[n])).join(" ")}"`); } }) : `    <section class="rd-hero${filter ? " rd-hero-page" : ""}" aria-labelledby="rd-h1">
      ${copy}${filter ? "" : `
      ${heroArt()}
      ${proof}`}
    </section>

${gallery}

${sections}`;

  // Headers copy the live ones. English is a label here, the live site opens its language list from it.
  const site = footers[brand.slug];
  const globe = `<span class="rd-lang">${icon("globe")}<span>English</span></span>`;
  const account = {
    "cv-elevator": `<a href="${SITE}/contact-us" class="rd-contact">Contact Us</a>
      <a href="${SITE}/login" class="rd-btn rd-login">Login</a>
      <a href="${SITE}/onboard/start" class="rd-btn rd-start" data-cta="header_build">Build my CV</a>
      ${globe}`,
    "dream-resume": `<a href="${SITE}/contact-us" class="rd-contact">Contact Us</a>
      <a href="${SITE}/login" class="rd-btn rd-login">Login</a>
      <a href="${SITE}/onboard/start" class="rd-btn rd-start" data-cta="header_build">Build my resume</a>
      ${globe}`,
    "elegant-cv": `${globe}
      <a href="${SITE}/login" class="rd-login">Login</a>`,
    "resumedone": `${globe}
      <a href="${SITE}/login" class="rd-login" aria-label="Login">${icon("user", 24)}<span>Login</span></a>
      <a href="${SITE}/onboard/start" class="rd-btn rd-start" data-cta="header_start">Get started</a>`,
  }[brand.slug] || `<a href="${SITE}/onboard/start" class="rd-btn rd-start" data-cta="header_create">Create new ${doc}</a>`;

  return `<!doctype html>
<html lang="${g.lang}" data-brand="${brand.slug}"${letter ? ` data-paper="letter"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
${alternates(geo, brand, filter, overall)}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${brand.name}">
<meta property="og:locale" content="${p.locale}">
<meta property="og:image" content="${SITE}${p.og}">
<meta property="og:image:width" content="2400">
<meta property="og:image:height" content="1260">
<meta property="og:image:alt" content="${esc(overall ? `A collection of ${doc} templates from ${brand.name}` : `A ${brand.name} ${doc} template${isUS ? "" : ` for jobs in ${geo === "au" ? "Australia" : `the ${p.short}`}`}`)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}${p.og}">
${filter || overall || petals ? "" : `<link rel="preload" as="image" href="${paint(hero[0], first(hero[0]))}" fetchpriority="high">`}
<link rel="preload" as="font" type="font/otf" href="/shared/fonts/gilroy-700.otf" crossorigin>
<link rel="stylesheet" href="/shared/fonts/gilroy.css">
<link rel="stylesheet" href="/shared/tokens.css">
<link rel="stylesheet" href="/shared/brands.css">
<link rel="stylesheet" href="${ASSETS}/styles.css">
<link rel="stylesheet" href="${ASSETS}/motion.css">
${own ? `<link rel="stylesheet" href="${ASSETS}/${brand.slug}.css">
` : ""}${overall ? `<link rel="stylesheet" href="${ASSETS}/global.css">
` : ""}${lite || lifts || (petals && !filter && !overall) ? `<script src="${ASSETS}/${brand.slug}.js" defer></script>
` : ""}<script src="${ASSETS}/main.js" defer></script>
<noscript><style>.rd-cards [hidden]{display:block!important}</style></noscript>
<script type="application/ld+json">
${JSON.stringify(jsonLd(g, p, order, about, brand, title, description, crumbs), null, 2).replace(/</g, "\\u003c")}
</script>
</head>
<body>
  <header class="rd-header">
    <a href="${SITE}/" class="rd-logo" aria-label="${brand.name} home">${brand.mark}<span>${brand.name}</span></a>
    <nav class="rd-account" aria-label="Account">
      ${account}
    </nav>
  </header>

  <main>
${body}
  </main>

  <footer class="rd-footer">
    <div class="rd-footer-main">
      <div class="rd-footer-intro"><p>Advance your career with the best professional ${doc} tool</p><p>Downloading a ${doc} in DOCX or PDF requires a subscription.</p></div>
      <div class="rd-plans${site.plans.length > 1 ? "" : " is-one"}">
${each(site.plans, (key) => `        <div>${PLANS[key].map((x) => `<p>${esc(x.replaceAll("{doc}", doc))}</p>`).join("")}</div>`)}
      </div>
      <div class="rd-pay"><p>We accept these payments:</p><div>${[["cb", "CB"], ["mastercard", "Mastercard"], ["visa", "Visa"], ["amex", "American Express"]].map(([f, alt]) => `<img src="${ASSETS}/pay/${f}.png" alt="${alt}" width="52" height="28" loading="lazy">`).join("")}</div></div>
    </div>
    <div class="rd-legal">
${each(site.links, (row, i) => `      <nav aria-label="${["Footer", "Footer, continued"][i]}">${row.map((x) => [x, FOOTER_LINKS[x]]).concat(i ? [[home, brand.hub]] : []).map(([x, to]) => `<a href="${SITE}${to}" class="rd-flink">${esc(x)}</a>`).join("")}</nav>`)}
      <div>${site.company.map((x) => `<p>${esc(x)}</p>`).join("")}</div>
    </div>
  </footer>

  <div class="rd-sticky" data-sticky inert><a href="${SITE}/upload-resume" class="rd-btn rd-cta" data-cta="sticky_upload">${ctaIcon.upload}${esc(g.ctaUpload)}</a></div>
</body>
</html>
`;
}
