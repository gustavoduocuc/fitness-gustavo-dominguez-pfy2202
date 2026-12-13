import { getJson } from '../api/httpClient';

export function listWorkouts(signal) {
  return getJson('/api/workouts', { signal });
}

export function listCategories(signal) {
  return getJson('/api/categories', { signal });
}
