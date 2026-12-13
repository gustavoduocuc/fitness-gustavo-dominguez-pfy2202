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

  it('tells there are no exercises for a workout without them', () => {
    cy.visit('/entrenamientos/estiramiento-nocturno');

    cy.findByRole('heading', { level: 1, name: 'Estiramiento nocturno' }).should('be.visible');
    cy.findByText('Este entrenamiento aún no tiene ejercicios.').should('be.visible');
    cy.findByRole('list', { name: 'Ejercicios' }).should('not.exist');
  });

  it('shows the not found notice for an unknown workout and goes back to the catalog', () => {
    cy.visit('/entrenamientos/no-existe');

    cy.findByText('No encontramos ese entrenamiento.').should('be.visible');
    cy.findByRole('link', { name: 'Volver al catálogo' }).click();

    cy.location('pathname').should('eq', '/entrenamientos');
  });

  it('shows an alert when the detail service fails', () => {
    cy.simulateBackendFailure('graphql');

    cy.visit('/entrenamientos/fuerza-full-body');

    cy.findByRole('alert').should('contain.text', 'No se pudo cargar el detalle del entrenamiento.');
    cy.findByRole('list', { name: 'Ejercicios' }).should('not.exist');
  });
});
