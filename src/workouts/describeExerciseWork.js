export function describeExerciseWork(exercise) {
  if (exercise.reps === null) {
    return `${exercise.sets} × ${exercise.durationSeconds} s`;
  }
  return `${exercise.sets} × ${exercise.reps} repeticiones`;
}
