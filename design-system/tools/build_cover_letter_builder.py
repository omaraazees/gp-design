"""Cover letter builder - redesign (19 Dec 2026).

Builds the cards of the "Cover letter builder" group in design-system/components:
ScreenCoverLetter (Letter tab), ScreenCoverLetterDetails, ScreenCoverLetterDesign, ScreenCoverLetterMobile,
CoverLetterAiBar, PhrasePicker, SignatureField, BuilderTabs, IconsCoverLetterBuilder.

Icons are the live product's own SVGs, scraped from resumedone.co/cover-letter/<id>/finish on 19 Dec 2026 and
stored in design-system/icons/resumedone-builder/. Styles live in the "Cover letter builder" block of
components/bundle.css. Run: python3 tools/build_cover_letter_builder.py
"""
import os, re, html
DS = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
ROOT = os.path.dirname(DS)  # the great-ponton-projects repo
ICD = os.path.join(DS, "icons", "resumedone-builder")

def ic(name, size=None, label=None):
    s = open(os.path.join(ICD, name + ".svg")).read().strip()
    s = s.replace("<svg", '<svg aria-hidden="true" focusable="false"', 1)
    if size:
        s = re.sub(r'(<svg[^>]*?)\swidth="[\d.]+"', r'\1', s, 1)
        s = re.sub(r'(<svg[^>]*?)\sheight="[\d.]+"', r'\1', s, 1)
        w, h = (size if isinstance(size, tuple) else (size, size))
        s = s.replace("<svg", f'<svg width="{w}" height="{h}"', 1)
    # unique clip ids per use
    ic.n = getattr(ic, "n", 0) + 1
    s = re.sub(r'(clip\w*_[\w]+)', lambda m: m.group(1) + f"_{ic.n}", s)
    return s

ME = dict(first="Sarah", last="Jenkins", title="Operations Manager", email="sarah.jenkins@example.com", phone="07700 900123",
          address="42 Baker Street", city="London", zip="NW1 6XE", country="United Kingdom")
TO = dict(company="Deloitte", name="Eleanor Vance", pos="Director of Operations", email="careers@example.com",
          address="1 New Street Square", city="London", zip="EC4A 3BZ", country="United Kingdom")
BODY = ["I am writing to express my enthusiastic interest in the Operations Manager position at Deloitte as advertised on your careers portal. Having long admired your firm's commitment to excellence and its reputation for fostering innovation across diverse sectors, I am eager to contribute my skills to your London team. Your recent initiatives in digital transformation particularly resonate with my own professional values and career aspirations.",
        "Throughout my career, I have developed a robust skill set focused on streamlining complex workflows and enhancing team productivity through strategic planning. My approach involves identifying operational bottlenecks and implementing sustainable solutions that align with broader business objectives. I pride myself on maintaining a high standard of accuracy and professionalism, ensuring that all deliverables meet the rigorous expectations of both internal stakeholders and external clients.",
        "I am confident that my proactive mindset and dedication to continuous improvement would make me a valuable asset to your organization. I am available for an interview at your earliest convenience and look forward to the possibility of discussing how my background aligns with your current needs. Thank you for your time and for considering my application for this."]
GREET = ["Dear Eleanor Vance", "To whom it may concern", "Dear Hiring Manager", "Dear Sir or Madam", "Dear Hiring Committee"]
CLOSE = ["Kind Regards", "Best regards", "Yours faithfully", "Yours sincerely", "Warm regards"]
PV_SRC = "../LetterTokyo/preview.html"   # preview iframe; the landing build points it at LetterSheet
THUMB = "../../assets/Cover letter previews/{k}.jpg"
SWAP = "../{card}/preview.html"
DATE = "17 Dec, 2026"
CSS_IN = ""   # CSS injected into the preview iframe
PATCH = True   # the Tokyo sample says "professional" where the job title belongs
TITLE = "Operations Manager - Deloitte"
SUMMARY = "Operations manager with 8 years in professional services, focused on workflow design and team productivity."
TEMPLATES = [("tokyo", "Tokyo", "LetterTokyo"), ("budapest", "Budapest", "LetterBudapest"), ("chicago", "Chicago", "LetterChicago"),
             ("kiev", "Kiev", "LetterKiev"), ("monte-carlo", "Monte Carlo", "LetterMonteCarlo"), ("perth", "Perth", "LetterPerth"), ("riga", "Riga", "LetterRiga")]
TOKYO_ACCENTS = [("Blue", "#ecf3ff"), ("Stone", "#e8e8e4"), ("Sage", "#d8e2dc"), ("Peach", "#fff1e6"), ("Lime", "#e9edc9"), ("Pink", "#ffe5ec")]
E = html.escape

