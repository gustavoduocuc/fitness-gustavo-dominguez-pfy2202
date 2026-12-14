describe('The Catalog Browsing journey', () => {
  it('reaches the catalog from Home and lists every workout', () => {
    cy.visit('/');

    cy.findByRole('navigation', { name: 'Secciones' }).findByRole('link', { name: 'Entrenamientos' }).click();

    cy.location('pathname').should('eq', '/entrenamientos');
    cy.findByRole('heading', { level: 1, name: 'Entrenamientos' }).should('be.visible');
    cy.findByRole('list', { name: 'Entrenamientos' }).findAllByRole('heading', { level: 2 }).should('have.length', 10);
  });
});
