const KNOWN_KEYS = ['cardio', 'fuerza', 'flexibilidad', 'hiit', 'movilidad'];

export function getCategoryIconKey(category) {
  return KNOWN_KEYS.find((key) => key === category);
}
