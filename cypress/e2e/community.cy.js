describe('Nosotros y comunidades BookClub', () => {
  it('navega desde el menú y muestra historia, propósito y comunidades', () => {
    cy.openLibrary();
    cy.contains('nav a', 'Nosotros').click();
    cy.contains('h2', 'Nuestra historia').should('be.visible');
    cy.contains('Historia institucional ficticia').should('be.visible');
    cy.contains('h2', 'Nuestra misión').should('exist');
    cy.contains('h2', 'Nuestra visión').should('exist');
    cy.contains('nav a', 'Nosotros').should('have.attr', 'aria-current', 'page');
    cy.contains('nav a', 'Únete al BookClub').click();
    cy.get('[data-testid="club-card"]').should('have.length', 4);
    cy.contains('h2', 'Órbita Literaria').should('exist');
    cy.contains('h2', 'El Salón de Austen').should('exist');
    cy.contains('h2', 'The English Reading Room').should('exist');
    cy.contains('h2', 'Mentes Curiosas').should('exist');
  });
  it('preselecciona Órbita, cambia de comunidad y envía un POST mock real', () => {
    cy.openLibrary('/bookclub');
    cy.get('a[aria-label="Quiero unirme a Órbita Literaria"]').click();
    cy.get('#bookclubId').should('have.value', 'orbita-literaria');
    cy.get('#nombre').type('Lectora de ejemplo');
    cy.get('#correo').type('lectora@example.com');
    cy.get('#bookclubId').select('mentes-curiosas');
    cy.get('#experiencia').select('frecuente');
    cy.get('#motivacion').type('Quiero compartir lecturas de divulgación.');
    cy.contains('button', 'Enviar solicitud simulada').click();
    cy.contains('button', 'Enviando solicitud').should('be.disabled');
    cy.contains('h2', '¡Solicitud simulada recibida!').should('be.visible');
    cy.get('.interest-success')
      .should('contain.text', 'Mentes Curiosas')
      .and('contain.text', 'BC-')
      .and('contain.text', 'No existe una inscripción real');
    cy.contains('a', 'Volver a los BookClubs').click();
    cy.get('[data-testid="club-card"]').should('have.length', 4);
  });
  it('rechaza campos vacíos y correo incorrecto sin fingir una confirmación', () => {
    cy.openLibrary('/bookclub/inscripcion');
    cy.contains('button', 'Enviar solicitud simulada').click();
    cy.get('.field-error').should('have.length', 4);
    cy.get('#correo').type('correo-invalido');
    cy.contains('button', 'Enviar solicitud simulada').click();
    cy.contains('Escribe un correo electrónico válido.').should('be.visible');
    cy.contains('¡Solicitud simulada recibida!').should('not.exist');
  });
  it('se recupera de un error REST conservando el formulario', () => {
    cy.openLibrary('/bookclub/inscripcion?club=salon-austen');
    cy.get('#nombre').type('Lectora de ejemplo');
    cy.get('#correo').type('lectora@example.com');
    cy.get('#experiencia').select('ocasional');
    cy.setMockWorker(false);
    cy.intercept(
      { method: 'POST', url: '**/api/bookclub/inscripciones', times: 1 },
      { statusCode: 503 },
    ).as('interestFailure');
    cy.contains('button', 'Enviar solicitud simulada').click();
    cy.wait('@interestFailure');
    cy.get('[role="alert"]').should('contain.text', 'No pudimos enviar tu solicitud simulada.');
    cy.get('#correo').should('have.value', 'lectora@example.com');
    cy.setMockWorker(true);
    cy.contains('button', 'Enviar solicitud simulada').click();
    cy.contains('h2', '¡Solicitud simulada recibida!').should('be.visible');
  });
  it('mantiene menú, tarjetas y formulario utilizables en móvil', () => {
    cy.viewport(390, 844);
    cy.openLibrary('/nosotros');
    cy.contains('nav a', 'Únete al BookClub').should('be.visible').click();
    cy.get('[data-testid="club-card"]').should('have.length', 4);
    cy.get('a[aria-label="Quiero unirme a The English Reading Room"]').click();
    cy.get('#bookclubId').should('have.value', 'english-reading-room');
    cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(390));
    cy.get('#nombre').type('Lector de ejemplo');
    cy.get('#correo').type('lector@example.com');
    cy.get('#experiencia').select('comenzando');
    cy.contains('button', 'Enviar solicitud simulada').click();
    cy.contains('h2', '¡Solicitud simulada recibida!').should('be.visible');
  });
});
