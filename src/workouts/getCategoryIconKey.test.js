import { getCategoryIconKey } from './getCategoryIconKey';

describe('The category icon key', () => {
  it.each(['cardio', 'fuerza', 'flexibilidad', 'movilidad'])('resolves %s', (category) => {
    expect(getCategoryIconKey(category)).toBe(category);
  });

  it.each(['HIIT', 'hiit', 'Cardio'])('ignores letter case in %s', (category) => {
    expect(getCategoryIconKey(category)).toBe(category.toLowerCase());
  });
});
