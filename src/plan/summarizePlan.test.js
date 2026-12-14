import { summarizePlan } from './summarizePlan';

describe('The Plan Summary', () => {
  it('sums minutes and calories of completed items only', () => {
    const plan = [
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: true,
      },
      {
        slug: 'hiit-express',
        title: 'HIIT express',
        durationMinutes: 20,
        caloriesBurned: 260,
        completed: false,
      },
      {
        slug: 'movilidad-matutina',
        title: 'Movilidad matutina',
        durationMinutes: 15,
        caloriesBurned: 80,
        completed: true,
      },
    ];

    expect(summarizePlan(plan)).toEqual({
      completed: 2,
      total: 3,
      minutes: 45,
      calories: 330,
    });
  });

  it('counts zero minutes and calories when nothing is completed', () => {
    const plan = [
      {
        slug: 'hiit-express',
        title: 'HIIT express',
        durationMinutes: 20,
        caloriesBurned: 260,
        completed: false,
      },
    ];

    const summary = summarizePlan(plan);

    expect(summary).toEqual({
      completed: 0,
      total: 1,
      minutes: 0,
      calories: 0,
    });
  });
});