def field(label, value="", fid=None, valid=False, full=False, placeholder="", kind="input", textlike=False):
    fid = fid or re.sub(r"\W+", "-", label.lower()).strip("-") + "-" + str(id(label) % 997)
    span = ' style="grid-column:1 / -1"' if full else ""
    if kind == "select":
        return (f'<div class="fef-field"{span}><span class="fef-field__label">{E(label)}</span>'
                f'<button type="button" class="fef-select" aria-haspopup="listbox" aria-expanded="false">{value}{ic("caret-down")}</button></div>')
    ok = f'<span class="fef-field__valid" aria-label="Valid">{ic("check", 14)}</span>' if valid and value else ""
    return (f'<div class="fef-field"{span}><label class="fef-field__label" for="{fid}">{E(label)}</label>'
            f'<input class="fef-input" id="{fid}" value="{E(value)}" placeholder="{E(placeholder)}" autocomplete="off">{ok}</div>')

def phrases(name, items, on=0, extra="", more=None):
    chips = "".join(f'<button type="button" class="fef-chip" aria-pressed="{str(i == on).lower()}" data-phrase="{E(x)}">{E(x)}</button>' for i, x in enumerate(items))
    m = f'<button type="button" class="fef-link fef-phrases__more" aria-expanded="false">Show more ({more}) {ic("caret-down", (14, 10))}</button>' if more else ""
    return f'<div class="fef-phrases" role="group" aria-label="{E(name)} suggestions">{chips}{extra}</div>{m}'

def toolbar():
    tools = [("bold", "Bold"), ("italic", "Italic"), ("underline", "Underline"), ("strikethrough", "Strikethrough"), None,
             ("list-numbered", "Numbered list"), ("list-bulleted", "Bulleted list"), ("link", "Link"), None,
             ("spell-check", "Spell check"), ("text-color", "Text colour"), ("highlight", "Highlight"), ("align-left", "Align"), None]
    out = []
    for t in tools:
        out.append('<span class="fef-toolbar__sep" aria-hidden="true"></span>' if t is None else
                   f'<button type="button" class="fef-tool" aria-label="{t[1]}">{ic(t[0], 20)}</button>')
    out.append(f'<button type="button" class="fef-tool fef-tool--undo" aria-label="Undo">{ic("redo", 18)}</button>')
    out.append(f'<button type="button" class="fef-tool" aria-label="Redo" disabled>{ic("redo", 18)}</button>')
    return '<div class="fef-editor__toolbar fef-toolbar" role="toolbar" aria-label="Formatting">' + "".join(out) + "</div>"

def aibar(state="idle"):
    acts = [("ai-improve", "Improve"), ("ai-professional", "More professional"), ("ai-keywords", "Add keywords"), ("ai-grammar", "Fix grammar")]
    chips = "".join(f'<button type="button" class="fef-aibar__act" data-prompt="{E(t)}">{ic(i, 18)}{t}</button>' for i, t in acts)
    val = {"typing": "Make the second paragraph shorter", "working": "Make the second paragraph shorter"}.get(state, "")
    busy = state == "working"
    status = ('<p class="fef-aibar__status" role="status"><span class="fef-spin" aria-hidden="true"></span>Rewriting the second paragraph</p>' if busy else
              f'<p class="fef-aibar__status fef-aibar__status--done" role="status">{ic("check", 14)}Second paragraph shortened <button type="button" class="fef-link fef-aibar__undo">Undo</button></p>' if state == "done" else "")
    return (f'<div class="fef-aibar" data-state="{state}"><div class="fef-aibar__head">{ic("ai-sparkle", 16)}<span>Edit with AI</span></div>'
            f'<div class="fef-aibar__acts">{chips}</div>'
            f'<form class="fef-aibar__form" onsubmit="return false"><label class="fef-sr" for="ai-{state}">Describe your change</label>'
            f'<input id="ai-{state}" class="fef-aibar__input" placeholder="Describe your change" value="{E(val)}"{" disabled" if busy else ""}>'
            f'<button type="submit" class="fef-aibar__send" aria-label="Send"{"" if val and not busy else " disabled"}>{ic("send", 16)}</button></form>{status}</div>')

def editor(paras, label, ai=True, state="idle", rows=None):
    body = "".join(f"<p>{E(p)}</p>" for p in paras)
    return (f'<div class="fef-field"><span class="fef-field__label">{E(label)}</span>'
            f'<div class="fef-editor fef-editor--letter"><div class="fef-editor__body" contenteditable="true" role="textbox" aria-multiline="true" aria-label="{E(label)}">{body}</div>'
            f'{toolbar()}{aibar(state) if ai else ""}</div></div>')

