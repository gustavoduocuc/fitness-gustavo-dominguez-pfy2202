describe('The Training Plan journey', () => {
  it('adds two workouts from their detail and counts them in the menu', () => {
    cy.visit('/entrenamientos');

    cy.findByRole('link', { name: /Carrera suave/ }).click();
    cy.findByRole('button', { name: 'Agregar a mi plan' }).click();
    cy.findByRole('button', { name: 'En tu plan' }).should('be.disabled');
    cy.findByRole('navigation', { name: 'Secciones' }).findByRole('link', { name: 'Entrenamientos' }).click();
    cy.findByRole('link', { name: /Movilidad matutina/ }).click();
    cy.findByRole('button', { name: 'Agregar a mi plan' }).click();

    cy.findByRole('link', { name: 'Mi plan, 2 entrenamientos' }).click();
    cy.location('pathname').should('eq', '/mi-plan');
    cy.findByRole('list', { name: 'Entrenamientos del plan' }).findAllByRole('heading', { level: 2 }).should('have.length', 2);
    cy.findByRole('heading', { level: 2, name: 'Carrera suave' }).should('be.visible');
    cy.findByRole('heading', { level: 2, name: 'Movilidad matutina' }).should('be.visible');
  });
});
