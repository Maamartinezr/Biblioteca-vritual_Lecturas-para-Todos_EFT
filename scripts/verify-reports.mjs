import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const slash = (value) => value.replaceAll('\\', '/');
function sourceFiles(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const file = join(folder, entry.name);
    return entry.isDirectory() ? sourceFiles(file) : /\.(js|jsx)$/.test(file) ? [slash(file)] : [];
  });
}
const files = sourceFiles('src');
const result = {};
for (const [suite, minimum, expected] of [
  ['unit', 90, files],
  ['e2e', 51, files.filter((file) => file !== 'src/mocks/server.js')],
]) {
  const map = readJson(`coverage/${suite}/coverage-final.json`);
  const reported = new Set(
    Object.entries(map).map(([key, value]) => slash(relative(process.cwd(), value.path || key))),
  );
  const missing = expected.filter((file) => !reported.has(file));
  if (missing.length)
    throw new Error(`${suite}: faltan archivos en el denominador: ${missing.join(', ')}`);
  const summary = readJson(`coverage/${suite}/coverage-summary.json`).total;
  for (const metric of ['statements', 'branches', 'functions', 'lines']) {
    if (!summary[metric].total || summary[metric].pct < minimum) {
      throw new Error(`${suite}: ${metric} no alcanza ${minimum} %.`);
    }
  }
  result[suite] = { files: expected.length, minimum, metrics: summary };
}
const unit = readJson('coverage/unit-tests.json');
const e2e = readJson('coverage/e2e-tests.json');
if (
  !unit.success ||
  unit.numFailedTests ||
  unit.numPendingTests ||
  unit.numPassedTests !== unit.numTotalTests
)
  throw new Error('La suite unitaria contiene fallos o pruebas pendientes.');
if (
  !e2e.totalTests ||
  e2e.totalFailed ||
  e2e.totalPending ||
  e2e.totalSkipped ||
  e2e.totalPassed !== e2e.totalTests
)
  throw new Error('La suite E2E contiene fallos o pruebas omitidas.');
result.executedAt = new Date().toISOString();
result.tests = {
  unit: unit.numPassedTests,
  unitSuites: unit.numTotalTestSuites,
  e2e: e2e.totalPassed,
  e2eSpecs: e2e.specs,
};
writeFileSync('docs/COBERTURA.json', `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify(result, null, 2));
