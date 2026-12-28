// Draws the sample resume image from the design system's TemplateBudapest, filled with the text below.
// Run: node projects/resume-samples/tools/sample-image.mjs out.png   (needs Playwright)
// Then save the PNG as assets/img/sample-cv-full-stack-developer.webp, 1588 x 2246.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");

const cv = {
  first: "Colton", last: "Winslow", title: "Full Stack Developer",
  address: "123 Elm St, Boston, MA, 02118", phone: "+1 617 555 0100", email: "colton.winslow@example.com",
  sum: "Experienced Full Stack Developer with extensive skills in both front-end and back-end technologies. Proven record of building scalable and efficient software systems in fast-paced environments. Expert in JavaScript and Python, with a strong focus on user-centric design and development. Adept at leading teams to achieve project goals and enhance application performance. Committed to continuous improvement and learning new technologies.",
  languages: ["English", "Spanish"],
  skills: ["JavaScript", "Python", "Node.js", "React", "Docker", "Kubernetes"],
  work: [
    { org: "Cloudbridge Systems", place: "Boston", date: "Jan 2020 - Present", title: "Senior Full Stack Engineer", bullets: [
      "Led a team of 8 developers to implement a microservices architecture, improving application response time by 35%.",
      "Developed a scalable REST API using Node.js and Express, supporting over 10,000 concurrent users.",
      "Collaborated closely with UX designers to enhance user interface, resulting in a 20% increase in user retention.",
      "Integrated third-party libraries that reduced development time by 15% through reusable components.",
      "Conducted code reviews to ensure best practices and standards, enhancing code maintainability.",
      "Managed deployment processes using Docker and Kubernetes, reducing server downtime by 30%.",
    ] },
    { org: "Apex Innovations", place: "Seattle", date: "Jun 2016 - Dec 2019", title: "Software Developer", bullets: [
      "Contributed to the backend development of a customer analytics platform leveraging Python and Flask.",
      "Improved data processing speeds by 25% through optimized SQL queries and schema redesign.",
      "Implemented responsive web interfaces using React, resulting in a 15% rise in mobile user engagement.",
      "Collaborated with cross-functional teams to meet project deadlines, consistently delivering features on time.",
    ] },
  ],
  education: [
    { org: "Massachusetts Institute of Technology", place: "Cambridge", date: "2016", title: "Bachelor of Science in Computer Science", bullets: ["Graduated with Honors, focusing on software engineering courses such as Data Structures, Algorithms, and Web Development."] },
    { org: "Harvard University", place: "Cambridge", date: "2018", title: "Master of Science in Software Engineering", bullets: ["Thesis focused on scalable web architecture, culminating in a project that improved web server performance by 40%."] },
  ],
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(new URL("../../../design-system/components/TemplateBudapest/preview.html", import.meta.url).href);
await page.evaluate(({ cv, photo }) => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const set = (key, text, root) => { $(`[data-t="{${key}}"]`, root).textContent = text; };
  for (const key of ["first", "last", "address", "phone", "email", "sum"]) set(key, cv[key]);
  set("title", cv.title, $("#USER-block"));
  $('img[alt="Portrait"]').src = photo;
  // Sections this sample does not have.
  for (const id of ["SOCIAL_LINKS", "HOBBIES", "PUBLICATIONS"]) $(`#${id}-block`).remove();
  // A list keeps the template's own rows: trim the spare ones, never build new markup.
  const rows = (id, sel, count) => {
    const all = [...document.querySelectorAll(`#${id}-block ${sel}`)];
    all.slice(count).forEach((row) => row.remove());
    return all.slice(0, count);
  };
  // Skills sit in the sidebar, as on the live sample pages: the Languages block, once more, above it.
  const languages = $("#LANGUAGES-block"), skills = languages.cloneNode(true);
  skills.id = "SKILLS-block";
  $("#SKILLS-block").remove();
  $('[data-t="{^h.langs}"]', skills).textContent = "SKILLS";
  languages.before(skills);
  const bars = (block, list) => {
    const all = [...block.querySelectorAll(".t69")], box = all[0].parentElement;
    all.slice(1).forEach((row) => row.remove());
    list.forEach((text, i) => {
      const row = i ? all[0].cloneNode(true) : all[0];
      $("[data-t]", row).textContent = text;
      $(".t33 > div", row).className = "t26 t9";
      box.append(row);
    });
  };
  bars(skills, cv.skills);
  bars(languages, cv.languages);
  const entries = (id, list) => rows(id, ".t19", list.length).forEach((row, i) => {
    const e = list[i], [org, place, date, title] = row.querySelectorAll("[data-t]");
    org.textContent = e.org; place.textContent = e.place; date.textContent = e.date.replaceAll(" - ", "\u00a0-\u00a0"); title.textContent = e.title;
    const [first, second] = row.querySelectorAll(".t81, .t35");
    const box = first.parentElement.parentElement, next = second.parentElement;
    next.remove();
    e.bullets.forEach((text, n) => {
      const item = n ? next.cloneNode(true) : first.parentElement;
      $("[data-t]", item).textContent = text;
      box.append(item);
    });
  });
  entries("EMPLOYMENT", cv.work);
  entries("EDUCATION", cv.education);
}, { cv, photo: new URL("portrait.webp", import.meta.url).href });
await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
const bottom = await page.evaluate(() => Math.round(Math.max(...["LANGUAGES", "EDUCATION"].map((id) => document.querySelector(`#${id}-block`).getBoundingClientRect().bottom))));
if (bottom > 1123 || errors.length) throw new Error(`Page overflows (${bottom} px) or failed: ${errors}`);
await page.screenshot({ path: process.argv[2] || fileURLToPath(new URL("sample.png", import.meta.url)) });
await browser.close();
console.log(`Drawn, content ends at ${bottom} of 1123 px`);
