describe('Validación de la compilación de entrega', () => {
  let consoleErrors;
  beforeEach(() => {
    consoleErrors = [];
    cy.on('window:before:load', (win) => {
      cy.stub(win.console, 'error').callsFake((...args) =>
        consoleErrors.push(args.map(String).join(' ')),
      );
    });
  });
  afterEach(() => {
    cy.then(() =>
      expect(consoleErrors, 'errores de consola en recorridos normales').to.deep.equal([]),
    );
    cy.window().then((win) => {
      expect(win.__coverage__, 'producción sin instrumentación').to.equal(undefined);
      const failed = win.performance
        .getEntriesByType('resource')
        .filter((entry) => entry.responseStatus >= 400);
      expect(
        failed.map((entry) => entry.name),
        'recursos sin fallos HTTP',
      ).to.deep.equal([]);
    });
  });

  it('inicia el mock antes de mostrar indicadores y consume REST y GraphQL en producción', () => {
    cy.visit('/');
    cy.get('[data-testid="stat-titulos"]').should('have.text', '30');
    cy.get('[data-testid="stat-ejemplares"]').should('have.text', '89');
    cy.get('[data-testid="stat-prestados"]').should('have.text', '16');
    cy.get('[data-testid="stat-disponibles"]').should('have.text', '73');
    cy.contains('table', 'Camila Rojas').should('be.visible');
    cy.window().then(async (win) => {
      expect(await win.navigator.serviceWorker.getRegistration()).to.exist;
      const [booksResponse, genresResponse, usersResponse] = await Promise.all([
        win.fetch('/api/libros'),
        win.fetch('/api/generos'),
        win.fetch('/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query:
              'query UsuariosConPrestamos { usuarios { id nombre prestamos { id libro { id titulo autor ISBN } fechaPrestamo fechaDevolucionPrevista } } }',
          }),
        }),
      ]);
      expect([booksResponse.status, genresResponse.status, usersResponse.status]).to.deep.equal([
        200, 200, 200,
      ]);
      const books = await booksResponse.json();
      const genres = await genresResponse.json();
      const { data } = await usersResponse.json();
      expect(books).to.have.length(30);
      expect(genres).to.have.length(5);
      expect(data.usuarios).to.have.length(12);
      const active = data.usuarios.flatMap((user) => user.prestamos);
      expect(active).to.have.length(16);
      books.forEach((book) => {
        expect(book.copiasPrestadas).to.equal(
          active.filter((loan) => loan.libro.id === book.id).length,
        );
        expect(book.copiasDisponibles).to.equal(book.totalCopias - book.copiasPrestadas);
      });
    });
    cy.screenshot('inicio-produccion', { capture: 'fullPage' });
  });

  it('filtra un máximo de 10 por género y busca título, autor e ISBN', () => {
    cy.visit('/catalogo');
    cy.get('[data-testid="book-card"]').should('have.length', 28);
    cy.get('.genre-label').then(($labels) => {
      const counts = {};
      [...$labels].forEach((label) => {
        counts[label.textContent] = (counts[label.textContent] || 0) + 1;
      });
      Object.values(counts).forEach((count) => expect(count).to.be.at.most(10));
    });
    cy.contains('button', 'Narrativa').click();
    cy.get('[data-testid="book-card"]').should('have.length', 10);
    cy.get('input[type="search"]').type('Hijo de ladrón');
    cy.get('[data-testid="book-card"]').should('have.length', 1);
    cy.get('input[type="search"]').clear().type('garcia');
    cy.get('[data-testid="book-card"]').should('have.length', 2);
    cy.get('input[type="search"]').clear().type('9789560000019');
    cy.get('[data-testid="book-card"]').should('have.length', 1);
    cy.get('input[type="search"]').clear().type('historia inexistente');
    cy.contains('No encontramos resultados').should('be.visible');
    cy.contains('button', 'Limpiar filtros').click();
    cy.get('[data-testid="book-card"]').should('have.length', 28);
  });

  it('abre una ruta profunda, recarga y presenta ejemplares, usuarios y fechas', () => {
    cy.visit('/libros/libro-1');
    cy.contains('h1', 'Cien años de soledad').should('be.visible');
    cy.contains('.detail-author', 'Gabriel García Márquez').should('be.visible');
    cy.contains('dd', '9789560000019').should('be.visible');
    cy.get('.detail-counts strong').then(($values) =>
      expect([...$values].map((element) => element.textContent)).to.deep.equal(['4', '2', '2']),
    );
    cy.contains('table', 'Camila Rojas').should('be.visible');
    cy.get('time[datetime="2026-12-01"]').should('be.visible').and('contain.text', '01');
    cy.get('time[datetime="2026-12-15"]').should('be.visible').and('contain.text', '15');
    cy.reload();
    cy.contains('h1', 'Cien años de soledad').should('be.visible');
    cy.get('img[alt="Portada de Cien años de soledad"]').should(($image) =>
      expect($image[0].naturalWidth).to.be.greaterThan(0),
    );
    cy.screenshot('detalle-produccion', { capture: 'fullPage' });
  });

  it('consulta usuarios y préstamos sin ofrecer operaciones de administración', () => {
    cy.visit('/usuarios');
    cy.get('.user-panel').should('have.length', 12);
    cy.get('input[type="search"]').type('Camila');
    cy.get('.user-panel').should('have.length', 1);
    cy.contains('table', 'Cien años de soledad').should('be.visible');
    cy.contains('table', 'Pedro Páramo').should('be.visible');
    cy.get('table time').should('have.length', 4);
    cy.get('table')
      .should('contain.text', 'Gabriel García Márquez')
      .and('contain.text', 'ISBN 9789560000019');
    cy.get('input[type="search"]').clear().type('Josefa');
    cy.contains('Actualmente no hay préstamos activos.').should('be.visible');
    cy.get('button').should('not.exist');
    cy.get('input[type="password"], form[action]').should('not.exist');
  });

  for (const [width, height, name] of [
    [390, 844, 'movil'],
    [768, 1024, 'tableta'],
    [1366, 900, 'escritorio'],
  ]) {
    it(`permite navegar y consultar sin desbordamiento en ${name}`, () => {
      cy.viewport(width, height);
      cy.visit('/catalogo');
      cy.get('[data-testid="book-card"]').should('have.length', 28);
      cy.get('header nav').should('be.visible');
      cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(width));
      cy.get('a[href="#contenido"]').focus().should('be.visible').click();
      cy.get('main').should('have.focus');
      cy.contains('button', 'Poesía').click();
      cy.get('[data-testid="book-card"]').should('have.length', 5);
      cy.scrollTo('top');
      cy.screenshot(`catalogo-${name}-produccion`, { capture: 'viewport' });
      cy.contains('nav a', 'Préstamos').click();
      cy.get('.user-panel').should('have.length', 12);
      cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(width));
    });
  }
});
