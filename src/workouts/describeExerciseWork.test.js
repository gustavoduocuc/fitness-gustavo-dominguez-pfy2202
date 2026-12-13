import { describeExerciseWork } from './describeExerciseWork';

describe('The Exercise Work Description', () => {
  it('describes an exercise measured by repetitions', () => {
    const exercise = { sets: 3, reps: 12, durationSeconds: null };

    expect(describeExerciseWork(exercise)).toBe('3 × 12 repeticiones');
  });
});
