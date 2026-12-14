describe('The Navigation journey', () => {
  it('shows the not found notice for a nested unknown address and goes back home', () => {
    cy.visit('/entrenamientos/fuerza-full-body/extra');

    cy.findByRole('heading', { level: 1, name: 'Página no encontrada' }).should('be.visible');
    cy.findByRole('link', { name: 'Volver a Inicio' }).click();

    cy.location('pathname').should('eq', '/');
    cy.findByRole('heading', { level: 1, name: 'Seguimiento de entrenamientos' }).should('be.visible');
  });
});
