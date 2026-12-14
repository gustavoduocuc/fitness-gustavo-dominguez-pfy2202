export function addWorkoutToPlan(plan, workout) {
  if (plan.some(function hasSlug(item) {
    return item.slug === workout.slug;
  })) {
    return plan;
  }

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
