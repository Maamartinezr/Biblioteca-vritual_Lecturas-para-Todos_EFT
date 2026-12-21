const { rmSync, realpathSync } = require('node:fs');
const { resolve, relative, isAbsolute } = require('node:path');
const { cwd } = require('node:process');

// Limpiar únicamente artefactos E2E generados dentro del proyecto. La cobertura
// unitaria se conserva separada. El plugin acumula .nyc_output entre ejecuciones.
const root = realpathSync(cwd());
for (const name of ['.nyc_output', 'coverage/e2e', 'coverage/e2e-tests.json']) {
  const target = resolve(root, name);
  const local = relative(root, target);
  if (!local || local.startsWith('..') || isAbsolute(local)) {
    throw new Error(`La ruta de limpieza no está dentro del proyecto: ${target}`);
  }
  rmSync(target, { recursive: true, force: true });
}
