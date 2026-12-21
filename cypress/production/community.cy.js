describe('Comunidades en la versión de entrega', () => {
  let errors;
  beforeEach(() => {
    errors = [];
    cy.on('window:before:load', (win) => {
      cy.stub(win.console, 'error').callsFake((...args) => errors.push(args.map(String).join(' ')));
    });
  });
  afterEach(() => {
    cy.then(() => expect(errors).to.deep.equal([]));
    cy.window().then((win) => {
      expect(win.__coverage__).to.equal(undefined);
      expect(
        win.performance
          .getEntriesByType('resource')
          .filter((item) => item.responseStatus >= 400)
          .map((item) => item.name),
      ).to.deep.equal([]);
    });
  });
  it('muestra Nosotros, sus imágenes y el acceso a las cuatro comunidades', () => {
    cy.visit('/nosotros');
    cy.contains('h2', 'Nuestra historia').should('be.visible');
    cy.contains('Historia institucional ficticia').should('be.visible');
    cy.get('.institutional-hero img').should(($image) =>
      expect($image[0].naturalWidth).to.be.greaterThan(0),
    );
    cy.screenshot('nosotros-produccion', { capture: 'fullPage' });
    cy.contains('nav a', 'Únete al BookClub').click();
    cy.get('[data-testid="club-card"]').should('have.length', 4);
    cy.get('.club-image img').each(($image) =>
      cy
        .wrap($image)
        .scrollIntoView()
        .should(($element) => expect($element[0].naturalWidth).to.be.greaterThan(0)),
    );
    cy.get('.club-activities summary').each(($summary) => cy.wrap($summary).click());
    cy.scrollTo('top');
    cy.screenshot('bookclub-produccion', { capture: 'fullPage' });
  });
  it('envía una solicitud simulada en móvil y mantiene la biblioteca de consulta', () => {
    cy.viewport(390, 844);
    cy.visit('/bookclub');
    cy.contains('nav a', 'Únete al BookClub').should('have.attr', 'aria-current', 'page');
    cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(390));
    cy.get('a[aria-label="Quiero unirme a Órbita Literaria"]').click();
    cy.reload();
    cy.get('#bookclubId').should('have.value', 'orbita-literaria');
    cy.contains('nav a', 'Únete al BookClub').should('have.attr', 'aria-current', 'page');
    cy.get('#nombre').type('Lectora de ejemplo');
    cy.get('#correo').type('lectora@example.com');
    cy.get('#experiencia').select('apasionado');
    cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(390));
    cy.screenshot('formulario-movil-produccion', { capture: 'fullPage' });
    cy.contains('button', 'Enviar solicitud simulada').click();
    cy.contains('h2', '¡Solicitud simulada recibida!').should('be.visible');
    cy.get('.request-reference').should('contain.text', 'BC-');
    cy.get('.interest-success').should('contain.text', 'No existe una inscripción real');
    cy.screenshot('confirmacion-movil-produccion', { capture: 'fullPage' });
    cy.contains('nav a', 'Inicio').click();
    cy.get('[data-testid="stat-titulos"]').should('have.text', '30');
    cy.get('[data-testid="stat-prestados"]').should('have.text', '16');
  });
});
