export const PLAN_STORAGE_KEY = 'trainingPlan';

function isValidPlanItem(item) {
  return item !== null && typeof item === 'object' && typeof item.slug === 'string';
}

export function writePlan(plan) {
  localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
}

export function readPlan() {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    if (!parsed.every(isValidPlanItem)) {
      return [];
    }
    return parsed;
  } catch (error) {
    return [];
  }
}
