describe('The Empty and Failure States journey', () => {
  it('tells there are no exercises for a workout without them', () => {
    cy.visit('/entrenamientos/estiramiento-nocturno');

    cy.findByRole('heading', { level: 1, name: 'Estiramiento nocturno' }).should('be.visible');
    cy.findByText('Este entrenamiento aún no tiene ejercicios.').should('be.visible');
    cy.findByRole('list', { name: 'Ejercicios' }).should('not.exist');
  });

  it('shows an alert when the detail service fails', () => {
    cy.simulateBackendFailure('graphql');

    cy.visit('/entrenamientos/fuerza-full-body');

    cy.findByRole('alert').should('contain.text', 'No se pudo cargar el detalle del entrenamiento.');
    cy.findByRole('list', { name: 'Ejercicios' }).should('not.exist');
  });

  it('shows an alert when the catalog service fails', () => {
    cy.simulateBackendFailure('workouts');

    cy.visit('/entrenamientos');

    cy.findByRole('alert').should('contain.text', 'No se pudieron cargar los entrenamientos.');
    cy.findByRole('list', { name: 'Entrenamientos' }).should('not.exist');
  });
});
