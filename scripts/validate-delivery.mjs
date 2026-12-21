import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { books } from '../src/mocks/data/books.js';
import { users } from '../src/mocks/data/users.js';
import { loans } from '../src/mocks/data/loans.js';
import { availability, collectionStats, filterBooks } from '../src/utils/library.js';
import { bookclubs } from '../src/data/bookclubs.js';

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const checks = [];
const contrast = [];
function check(name, verify) {
  verify();
  checks.push({ name, status: 'aprobado' });
}
const unique = (items, field) => new Set(items.map((item) => item[field])).size === items.length;
const catalog = books.map((book) => availability(book, loans));
check('Datos: identificadores únicos y relaciones válidas', () => {
  for (const items of [books, users, loans]) assert(unique(items, 'id'));
  assert(unique(books, 'ISBN'));
  loans.forEach((loan) => {
    assert(books.some((book) => book.id === loan.libroId));
    assert(users.some((user) => user.id === loan.usuarioId));
    assert(['activo', 'devuelto'].includes(loan.estado));
    assert(loan.fechaPrestamo < loan.fechaDevolucionPrevista);
    for (const date of [loan.fechaPrestamo, loan.fechaDevolucionPrevista]) {
      assert.equal(new Date(`${date}T12:00:00Z`).toISOString().slice(0, 10), date);
    }
  });
});
check('Colección: 30 títulos, 89 ejemplares, 16 prestados y 73 disponibles', () => {
  assert.deepEqual(collectionStats(catalog), {
    titulos: 30,
    ejemplares: 89,
    prestados: 16,
    disponibles: 73,
  });
  catalog.forEach((book) => assert(book.copiasDisponibles >= 0 && book.copiasPrestadas >= 0));
});
check('ISBN-13 de ejemplo: formato y dígitos verificadores válidos', () => {
  books.forEach((book) => {
    assert.match(book.ISBN, /^\d{13}$/);
    assert.equal(
      [...book.ISBN].reduce(
        (sum, digit, index) => sum + Number(digit) * (index % 2 === 0 ? 1 : 3),
        0,
      ) % 10,
      0,
    );
  });
});
check('Filtros: límite por género y búsqueda antes de limitar', () => {
  for (const genre of new Set(books.map((book) => book.genero))) {
    assert(filterBooks(catalog, '', genre).length <= 10);
  }
  assert.equal(books.filter((book) => book.genero === 'Narrativa').length, 12);
  assert.equal(filterBooks(catalog, '', 'Narrativa').length, 10);
  assert.equal(filterBooks(catalog, 'Hijo de ladrón')[0].id, 'libro-12');
});
check('Recursos: portadas locales, reemplazo, logo y worker disponibles', () => {
  for (const resource of [
    ...books.map((book) => `public${book.portada}`),
    'public/covers/fallback.svg',
    'public/favicon.svg',
    'public/mockServiceWorker.js',
    'src/components/layout/Logo.jsx',
    'public/community/nosotros.svg',
    ...bookclubs.map((club) => `public${club.image}`),
  ])
    assert(existsSync(resource), resource);
});
check('Contraste: textos secundarios sobre crema, blanco y paneles claros', () => {
  const css = readFileSync('src/styles/main.css', 'utf8');
  const colors = Object.fromEntries(
    [...css.matchAll(/--color-([a-z-]+):\s*#([\da-f]+);/gi)].map((match) => [match[1], match[2]]),
  );
  const luminance = (hex) => {
    const value = hex.length === 3 ? [...hex].map((digit) => digit + digit).join('') : hex;
    const channels = value.match(/../g).map((channel) => {
      const srgb = parseInt(channel, 16) / 255;
      return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  for (const [name, foreground, background] of [
    ['Encabezados pequeños y enlace de retorno', colors.forest, colors.cream],
    ['Textos secundarios generales', colors.muted, colors.cream],
    ['Texto secundario en tarjetas blancas', colors.muted, colors.white],
    ['Textos del indicador de disponibles', colors.forest, colors['soft-green']],
    ['Autor de la cita editorial', colors.forest, 'ede9df'],
    ['Botón principal', colors.white, colors.forest],
    ['Botón principal al pasar el puntero', colors.white, colors.sage],
    ['Estado disponible', '365b4b', colors['soft-green']],
    ['Estado sin disponibilidad', '823f36', colors['soft-pink']],
  ]) {
    const first = luminance(foreground);
    const second = luminance(background);
    const ratio = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
    assert(ratio >= 4.5, `${name}: contraste insuficiente ${ratio}`);
    contrast.push({
      name,
      foreground: `#${foreground}`,
      background: `#${background}`,
      ratio: Number(ratio.toFixed(2)),
    });
  }
  assert.match(css, /\.eyebrow\s*\{[^}]*color:\s*var\(--color-forest\)/);
  assert.match(css, /\.back-link\s*\{[^}]*color:\s*var\(--color-forest\)/);
});
check('Producción: compilación presente, worker y fuentes locales sin instrumentación', () => {
  assert(existsSync('dist/index.html'));
  assert(existsSync('dist/mockServiceWorker.js'));
  const assets = readdirSync('dist/assets');
  assert(assets.some((name) => name.startsWith('inter-latin-') && name.endsWith('.woff2')));
  assert(
    assets.some((name) => name.startsWith('playfair-display-latin-') && name.endsWith('.woff2')),
  );
  assets
    .filter((name) => name.endsWith('.js'))
    .forEach((name) =>
      assert(!readFileSync(join('dist/assets', name), 'utf8').includes('__coverage__'), name),
    );
});
check(
  'Rubrica: React Router, Redux, Tailwind, mocks y herramientas de pruebas configuradas',
  () => {
    const pkg = readJson('package.json');
    const dependencies = { ...pkg.dependencies, ...pkg.devDependencies };
    for (const name of [
      'react',
      'react-dom',
      'react-router',
      '@reduxjs/toolkit',
      'react-redux',
      'tailwindcss',
      'msw',
      'graphql',
      'jest',
      '@testing-library/react',
      'cypress',
    ])
      assert(dependencies[name], name);
    const routes = readFileSync('src/App.jsx', 'utf8');
    for (const route of [
      'catalogo',
      'libros/:id',
      'usuarios',
      'nosotros',
      'bookclub',
      'bookclub/inscripcion',
    ])
      assert(routes.includes(`path="${route}"`));
    const writes = readdirSync('src/mocks/handlers')
      .filter((name) => name.endsWith('.js'))
      .flatMap((name) => [
        ...readFileSync(join('src/mocks/handlers', name), 'utf8').matchAll(
          /http\.(post|put|patch|delete)\('([^']+)'/g,
        ),
      ]);
    assert.equal(writes.length, 1);
    assert.equal(writes[0][1], 'post');
    assert.equal(writes[0][2], '/api/bookclub/inscripciones');
  },
);
check('Cobertura: cuatro métricas superiores a las metas y ejecución completa', () => {
  const coverage = readJson('docs/COBERTURA.json');
  for (const suite of ['unit', 'e2e']) {
    const fresh = readJson(`coverage/${suite}/coverage-summary.json`).total;
    assert.deepEqual(coverage[suite].metrics, fresh);
    for (const metric of ['statements', 'branches', 'functions', 'lines'])
      assert(fresh[metric].pct >= (suite === 'unit' ? 90 : 51));
  }
  const unit = readJson('coverage/unit-tests.json');
  const e2e = readJson('coverage/e2e-tests.json');
  assert(unit.success && unit.numPassedTests === unit.numTotalTests);
  assert(
    e2e.totalPassed === e2e.totalTests &&
      e2e.totalFailed === 0 &&
      e2e.totalSkipped === 0 &&
      e2e.totalPending === 0,
  );
});
check('Comunidades: cuatro propuestas ficticias e imágenes locales disponibles', () => {
  assert.equal(bookclubs.length, 4);
  assert(unique(bookclubs, 'id'));
  bookclubs.forEach((club) => {
    assert.equal(club.books.length, 4);
    assert.equal(club.activities.length, 4);
    assert(existsSync(`public${club.image}`));
  });
});
check('Producción: todos los recorridos finales aprobados sin omisiones', () => {
  const result = readJson('docs/VALIDACION-PRODUCCION.json');
  assert(result.totalTests > 0 && result.totalPassed === result.totalTests);
  assert.equal(result.totalFailed + result.totalPending + result.totalSkipped, 0);
});
check('Documentación: archivos de entrega y enlaces locales existentes', () => {
  for (const file of [
    'README.md',
    'docs/RESULTADOS.md',
    'docs/PRUEBAS.md',
    'docs/MATRIZ-PRUEBAS.md',
    'docs/VALIDACION-FINAL.md',
    'docs/GUIA-ENTREGA.md',
  ]) {
    assert(existsSync(file), file);
    const markdown = readFileSync(file, 'utf8');
    for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      const link = match[1].replace(/^<|>$/g, '');
      if (/^(https?:|mailto:|#)/.test(link)) continue;
      const target = resolve(dirname(file), decodeURIComponent(link.split('#')[0]));
      assert(existsSync(target), `${file}: enlace roto a ${relative(process.cwd(), target)}`);
    }
  }
});
writeFileSync(
  'docs/VALIDACION-TECNICA.json',
  `${JSON.stringify({ executedAt: new Date().toISOString(), checks, contrast, total: checks.length, passed: checks.length }, null, 2)}\n`,
);
console.log(`Validación técnica aprobada: ${checks.length}/${checks.length} comprobaciones.`);
