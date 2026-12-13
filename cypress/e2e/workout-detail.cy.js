describe('The Workout Detail journey', () => {
  it('opens a workout from the catalog and shows its stats and exercises', () => {
    cy.visit('/entrenamientos');

    cy.findByRole('link', { name: /Fuerza full body/ }).click();

    cy.location('pathname').should('eq', '/entrenamientos/fuerza-full-body');
    cy.findByRole('heading', { level: 1, name: 'Fuerza full body' }).should('be.visible');
    cy.findByText('320 kcal').should('be.visible');
    cy.findByText('mancuernas, banda elástica').should('be.visible');
    cy.findByRole('list', { name: 'Ejercicios' }).findAllByRole('listitem').should('have.length', 3);
    cy.findAllByText('3 × 12 repeticiones').should('have.length.at.least', 1);
  });
});
