describe('The Workout Detail journey', () => {
  it('opens a workout from the catalog and shows its stats and exercises', () => {
    cy.visit('/entrenamientos');

    cy.findByRole('link', { name: /Fuerza full body/ }).click();

    cy.location('pathname').should('eq', '/entrenamientos/fuerza-full-body');
    cy.findByRole('heading', { level: 1, name: 'Fuerza full body' }).should('be.visible');
    cy.findByText('320 kcal').should('be.visible');
    cy.findByText('mancuernas, banda elástica').should('be.visible');
    cy.findByRole('list', { name: 'Ejercicios' }).findAllByRole('listitem').should('have.length', 3);
    cy.findByRole('heading', { level: 3, name: 'Sentadilla' }).should('be.visible');
    cy.findByRole('heading', { level: 3, name: 'Flexiones' }).should('be.visible');
    cy.findByRole('heading', { level: 3, name: 'Remo' }).should('be.visible');
    cy.findAllByText('3 × 12 repeticiones').should('have.length', 2);
    cy.findByText('3 × 10 repeticiones').should('be.visible');
    cy.findAllByText('Descanso 60 s').should('have.length', 3);
  });

  it('shows a timed exercise with its duration and no rest', () => {
    cy.visit('/entrenamientos');

    cy.findByRole('link', { name: /Carrera suave/ }).click();

    cy.findByRole('heading', { level: 1, name: 'Carrera suave' }).should('be.visible');
    cy.findByText('1 × 1800 s').should('be.visible');
    cy.findByText('Sin descanso').should('be.visible');
  });

  it('shows the not found notice for an unknown workout and goes back to the catalog', () => {
    cy.visit('/entrenamientos/no-existe');

    cy.findByText('No encontramos ese entrenamiento.').should('be.visible');
    cy.findByRole('link', { name: 'Volver al catálogo' }).click();

    cy.location('pathname').should('eq', '/entrenamientos');
  });
});
