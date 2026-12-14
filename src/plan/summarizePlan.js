export function summarizePlan(plan) {
  const completedItems = plan.filter(function isCompleted(item) {
    return item.completed;
  });

  return {
    completed: completedItems.length,
    total: plan.length,
    minutes: completedItems.reduce(function sumMinutes(total, item) {
      return total + item.durationMinutes;
    }, 0),
    calories: completedItems.reduce(function sumCalories(total, item) {
      return total + item.caloriesBurned;
    }, 0),
  };
}
