// Rutas que el build publica como index.html propio para que GitHub Pages responda 200 en una visita directa.
export function listStaticRoutes(workouts) {
  return ['entrenamientos', 'mi-plan', ...workouts.map((workout) => `entrenamientos/${workout.slug}`)];
}
