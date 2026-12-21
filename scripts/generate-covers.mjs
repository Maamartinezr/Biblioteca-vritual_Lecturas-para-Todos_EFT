import { mkdirSync, writeFileSync } from 'node:fs';
import { books } from '../src/mocks/data/books.js';

mkdirSync(new URL('../public/covers/', import.meta.url), { recursive: true });
const palette = [
  ['#264653', '#e9c46a'],
  ['#dfa6b8', '#264653'],
  ['#e9c46a', '#264653'],
  ['#52796f', '#f4f1ea'],
  ['#d9825b', '#264653'],
];
const escape = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function cover(book, index) {
  const [bg, fg] = palette[index % palette.length];
  const lines = [];
  for (const word of book.titulo.split(' ')) {
    if (!lines.length || `${lines.at(-1)} ${word}`.length > 17) lines.push(word);
    else lines[lines.length - 1] += ` ${word}`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 360"><rect width="240" height="360" fill="${bg}"/><path d="M9 0v360" stroke="#000" opacity=".16" stroke-width="9"/><rect x="23" y="20" width="196" height="320" rx="2" fill="none" stroke="${fg}" opacity=".6"/><text x="120" y="48" fill="${fg}" font-family="Georgia,serif" text-anchor="middle" font-size="10" letter-spacing="2">LECTURAS PARA TODOS</text><circle cx="120" cy="101" r="23" fill="none" stroke="${fg}" opacity=".7"/><path d="M97 101h46m-23-23v46m-16-39 32 32m0-32-32 32" stroke="${fg}" opacity=".7"/>${lines.map((line, n) => `<text x="120" y="${165 + n * 29}" text-anchor="middle" fill="${fg}" font-family="Georgia,serif" font-size="22">${escape(line)}</text>`).join('')}<path d="M80 286h80" stroke="${fg}"/><text x="120" y="312" fill="${fg}" font-family="Georgia,serif" font-size="12" text-anchor="middle">${escape(book.autor)}</text></svg>`;
}
books.forEach((book, index) =>
  writeFileSync(new URL(`../public/covers/${book.id}.svg`, import.meta.url), cover(book, index)),
);
writeFileSync(
  new URL('../public/covers/fallback.svg', import.meta.url),
  cover({ titulo: 'Una historia por descubrir', autor: 'Lecturas para Todos' }, 0),
);
