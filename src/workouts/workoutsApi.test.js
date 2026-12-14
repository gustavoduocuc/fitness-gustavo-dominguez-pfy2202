import { restFailsWith, restRespondsEmpty } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { workouts } from '../data/workouts';
import { listCategoriesFromWorkouts } from './listCategoriesFromWorkouts';
import { listCategories, listWorkouts } from './workoutsApi';

describe('The Workouts API', () => {
  it('lists workouts from the catalog endpoint', async () => {
    const result = await listWorkouts();

    expect(result).toEqual(workouts);
  });

  it('lists categories from the categories endpoint', async () => {
    const result = await listCategories();

    expect(result).toEqual(listCategoriesFromWorkouts(workouts));
  });

  it('surfaces a server failure when the workouts endpoint fails', async () => {
    server.use(restFailsWith('/api/workouts', 500, 'Catálogo no disponible.'));

    const pending = listWorkouts();

    await expect(pending).rejects.toMatchObject({
      message: 'Catálogo no disponible.',
      status: 500,
    });
  });

  it('shows the message and status when categories fail to load', async () => {
    server.use(restFailsWith('/api/categories', 500, 'Categorías no disponibles.'));

    const pending = listCategories();

    await expect(pending).rejects.toMatchObject({
      message: 'Categorías no disponibles.',
      status: 500,
    });
  });

  it('shows an empty list when the workouts endpoint is empty', async () => {
    server.use(restRespondsEmpty('/api/workouts'));

    const catalog = await listWorkouts();

    expect(catalog).toEqual([]);
  });
});
