import { workouts } from '../data/workouts';
import { listCategoriesFromWorkouts } from '../workouts/listCategoriesFromWorkouts';

describe('The Workouts REST Handlers', () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    localStorage.clear();
  });

  it('lists workouts with title, duration, category and slug', async () => {
    const response = await fetch('/api/workouts');
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toHaveLength(workouts.length);
    expect(body[0]).toEqual(
      expect.objectContaining({
        title: expect.any(String),
        durationMinutes: expect.any(Number),
        category: expect.any(String),
        slug: expect.any(String),
      })
    );
  });

  it('lists categories derived from the seed catalog', async () => {
    const response = await fetch('/api/categories');
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual(listCategoriesFromWorkouts(workouts));
  });

  it('fails workouts with 500 when the mock fail flag is set outside production', async () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'workouts');

    const response = await fetch('/api/workouts');

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual(
      expect.objectContaining({ message: expect.any(String) })
    );
  });

  it('ignores the mock fail flag in production', async () => {
    process.env.NODE_ENV = 'production';
    localStorage.setItem('mockFail', 'workouts');

    const response = await fetch('/api/workouts');

    expect(response.status).toBe(200);
    expect(await response.json()).toHaveLength(workouts.length);
  });
});

const detailQuery = `
  query GetWorkoutDetail($slug: String!) {
    workoutDetail(slug: $slug) {
      id title category level durationMinutes caloriesBurned equipment
      exercises { name sets reps durationSeconds restSeconds muscleGroup }
    }
  }
`;

async function requestWorkoutDetail(slug) {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: detailQuery, variables: { slug } }),
  });
  return response.json();
}

describe('The Workout Detail GraphQL Handler', () => {
  it('answers data for an existing workout', async () => {
    const body = await requestWorkoutDetail('fuerza-full-body');

    expect(body.errors).toBeUndefined();
    expect(body.data.workoutDetail).toEqual({
      id: 'w2',
      title: 'Fuerza full body',
      category: 'fuerza',
      level: 'intermedio',
      durationMinutes: 45,
      caloriesBurned: 320,
      equipment: ['mancuernas', 'banda elástica'],
      exercises: expect.arrayContaining([
        {
          name: 'Sentadilla',
          sets: 3,
          reps: 12,
          durationSeconds: null,
          restSeconds: 60,
          muscleGroup: 'piernas',
        },
      ]),
    });
    expect(body.data.workoutDetail.exercises).toHaveLength(3);
  });

  it('answers a not-found error and no data for an unknown workout', async () => {
    const body = await requestWorkoutDetail('no-existe');

    expect(body.data.workoutDetail).toBeNull();
    expect(body.errors).toEqual([
      expect.objectContaining({ extensions: { code: 'NOT_FOUND' } }),
    ]);
  });

  it('answers an empty exercise list for the workout without exercises', async () => {
    const body = await requestWorkoutDetail('estiramiento-nocturno');

    expect(body.errors).toBeUndefined();
    expect(body.data.workoutDetail.exercises).toEqual([]);
    expect(body.data.workoutDetail.title).toBe('Estiramiento nocturno');
  });

  describe('with the simulated failure flag', () => {
    const originalEnv = process.env.NODE_ENV;

    afterEach(() => {
      process.env.NODE_ENV = originalEnv;
    });

    it('answers a server error outside production', async () => {
      process.env.NODE_ENV = 'development';
      localStorage.setItem('mockFail', 'graphql');

      const body = await requestWorkoutDetail('fuerza-full-body');

      expect(body.data).toBeUndefined();
      expect(body.errors).toEqual([
        expect.objectContaining({ extensions: { code: 'INTERNAL_SERVER_ERROR' } }),
      ]);
    });

    it('answers normally in production', async () => {
      process.env.NODE_ENV = 'production';
      localStorage.setItem('mockFail', 'graphql');

      const body = await requestWorkoutDetail('fuerza-full-body');

      expect(body.errors).toBeUndefined();
      expect(body.data.workoutDetail.title).toBe('Fuerza full body');
    });
  });
});
