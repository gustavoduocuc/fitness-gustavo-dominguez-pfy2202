describe('The Navigation journey', () => {
  it('shows the not found notice for a nested unknown address and goes back home', () => {
    cy.visit('/entrenamientos/fuerza-full-body/extra');

    cy.findByRole('heading', { level: 1, name: 'Página no encontrada' }).should('be.visible');
    cy.findByRole('link', { name: 'Volver a Inicio' }).click();

    cy.location('pathname').should('eq', '/');
    cy.findByRole('heading', { level: 1, name: 'Seguimiento de entrenamientos' }).should('be.visible');
  });

  it('restores each section with the browser back and forward buttons', () => {
    cy.visit('/');
    cy.findByRole('navigation', { name: 'Secciones' }).findByRole('link', { name: 'Entrenamientos' }).click();
    cy.findByRole('link', { name: /Fuerza full body/ }).click();
    cy.findByRole('heading', { level: 1, name: 'Fuerza full body' }).should('be.visible');

    cy.go('back');

    cy.location('pathname').should('eq', '/entrenamientos');
    cy.findByRole('heading', { level: 1, name: 'Entrenamientos' }).should('be.visible');

    cy.go('back');

    cy.location('pathname').should('eq', '/');
    cy.findByRole('heading', { level: 1, name: 'Seguimiento de entrenamientos' }).should('be.visible');

    cy.go('forward');

    cy.location('pathname').should('eq', '/entrenamientos');
    cy.findByRole('heading', { level: 1, name: 'Entrenamientos' }).should('be.visible');

    cy.go('forward');

    cy.location('pathname').should('eq', '/entrenamientos/fuerza-full-body');
    cy.findByRole('heading', { level: 1, name: 'Fuerza full body' }).should('be.visible');
  });

  it('opens a workout detail from its direct address', () => {
    cy.visit('/entrenamientos/hiit-express');

    cy.findByRole('heading', { level: 1, name: 'HIIT express' }).should('be.visible');
    cy.findByRole('navigation', { name: 'Secciones' })
      .findByRole('link', { name: 'Entrenamientos' })
      .should('have.attr', 'aria-current', 'page');
  });
});
