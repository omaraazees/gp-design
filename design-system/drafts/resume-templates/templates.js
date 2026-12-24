// 24 resume layouts as flowing HTML. Same structure, fonts and colours as the live Resumedone templates.
// data-p = drop order: when a column is too tall, the element with the highest number goes first.
// data-fit = one line that shrinks instead of wrapping (names, emails, links).
(function (root) {
const RT = root.RT, ic = (n) => `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${RT.ICON[n]}</svg>`;
const S = (t, b, p, c) => `<section class="s ${c || ""}"${p ? ` data-p="${p}"` : ""}><h3><span>${t}</span></h3><div class="sb">${b}</div></section>`;
const yr = (e) => `<span class="yr">${e.a === e.z ? e.z : e.a + " - " + e.z}</span>`;
// keep: how many jobs always stay
const ul = (b, p) => `<ul>${b.map((x, j) => `<li data-p="${p[j] || 80}">${x}</li>`).join("")}</ul>`;
const JP = [[0, 62, 83, 90], [70, 84, 91, 93], [71, 85, 92, 94]], JJ = [0, 0, 52];
const jobs = (d, f, n) => d.jobs.slice(0, n || 3).map((e, i) => `<div class="en"${JJ[i] ? ` data-p="${JJ[i]}"` : ""}>${f(e, i, ul(e.b, JP[i]))}</div>`).join("");
const edus = (d, f, nob) => d.edu.map((e, i) => `<div class="en ed"${i ? ' data-p="40"' : ""}>${f(e, i, nob ? "" : ul(e.b, i ? [80, 96] : [79, 95]))}</div>`).join("");
const CT = { pin: "loc", phone: "phone", mail: "email", li: "li", web: "web", link: "li", house: "loc", lib: "li" };
const ct = (d, keys) => `<div class="cts">${keys.map((k) => `<div class="ct"><i>${ic(k)}</i><span data-fit>${d[CT[k]]}</span></div>`).join("")}</div>`;
const lk3 = (d, c) => `<div class="lk" data-p="66"><b>${d.l3[0]}${c || ""}</b><span data-fit>${d.l3[1]}</span></div>`;
const links = (d) => `<div class="lk"><b>LinkedIn</b><span data-fit>${d.li}</span></div><div class="lk" data-p="65"><b>Website</b><span data-fit>${d.web}</span></div>${lk3(d)}`;
const bars = (a, n) => `<div class="bars">${a.slice(0, n || 8).map((x, i) => `<div class="br"${i > 3 ? ` data-p="${54 + (i >> 1)}"` : ""}><span>${x[0]}</span><em style="--v:${x[2] || x[1]}%"></em></div>`).join("")}</div>`;
const lbars = (d) => `<div class="bars lb">${d.langs.map((x, i) => `<div class="br"${i > 1 ? ' data-p="66"' : ""}><span>${x[0]}</span><em style="--v:${x[2]}%"></em></div>`).join("")}</div>`;
const dots = (a, sub) => `<div class="dots">${a.map((x, i) => { const v = Math.round((x[2] || x[1]) / 20); return `<div class="dt"${i > 4 ? ` data-p="${56 + i}"` : ""}><span><b>${x[0]}</b>${sub ? `<small>${x[2] ? x[1] : v > 4 ? "Expert" : "Experienced"}</small>` : ""}</span><em>${[1, 2, 3, 4, 5].map((k) => `<u${k <= v ? "" : ' class="o"'}></u>`).join("")}</em></div>`; }).join("")}</div>`;
const list = (a, n) => `<ul class="pl">${a.slice(0, n || 9).map((x, i) => `<li${i > 3 ? ` data-p="${56 + i}"` : ""}>${x}</li>`).join("")}</ul>`;
const sk = (d) => d.skills.map((x) => x[0]), lg = (d) => d.langs.map((x) => x[0] + " - " + x[1]);
const ref = (d, n) => d.refs.slice(0, n || 1).map((r, i) => `<div class="rf"${i ? ' data-p="64"' : ""}><b>${r.n}</b><span>${r.r}</span><span>${r.p}</span><span data-fit>${r.e}</span></div>`).join("");
const pd = (d) => `<dl class="pd">${d.pd.map((x) => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join("")}</dl>`;
const ph = (c) => `<div class="ph ${c || ""}"></div>`, sum = (d) => `<p class="sum">${d.sum}</p>`, hob = (d) => `<p class="hob">${d.hobbies.join(", ")}</p>`;
const col = (c, h) => `<div class="col ${c}" data-col>${h}</div>`;
const XP = "Work experience";
// helpers that follow details of the official previews
const lk2 = (d) => `<div class="lk"><b>LinkedIn:</b><span data-fit>${d.li}</span></div><div class="lk"><b>Website:</b><span data-fit>${d.web}</span></div>${lk3(d, ":")}`;
const refT = (d, n) => d.refs.slice(0, n || 1).map((r) => `<div class="rf"><b>${r.n}</b><span>${r.r}</span><span>T: ${r.p}</span><span data-fit>E: ${r.e}</span></div>`).join("");
const pub = (d) => `<div class="rf"><b>${d.pub[0]}</b><span>${d.pub[1]} | ${d.pub[2]}</span></div>`;
const para = (b, p) => `<p class="pa">${b.map((x, j) => `<span data-p="${p[j] || 80}">${x} </span>`).join("")}</p>`;
const lic = (d) => `<div class="lk"><b>${d.pd.find((x) => /^Driv/.test(x[0]))[0]}</b><span>${d.pd.find((x) => /^Driv/.test(x[0]))[1]}</span></div>`;
const grp = (n, a) => `<div class="gr"><h4>${n}</h4>${a}</div>`;
const ds = (e) => `<p class="pa">${e.d}</p>`, es = (e) => `<p class="pa">${e.b.join(" ")}</p>`; // description, as in previews that use a paragraph
// entry formats
const std = (e, i, u) => `<div class="h"><b>${e.t}</b><span>${yr(e)}</span></div><div class="o"><b>${e.o}</b><span>${e.c}</span></div>${u}`;
const pipe = (e, i, u) => `<div class="h"><b>${e.t}</b></div><div class="ot">${e.o} | ${e.c} | ${yr(e)}</div>${u}`;
const tl = (e, i, u) => `<div class="l"><b>${e.o}</b><span>${e.c}</span><span>${yr(e)}</span></div><i class="m"></i><div class="r"><b>${e.t}</b>${u}</div>`;

const tlp = (e, i) => tl(e, i, e.d ? ds(e) : es(e));

const T = {
  Budapest: (d) => col("side", ph() + S("About me", sum(d)) + S("Links", lk2(d)) + S("References", refT(d)) + S("Languages", list(d.langs.slice(0, 2).map((x) => x[0])), 0, "row") + S(d.t === "Budapest" ? "Additional details" : d.geo === "us" ? "Driving licenses" : "Driving licences", lic(d)))
    + col("main", `<header><div><h1 class="two" data-fitb>${d.F}<br>${d.L}</h1><h2>${d.role}</h2></div>${ct(d, d.t === "Budapest" ? ["pin", "phone", "mail", "link"] : ["pin", "phone", "mail"])}</header>` + S(XP, jobs(d, d.t === "Budapest" ? tlp : tl)) + S("Education", edus(d, d.t === "Budapest" ? tlp : tl)) + S("Skills", bars(d.skills)) + S("Hobbies", list(d.hobbies), 0, "row")),
  Vienna: (d) => `<div class="top"><h1 data-fit>${d.N}</h1><h2>${d.role}</h2></div>`
    + col("side", ph() + ct(d, ["house", "phone", "mail"]) + S("About me", sum(d)) + S("Links", links(d)) + S("Languages", lbars(d)) + S("Hobbies", hob(d)) + S("Publications", pub(d)))
    + col("main", S(XP, jobs(d, std)) + S("Education", edus(d, std)) + S("Skills", bars(d.skills))),
  Riga: (d) => `<div class="top"><small>${d.F[0]}|${d.L[0]}</small><h1 data-fit>${d.N}</h1><h2><span>${d.role}</span></h2>${ct(d, ["pin", "phone", "mail", "link"])}</div>`
    + col("side", ph() + S("Education", edus(d, (e, i) => `<h4>${e.t}</h4><b>${e.o} / ${e.z}</b>${es(e)}`, 1)) + S("Language", lbars(d)))
    + col("main", sum(d) + S(XP, jobs(d, (e, i) => `<h4>${e.t}</h4><b>${e.o} / ${yr(e)} / ${e.c}</b><p class="pa">${e.d} ${e.b.slice(0, 3).join(" ")}</p>`, 2)) + S("Reference", `<div class="rf2">${d.refs.map((r) => `<div class="rf"><b>${r.n}</b><span>${r.r}</span><div class="ct"><i>${ic("phone")}</i><span data-fit>${r.p}</span></div><div class="ct"><i>${ic("mail")}</i><span data-fit>${r.e}</span></div></div>`).join("")}</div>`) + S("Skills", bars(d.skills, 4))),
  Sydney: (d) => `<i class="vl"></i><header><div><h1 data-fit>${d.N}</h1><h2>${d.role}</h2></div><p class="tel"><span data-fit><b>T:</b> ${d.phone}</span><span data-fit><b>E:</b> ${d.email}</span></p></header><div class="yb"><span data-fit>www.${d.web}</span><i>${ic("quote")}</i></div>`
    + col("side", `<div class="loc"><i>${ic("pin")}</i><b>${d.loc}</b></div>` + S("Education", edus(d, (e) => `<b>${e.t}</b><span>${e.o}</span><hr><span class="yy">${e.a} / ${String(e.z).slice(2)}</span>`, 1)) + S("Skills", `<h4>Professional</h4>${list(sk(d))}`, 0, "ln"))
    + col("main", S("Profile", sum(d), 0, "pf") + S(XP, jobs(d, (e, i, u) => `<div class="h"><div><b>${e.t}</b><span>${e.o}</span></div><em>${e.a}<br>${e.z}</em></div>${ds(e)}${u}`))),
  Tokyo: (d) => `<header><h1 data-fit>${d.N}</h1><p class="cl"><span>${d.phone}</span><span>${d.email}</span><span>${d.loc}</span></p><p class="chips">${[d.web, d.li, d.l3[1]].map((x) => `<span>${ic("link")}${x}</span>`).join("")}</p></header>`
    + col("main", S("About me", sum(d)) + S("Professional experience", jobs(d, (e, i, u) => `<div class="ht">${e.t} | ${e.o} | ${yr(e)}</div>${u}`)) + S("Education", edus(d, (e, i, u) => `<div class="ht">${e.t}, ${e.o} | ${yr(e)}</div>${u}`)) + S("Skills", list(sk(d)), 0, "row") + S("Language", list(d.langs.map((x) => x[0])), 0, "row")),
  Prague: (d) => `<header><div class="id"><h1 data-fit>${d.N}</h1><div class="dm"></div><h2>${d.role}</h2>${ct(d, ["phone", "lib", "mail", "pin"])}</div><div class="pr"><h3>Profile</h3>${sum(d)}</div></header>`
    + col("side", S("Education", edus(d, (e) => `<span class="up">${e.t}</span><span>${e.o}</span><span>${yr(e)}</span>`, 1)) + S("Skills", grp("// Professional", list(sk(d).slice(0, 4))) + grp("// Technical", list(sk(d).slice(4))), 0, "pn") + S("Awards", d.awards.map((a, i) => `<div class="en"${i ? ' data-p="63"' : ""}><span class="up">${a[0]}</span><span>${a[1]}</span><span>${a[2]}</span></div>`).join("")) + S("Interests", list(d.hobbies), 0, "pn"))
    + col("main", S("Professional experience", jobs(d, (e, i, u) => `<div class="hp"><b>${e.t}</b> <em>${e.o} | ${e.c} | ${yr(e)}</em></div>${ds(e)}${u}`)) + S("Extra curricular activities", `<div class="en"><div class="hp"><b>Volunteer</b> <em>Community library | ${d.jobs[0].c} | ${d.jobs[1].a} - Present</em></div>${ul(["Run a reading hour on Saturdays.", "Write the monthly newsletter."], [77, 86])}</div><div class="en"><div class="hp"><b>Student editor</b> <em>${d.edu[1].o} | ${yr(d.edu[1])}</em></div>${ul(["Edited the student paper for two years."], [78])}</div>`)),
  Cannes: (d) => col("side", ph() + `<div><h1 class="two" data-fitb>${d.F}<br>${d.L}</h1><h2>${d.role}</h2></div>` + `<div class="cb">${ct(d, ["phone", "mail", "pin"])}</div>` + S("About me", sum(d)) + S("Links", lk2(d)) + S("Languages", lbars(d)))
    + col("main", S(XP, jobs(d, pipe)) + S("Education", edus(d, pipe)) + S("Skills", bars(d.skills)) + S("Hobbies", hob(d)) + S("Publications", pub(d))),
  Madrid: (d) => col("main", `<header>${ph()}<div><h1 data-fit>${d.N}</h1><h2>${d.role}</h2>${ct(d, ["house", "phone", "mail"])}</div></header>` + S("About me", sum(d)) + S(XP, jobs(d, std)) + S("Education", edus(d, std)) + S("Personal details", pd(d)))
    + col("side", S("Skills", dots(d.skills, 1)) + S("Languages", dots(d.langs, 1)) + S("Links", links(d)) + S("Hobbies", hob(d)) + S("Publications", pub(d))),
  Kiev: (d) => `<div class="card a">` + col("", `<div class="idc">${ph()}<h1 data-fit>${d.N}</h1><h2>${d.role}</h2></div>` + S("Contact", `<div class="kc">${[["Phone", d.phone], ["Email", d.email], ["Web", d.web], ["Address", d.loc]].map((x) => `<b>${x[0]}</b><span data-fit>${x[1]}</span>`).join("")}</div>`) + S("Pro skills", list(sk(d))) + S("Language", `<ul class="pl">${d.langs.map((x) => `<li><b>${x[0]}</b> <em>(${x[1]})</em></li>`).join("")}</ul>`)) + `</div><div class="card b">`
    + col("", S("Personalia", sum(d)) + S("Education", edus(d, (e) => `<span>${yr(e)}</span><b>${e.t}</b><em>${e.o}, ${e.c}</em>`, 1), 0, "tm") + S(XP, jobs(d, (e, i, u) => `<div class="h"><b>${e.t}</b><em>${ic("pin")}${e.c}</em></div><em>${e.o}, ${yr(e)}</em>${ds(e)}`), 0, "tm")) + `</div>`,
  "Monte Carlo": (d) => `<header>${ph("sq")}<div class="nm"><h1 data-fit>${d.N}</h1><h2>${d.role}</h2></div></header>`
    + col("side", S(`Profile${ic("user")}`, sum(d)) + S(`Expertise${ic("gear")}`, list(sk(d))) + S(`Contact${ic("at")}`, ct(d, ["phone", "mail", "web"])))
    + col("main", S(`Education${ic("grad")}`, edus(d, (e, i, u) => `<div class="y">${yr(e)}</div><div><b>${e.t}</b><span>${e.o} | ${e.c}</span>${es(e)}</div>`), 0, "edu") + S(`Work experience${ic("case")}`, jobs(d, (e, i, u) => `<div class="y">${yr(e).replace("Present", "Now")}</div><div><b>${e.t}</b><em>${e.o} | ${e.c}</em>${ds(e)}</div>`))),
  Oslo: (d) => `<div class="top">${ph("sq")}<div><h1 data-fit>${d.N}</h1><h2>${d.role}</h2><p><span>${d.loc}</span><span>${d.phone}</span><span>${d.email}</span></p><p class="g">${d.li}</p></div></div>`
    + col("main", S("Summary", sum(d)) + S("Work experiences", jobs(d, (e, i, u) => `<div class="h"><div><b>${e.o}</b> ${e.c}</div><span>${yr(e)}</span></div><b class="g">${e.t}</b>${u}`)) + S("Education", edus(d, (e, i, u) => `<div class="h"><div><b>${e.o}</b> ${e.c}</div><span>${yr(e)}</span></div><b class="g">${e.t}</b>${u}`)) + S("Skills", bars(d.skills, 6))),
  Chicago: (d) => `<header><div><h1 data-fit>${d.N}</h1><h2>${d.role}</h2></div><svg class="bd" viewBox="0 0 100 100"><defs><path id="bdp" d="M50 50m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0"/></defs><text><textPath href="#bdp" textLength="249" lengthAdjust="spacing">${(d.N + "&#160;").repeat(d.N.length > 12 ? 2 : 3).toUpperCase().replace(/&#160;/g, "\u00a0\u00a0")}</textPath></text><text x="50" y="47" class="mo">${d.F[0]}</text><path d="M40 51h20" stroke="#555" stroke-width=".8"/><text x="50" y="70" class="mo">${d.L[0]}</text></svg></header>`
    + col("side", S("Contacts", ct(d, ["phone", "mail", "pin"])) + S("Links", lk2(d)) + S("References", d.refs.map((r, i) => `<div class="rf"${i ? ' data-p="64"' : ""}><b>${r.n}</b><span>${r.r.replace("Director, ", "")}</span><span><b>T:</b> ${r.p}</span><span data-fit><b>E:</b> ${r.e}</span></div>`).join("")) + S("Languages", lbars(d)))
    + col("main", S("About me", sum(d)) + S(XP, jobs(d, (e, i, u) => `<div class="h"><b>${e.t}, ${e.o}, ${e.c.split(",")[0]}</b></div><div class="ot">${yr(e)}</div>${ds(e)}`)) + S("Education", edus(d, (e, i, u) => `<div class="h"><b>${e.t}, ${e.o}</b></div><div class="ot">${yr(e)}</div>${es(e)}`)) + S("Skills", bars(d.skills, 6)) + S("Hobbies", `<div class="hi">${d.hobbies.map((x, i) => `<div><i>${ic("h" + i)}</i><small>${x}</small></div>`).join("")}</div>`)),
  Perth: (d) => `<header><i class="vl"></i><div><div class="nm"><h1><span data-fit>${d.F}</span><b data-fit>${d.L}</b></h1><h2>${d.role}</h2></div></div>${ph()}</header>`
    + col("side", S("Contact", ct(d, ["pin", "phone", "mail"])) + S("Skills", `<h4>Professional</h4>${list(sk(d))}`, 0, "rg") + S("Education", edus(d, (e) => `<b>${e.t}</b><span>${e.o}</span><span>${yr(e)}</span>`, 1), 0, "tm"))
    + col("main", S("Profile", sum(d)) + S("Experience", jobs(d, (e, i, u) => `<b>${e.t} &nbsp;|&nbsp; ${yr(e)}</b><b class="co">${e.o}</b>${ds(e)}${u}`), 0, "tm")),
  "San Francisco": (d) => `<div class="top"><h1 data-fit>${d.N}</h1><h2>${d.role}</h2></div><div class="phw">${ph()}</div>`
    + col("side", S("Contact", `<div class="lk"><b>Phone:</b><span>${d.phone}</span></div><div class="lk"><b>Email:</b><span data-fit>${d.email}</span></div><div class="lk"><b>Home:</b><span>${d.loc}</span></div>`) + S("Follow me", lk2(d)) + S("Awards", d.awards.map((a, i) => `<div${i ? ' data-p="63"' : ""}><b>${a[2]} -</b> ${a[0]}</div>`).join("")) + S("Reference", d.refs.map((r, i) => `<div class="rf"${i ? ' data-p="64"' : ""}><b>${r.n}</b><span>${r.r}</span><span><b>P:</b> ${r.p}</span><span data-fit><b>E:</b> ${r.e}</span></div>`).join("")))
    + col("main", S("Profile", sum(d)) + S("Experience", jobs(d, (e, i, u) => `<b>${e.o}</b><div class="ot">${e.t} / ${yr(e)}</div>${ds(e)}`)) + `<div class="g2">${S("Education", edus(d, (e) => `<b>${e.t}</b><span>${e.o}</span><span>${yr(e)}</span>`, 1)) + S("Skills", bars(d.skills), 0, "inl")}</div>`),
  Brunei: (d) => `<div class="band"><h1 data-fit>${d.N}</h1><h2>${d.role}</h2></div><div class="phw">${ph("sq")}</div>`
    + col("side", ct(d, ["mail", "phone", "house", "link"]) + S("Link", `<div class="lk li"><i>${ic("link")}</i><b>Website</b><span data-fit>${d.web}</span></div><div class="lk li"><i>${ic("lib")}</i><b>LinkedIn</b><span data-fit>${d.li}</span></div>`) + S("Languages", list(d.langs.slice(0, 2).map((x) => x[0]))) + S("References", refT(d)) + S("Publication", pub(d)) + S("Additional details", `<span>${lic(d).replace(/<[^>]+>/g, " ").trim().replace(/ {2,}/, ": ")}</span>`))
    + col("main", S("Profile", sum(d)) + S("Professional experience", jobs(d, (e, i, u) => `<b>${e.t}</b><div class="ot">${e.o} | ${yr(e)}</div>${u}`, 2)) + S("Education", edus(d, (e) => `<b>${e.o}</b><div class="ot">${e.t} | ${yr(e)}</div>`, 1)) + S("Skills", bars(d.skills, 4)) + S("Hobbies", list(d.hobbies), 0, "row")),
  Vladivostok: (d) => `<div class="phw">${ph("sq")}</div>` + col("side", `<div><h1 class="two"><span data-fit>${d.F}</span><b data-fit>${d.L}</b></h1><h2>${d.role}</h2></div><div class="kc"><span>${d.phone}</span><span data-fit>${d.email}</span><span>${d.loc}</span><span data-fit>www.${d.web}</span></div>` + S("Social", `<div class="vl2"><span data-fit>${d.li.replace("linkedin.com/in", "linkedin")}</span><span data-fit>instagram/${d.web.replace(".com", "")}</span></div>`) + S("Skills", `<div class="vl2">${sk(d).map((x, i) => `<span${i > 4 ? ` data-p="${56 + i}"` : ""}>${x}</span>`).join("")}</div>`) + S("Reference", `<div class="vl2"><b>${d.refs[0].n}</b><span>${d.refs[0].r}</span><span>${d.refs[0].p}</span></div>`))
    + col("main", S("About", `<div class="vl2">${sum(d)}</div>`, 0, "pn") + S("Education", edus(d, (e, i, u) => `<b>${e.t}</b><span class="o">${e.o} | ${yr(e)}</span>${u}`)) + S("Experience", jobs(d, (e) => `<b>${e.t}</b><span class="o">${e.o} | ${yr(e)}</span><ul><li>${e.d}</li></ul>`, 2)) + S("Interests", `<ul><li>${d.hobbies.join(", ")}</li></ul>`)),
  Shanghai: (d) => `<header><div><h1 class="two" data-fitb>${d.F}<br>${d.L}</h1><h2>${d.role}</h2></div>${ct(d, ["pin", "phone", "mail", "web"])}</header>`
    + col("side", ph() + S("About me", sum(d)) + S("Follow me", `<div class="lk2">${[["LinkedIn", d.li], ["Website", d.web], d.l3].map((x) => `<div data-fit><b>${x[0]}:</b> ${x[1]}</div>`).join("")}</div>`) + S("Reference", d.refs.map((r, i) => `<div class="rf en"${i ? ' data-p="64"' : ""}><b>${r.n}</b><span>${r.r}</span><span data-fit><b>Phone:</b> ${r.p}</span><span data-fit>${r.e}</span></div>`).join("")))
    + col("main", S("Experience", jobs(d, (e, i, u) => `<div class="h"><span>${e.o}</span><span>${yr(e)}</span></div><b>${e.t}</b>${e.d ? ds(e) : es(e)}`)) + S("Education", edus(d, (e, i, u) => `<div class="h"><span>${e.o}</span><span>${yr(e)}</span></div><b>${e.t}</b>${e.d ? ds(e) : es(e)}`)) + S("Skills", `<div class="g2 inl">${grp("Professional", bars(d.skills.slice(0, 4)).replace(/ data-p="\d+"/g, ""))}${grp("Personal", bars(d.skills.slice(4)).replace(/ data-p="\d+"/g, ""))}</div>`)),
  Rotterdam: (d) => `<div class="band"><h1 data-fit>${d.N}</h1><h2>${d.role}</h2></div>`
    + col("side", ph() + ct(d, ["phone", "mail", "pin", "link"]) + S("Personal details", pd(d)) + S("References", ref(d, 2)) + S("Websites &amp; social links", links(d)))
    + col("main", S("About me", sum(d)) + S(XP, jobs(d, (e, i, u) => `<b>${e.t}</b><div class="ot">${e.o} / ${e.c} / ${yr(e)}</div>${ds(e)}${u}`, 2)) + S("Education", edus(d, (e, i, u) => `<b>${e.t}</b><div class="ot">${e.o} / ${yr(e)}</div>${es(e)}`))),
  Gibraltar: (d) => `<header>${ph()}<div><h1 data-fit>${d.N}</h1><h2>${d.role}</h2><p>${d.loc} | ${d.email} | ${d.phone} | ${d.li}</p></div></header>`
    + col("main", S("About me", sum(d)) + S(XP, jobs(d, (e, i, u) => `<div class="h"><div><b>${e.t}</b> | ${e.o} | ${e.c}</div><span>${yr(e)}</span></div>${u}`, 3)) + S("Education", edus(d, (e, i) => `<div class="h"><div><b>${e.t}</b> | ${e.o}</div><span>${yr(e)}</span></div>${para(e.b, [87 + i])}`, 1)) + S("Skills", `<p class="hob">${sk(d).join(" | ")}</p>`) + S("Hobbies", `<p class="hob">${d.hobbies.join(" | ")}</p>`)),
  Napoli: (d) => `<header><p class="cl">${d.loc} &bull; ${d.email} &bull; ${d.phone}</p>${ph()}<h1 data-fit>${d.N}</h1><h2>${d.role}</h2></header>`
    + col("main", S("About me", sum(d)) + S(XP, jobs(d, (e, i, u) => `<div class="h"><b>${e.t}</b><b>${yr(e)}</b></div><div class="o"><em>${e.o}</em><span>${e.c}</span></div>${u}`, 2)) + S("Education", edus(d, (e, i, u) => `<div class="h"><b>${e.t}</b><b>${yr(e)}</b></div><div class="o"><em>${e.o}</em><span>${e.c}</span></div>${u}`)) + S("Skills", `<p class="hob">${sk(d).join(", ")}</p>`) + S("Hobbies", hob(d))),
  Berlin: (d) => `<div class="top"><div><h1 data-fit>${d.N}</h1><h2>${d.role}</h2>${ct(d, ["house", "phone", "mail"])}</div>${ph()}</div>`
    + col("main", S("About me", sum(d)) + S(XP, jobs(d, (e, i, u) => `<b>${e.t}</b><b class="g">${e.o}</b><div class="o"><span>${ic("cal")}${yr(e)}</span><span>${ic("pin")}${e.c}</span></div>${u}`)) + S("Education", edus(d, (e, i, u) => `<b>${e.t}</b><b class="g">${e.o}</b><div class="o"><span>${ic("cal")}${e.z}</span><span>${ic("pin")}${e.c}</span></div>${u}`)))
    + col("side", S("Skills", dots(d.skills, 1)) + S("Languages", dots(d.langs, 1)) + S("Links", links(d)) + S("Hobbies", hob(d))),
  Boston: (d) => col("side", `<div><h1 class="two" data-fitb>${d.F}<br>${d.L}</h1><h2>${d.role}</h2></div>${ph()}` + S("Contact", ct(d, ["phone", "mail", "pin"])) + S("About me", sum(d)) + S("Links", lk2(d)) + S("Languages", lbars(d)) + S("Hobbies", hob(d)))
    + col("main", S(XP, jobs(d, pipe)) + S("Education", edus(d, (e, i, u) => `<div class="h"><b>${e.t}</b></div><div class="ot">${e.o}, ${e.c} | ${e.z}</div>${u}`)) + S("Skills", bars(d.skills)) + S("Courses", `<div class="en"><div class="h"><b>Leading small teams</b></div><div class="ot">Online course | ${d.jobs[0].a}</div></div><div class="en" data-p="60"><div class="h"><b>Negotiation basics</b></div><div class="ot">Online course | ${d.jobs[1].a + 1}</div></div>`))
};
T.Lima = T.Cali = T.Budapest;

// Type scale: 1 = the size in the product and in the official preview. Keep it at 1.
// If a column is too tall, the least important lines are dropped. Type never grows to fill a page.
const K = 1, KMAX = 1, KCOL = 0;
function fit(page) {
  const names = [...page.querySelectorAll("[data-fit],[data-fitb]")], cols = [...page.querySelectorAll("[data-col]")], heads = [...page.querySelectorAll(".top,.band,header")];
  const shrink = () => names.forEach((el) => { el.style.fontSize = ""; let s = parseFloat(getComputedStyle(el).fontSize), n = 0; while (el.scrollWidth > el.clientWidth + .5 && n++ < 60) { s *= .98; el.style.fontSize = s.toFixed(2) + "px"; } });
  const over = (c) => c.scrollHeight > c.clientHeight + 1, wide = (c) => c.scrollWidth > c.clientWidth + 1, bad = () => cols.some((c) => over(c) || wide(c)) || heads.some((h) => over(h) || wide(h));
  let cut = 0; shrink();
  // a line that frees no height (it sits beside a taller column) is put back
  cols.forEach((c) => { const keep = new Set(); let n = 0; while (over(c) && n++ < 120) {
    const a = [...c.querySelectorAll("[data-p]")].filter((x) => +x.dataset.p && !keep.has(x)); if (!a.length) break;
    const x = a.reduce((p, q) => (+q.dataset.p > +p.dataset.p ? q : p)), u = x.parentElement, nx = x.nextSibling, h = c.scrollHeight, last = u.tagName === "UL" && u.children.length === 1, g = last ? u.parentElement : 0;
    x.remove(); if (last) u.remove();
    if (c.scrollHeight >= h) { if (last) g.append(u); u.insertBefore(x, nx); keep.add(x); } else cut++; } });
  // nothing left to drop: this column gets slightly smaller type (reported with !)
  cols.forEach((c) => { let q = 1; while ((over(c) || wide(c)) && q > .85) { q -= .01; c.style.zoom = q.toFixed(2); shrink(); } c.dataset.k = q < 1 ? q.toFixed(2) + "!" : "1"; });
  const k = 1;
  // room left: first open up the lines and entries, then the space between sections
  const room = (c) => { const s = getComputedStyle(c), kids = [...c.children]; return (c.clientHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom) - kids.reduce((n, x) => n + x.offsetHeight + parseFloat(getComputedStyle(x).marginTop), 0)) / Math.max(1, kids.length - 1); };
  // --g is the space between sections in the official preview; up to 1.15x of it is allowed
  cols.forEach((c) => { const G = parseFloat(getComputedStyle(c).getPropertyValue("--g")) || 18; let sp = 1; while (sp < 1.25 && room(c) > G) { sp += .1; c.style.setProperty("--sp", sp.toFixed(1)); }
    const g = Math.max(0, Math.min(G * 1.15, Math.floor(room(c)))); c.style.gap = g + "px"; c.dataset.free = g; c.dataset.k += " sp" + sp.toFixed(1); });
  page.dataset.k = k.toFixed(2); page.dataset.cut = cut; page.dataset.bad = bad() ? 1 : 0;
  const pr = page.getBoundingClientRect();
  // text that leaves its box or wraps inside a single word group
  page.dataset.out = [...page.querySelectorAll("b,span,h1,h2,h3,h4,li,p")].filter((e) => { const r = e.getBoundingClientRect(); return r.right > pr.right + 1 || (e.dataset.fit !== undefined && e.scrollWidth > e.clientWidth + 1); }).length;
}
// What the sample shows follows the advice for its country (see the landing pages).
// Every sample has a photo when the template has a slot; `nophoto` draws it without one. us: no skill bars and Letter paper. ae: visa status, start date and language levels. References only in au.
const title = (s) => (s.querySelector("h3") || s).textContent.trim();
function local(el, d, opt) {
  const sections = [...el.querySelectorAll(".s")], find = (re) => sections.find((s) => re.test(title(s)));
  if (opt.nophoto) { el.classList.add("np"); el.querySelectorAll(".ph,.phw").forEach((x) => x.remove()); }
  sections.filter((s) => /^References?$/i.test(title(s))).forEach((s) => { if (d.geo === "au") s.querySelector("h3 span").textContent = "Referees"; else s.remove(); });
  const lang = find(/^Languages?$/i), level = (n) => (d.langs.find((x) => n.startsWith(x[0])) || [])[1];
  if (d.geo === "uk") { const about = find(/^About( me)?$/); if (about) about.querySelector("h3 span").textContent = "Profile"; }
  if (d.geo !== "uk" && lang && !lang.querySelector(".dt,li em")) lang.querySelectorAll("li,.br span").forEach((x) => { const l = level(x.textContent); if (l) x.textContent += ` (${l.toLowerCase()})`; });
  if (d.geo === "us" || d.geo === "au") {
    el.classList.add("nb");
    el.querySelectorAll(".br em,.dt em").forEach((x) => x.remove());
    el.querySelectorAll(".s:not(:has(.lb)) .dt small").forEach((x) => { if (!level(x.previousSibling.textContent)) x.remove(); });
  }
  if (d.geo === "us") el.classList.add("letter");
  if (d.geo === "ae" && !el.querySelector(".pd")) {
    const rows = d.pd.filter((x) => !/^Driv/.test(x[0]));
    if (!lang) rows.push(["Languages", d.langs.slice(0, 2).map((x) => `${x[0]} (${x[1].toLowerCase()})`).join(", ")]);
    const side = el.querySelector(".side,.a .col"), line = el.querySelector(".cl,.top p,header p");
    if (side) { const first = side.querySelector(".s"), box = document.createElement("div"); box.innerHTML = S("Personal details", rows.map((x) => `<div class="lk"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")); first.after(box.firstChild); }
    else if (line) { const p = line.cloneNode(), one = rows.map((x) => `${x[0]}: ${x[1]}`); p.classList.add("det"); p.innerHTML = el.matches(".rt-tokyo,.rt-oslo") ? one.map((x) => `<span>${x}</span>`).join("") : one.join(el.matches(".rt-napoli") ? " &bull; " : " | "); line.after(p); }
  }
}
const cls = (t) => "rt-" + t.toLowerCase().replace(/ /g, "-");
function render(geo, t, opt) {
  opt = opt || {}; const d = RT.person(geo, t, opt.name || RT.PEOPLE[geo][t]), el = document.createElement("article");
  el.className = "rt " + cls(t); el.dataset.t = t; el.lang = { uk: "en-GB", ae: "en-AE", us: "en-US", au: "en-AU" }[geo]; el.style.setProperty("--k", (opt && opt.k) || K);
  if (opt && opt.photo) el.style.setProperty("--ph", `url("${opt.photo}")`);
  el.innerHTML = T[t](d); local(el, d, { nophoto: opt.nophoto }); return el;
}
Object.assign(RT, { T, K, fit, render, cls });
})(typeof window === "undefined" ? globalThis : window);
