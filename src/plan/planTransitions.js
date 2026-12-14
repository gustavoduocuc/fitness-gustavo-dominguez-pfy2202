export function addWorkoutToPlan(plan, workout) {
  return [
    ...plan,
    {
      slug: workout.slug,
      title: workout.title,
      durationMinutes: workout.durationMinutes,
      caloriesBurned: workout.caloriesBurned,
      completed: false,
    },
  ];
}
