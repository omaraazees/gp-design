"""Match type sizes to the official previews: /usr/bin/python3 calibrate.py [write]
Each probe is text that appears in `assets/Template previews/<name>.jpg` and its width in px on a 596px page.
The same text is measured in the HTML template. `write` stores the resulting sizes in sizes.json, used by build.py."""
import json, re, sys, os, build
# h1 name, h2 role, h3 section title, fs sidebar or base text, fm main text, ft job title
L = "Led creative direction of branding and marketing projects."; X = "Collaborated with cross-functional teams to ensure brand consistency."; G = "Graphic and web designer"; E = "Expertise in creating innovative, user-centered visual content."
P = {
 "Budapest": dict(h1=("ROBINSON", 81), h2=("GRAPHIC DESIGNER", 42), h3=("WORK EXPERIENCE", 68), fs=(G, 109), fm=("Lorem ipsum dolor sit amet consectetur. Vulputate libero vestibulum", 239), ft=("Senior Graphic Designer", 86)),
 "Lima": dict(h1=("WILLIAMS", 79), h2=("GRAPHIC DESIGNER", 51), h3=("WORK EXPERIENCE", 67), fs=(G, 109), fm=(E, 215), ft=("Senior Graphic Designer", 86)),
 "Cali": dict(h1=("JOHNSON", 73), h2=("GRAPHIC DESIGNER", 50), h3=("WORK EXPERIENCE", 67), fs=(G, 109), fm=(E, 215), ft=("Senior Graphic Designer", 86)),
 "Vienna": dict(h1=("EMILY CARTER", 209), h2=("ART DIRECTOR", 98), h3=("WORK EXPERIENCE", 127), fs=("linkedin.com/in/emily-carter", 112), fm=(L, 227), ft=("ART DIRECTOR", 70)),
 "Riga": dict(h1=("CARLA MORANDI", 273), h2=("MARKETING MANAGER", 122), h3=("WORK EXPERIENCE", 147), fs=("tincidunt adipiscing nisl netus amet laoreet odio.", 157), fm=("condimentum convallis. Suspendisse sed ultricies in aliquam quisque aliquet. Nulla vitae sit", 326), ft=("GRAPHIC DESIGNER", 111)),
 "Sydney": dict(h1=("WENDY LIU", 220), h2=("USER EXPERIENCE DESIGNER", 211), h3=("WORK EXPERIENCE", 161), fs=("Avenue Park, Street Road", 116), fm=("Job description here omnis iste natus error sit voluptatemmque ldantium totam", 324), ft=("YOUR JOB TITLE", 104)),
 "Tokyo": dict(h1=("SARAH JOHNSON", 308), h3=("PROFESSIONAL EXPERIENCE", 229), fs=("sarah.johnson@example.com", 133), fm=("Collaboration with cross-functional teams to ensure brand consistency across all materials.", 417), ft=("Senior Graphic Designer | Apple Inc. | 2019 - Present", 268)),
 "Prague": dict(h1=("OLIVIA MAY", 219), h2=("PR ASSISTANT", 211), h3=("PROFESSIONAL EXPERIENCE", 221), fs=("Microsoft Power Point", 88), fm=("eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis", 326), ft=("JOB POSITION", 70)),
 "Cannes": dict(h1=("Carter", 98), h2=("ART DIRECTOR", 75), h3=("WORK EXPERIENCE", 127), fs=("linkedin.com/in/emily-carter", 122), fm=(X, 300), ft=("Junior Graphic Designer", 120)),
 "Madrid": dict(h1=("EMILY CARTER", 174), h2=("Art Director", 58), h3=("WORK EXPERIENCE", 113), fs=("linkedin.com/in/emily-carter", 112), fm=(X, 278), ft=("Junior Graphic Designer", 94)),
 "Kiev": dict(h1=("ALICE KIEHN", 145), h2=("Fashion Designer", 77), h3=("WORK EXPERIENCE", 132), fs=("Object-Oriented Methodologies", 108), fm=("Company / Institute Name", 88), ft=("JOB POSITION / TITLE", 105)),
 "Monte Carlo": dict(h1=("JAMESON FAHEY", 272), h2=("FRONT END DEVELOPER", 145), h3=("WORK EXPERIENCE", 152), fs=("Object-oriented Methodologies", 106), fm=("University / College Name | Address", 144), ft=("ENTER YOUR JOB TITLE HERE", 131)),
 "Oslo": dict(h1=("Chloe Anderson", 227), h2=("DESIGN / VISUAL DESIGN", 174), h3=("WORK EXPERIENCES", 139), fs=("chloeanderson@gmail.com", 118), fm=("Conducted usability testing and analysis, which resulted in a 20% increase in user retention rates through targeted design", 510), ft=("Senior UI Designer", 83)),
 "Chicago": dict(h1=("ANDREW WATSON", 340), h2=("GRAPHIC AND WEB DESIGNER", 199), h3=("WORK EXPERIENCE", 143), fs=("http://instagram.com/name", 114), fm=("Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmodie is tempor incididunt", 378), ft=("Graphic Designer, Lorem Company, London", 194)),
 "Perth": dict(h1a=("SMITH", 103), h1=("WILLIAMS", 301), h2=("LEAD UX DESIGNER", 133), h3=("EXPERIENCE", 146), fs=("Avenue Park, NY-0123, USA", 116), fm=("Dantium sed ut perspiciatis unde omnis iste natusrorsit ut persp.", 276), ft=("JOB TITLE HERE", 106)),
 "San Francisco": dict(h1=("DAVID PATTERSON", 273), h2=("Web Design & Developer", 177), h3=("EXPERIENCE", 86), fs=("jonathondee@gmail.com", 86), fm=("nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.", 311), ft=("Soft Design Studios", 85)),
 "Brunei": dict(h1=("Emily Johnson", 219), h2=("GRAPHIC DESIGNER", 171), h3=("Professional Experience", 136), fs=("123 Maple Street, Apt 4B,", 117), fm=("Graphic designer with over 4 years of experience, expert in", 271), ft=("Computer Engineer", 93)),
 "Vladivostok": dict(h1a=("SMITH", 99), h1=("WILLIAM", 143), h2=("VISUAL ARTIST", 101), h3=("EXPERIENCE", 125), fs=("User Experience Design", 110), fm=("Sed ut perspiciatis unde omnis iste natus error sit volumque lantium", 258), ft=("COMMUNICATIONS INTERN", 136)),
 "Shanghai": dict(h1=("ROBINSONS", 150), h2=("Graphic & Web Developer", 113), h3=("EXPERIENCE", 76), fs=("linkedin.com/johnrobinson", 93), fm=("Lorem ipsum dolor sit amet consectetur adipisicing elit seds do eitusmod tempori lorems", 302), ft=("SENIOR GRAPHIC DESIGNER", 131)),
 "Rotterdam": dict(h1=("Angelina Morgan", 344), h2=("WEB DEVELOPER & GRAPHIC DESIGNER", 290), h3=("WORK EXPERIENCE", 141), fs=("Central Inteligence Agency", 117), fm=("Dui tortor aliquet commodo libero nunc faucibus morbi ut.", 230), ft=("Vice President", 69)),
 "Gibraltar": dict(h1=("SARAH MITCHELL", 195), h2=("Senior Graphic Designer", 123), h3=("WORK EXPERIENCE", 138), fs=("linkedin.com/in/sarahmitchell", 152), fm=("Graduated with Distinction. Focused on advanced typography and brand identity systems. Thesis:", 511), ft=("Senior Graphic Designer", 122)),
 "Napoli": dict(h1=("JESSICA M. REYNOLDS", 282), h2=("Senior Graphic Designer", 108), h3=("WORK EXPERIENCE", 141), fm=("Innovative and results-driven Senior Graphic Designer with over 6 years of experience in driving brand identity and", 500), ft=("SENIOR GRAPHIC DESIGNER", 172)),
 "Berlin": dict(h1=("EMILY CARTER", 174), h2=("Art Director", 62), h3=("WORK EXPERIENCE", 112), fs=("linkedin.com/in/emily-carter", 113), fm=(X, 276), ft=("Junior Graphic Designer", 95)),
 "Boston": dict(h1=("CARTER", 137), h2=("Art Director", 74), h3=("WORK EXPERIENCE", 137), fs=("emily.carter@gmail.com", 106), fm=(X, 300), ft=("JUNIOR GRAPHIC DESIGNER", 124)),
}
JS = r"""
const P=%s,out={};await Promise.all([...document.fonts].map(f=>f.load().catch(()=>0)));
for(const a of document.querySelectorAll(".rt")){const t=a.dataset.t,o=out[t]={},q=s=>a.querySelector(s);
 const el={h1a:q("h1 span"),h1:q("h1 b")||q("h1"),h2:q("h2 span")||q("h2"),h3:q(".main h3 span,.card.b h3 span"),fs:[".side .vl2 span",".side .ed .pa",".side .pl li",".card.a .pl li",".side .lk span",".side .ct span",".top p span",".cl span","header p"].map(q).find(Boolean)||a,fm:q(".main .en p.pa,.main .en li,.card.b .en p.pa")||q(".main p"),ft:q(".main .en h4,.main .en .ht,.main .en .hp b,.main .en .r>b,.main .en .h b,.main .en b,.card.b .tm .h b")};
 for(const k in P[t]){const e=el[k];if(!e){o[k]=null;continue}const c=getComputedStyle(e),s=document.createElement("span");s.textContent=P[t][k][0];
  s.style.cssText="position:absolute;left:0;top:0;white-space:nowrap;text-transform:none;display:inline;padding:0";for(const p of["fontFamily","fontSize","fontWeight","fontStyle","letterSpacing","fontFeatureSettings"])s.style[p]=c[p];document.body.append(s);
  const z=parseFloat(c.fontSize),ls=parseFloat(c.letterSpacing)||0,w=s.getBoundingClientRect().width-ls;s.remove();o[k]=[z,+(z*P[t][k][1]/w).toFixed(2),+(w/P[t][k][1]).toFixed(3)]}}
"""
def measure():
    h = open(build.HERE + "/render.html").read().replace('g.querySelectorAll(".rt").forEach(RT.fit);', "").split("<script>\n(async")[0]
    tmp = build.HERE + "/.calibrate.html"
    open(tmp, "w").write(h + "<script>(async()=>{RT.ORDER.forEach(t=>g.append(RT.render('uk',t)));" + JS % json.dumps(P) + "const e=document.createElement('script');e.type='x';e.id='out';e.textContent=JSON.stringify(out);document.body.append(e)})()</script>")
    d = build.chrome("file://" + build.urllib.parse.quote(tmp), "--dump-dom"); os.remove(tmp)
    return json.loads(re.search(r'id="out">(.*?)</script>', d, re.S).group(1))
if __name__ == "__main__":
    n = 3 if "write" in sys.argv else 1
    for i in range(n):
        build.css(); m = measure(); f = build.HERE + "/sizes.json"
        if n > 1 and i < n - 1:
            s = json.load(open(f)) if os.path.exists(f) else {}
            for t in m: s.setdefault(t, {}).update({k: v[1] for k, v in m[t].items() if v})
            open(f, "w").write("{\n" + ",\n".join(f' "{t}": {json.dumps(s[t])}' for t in s) + "\n}\n")
    for t in m: print(f"{t:14}", "  ".join(f"{k} {v[0]:.1f}px {v[2]*100:.0f}%" if v else f"{k} MISSING" for k, v in m[t].items()))
