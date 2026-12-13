import { describeExerciseWork } from '../describeExerciseWork';
import { describeRest } from '../describeRest';

export function ExerciseItem(props) {
  const exercise = props.exercise;

  return (
    <li className="flex flex-col gap-1 rounded-card border bg-surface p-4 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif text-lg font-bold text-text">{exercise.name}</h3>
        <span className="text-sm font-medium capitalize text-muted">{exercise.muscleGroup}</span>
      </div>
      <p className="text-base text-text">{describeExerciseWork(exercise)}</p>
      <p className="text-sm text-muted">{describeRest(exercise.restSeconds)}</p>
    </li>
  );
}
