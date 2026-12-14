describe('The Catalog Browsing journey', () => {
  it('reaches the catalog from Home and lists every workout', () => {
    cy.visit('/');

    cy.findByRole('navigation', { name: 'Secciones' }).findByRole('link', { name: 'Entrenamientos' }).click();

    cy.location('pathname').should('eq', '/entrenamientos');
    cy.findByRole('heading', { level: 1, name: 'Entrenamientos' }).should('be.visible');
    cy.findByRole('list', { name: 'Entrenamientos' }).findAllByRole('heading', { level: 2 }).should('have.length', 10);
  });

  it('narrows the list when filtering by category', () => {
    cy.visit('/entrenamientos');
    cy.findByRole('list', { name: 'Entrenamientos' }).should('be.visible');

    cy.findByLabelText('Categoría').select('fuerza');

    cy.findByRole('list', { name: 'Entrenamientos' }).findAllByRole('heading', { level: 2 }).should('have.length', 2);
    cy.findByRole('heading', { level: 2, name: 'Fuerza full body' }).should('be.visible');
    cy.findByRole('heading', { level: 2, name: 'Piernas y glúteos' }).should('be.visible');
  });

  it('tells when no workout matches the filters', () => {
    cy.visit('/entrenamientos');
    cy.findByRole('list', { name: 'Entrenamientos' }).should('be.visible');

    cy.findByLabelText('Categoría').select('fuerza');
    cy.findByLabelText('Duración').select('15');

    cy.findByText('Ningún entrenamiento coincide con los filtros.').should('be.visible');
    cy.findByRole('list', { name: 'Entrenamientos' }).should('not.exist');
  });

  it('shows a category icon on every workout card and keeps them when filtering', () => {
    cy.visit('/entrenamientos');
    cy.findByRole('list', { name: 'Entrenamientos' }).should('be.visible');

    cy.get('svg[data-icon]').should('have.length.at.least', 10);
    cy.findByLabelText('Categoría').select('fuerza');

    cy.findByRole('list', { name: 'Entrenamientos' }).find('svg[data-icon="fuerza"]').should('have.length', 4);
  });
});
