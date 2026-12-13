export function listCategoriesFromWorkouts(workouts) {
  const categories = [...new Set(workouts.map((workout) => workout.category))];
  return categories.sort(function compareCategories(left, right) {
    return left.localeCompare(right);
  });
}
