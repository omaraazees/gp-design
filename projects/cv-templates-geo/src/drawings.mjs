// Drawings of the Elegant CV guide: three portraits for the UAE, and small pages for the layout advice of the other countries.
// They are drawn here, so no real person and no uniform is shown. Two inks, the wordmark navy and the accent. Colors come from elegant-cv.css (.el-portrait, .el-draw).

// Head and shoulders in a 240 x 200 frame. `hair`, `wear` and `smile` are what the three cards talk about.
const PORTRAITS = {
  // Short dark hair, dark jacket over a plain shirt, slight smile
  hotel: {
    back: "",
    wear: `<path class="p-white" d="M98 146h44l6 54H92z"/><path class="p-coat" d="M100 146c-28 6-52 14-58 54h64l-13-46zM140 146c28 6 52 14 58 54h-64l13-46z"/><path class="p-seam" d="M93 154l13 46M147 154l-13 46"/>`,
    hair: `<path class="p-hair" d="M86 88c-6-38 10-56 36-56 27 0 40 20 33 56-3-14-8-22-14-27-14 7-32 7-46 2-5 6-8 14-9 25z"/>`,
    smile: `<path d="M110 116q10 7 20 0"/>`,
  },
  // Hair on the shoulders, a simple collarless top, calm mouth
  retail: {
    back: `<path class="p-hair" d="M120 30c-32 0-44 24-42 58 2 26-2 44-8 62 14 10 86 10 100 0-6-18-10-36-8-62 2-34-10-58-42-58z"/>`,
    wear: `<path class="p-coat" d="M97 147c-26 6-49 15-55 53h156c-6-38-29-47-55-53-6 16-40 16-46 0z"/>`,
    hair: `<path class="p-hair" d="M85 92c-4-36 10-54 35-54s39 18 35 54c-4-18-12-30-28-36-10 16-28 22-42 36z"/>`,
    smile: `<path d="M112 117q8 3 16 0"/>`,
  },
  // Hair tied back, business jacket with a round neck, open smile
  airline: {
    back: `<circle class="p-hair" cx="120" cy="30" r="15"/>`,
    wear: `<path class="p-white" d="M100 146h40l-20 40z"/><path class="p-coat" d="M99 146c-28 6-51 15-57 54h156c-6-39-29-48-57-54l-21 42z"/><path class="p-seam" d="M120 188v12"/>`,
    hair: `<path class="p-hair" d="M86 86c-3-34 11-50 34-50s37 16 34 50c-5-16-15-28-34-29-19 1-29 13-34 29z"/>`,
    smile: `<path class="p-white" stroke="none" d="M107 112h26c-2 10-7 14-13 14s-11-4-13-14z"/>`,
  },
};
export const portrait = (name) => {
  const p = PORTRAITS[name];
  if (!p) throw new Error(`No portrait "${name}"`);
  return `<svg class="el-portrait el-portrait-${name}" viewBox="0 0 240 200" aria-hidden="true"><g class="el-sitter">${p.back}<path class="p-shade" d="M104 122h32v26c-4 14-28 14-32 0z"/>${p.wear}<path class="p-skin" d="M88 82c0-28 12-42 32-42s32 14 32 42c0 30-14 52-32 52S88 112 88 82z"/><g class="p-ink"><circle cx="107" cy="88" r="2.6"/><circle cx="133" cy="88" r="2.6"/></g><g class="p-face"><path d="M101 78q6-3 12 0M127 78q6-3 12 0" stroke-opacity=".7"/><path d="M120 92v10h-4" stroke-opacity=".35"/>${p.smile}</g>${p.hair}</g></svg>`;
};