def signature(mode="type"):
    seg = (f'<div class="fef-seg" role="radiogroup" aria-label="Signature input">'
           f'<button type="button" role="radio" class="fef-seg__opt" aria-checked="{str(mode == "type").lower()}" data-mode="type">{ic("keyboard", (16, 12))}Type</button>'
           f'<button type="button" role="radio" class="fef-seg__opt" aria-checked="{str(mode == "draw").lower()}" data-mode="draw">{ic("signature", (16, 15))}Draw</button></div>')
    typed = (f'<div class="fef-sig__type"{"" if mode == "type" else " hidden"}><div class="fef-grid2">{field("Signature", ME["first"] + " " + ME["last"], fid="sig-" + mode, valid=True)}'
             f'<div class="fef-field"><span class="fef-field__label">Signature font</span><button type="button" class="fef-select" aria-haspopup="listbox"><span class="fef-sig__font">{E(ME["first"] + " " + ME["last"])}</span>{ic("caret-down")}</button></div></div></div>')
    drawn = (f'<div class="fef-sig__draw"{"" if mode == "draw" else " hidden"}><div class="fef-sig__pad" aria-label="Draw your signature here"><svg viewBox="0 0 300 90" width="300" height="90" aria-hidden="true">'
             '<path d="M18 62c10-30 22-44 30-40 9 5-8 40 2 42 8 2 16-34 26-32 7 1 0 28 8 28 9 0 14-22 22-21 6 1 2 18 9 18 10 0 18-30 30-30 8 0 4 26 12 26 10 0 20-14 30-14 9 0 6 12 14 12 12 0 30-6 52-8" fill="none" stroke="#14141f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
             '<span class="fef-sig__line" aria-hidden="true"></span></div><button type="button" class="fef-link fef-sig__clear">Clear</button></div>')
    size = ('<div class="fef-sig__size"><p class="fef-sig__size-label">Signature size <span>100%</span></p><div class="fef-slider">'
            f'<button type="button" class="fef-slider__btn" aria-label="Decrease signature size">{ic("minus")}</button>'
            '<div class="fef-slider__track"><div class="fef-slider__range" style="width:50%"></div><div class="fef-slider__thumb" style="left:50%"></div></div>'
            f'<button type="button" class="fef-slider__btn" aria-label="Increase signature size">{ic("plus")}</button></div></div>')
    return (f'<div class="fef-sig" data-mode="{mode}"><label class="fef-toggle"><input type="checkbox" role="switch" checked> Show signature on the letter</label>'
            f'{seg}{typed}{drawn}{size}</div>')

def section(title, inner, desc=None, sid=None):
    d = f'<p class="fef-clsec__desc">{E(desc)}</p>' if desc else ""
    return f'<section class="fef-clsec"{f" id={sid!r}" if sid else ""}><div class="fef-clsec__head"><h2 class="fef-clsec__title">{E(title)}</h2>{d}</div>{inner}</section>'

def tabs(on="letter"):
    items = [("letter", "Letter"), ("details", "Details"), ("design", "Design")]
    return ('<div class="fef-tabs" role="tablist" aria-label="Cover letter builder">' +
            "".join(f'<button type="button" role="tab" class="fef-tabs__tab" id="tab-{k}" aria-controls="panel-{k}" aria-selected="{str(k == on).lower()}" data-tab="{k}">{t}</button>' for k, t in items) + "</div>")

def letter_panel(state="idle"):
    return (section("Greeting", f'{field("Salutation", GREET[0] + ",", fid="salutation", valid=True)}' +
                    phrases("Salutation", GREET, 0, extra=f'<button type="button" class="fef-chip" aria-pressed="false" data-phrase="">{ic("no-greeting", 15)}No greeting</button>'),
                    "Uses the hiring manager's name when you have it.") +
            section("Letter", editor(BODY, "Letter body", state=state)) +
            section("Closing", field("Complimentary closing", "Kind Regards,", fid="closing", valid=True) + phrases("Closing", CLOSE, 0, more=5)) +
            section("Signature", signature("type")))

