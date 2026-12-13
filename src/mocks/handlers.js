import { delay, http, HttpResponse } from 'msw';
import { workouts } from '../data/workouts';
import { listCategoriesFromWorkouts } from '../workouts/listCategoriesFromWorkouts';
import { mockDelay } from './delays';

function shouldFailWorkouts() {
  return process.env.NODE_ENV !== 'production' && localStorage.getItem('mockFail') === 'workouts';
}

// Handlers por defecto que comparten el navegador (browser.js) y las pruebas (server.js).
export const handlers = [
  http.get('/api/workouts', async function listWorkouts() {
    await delay(mockDelay(400));
    if (shouldFailWorkouts()) {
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
];
