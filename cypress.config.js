import { defineConfig } from 'cypress';
import codeCoverageTask from '@cypress/code-coverage/task';
import { mkdirSync, writeFileSync } from 'node:fs';

export default defineConfig({
  e2e: {
    baseUrl: 'http://127.0.0.1:5174',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      // Cypress registra un manejador por evento. Conservar el chequeo del plugin
      // y el resumen de ejecución en el mismo after:run.
      const afterRun = [];
      codeCoverageTask((event, listener) => {
        if (event === 'after:run') afterRun.push(listener);
        else on(event, listener);
      }, config);
      on('after:run', async (results) => {
        mkdirSync('coverage', { recursive: true });
        const {
          totalTests,
          totalPassed,
          totalFailed,
          totalPending,
          totalSkipped,
          totalDuration,
          cypressVersion,
          browserName,
        } = results;
        writeFileSync(
          'coverage/e2e-tests.json',
          JSON.stringify(
            {
              executedAt: new Date().toISOString(),
              totalTests,
              totalPassed,
              totalFailed,
              totalPending,
              totalSkipped,
              totalDuration,
              cypressVersion,
              browserName,
              specs: results.runs.length,
            },
            null,
            2,
          ),
        );
        for (const listener of afterRun) await listener(results);
      });
      return config;
    },
  },
  video: false,
  allowCypressEnv: false,
  expose: { codeCoverage: { checkCoverage: true } },
  viewportWidth: 1366,
  viewportHeight: 900,
});
