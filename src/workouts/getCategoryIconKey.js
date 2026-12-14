const KNOWN_KEYS = ['cardio', 'fuerza', 'flexibilidad', 'hiit', 'movilidad'];

export function getCategoryIconKey(category) {
  const normalized = String(category ?? '').toLowerCase();
  return KNOWN_KEYS.find((key) => key === normalized) ?? 'default';
}
