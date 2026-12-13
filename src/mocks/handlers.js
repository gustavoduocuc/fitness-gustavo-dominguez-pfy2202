import { delay, graphql, http, HttpResponse } from 'msw';
import { workouts } from '../data/workouts';
import { findWorkoutBySlug } from '../workouts/findWorkoutBySlug';
import { listCategoriesFromWorkouts } from '../workouts/listCategoriesFromWorkouts';
import { mockDelay } from './delays';

// El fallo simulado (localStorage.mockFail) solo existe fuera de producción.
function isMockFailing(key) {
  return process.env.NODE_ENV !== 'production' && localStorage.getItem('mockFail') === key;
}

// Proyecta la semilla a los campos del tipo WorkoutDetail del esquema.
function toWorkoutDetail(workout) {
  return {
    id: workout.id,
    title: workout.title,
    category: workout.category,
    level: workout.level,
    durationMinutes: workout.durationMinutes,
    caloriesBurned: workout.caloriesBurned,
    equipment: workout.equipment,
    exercises: workout.exercises,
  };
}

// Handlers por defecto que comparten el navegador (browser.js) y las pruebas (server.js).
export const handlers = [
  http.get('/api/workouts', async function listWorkouts() {
    await delay(mockDelay(400));
    if (isMockFailing('workouts')) {
      return HttpResponse.json(
        { message: 'No se pudieron cargar los entrenamientos.' },
        { status: 500 }
      );
    }
    return HttpResponse.json(workouts);
  }),
  http.get('/api/categories', async function listCategories() {
    await delay(mockDelay(300));
    return HttpResponse.json(listCategoriesFromWorkouts(workouts));
  }),
  graphql.query('GetWorkoutDetail', async function getWorkoutDetail(info) {
    await delay(mockDelay(400));
    if (isMockFailing('graphql')) {
      return HttpResponse.json({
        errors: [
          {
            message: 'No se pudo cargar el detalle del entrenamiento.',
            extensions: { code: 'INTERNAL_SERVER_ERROR' },
          },
        ],
      });
    }
    const workout = findWorkoutBySlug(workouts, info.variables.slug);
    if (!workout) {
      return HttpResponse.json({
        data: { workoutDetail: null },
        errors: [
          {
            message: 'No encontramos ese entrenamiento.',
            extensions: { code: 'NOT_FOUND' },
          },
        ],
      });
    }
    return HttpResponse.json({ data: { workoutDetail: toWorkoutDetail(workout) } });
  }),
];
