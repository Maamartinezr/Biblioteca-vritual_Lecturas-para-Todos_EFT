import '@cypress/code-coverage/support';

Cypress.Commands.add('openLibrary', (path = '/') => {
  cy.visit(path);
  cy.get('header nav').should('be.visible');
  cy.window().its('__coverage__').should('be.an', 'object');
});
Cypress.Commands.add('searchBooks', (text) => {
  cy.get('input[type="search"]').clear().type(text);
});
// Importación dentro de la ventana de la aplicación: controla su worker real,
// sin añadir endpoints de fallos ni controles de prueba al producto.
Cypress.Commands.add('setMockWorker', (enabled) => {
  cy.window()
    .then((win) => win.eval('import("/src/mocks/browser.js")'))
    .then(({ worker }) =>
      enabled ? worker.start({ onUnhandledRequest: 'bypass' }) : worker.stop(),
    );
});
