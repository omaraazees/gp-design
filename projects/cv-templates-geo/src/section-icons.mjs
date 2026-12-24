// Icons of the "section by section" cards and of the advice on filter pages. Phosphor duotone shapes, drawn as strokes and split into parts so motion.css can move each part.
// class="d" is a line that draws itself, .tint is the soft fill. The markup is the finished state.
const PARTS = {
  id: `<rect class="tint" x="32" y="48" width="192" height="160" rx="8"/><rect x="32" y="48" width="192" height="160" rx="8"/>
    <g class="who"><circle cx="96" cy="120" r="24"/><path d="M64 168c3.55-13.8 17.09-24 32-24s28.46 10.19 32 24"/></g>
    <path class="d" pathLength="1" d="M152 112h40"/><path class="d d2" pathLength="1" d="M152 144h40"/>`,
  write: `<path class="d" pathLength="1" d="M96 216h120"/>
    <g class="pen"><path class="tint" d="M221.66 90.34 192 120l-56-56 29.66-29.66a8 8 0 0 1 11.31 0L221.66 79a8 8 0 0 1 0 11.34Z"/><path d="M92.69 216H48a8 8 0 0 1-8-8v-44.69a8 8 0 0 1 2.34-5.65L165.66 34.34a8 8 0 0 1 11.31 0L221.66 79a8 8 0 0 1 0 11.31L98.34 213.66a8 8 0 0 1-5.65 2.34ZM136 64l56 56"/></g>`,
  work: `<path class="handle" d="M168 64V48a16 16 0 0 0-16-16h-48a16 16 0 0 0-16 16v16"/>
    <g class="case"><path class="tint" d="M32 72a8 8 0 0 1 8-8h176a8 8 0 0 1 8 8v46.31A191.09 191.09 0 0 1 128 144a191.14 191.14 0 0 1-96-25.68Z"/><rect x="32" y="64" width="192" height="144" rx="8"/><path d="M224 118.31A191.09 191.09 0 0 1 128 144a191.14 191.14 0 0 1-96-25.68M112 112h32"/></g>`,
  study: `<path class="tint" d="M216 113.07v53.22a8 8 0 0 1-2 5.31c-11.3 12.59-38.9 36.4-86 36.4s-74.68-23.81-86-36.4a8 8 0 0 1-2-5.31v-53.22L128 160Z"/><path d="M216 113.07v53.22a8 8 0 0 1-2 5.31c-11.3 12.59-38.9 36.4-86 36.4s-74.68-23.81-86-36.4a8 8 0 0 1-2-5.31v-53.22"/>
    <g class="cap"><path d="M8 96l120-64 120 64-120 64ZM128 96l56 29.87"/><path class="tassel" d="M184 125.87V240"/></g>`,
  skills: `<rect class="tint" x="128" y="64" width="88" height="128"/><path d="M128 64h88M128 128h88M128 192h88"/>
    <path class="d" pathLength="1" d="M40 64l16 16 32-32"/><path class="d d2" pathLength="1" d="M40 128l16 16 32-32"/><path class="d d3" pathLength="1" d="M40 192l16 16 32-32"/>`,
  chat: `<g class="say say2"><path class="tint" d="M231.66 213.73a8 8 0 0 1-9.93 9.93L194 215.5A72.05 72.05 0 0 1 92.06 175.89c1.31.07 2.62.11 3.94.11a72 72 0 0 0 67.93-95.88A72 72 0 0 1 223.5 186Z"/><path d="M163.93 80.12A72 72 0 0 1 223.45 185.46l8.22 28.27a8 8 0 0 1-9.93 9.93l-28.28-8.22A72.05 72.05 0 0 1 92.06 175.89"/></g>
    <g class="say"><path d="M32.55 137.46l-8.22 28.27a8 8 0 0 0 9.93 9.93l28.28-8.22a72 72 0 1 0-29.99-29.98Z"/></g>`,
  stamp: `<path class="d" pathLength="1" d="M40 224h176"/>
    <g class="press"><path class="tint" d="M159.46 53l-17.78 83h-27.36L96.54 53A24 24 0 0 1 120 24h16a24 24 0 0 1 23.46 29Z"/><path d="M114.32 136 96.54 53A24 24 0 0 1 120 24h16a24 24 0 0 1 23.46 29l-17.78 83"/><rect x="40" y="136" width="176" height="56" rx="8"/></g>`,
  drop: `<g class="fall"><path class="tint level" d="M208 144a80 80 0 0 1-160 0c0-72 80-128 80-128s80 56 80 128Z"/><path d="M208 144a80 80 0 0 1-160 0c0-72 80-128 80-128s80 56 80 128Z"/><path class="d" pathLength="1" d="M172 148a46 46 0 0 1-38 38"/></g>`,
  print: `<path class="tint" d="M192 152H64v24H28V96c0-8.84 7.76-16 17.33-16h165.34C220.24 80 228 87.16 228 96v80h-36Z"/><path d="M64 80V40h128v40M64 176H28V96c0-8.84 7.76-16 17.33-16h165.34C220.24 80 228 87.16 228 96v80h-36M56 152h144M184 116h4"/>
    <svg x="40" y="152" width="176" height="88" viewBox="40 152 176 88"><g class="sheet"><path d="M64 120v104h128V120M96 188h64"/></g></svg>`,
  photo: `<rect class="tint" x="40" y="40" width="176" height="176" rx="8"/><rect x="40" y="40" width="176" height="176" rx="8"/><g class="who"><circle cx="128" cy="112" r="32"/><path d="M72 184c10-24 31-40 56-40s46 16 56 40"/></g>`,
  nophoto: `<rect class="tint" x="40" y="40" width="176" height="176" rx="8"/><rect x="40" y="40" width="176" height="176" rx="8"/><g class="gone"><circle cx="128" cy="112" r="32"/><path d="M72 184c10-24 31-40 56-40s46 16 56 40"/></g><path class="d" pathLength="1" d="M30 30l196 196"/>`,
  read: `<path d="M40 64h176M40 128h56M40 192h64"/><g class="lens"><circle class="tint" cx="164" cy="152" r="36"/><circle cx="164" cy="152" r="36"/><path d="M190 178l30 30"/></g>`,
  file: `<path class="tint" d="M200 224H56a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8h96l56 56v128a8 8 0 0 1-8 8Z"/><path d="M200 224H56a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8h96l56 56v128a8 8 0 0 1-8 8ZM152 32v56h56"/><svg x="88" y="104" width="80" height="104" viewBox="88 104 80 104"><g class="up"><path d="M104 148l24-24 24 24M128 124v64"/></g></svg>`,
  pages: `<path class="under" d="M176 200v16a8 8 0 0 1-8 8H56a8 8 0 0 1-8-8V80a8 8 0 0 1 8-8h16"/><path class="tint" d="M80 40a8 8 0 0 1 8-8h80l40 40v120a8 8 0 0 1-8 8H88a8 8 0 0 1-8-8Z"/><path d="M80 40a8 8 0 0 1 8-8h80l40 40v120a8 8 0 0 1-8 8H88a8 8 0 0 1-8-8Z"/><path class="d" pathLength="1" d="M112 120h64"/><path class="d d2" pathLength="1" d="M112 156h64"/>`,
  trim: `<g class="blade"><circle class="tint" cx="60" cy="76" r="28"/><circle cx="60" cy="76" r="28"/><path d="M84 91l148 102"/></g><g class="blade blade2"><circle class="tint" cx="60" cy="180" r="28"/><circle cx="60" cy="180" r="28"/><path d="M84 165l148-102"/></g>`,
  erase: `<path class="left" d="M32 216h72"/><g class="rub"><g transform="rotate(-45 150 122)"><path class="tint" d="M70 78h64v88H70a8 8 0 0 1-8-8V86a8 8 0 0 1 8-8Z"/><rect x="62" y="78" width="176" height="88" rx="8"/><path d="M134 78v88"/></g></g>`,
  result: `<path class="tint" d="M40 160l56-48 48 40 72-72v128H40Z"/><path d="M224 208H40V48"/><path class="d" pathLength="1" d="M40 160l56-48 48 40 72-72"/><path class="d d3" pathLength="1" d="M176 72h48v48"/>`,
  send: `<g class="fly"><path class="tint" d="M210.3 35.9 23.9 88.4a8 8 0 0 0-1.2 15l85.6 40.5a7.8 7.8 0 0 1 3.8 3.8l40.5 85.6a8 8 0 0 0 15-1.2l52.5-186.4a7.9 7.9 0 0 0-9.8-9.8Z"/><path d="M210.3 35.9 23.9 88.4a8 8 0 0 0-1.2 15l85.6 40.5a7.8 7.8 0 0 1 3.8 3.8l40.5 85.6a8 8 0 0 0 15-1.2l52.5-186.4a7.9 7.9 0 0 0-9.8-9.8ZM110.9 145.1l45.2-45.2"/></g>`,
  link: `<g class="half"><path d="M104 176H64a48 48 0 0 1 0-96h40"/></g><g class="half half2"><path d="M152 176h40a48 48 0 0 0 0-96h-40"/></g><path class="d" pathLength="1" d="M88 128h80"/>`,
  image: `<rect class="tint" x="32" y="48" width="192" height="160" rx="8"/><rect x="32" y="48" width="192" height="160" rx="8"/><circle class="sun" cx="160" cy="100" r="16"/><path class="d" pathLength="1" d="M32 168l50-50a8 8 0 0 1 11 0l90 90"/><path class="d d2" pathLength="1" d="M152 176l20-20a8 8 0 0 1 11 0l41 41"/>`,
  tag: `<g class="hang"><path class="tint" d="M42.34 138.34A8 8 0 0 1 40 132.69V40h92.69a8 8 0 0 1 5.65 2.34l99.32 99.32a8 8 0 0 1 0 11.31L153 237.66a8 8 0 0 1-11.31 0Z"/><path d="M42.34 138.34A8 8 0 0 1 40 132.69V40h92.69a8 8 0 0 1 5.65 2.34l99.32 99.32a8 8 0 0 1 0 11.31L153 237.66a8 8 0 0 1-11.31 0ZM84 84h.1"/></g>`,
  seal: `<g class="turn"><path class="tint" d="SEAL"/><path d="SEAL"/></g><path class="d" pathLength="1" d="M88 136l24 24 56-56"/>`
    .replaceAll("SEAL", "M54.46 201.54c-9.2-9.2-3.1-28.53-7.78-39.85C41.82 150 24 140.5 24 128s17.82-22 22.68-33.69C51.36 83 45.26 63.66 54.46 54.46S83 51.36 94.31 46.68C106.05 41.82 115.5 24 128 24s22 17.82 33.69 22.68c11.32 4.68 30.65-1.42 39.85 7.78s3.1 28.53 7.78 39.85C214.18 106.05 232 115.5 232 128s-17.82 22-22.68 33.69c-4.68 11.32 1.42 30.65-7.78 39.85s-28.53 3.1-39.85 7.78C150 214.18 140.5 232 128 232s-22-17.82-33.69-22.68C83 204.64 63.66 210.74 54.46 201.54Z"),
};
export const sectionIcon = (name) => {
  if (!PARTS[name]) throw new Error(`No section icon "${name}"`);
  return `<svg class="rd-si rd-si-${name}" width="48" height="48" viewBox="0 0 256 256" aria-hidden="true">${PARTS[name].replace(/\n\s+/g, "")}</svg>`;
};