// Small pages. l() are text lines, h() a heading. A class on a part says what the advice is about: .on takes the accent, .cut is the line that goes.
const l = (x, y, ...widths) => widths.map((w, i) => `<path class="ln" d="M${x} ${y + i * 8}h${w}"/>`).join("");
const h = (x, y, w, cls = "") => `<path class="hd ${cls}" d="M${x} ${y}h${w}"/>`;
const page = (x, y, w, height, inner) => `<rect class="pg" x="${x}" y="${y}" width="${w}" height="${height}" rx="2"/>${inner}`;
const DRAW = {
  type: `<text class="aa aa-b" x="52" y="106">Aa</text><text class="aa" x="136" y="106">Aa</text>${h(54, 128, 58)}${l(138, 128, 58)}`,
  space: page(70, 14, 100, 142, `${h(82, 34, 40)}${l(82, 46, 76, 70)}${h(82, 76, 34)}${l(82, 88, 76, 62)}<path class="cut" d="M82 104h70"/>${h(82, 126, 38)}${l(82, 138, 76)}`),
  colour: page(70, 14, 100, 142, `${h(82, 32, 50, "on")}${l(82, 44, 76, 66)}${h(82, 72, 36, "on")}${l(82, 84, 76, 70, 52)}${h(82, 120, 40, "on")}${l(82, 132, 76, 60)}`),
  second: `${page(36, 14, 78, 112, `${h(46, 32, 40)}${l(46, 44, 58, 52, 56)}${h(46, 78, 26)}${l(46, 90, 58, 50, 56)}`)}${page(126, 44, 78, 112, `${h(136, 62, 40, "on")}${l(136, 74, 58, 48)}<rect class="gap" x="136" y="98" width="58" height="48" rx="2"/>`)}`,
  size: `<text class="aa" x="120" y="100" text-anchor="middle">Aa</text><path class="rule" d="M66 54h108M66 101h108"/><path class="dim" d="M54 54v47M50 54h8M50 101h8"/>${l(66, 124, 108, 84)}`,
  margins: page(62, 12, 116, 148, `<rect class="gap" x="78" y="28" width="84" height="116" rx="1"/>${h(84, 40, 44)}${l(84, 52, 72, 64)}${h(84, 80, 30)}${l(84, 92, 72, 60, 68)}<path class="dim" d="M62 86h16M162 86h16"/>`),
  jobs: page(62, 12, 116, 148, `${h(76, 34, 52, "on")}${l(76, 46, 88, 76, 84, 66)}${h(76, 94, 44)}${l(76, 106, 70)}${h(76, 128, 48)}${l(76, 140, 62)}`),
  name: page(70, 14, 100, 142, `${h(82, 34, 62, "on")}${l(82, 46, 50)}${h(82, 70, 34)}${l(82, 82, 76, 66)}${h(82, 112, 38)}${l(82, 124, 76, 58)}`),
  first: `${page(126, 38, 78, 112, `${h(136, 56, 30)}${l(136, 68, 58, 50, 56)}${h(136, 102, 26)}${l(136, 114, 58, 46)}`)}${page(36, 14, 86, 124, `${h(48, 34, 34, "on")}${l(48, 46, 62, 54)}${h(48, 72, 26, "on")}${l(48, 84, 62)}${h(48, 104, 38, "on")}${l(48, 116, 62, 50)}`)}`,
  headings: `${page(36, 26, 78, 112, `${h(46, 46, 34, "on")}${l(46, 58, 58, 50)}${h(46, 86, 34, "on")}${l(46, 98, 58, 52, 40)}`)}${page(126, 26, 78, 112, `${h(136, 46, 34, "on")}${l(136, 58, 58, 46)}${h(136, 86, 34, "on")}${l(136, 98, 58, 54, 36)}`)}`,
  numbers: `${page(36, 22, 78, 118, `${h(46, 42, 34)}${l(46, 54, 58, 50, 56, 44)}<text class="no" x="75" y="130" text-anchor="middle">1</text>`)}${page(126, 22, 78, 118, `${h(136, 42, 30)}${l(136, 54, 58, 46, 54)}<text class="no" x="165" y="130" text-anchor="middle">2</text>`)}`,
  tickets: page(46, 26, 148, 116, `${h(62, 48, 46, "on")}${[70, 92, 114].map((y) => `<path class="ln" d="M62 ${y}h44M116 ${y}h22"/><path class="hd" d="M150 ${y}h28"/>`).join("")}`),
};
export const drawing = (name) => {
  if (!DRAW[name]) throw new Error(`No drawing "${name}"`);
  return `<svg class="el-draw" viewBox="0 0 240 170" aria-hidden="true">${DRAW[name]}</svg>`;
};
