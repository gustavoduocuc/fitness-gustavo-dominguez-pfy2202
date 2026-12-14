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

export function togglePlanItemCompleted(plan, slug) {
  return plan.map(function toggleItem(item) {
    if (item.slug !== slug) {
      return item;
    }
    return { ...item, completed: !item.completed };
  });
}

export function removeWorkoutFromPlan(plan, slug) {
  return plan.filter(function keepOther(item) {
    return item.slug !== slug;
  });
}

export function clearPlan() {
  return [];
}
