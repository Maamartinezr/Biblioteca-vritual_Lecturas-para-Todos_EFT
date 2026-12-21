describe('Búsquedas y navegación accesible', () => {
  it('busca por autor sin tildes y por ISBN', () => {
    cy.openLibrary('/catalogo');
    cy.get('[data-testid="book-card"]').should('have.length', 28);
    cy.searchBooks('garcia');
    cy.get('[data-testid="book-card"]').should('have.length', 2);
    cy.searchBooks('9789560000019');
    cy.get('[data-testid="book-card"]').should('have.length', 1);
    cy.contains('h3', 'Cien años de soledad').should('be.visible');
  });
  it('muestra usuarios inexistentes y recupera resultados al limpiar', () => {
    cy.openLibrary('/usuarios');
    cy.contains('h2', 'Camila Rojas').should('be.visible');
    cy.get('input[type="search"]').type('Usuario inexistente');
    cy.contains('No encontramos lectores con ese nombre').should('be.visible');
    cy.get('input[type="search"]').clear();
    cy.get('.user-panel').should('have.length', 12);
  });
  it('respeta el historial y ofrece un enlace para saltar al contenido', () => {
    cy.openLibrary('/catalogo');
    cy.get('a[href="#contenido"]').focus().should('be.visible').click();
    cy.get('main').should('have.focus');
    cy.contains('h3 a', 'Cien años de soledad').click();
    cy.contains('h1', 'Cien años de soledad').should('be.visible');
    cy.go('back');
    cy.contains('h1', 'Nuestro catálogo').should('be.visible');
    cy.contains('nav a', 'Catálogo').should('have.attr', 'aria-current', 'page');
  });
});
