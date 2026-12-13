import { pickFeaturedWorkouts } from './pickFeaturedWorkouts';

describe('The Featured Workouts Picker', () => {
  it('picks the first three workouts', () => {
    const workouts = [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }];

    expect(pickFeaturedWorkouts(workouts)).toEqual([{ id: '1' }, { id: '2' }, { id: '3' }]);
  });

  it('picks all workouts when there are fewer than three', () => {
    const workouts = [{ id: '1' }, { id: '2' }];

    expect(pickFeaturedWorkouts(workouts)).toEqual(workouts);
  });
});
