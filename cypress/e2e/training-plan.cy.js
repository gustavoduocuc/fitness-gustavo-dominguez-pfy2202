// Siembra el plan sin completar antes de que arranque la app: cada caso prepara su propio estado.
function visitPlanWithTwoWorkouts() {
  const plan = [
    { slug: 'carrera-suave', title: 'Carrera suave', durationMinutes: 30, caloriesBurned: 250, completed: false },
    { slug: 'movilidad-matutina', title: 'Movilidad matutina', durationMinutes: 15, caloriesBurned: 80, completed: false },
  ];
  cy.visit('/mi-plan', {
    onBeforeLoad(win) {
      win.localStorage.setItem('trainingPlan', JSON.stringify(plan));
    },
  });
}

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

  it('updates the summary when a workout is marked as done', () => {
    visitPlanWithTwoWorkouts();

    cy.contains('li', 'Carrera suave').findByRole('button', { name: 'Marcar como hecho' }).click();

    cy.findByText('1 / 2').should('be.visible');
    cy.findByText('30 min').should('be.visible');
    cy.findByText('250 kcal').should('be.visible');
    cy.contains('li', 'Carrera suave').findByRole('button', { name: 'Deshacer' }).should('be.visible');
  });

  it('keeps the plan and its progress after reloading', () => {
    visitPlanWithTwoWorkouts();
    cy.contains('li', 'Carrera suave').findByRole('button', { name: 'Marcar como hecho' }).click();
    cy.findByText('1 / 2').should('be.visible');

    cy.reload();

    cy.findByRole('heading', { level: 2, name: 'Carrera suave' }).should('be.visible');
    cy.findByRole('heading', { level: 2, name: 'Movilidad matutina' }).should('be.visible');
    cy.findByText('1 / 2').should('be.visible');
    cy.contains('li', 'Carrera suave').findByRole('button', { name: 'Deshacer' }).should('be.visible');
    cy.findByRole('link', { name: 'Mi plan, 2 entrenamientos' }).should('be.visible');
  });
});