def details_panel():
    me = "".join([field("First name", ME["first"], valid=True), field("Last name", ME["last"], valid=True),
                  field("Job title", ME["title"], valid=True, full=True), field("Email", ME["email"], valid=True), field("Phone", ME["phone"], valid=True),
                  field("Address", ME["address"], valid=True, full=True, placeholder="e.g. 12 Park Lane"), field("City", ME["city"], valid=True), field("Postcode", ME["zip"], valid=True),
                  field("Country", ME["country"], valid=True, full=True)])
    to = "".join([field("Company", TO["company"], valid=True, full=True), field("Hiring manager", TO["name"], valid=True), field("Their position", TO["pos"], valid=True),
                  field("Hiring manager's email", TO["email"], valid=True, full=True, placeholder="e.g. name@company.com"), field("Company address", TO["address"], valid=True, full=True, placeholder="e.g. 1 Market Street"),
                  field("City", TO["city"], valid=True, placeholder="e.g. London"), field("Postcode", TO["zip"], valid=True, placeholder="e.g. EC4A 3BZ")])
    links = (f'<button type="button" class="fef-add">{ic("plus-circle", 16)}Add link</button>'
             '<p class="fef-note">Your website, portfolio or LinkedIn profile.</p>')
    return ('<div class="fef-banner fef-banner--info fef-clnote"><p class="fef-banner__msg">Filled in from your resume. Changes here only update this letter.</p></div>' +
            section("Your details", f'<div class="fef-grid2">{me}</div>') +
            section("Employer", f'<div class="fef-grid2">{to}</div>', "Who the letter is addressed to.") +
            section("Links", links) +
            section("Profile summary", editor([SUMMARY], "Summary", ai=False),
                    "Shown above the letter in Tokyo and Budapest."))

def design_panel():
    th = "".join(f'<button type="button" class="fef-tthumb" aria-pressed="{str(i == 0).lower()}" data-src="{E(SWAP.format(card=c, key=k))}" aria-label="{n}">'
                 f'<span class="fef-tthumb__img" style="background-image:url(\'{THUMB.format(k=k)}\')"></span><span class="fef-tthumb__name">{n}</span></button>'
                 for i, (k, n, c) in enumerate(TEMPLATES))
    sw = "".join(f'<input class="fef-swatch" type="radio" name="accent" aria-label="{n}" style="background:{c}"{" checked" if i == 0 else ""}>' for i, (n, c) in enumerate(TOKYO_ACCENTS))
    sizes = [("Name", 100), ("Job title", 100), ("Section title", 100), ("Content title", 100), ("Body text", 100), ("Section spacing", 100), ("Paragraph spacing", 100)]
    srows = "".join(f'<div class="fef-size"><span class="fef-size__label">{n}</span><div class="fef-size__ctl">'
                    f'<button type="button" class="fef-size__btn" aria-label="Decrease {n.lower()}">{ic("minus")}</button>'
                    f'<output class="fef-size__val">{v}%</output><button type="button" class="fef-size__btn" aria-label="Increase {n.lower()}">{ic("plus")}</button></div></div>' for n, v in sizes)
    return (section("Template", f'<div class="fef-tthumbs">{th}</div>', "Each letter template matches the resume template of the same name.") +
            section("Accent colour", f'<fieldset class="fef-swatches"><legend class="fef-sr">Accent colour</legend>{sw}</fieldset>') +
            section("Fonts", '<div class="fef-grid2">' + field("Title font", "Rubik (default)", kind="select") + field("Body font", "Geist (default)", kind="select") + "</div>") +
            section("Text size", f'<details class="fef-sizes" open><summary>Fine-tune sizes and spacing {ic("caret-down", (14, 10))}</summary><div class="fef-sizes__rows">{srows}</div></details>') +
            section("Date and language", '<div class="fef-grid2">' + field("Date", DATE, fid="date", valid=True) + field("Date format", "December 19, 2026", kind="select") +
                    field("Letter language", "English", kind="select") + "</div>"))

HEAD_TOOLS = [("magic-wand", "Write with AI"), ("briefcase", "Application Kit"), ("globe", "Translate")]

def header(mobile=False):
    tools = "".join(f'<button type="button" class="fef-cltool">{ic(i, 18 if i != "globe" else 18)}{t}</button>' for i, t in HEAD_TOOLS)
    return (f'<header class="fef-clhead"><div class="fef-clhead__row"><h1 class="fef-clhead__title">{E(TITLE)} '
            f'<button type="button" class="fef-clhead__edit" aria-label="Rename cover letter">{ic("pencil", 18)}</button></h1>'
            f'<span class="fef-status fef-status--sm" role="status">{ic("check", 12)}Saved</span></div>'
            f'<div class="fef-cltools" aria-label="AI tools">{tools}</div></header>')

def preview(mobile=False):
    pa = (' data-patch' if PATCH else '') + (f' data-css="{E(CSS_IN)}"' if CSS_IN else '')
    return (f'<aside class="fef-clpv" aria-label="Preview"><button type="button" class="fef-clpv__back" aria-label="Close preview">{ic("close", 16)}</button><button type="button" class="fef-clpv__close" aria-label="Close builder">{ic("close", 16)}</button>'
            f'<div class="fef-clpv__sheet"><iframe class="fef-clpv__frame" title="Cover letter preview" src="{E(PV_SRC)}" tabindex="-1"{pa}></iframe></div>'
            f'<button type="button" class="fef-clpv__expand" aria-label="Full screen preview">{ic("expand", 22)}</button></aside>')

