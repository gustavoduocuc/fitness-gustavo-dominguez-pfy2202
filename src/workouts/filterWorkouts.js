export function filterWorkouts(workouts, filters) {
  return workouts.filter(function matchesFilters(workout) {
    const matchesCategory = !filters.category || workout.category === filters.category;
    const matchesDuration =
      !filters.durationMinutes ||
      String(workout.durationMinutes) === String(filters.durationMinutes);
    return matchesCategory && matchesDuration;
  });
}
