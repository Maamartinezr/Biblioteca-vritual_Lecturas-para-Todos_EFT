describe('Fallos de consulta y recuperación', () => {
  it('explica un fallo de red REST y recupera el catálogo al reintentar', () => {
    cy.openLibrary('/usuarios');
    cy.contains('h2', 'Camila Rojas').should('be.visible');
    cy.setMockWorker(false);
    cy.intercept({ method: 'GET', url: '**/api/libros', times: 1 }, { forceNetworkError: true }).as(
      'catalogFailure',
    );
    cy.intercept({ method: 'GET', url: '**/api/generos', times: 1 }, { body: ['Narrativa'] });
    cy.contains('nav a', 'Catálogo').click();
    cy.wait('@catalogFailure');
    cy.get('[role="alert"]').should('contain', 'No pudimos cargar el catálogo.');
    cy.contains('Failed to fetch').should('not.exist');
    cy.setMockWorker(true);
    cy.contains('button', 'Volver a intentar').click();
    cy.get('[data-testid="book-card"]').should('have.length', 28);
  });

  it('explica errores GraphQL HTTP 200 y recupera usuarios al reintentar', () => {
    cy.openLibrary('/catalogo');
    cy.get('[data-testid="book-card"]').should('have.length', 28);
    cy.setMockWorker(false);
    cy.intercept(
      { method: 'POST', url: '**/graphql', times: 1 },
      { statusCode: 200, body: { errors: [{ message: 'Fallo simulado' }] } },
    ).as('graphqlFailure');
    cy.contains('nav a', 'Préstamos').click();
    cy.wait('@graphqlFailure');
    cy.get('[role="alert"]').should('contain', 'No pudimos cargar los usuarios y sus préstamos.');
    cy.setMockWorker(true);
    cy.contains('button', 'Volver a intentar').click();
    cy.contains('h2', 'Camila Rojas').should('be.visible');
  });

  it('reintenta un detalle fallido y mantiene el contexto del libro', () => {
    cy.openLibrary('/catalogo');
    cy.get('[data-testid="book-card"]').should('have.length', 28);
    cy.setMockWorker(false);
    // StrictMode puede iniciar dos consultas de detalle. Mantener ambas respuestas
    // coherentes hasta reactivar MSW evita una carrera entre errores distintos.
    cy.intercept('GET', '**/api/libros/libro-1', { statusCode: 503 }).as('detailFailure');
    cy.intercept('POST', '**/graphql', { body: { data: { prestamos: [] } } });
    cy.contains('h3 a', 'Cien años de soledad').click();
    cy.wait('@detailFailure');
    cy.get('[role="alert"]').should('contain', 'No pudimos cargar este libro.');
    cy.setMockWorker(true);
    cy.contains('button', 'Volver a intentar').click();
    cy.contains('h1', 'Cien años de soledad').should('be.visible');
    cy.contains('Camila Rojas').should('be.visible');
  });

  it('usa una portada local de reemplazo si falla la imagen original', () => {
    cy.intercept('GET', '**/covers/libro-1.svg', { forceNetworkError: true });
    cy.openLibrary('/libros/libro-1');
    cy.get('img[alt="Portada de Cien años de soledad"]')
      .should('have.attr', 'src', '/covers/fallback.svg')
      .and('be.visible')
      .should(($image) => expect($image[0].naturalWidth).to.be.greaterThan(0));
  });
});
