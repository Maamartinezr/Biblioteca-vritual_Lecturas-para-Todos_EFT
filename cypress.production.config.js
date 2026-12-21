import { defineConfig } from 'cypress';
import { mkdirSync, writeFileSync } from 'node:fs';

export default defineConfig({
  e2e: {
    baseUrl: 'http://127.0.0.1:4173',
    supportFile: false,
    specPattern: 'cypress/production/**/*.cy.js',
    setupNodeEvents(on) {
      on('after:run', (results) => {
        mkdirSync('docs', { recursive: true });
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
          'docs/VALIDACION-PRODUCCION.json',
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
              specs: results.runs.map((run) => ({
                name: run.spec.relative,
                tests: run.tests.map((test) => ({
                  title: test.title.join(' > '),
                  state: test.state,
                })),
              })),
            },
            null,
            2,
          ),
        );
      });
    },
  },
  screenshotsFolder: 'docs/evidencias/produccion',
  video: false,
  allowCypressEnv: false,
  viewportWidth: 1366,
  viewportHeight: 900,
});