FOOT = f'<div class="fef-clfoot"><button type="button" class="fef-btn fef-btn--primary">Next: Download {ic("arrow-right", (20, 14))}</button></div>'

SCRIPT = r"""<script>
(function(){
  const root=document.querySelector('.fef-clb');
  root.addEventListener('click',e=>{
    const t=e.target.closest('[data-tab]');
    if(t){root.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b===t)));
      root.querySelectorAll('[role=tabpanel]').forEach(p=>p.hidden=p.id!=='panel-'+t.dataset.tab);
      const sc=root.querySelector('.fef-clform');if(sc)sc.scrollTop=0;return}
    const c=e.target.closest('.fef-chip[data-phrase]');
    if(c){const g=c.parentElement;g.querySelectorAll('.fef-chip').forEach(x=>x.setAttribute('aria-pressed',String(x===c)));
      const f=g.closest('.fef-clsec').querySelector('.fef-input');if(f)f.value=c.dataset.phrase?c.dataset.phrase+',':'';return}
    const s=e.target.closest('.fef-seg__opt');
    if(s){const w=s.closest('.fef-sig');w.querySelectorAll('.fef-seg__opt').forEach(x=>x.setAttribute('aria-checked',String(x===s)));
      w.querySelector('.fef-sig__type').hidden=s.dataset.mode!=='type';w.querySelector('.fef-sig__draw').hidden=s.dataset.mode!=='draw';return}
    const a=e.target.closest('.fef-aibar__act');
    if(a){const i=a.closest('.fef-aibar').querySelector('.fef-aibar__input');i.value=a.dataset.prompt;i.dispatchEvent(new Event('input',{bubbles:true}));i.focus();return}
    if(e.target.closest('.fef-clmbar__pv')){root.classList.add('is-pv');fit&&setTimeout(fit);return}
    if(e.target.closest('.fef-clpv__back')){root.classList.remove('is-pv');return}
    if(e.target.closest('.fef-clpv__close')&&window.CLB_CLOSE){location.href=window.CLB_CLOSE;return}
    const th=e.target.closest('.fef-tthumb');
    if(th){root.querySelectorAll('.fef-tthumb').forEach(x=>x.setAttribute('aria-pressed',String(x===th)));
      const f=root.querySelector('.fef-clpv__frame');if(f)f.src=th.dataset.src;return}
  });
  root.addEventListener('input',e=>{if(e.target.matches('.fef-aibar__input')){e.target.closest('form').querySelector('.fef-aibar__send').disabled=!e.target.value.trim()}});
  root.addEventListener('change',e=>{if(e.target.matches('.fef-toggle input')){const w=e.target.closest('.fef-sig');w.classList.toggle('is-off',!e.target.checked)}});
  // the Tokyo sample says "professional" where a job title belongs; show the form's job title instead
  var fit;const fr=root.querySelector('.fef-clpv__frame');
  fit=()=>{const sh=fr.parentElement;fr.style.transform='scale('+(sh.clientWidth/794)+')';sh.style.height=(1123*sh.clientWidth/794)+'px'};
  if(fr){fit();addEventListener('resize',fit);fr.addEventListener('load',()=>{try{if(fr.dataset.css){const st=fr.contentDocument.createElement('style');st.textContent=fr.dataset.css;fr.contentDocument.head.appendChild(st)}}catch(e){}if(!fr.hasAttribute('data-patch'))return;try{const d=fr.contentDocument,w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT);let n;
    while(n=w.nextNode()){if(n.nodeValue.trim()==='professional')n.nodeValue='Operations Manager';n.nodeValue=n.nodeValue.replace('the professional position','the Operations Manager position')}}catch(e){}})}
})();
</script>"""

