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
