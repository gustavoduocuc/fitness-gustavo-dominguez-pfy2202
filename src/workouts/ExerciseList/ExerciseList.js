import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { ExerciseItem } from '../ExerciseItem/ExerciseItem';

export function ExerciseList(props) {
  if (props.exercises.length === 0) {
    return <StatusMessage kind="empty" message="Este entrenamiento aún no tiene ejercicios." />;
  }

  return (
    <ol aria-label="Ejercicios" className="flex flex-col gap-3">
      {props.exercises.map((exercise, index) => (
        <ExerciseItem key={`${index}-${exercise.name}`} exercise={exercise} />
      ))}
    </ol>
  );
}