def screen(tab="letter", mobile=False, responsive=False):
    panels = [("letter", letter_panel()), ("details", details_panel()), ("design", design_panel())]
    ps = "".join(f'<div role="tabpanel" id="panel-{k}" aria-labelledby="tab-{k}"{"" if k == tab else " hidden"}>{p}</div>' for k, p in panels)
    bar = (f'<div class="fef-clmbar"><button type="button" class="fef-btn fef-btn--outline fef-clmbar__pv">{ic("expand", 16)}Preview</button>'
           f'<button type="button" class="fef-btn fef-btn--primary">Next: Download {ic("arrow-right", (20, 14))}</button></div>')
    if mobile:
        return f'<div class="fef fef-clb fef-clb--mobile"><div class="fef-clform">{header(True)}{tabs(tab)}{ps}</div>{bar}{preview()}</div>'
    if responsive:
        return f'<div class="fef fef-clb fef-clb--responsive"><div class="fef-clform">{header()}{tabs(tab)}{ps}{FOOT}</div>{preview()}{bar}</div>'
    return f'<div class="fef fef-clb"><div class="fef-clform">{header()}{tabs(tab)}{ps}{FOOT}</div>{preview()}</div>'

def card(name, group, sub, body, w=None, h=200, bg="var(--bg-secondary)", script=""):
    wa = f" width={w}" if w else ""
    return (f'<!-- @dsCard group="{group}" height={h}{wa} subtitle="{sub}" -->\n<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>{name}</title></head>\n'
            f'<body style="margin:0;background:{bg}">\n{body}\n{script}\n</body></html>\n')

def write(name, text, readme):
    d = os.path.join(DS, "components", name); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "preview.html"), "w").write(text); open(os.path.join(d, "README.md"), "w").write(readme.strip() + "\n")

G = "Cover letter builder"
SRC = "Redesign of the live cover letter builder (resumedone.co/cover-letter/<id>/finish), 19 Dec 2026. Icons are the product's own SVGs in `icons/resumedone-builder/`; styles in the *Cover letter builder* block of `bundle.css`. Built by `tools/build_cover_letter_builder.py`: edit the script, not the HTML."

write("ScreenCoverLetter", card("ScreenCoverLetter", G, "Redesign - Letter tab, 1440px", screen("letter"), 1440, 900, script=SCRIPT), f"""
# ScreenCoverLetter

The cover letter builder after "Generate", redesigned. Letter tab, 1440 x 900. {SRC}

- **Why it changed.** The live page is one 4,200px scroll: design settings first, then 14 personal and employer fields copied from the resume, then the letter. People arrive from Generate to read and fix the letter, so the letter now comes first and the rest moves into tabs.
- **Layout.** Form column 720px on `bg-secondary`, preview 720px on `bg-quaternary` with the live A4 sheet (the `LetterTokyo` card) scaled to the pane, close X top right and the expand button bottom right, both the product's icons.
- **Header.** Title with rename pencil, a small Saved pill, and the three AI tools from the live "AI superpowers" card as compact buttons (Write with AI, Application Kit, Translate) instead of a 171px card.
- **Tabs.** **BuilderTabs**: Letter, Details, Design. The tab bar sticks to the top of the form column.
- **Letter tab.** Greeting (**PhrasePicker**, the hiring manager's name first), Letter body (toolbar plus **CoverLetterAiBar** with labelled quick actions), Closing (**PhrasePicker** with Show more), Signature (**SignatureField**).
- **Footer.** "Next: Download" primary with the product's arrow, right aligned, as on every builder step.
- Wired in the card: tabs, chips fill the field, Type and Draw, AI quick actions fill the prompt and enable Send, template thumbnails swap the preview.
""")
write("ScreenCoverLetterDetails", card("ScreenCoverLetterDetails", G, "Redesign - Details tab, 1440px", screen("details"), 1440, 900, script=SCRIPT), f"""
# ScreenCoverLetterDetails

Details tab of the redesigned cover letter builder, 1440 x 900. {SRC}

- An info banner says the fields come from the resume and that edits only change this letter.
- **Your details** (9 fields) and **Employer** (7 fields) in the standard two-column field grid, valid fields show the green check block.
- **Links**: the dashed Add link row with the product's plus-circle icon.
- **Profile summary** moved here from between the details and the letter: in the live builder it sits above the letter and usually repeats it. It only prints in templates that have the section.
""")
write("ScreenCoverLetterDesign", card("ScreenCoverLetterDesign", G, "Redesign - Design tab, 1440px", screen("design"), 1440, 900, script=SCRIPT), f"""
# ScreenCoverLetterDesign

Design tab of the redesigned cover letter builder, 1440 x 900. {SRC}

- **Template**: the 7 cover letter templates as thumbnails (asset group *Cover letter previews*) instead of a select; picking one swaps the preview.
- **Accent colour**: the selected template's palette (Tokyo shown), `fef-swatch`.
- **Fonts**: title and body selects.
- **Text size**: the live builder's 14 plus and minus buttons become 7 rows in a disclosure, each with a value (`fef-size`).
- **Date and language**: date with valid state, date format, letter language.
""")
write("ScreenCoverLetterMobile", card("ScreenCoverLetterMobile", G, "Redesign - Letter tab, 390px", screen("letter", mobile=True), 390, 844, script=SCRIPT), f"""
# ScreenCoverLetterMobile

Redesigned cover letter builder at 390 x 844, Letter tab. {SRC}

- One column, tabs under the header, fields full width.
- Sticky bottom bar: Preview (outline, the product's expand icon) and Next: Download.
- AI quick actions wrap to two rows; the prompt and Send stay on one row.
""")

