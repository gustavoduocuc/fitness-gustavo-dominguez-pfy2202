import { workouts } from '../data/workouts';
import { listStaticRoutes } from './listStaticRoutes';

describe('The Static Routes', () => {
  it('lists the catalog and the plan when there are no workouts', () => {
    const routes = listStaticRoutes([]);

    expect(routes).toEqual(['entrenamientos', 'mi-plan']);
  });

  it('adds one detail route per workout slug', () => {
    const routes = listStaticRoutes([{ slug: 'carrera-suave' }, { slug: 'hiit-express' }]);

    expect(routes).toEqual([
      'entrenamientos',
      'mi-plan',
      'entrenamientos/carrera-suave',
      'entrenamientos/hiit-express',
    ]);
  });

  it('covers every workout of the seed', () => {
    const routes = listStaticRoutes(workouts);

    expect(routes).toHaveLength(2 + workouts.length);
    expect(routes).toContain('entrenamientos/movilidad-cadera');
  });
});
