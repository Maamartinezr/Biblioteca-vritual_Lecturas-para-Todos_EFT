describe('Biblioteca de consulta', () => {
  it('ingresa directamente y muestra indicadores coherentes', () => {
    cy.openLibrary();
    cy.get('[data-testid="stat-titulos"]').should('have.text', '30');
    cy.get('[data-testid="stat-prestados"]').should('have.text', '16');
    cy.get('[data-testid="stat-ejemplares"]').should('have.text', '89');
    cy.get('[data-testid="stat-disponibles"]').should('have.text', '73');
    cy.contains('h1', 'Un mundo de historias').should('be.visible');
    cy.contains('table', 'Camila Rojas').should('be.visible');
    cy.screenshot('inicio-escritorio', { capture: 'fullPage' });
  });
  it('navega al catálogo y limita Narrativa a 10 libros', () => {
    cy.openLibrary();
    cy.contains('a', 'Explorar el catálogo').click();
    cy.contains('button', 'Narrativa').click();
    cy.get('[data-testid="book-card"]').should('have.length', 10);
    cy.contains('button', 'Poesía').click();
    cy.get('[data-testid="book-card"]').should('have.length', 5);
  });
  it('busca antes de aplicar el límite y permite limpiar resultados vacíos', () => {
    cy.openLibrary('/catalogo');
    cy.get('[data-testid="book-card"]').should('have.length', 28);
    cy.searchBooks('Hijo de ladrón');
    cy.get('[data-testid="book-card"]').should('have.length', 1);
    cy.searchBooks('inexistente zzz');
    cy.contains('No encontramos resultados').should('be.visible');
    cy.contains('button', 'Limpiar filtros').click();
    cy.get('[data-testid="book-card"]').should('have.length', 28);
  });
  it('abre detalle y consulta usuarios y fechas', () => {
    cy.openLibrary('/catalogo');
    cy.contains('h3 a', 'Cien años de soledad').click();
    cy.contains('h1', 'Cien años de soledad').should('be.visible');
    cy.contains('Camila Rojas').should('be.visible');
    cy.get('time[datetime="2026-12-01"]').should('be.visible');
    cy.get('time[datetime="2026-12-15"]').should('be.visible');
  });
  it('muestra libros agotados y libros sin préstamos', () => {
    cy.openLibrary('/libros/libro-4');
    cy.contains('Sin disponibilidad').should('be.visible');
    cy.contains('Camila Rojas').should('be.visible');
    cy.openLibrary('/libros/libro-3');
    cy.contains('Este libro no tiene ejemplares prestados actualmente.').should('be.visible');
  });
  it('consulta usuarios con varios préstamos y usuarios sin préstamos', () => {
    cy.openLibrary('/usuarios');
    cy.contains('h2', 'Camila Rojas').should('be.visible');
    cy.get('input[type="search"]').type('Camila');
    cy.get('.user-panel').should('have.length', 1);
    cy.contains('Cien años de soledad').should('be.visible');
    cy.contains('Pedro Páramo').should('be.visible');
    cy.get('input[type="search"]').clear().type('Josefa');
    cy.contains('Actualmente no hay préstamos activos.').should('be.visible');
  });
  it('permite navegar en móvil sin desbordar la página', () => {
    cy.viewport(390, 844);
    cy.openLibrary('/catalogo');
    cy.contains('button', 'Narrativa').click();
    cy.get('[data-testid="book-card"]').should('have.length', 10);
    cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(390));
    cy.scrollTo('top');
    cy.screenshot('catalogo-movil', { capture: 'viewport' });
    cy.contains('nav a', 'Préstamos').click();
    cy.contains('h1', 'Usuarios y préstamos').should('be.visible');
  });
  it('ofrece una salida en rutas inexistentes y errores de detalle', () => {
    cy.openLibrary('/no-existe');
    cy.contains('Volver al inicio').click();
    cy.contains('h1', 'Un mundo de historias').should('be.visible');
    cy.openLibrary('/libros/no-existe');
    cy.contains('No pudimos cargar este libro.').should('be.visible');
    cy.contains('button', 'Volver a intentar').should('be.visible');
  });
});