def comp(name, sub, body, h, readme, w=None):
    write(name, card(name, G, sub, f'<div class="fef fef-clb fef-clb--card" style="padding:24px">{body}</div>', w, h, script=SCRIPT), readme)

comp("CoverLetterAiBar", "idle, typing, working, done", "".join(f'<div style="max-width:640px;margin-bottom:24px">{aibar(s)}</div>' for s in ["idle", "typing", "working", "done"]), 760, f"""
# CoverLetterAiBar

AI edit bar at the bottom of the letter editor. {SRC}

- Replaces the live bar of four grey icon-only buttons and a "Describe your change..." field. The four actions keep the product's icons and get labels: Improve, More professional, Add keywords, Fix grammar.
- An action fills the prompt; the person can edit it before sending. Send stays disabled until there is text.
- States: **idle**, **typing** (Send enabled), **working** (input disabled, spinner and what is being rewritten in a `role=status` line), **done** (green check, what changed, Undo).
- Spinner respects reduced motion.
""")
comp("PhrasePicker", "salutation and closing suggestions", section("Greeting", field("Salutation", GREET[0] + ",", fid="pp-s", valid=True) + phrases("Salutation", GREET, 0, extra=f'<button type="button" class="fef-chip" aria-pressed="false" data-phrase="">{ic("no-greeting", 15)}No greeting</button>')) +
     section("Closing", field("Complimentary closing", "Kind Regards,", fid="pp-c", valid=True) + phrases("Closing", CLOSE, 0, more=5)), 420, f"""
# PhrasePicker

Field plus suggestion chips for the salutation and the closing. {SRC}

- `fef-phrases` holds `fef-chip` buttons with `aria-pressed`; the pressed chip uses `chip-active` with a brand border.
- Picking a chip writes it into the field above (with the comma). Typing in the field unpresses all chips.
- Salutation: the hiring manager's name comes first when it is known, then the live five, then No greeting with the product's icon.
- Closing: five chips and "Show more (5)".
""")
comp("SignatureField", "Type and Draw", '<div style="max-width:640px">' + signature("type") + '<div style="height:32px"></div>' + signature("draw") + "</div>", 560, f"""
# SignatureField

Signature block of the cover letter builder. {SRC}

- Show signature switch (`fef-toggle`), then a segmented Type / Draw control (`fef-seg`, radiogroup) with the product's keyboard and signature icons.
- **Type**: signature text (valid state) and a font select that previews the name in Alex Brush, the signature font of every letter template.
- **Draw**: a white pad with a baseline and Clear.
- Size slider (`fef-slider`) with minus and plus, value shown as a percentage.
""")
comp("BuilderTabs", "Letter, Details, Design", tabs("letter"), 110, f"""
# BuilderTabs

Tab bar of the cover letter builder. {SRC}

- Three tabs: Letter, Details, Design. `role=tablist`, each tab `aria-selected` and `aria-controls` its panel.
- Selected tab: brand blue text and a 2px brand underline; others `text-secondary`. Weight never changes between states.
- Sticks to the top of the form column while the panel scrolls.
""")
names = sorted(f[:-4] for f in os.listdir(ICD) if f.endswith(".svg"))
grid = "".join(f'<figure class="fef-icell">{ic(n)}<figcaption>{n}</figcaption></figure>' for n in names)
write("IconsCoverLetterBuilder", card("IconsCoverLetterBuilder", G, f"{len(names)} icons scraped from the live builder", f'<div class="fef" style="padding:24px"><div class="fef-icells">{grid}</div></div>', None, 560), f"""
# IconsCoverLetterBuilder

The {len(names)} icons of the live cover letter builder, taken from resumedone.co on 19 Dec 2026 (rendered DOM and the page's public JS chunks). Files: `icons/resumedone-builder/<name>.svg`.

- Single-colour icons were normalised to `currentColor` (the product colours them with CSS); `ai-sparkle`, `ai-sparkle-sm`, `photo-placeholder` and `photo-add` keep their captured colours.
- Undo is `redo` mirrored (`transform: scaleX(-1)`), as in the product.
- Use these on builder screens so the redesign matches the shipped app. For anything not in this set, use Phosphor (see **IconPack**).
""")

