import { mkdirSync, writeFileSync } from 'node:fs';

const colors = {
  forest: '#264653',
  sage: '#52796F',
  mustard: '#E9C46A',
  cream: '#F4F1EA',
  terra: '#D9825B',
  rose: '#DFA6B8',
};
const book = (x, y, w, h, fill, rotation = 0) =>
  `<g transform="rotate(${rotation} ${x + w / 2} ${y + h})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/><path d="M${x + 9} ${y}v${h}" stroke="#000" opacity=".12" stroke-width="7"/><rect x="${x + 20}" y="${y + 17}" width="${w - 33}" height="${h - 34}" rx="2" fill="none" stroke="${colors.cream}" opacity=".6"/><path d="M${x + 32} ${y + h * 0.45}h${w - 55}m-${w - 55} 10h${w - 55}" stroke="${colors.cream}" opacity=".65" stroke-width="2"/></g>`;
const star = (x, y, size = 10) =>
  `<path d="M${x - size} ${y}h${size * 2}M${x} ${y - size}v${size * 2}" stroke="${colors.mustard}" stroke-width="2"/>`;
const plant = (x, y) =>
  `<g transform="translate(${x} ${y})"><path d="M40 70V-30" stroke="${colors.sage}" stroke-width="4"/><path d="M40 6C0 2 6-45 40-15M40 34C85 20 80-20 40 7M40 56C0 48 0 10 40 28" fill="${colors.sage}"/><path d="M10 60h60l-8 65H20Z" fill="${colors.terra}"/><path d="M20 75h40" stroke="${colors.cream}" opacity=".5"/></g>`;
const art = {
  'orbita-literaria': {
    bg: '#E6EDE6',
    scene: `<circle cx="365" cy="185" r="145" fill="${colors.forest}"/><circle cx="382" cy="151" r="61" fill="${colors.rose}"/><ellipse cx="382" cy="151" rx="100" ry="17" fill="none" stroke="${colors.mustard}" stroke-width="7" transform="rotate(-25 382 151)"/>${star(270, 115)}${star(462, 242, 14)}${star(185, 84, 12)}${star(556, 110, 7)}<circle cx="286" cy="230" r="4" fill="${colors.cream}"/>${book(166, 198, 99, 153, colors.terra, -12)}${book(277, 261, 197, 39, colors.mustard)}<path d="M102 353h510" stroke="${colors.forest}" opacity=".3"/>`,
  },
  'salon-austen': {
    bg: '#F6E8E9',
    scene: `<path d="M248 55h210v282H248Z" fill="${colors.rose}" opacity=".5"/><path d="M260 337V158a94 94 0 0 1 188 0v179" fill="none" stroke="${colors.forest}" opacity=".25" stroke-width="2"/>${book(161, 224, 241, 47, colors.sage, -5)}${book(184, 278, 243, 40, colors.terra)}<ellipse cx="362" cy="216" rx="81" ry="12" fill="${colors.mustard}"/><path d="M309 150h103v31a51 37 0 0 1-103 0Z" fill="${colors.cream}" stroke="${colors.forest}" stroke-width="2"/><path d="M412 155c48-10 47 52-3 37" fill="none" stroke="${colors.forest}" stroke-width="3"/><path d="M351 129c-15-12 15-18 0-31m23 31c-15-12 15-18 0-31" fill="none" stroke="${colors.sage}" stroke-width="2"/><path d="M460 222h110v69H460Z" fill="${colors.cream}"/><path d="m460 222 55 40 55-40m-110 69 40-34m70 34-40-34" fill="none" stroke="${colors.terra}"/>${plant(515, 124)}`,
  },
  'english-reading-room': {
    bg: '#EFE9D9',
    scene: `<path d="M180 308V157a104 104 0 0 1 208 0v151Z" fill="${colors.sage}"/><path d="M195 294V157a89 89 0 0 1 178 0v137Z" fill="${colors.cream}"/><path d="M284 72v224M195 176h178" stroke="${colors.sage}" stroke-width="7"/><path d="m197 270 54-60 33 37 48-38 40 61" fill="${colors.rose}" opacity=".6"/><path d="M156 308h255" stroke="${colors.forest}" stroke-width="7"/>${book(399, 183, 65, 153, colors.forest, -8)}${book(468, 172, 61, 164, colors.terra, 4)}${book(528, 225, 52, 110, colors.rose, 8)}<path d="M126 339h495" stroke="${colors.forest}" opacity=".35"/>${plant(82, 215)}${star(493, 87)}`,
  },
  'mentes-curiosas': {
    bg: '#F1E4DA',
    scene: `<circle cx="364" cy="198" r="144" fill="${colors.mustard}" opacity=".5"/><path d="m278 119 82 71 88-72m-88 72-11 93m11-93 111 38" fill="none" stroke="${colors.forest}" stroke-width="8"/><circle cx="278" cy="119" r="30" fill="${colors.sage}"/><circle cx="448" cy="118" r="28" fill="${colors.terra}"/><circle cx="360" cy="190" r="39" fill="${colors.forest}"/><circle cx="349" cy="283" r="27" fill="${colors.rose}"/><circle cx="471" cy="228" r="22" fill="${colors.sage}"/>${book(147, 264, 142, 43, colors.sage, -8)}${book(164, 311, 155, 30, colors.terra)}<circle cx="536" cy="290" r="34" fill="${colors.cream}" stroke="${colors.forest}" stroke-width="7"/><path d="m559 313 38 37" stroke="${colors.forest}" stroke-width="13" stroke-linecap="round"/>${star(172, 128, 15)}${star(546, 85)}`,
  },
  nosotros: {
    bg: '#E6EDE6',
    scene: `<path d="M123 337V154a145 145 0 0 1 290 0v183Z" fill="${colors.cream}"/><path d="M145 335V158a123 123 0 0 1 246 0v177" fill="none" stroke="${colors.sage}" opacity=".4" stroke-width="2"/><path d="M190 170h168M190 254h168" stroke="${colors.sage}" stroke-width="7"/>${book(201, 94, 36, 74, colors.forest)}${book(241, 109, 31, 59, colors.rose)}${book(276, 87, 33, 81, colors.mustard, -7)}${book(210, 191, 37, 60, colors.terra, -8)}${book(250, 177, 39, 74, colors.sage)}${book(292, 193, 38, 58, colors.forest, 8)}<path d="M423 260c0-53 119-53 119 0v63H423Z" fill="${colors.rose}"/><rect x="410" y="255" width="148" height="40" rx="17" fill="${colors.rose}"/><path d="M428 318v29m111-29v29" stroke="${colors.forest}" stroke-width="6"/>${book(450, 261, 54, 20, colors.forest, -7)}${plant(540, 191)}<path d="M90 350h553" stroke="${colors.forest}" opacity=".35"/>${star(476, 94, 14)}`,
  },
};
mkdirSync(new URL('../public/community/', import.meta.url), { recursive: true });
for (const [name, { bg, scene }] of Object.entries(art)) {
  writeFileSync(
    new URL(`../public/community/${name}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 400"><defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".035"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter></defs><rect width="720" height="400" fill="${bg}"/><g>${scene}</g><rect width="720" height="400" fill="transparent" filter="url(#grain)"/></svg>`,
  );
}
