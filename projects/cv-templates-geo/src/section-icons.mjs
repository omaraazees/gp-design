// Icons of the "section by section" cards. Phosphor duotone shapes, drawn as strokes and split into parts so motion.css can move each part.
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
  seal: `<g class="turn"><path class="tint" d="SEAL"/><path d="SEAL"/></g><path class="d" pathLength="1" d="M88 136l24 24 56-56"/>`
    .replaceAll("SEAL", "M54.46 201.54c-9.2-9.2-3.1-28.53-7.78-39.85C41.82 150 24 140.5 24 128s17.82-22 22.68-33.69C51.36 83 45.26 63.66 54.46 54.46S83 51.36 94.31 46.68C106.05 41.82 115.5 24 128 24s22 17.82 33.69 22.68c11.32 4.68 30.65-1.42 39.85 7.78s3.1 28.53 7.78 39.85C214.18 106.05 232 115.5 232 128s-17.82 22-22.68 33.69c-4.68 11.32 1.42 30.65-7.78 39.85s-28.53 3.1-39.85 7.78C150 214.18 140.5 232 128 232s-22-17.82-33.69-22.68C83 204.64 63.66 210.74 54.46 201.54Z"),
};
export const sectionIcon = (name) => {
  if (!PARTS[name]) throw new Error(`No section icon "${name}"`);
  return `<svg class="rd-si rd-si-${name}" width="48" height="48" viewBox="0 0 256 256" aria-hidden="true">${PARTS[name].replace(/\n\s+/g, "")}</svg>`;
};