# ---------- Landing build: retired 19 Dec 2026 ----------
# The AI Cover Letter landing now ends in the live builder copied 1:1 (Umar: no redesign), built by
# tools/build_live_cover_letter_builder.py. This block stays off so it never overwrites that page.
import shutil, sys
LANDING = os.path.join(os.path.dirname(ROOT), "ai-cover-letter-landing", "project")
if False:
    ME = dict(first="Lena", last="Hoffmann", title="Product Marketing Manager", email="lena.hoffmann@gmail.com", phone="+1 (312) 555-0148",
              address="", city="Chicago", zip="IL 60607", country="United States")
    TO = dict(company="Harbor Labs", name="Maria Santos", pos="Head of Marketing", email="", address="", city="", zip="", country="")
    BODY = ["I am applying for the Senior Product Marketing Manager role at Harbor Labs. You are looking for someone who can turn customer research into clear messaging, which is the core of my work.",
            "At Brightline, I grew trial sign-ups by 28% after rewriting our onboarding story from 40 customer interviews, and I led launches for four product lines. I am used to working closely with sales and product, and I would bring that rhythm to your team.",
            "Research is where I start. Before each launch I talk to customers, read support tickets and sit in on sales calls, then turn what I hear into one positioning page that the whole team can use. At Brightline that page became the brief for the website, the sales deck and the in-app copy, so prospects heard the same story at every step. After launch I kept listening, compared sign-ups with what customers told me, and updated the page when the two did not agree.",
            "What draws me to Harbor Labs is the analytics product itself. I have spent 8 years in B2B software explaining complex tools to busy people, and I enjoy finding the one sentence that makes a feature click. In the first months I would interview your newest customers, map the messages that win and lose deals, and share a launch plan with sales and product before the next release. I would also agree early on how we measure a good launch.",
            "I would be glad to talk about how I could help with your next launch, and I can share examples of past positioning and launch work. Thank you for your time."]
    GREET = ["Dear Maria Santos"] + GREET[1:]
    TITLE = "Senior Product Marketing Manager - Harbor Labs"
    SUMMARY = "Product Marketing Manager with 8 years in B2B software. Turns product features into clear launch stories, sales messaging and campaigns that grow pipeline and adoption."
    PV_SRC = "../../LetterSheet.dc.html?tpl=tokyo&who=lena&w=794"
    THUMB = "../letters/{k}.jpg"
    SWAP = "../../LetterSheet.dc.html?tpl={key}&who=lena&w=794"
    PATCH = False
    DATE = "16 Dec, 2026"
    CSS_IN = ".lshl{background:none!important;box-shadow:none!important}"
    out = os.path.join(LANDING, "ds", "gp"); os.makedirs(os.path.join(out, "fonts", "templates"), exist_ok=True)
    shutil.copy(os.path.join(DS, "tokens.css"), out); shutil.copy(os.path.join(DS, "components", "bundle.css"), out)
    for f in ["Gilroy-Regular.otf", "Gilroy-Medium.otf", "Gilroy-SemiBold.otf", "Gilroy-Bold.otf"]: shutil.copy(os.path.join(DS, "fonts", f), os.path.join(out, "fonts"))
    shutil.copy(os.path.join(DS, "fonts", "templates", "Alex-Brush-a0eda7.woff2"), os.path.join(out, "fonts", "templates"))
    # bundle.css sits next to fonts/ here, not one level down
    b = open(os.path.join(out, "bundle.css")).read().replace("url(../fonts/templates/", "url(fonts/templates/"); open(os.path.join(out, "bundle.css"), "w").write(b)
    page = ('<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
            '<title>Cover letter builder</title><link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="bundle.css">'
            '<style>html,body{margin:0;height:100%;background:var(--bg-secondary)}</style></head><body>\n'
            '<!-- Built by great-ponton-design-system/tools/build_cover_letter_builder.py from the DS "Cover letter builder" group. Do not edit by hand. -->\n'
            + screen("letter", responsive=True) +
            '\n<script>(function(){const q=new URLSearchParams(location.search),b=q.get("brand")||"rd",fw=q.get("fw")||"1440";'
            'const L={rd:"LandingC",dr:"LandingDR",ce:"LandingCE",ec:"LandingEC",cl:"LandingCL"};window.CLB_CLOSE="../../"+(L[b]||"LandingC")+".dc.html?fw="+fw;'
            'try{sessionStorage.setItem("rdUpState","idle")}catch(e){}})();</script>\n' + SCRIPT + "\n</body></html>\n")
    open(os.path.join(out, "builder.html"), "w").write(page)
    print("landing builder:", os.path.join(out, "builder.html"))
print("ok")
