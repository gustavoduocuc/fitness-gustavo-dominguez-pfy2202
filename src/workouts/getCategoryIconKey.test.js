import { getCategoryIconKey } from './getCategoryIconKey';

describe('The category icon key', () => {
  it('resolves cardio', () => {
    expect(getCategoryIconKey('cardio')).toBe('cardio');
  });
});
