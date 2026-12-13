import { render, screen, within } from '@testing-library/react';
import { ExerciseList } from './ExerciseList';

const exercises = [
  { name: 'Sentadilla', sets: 3, reps: 12, durationSeconds: null, restSeconds: 60, muscleGroup: 'piernas' },
  { name: 'Plancha', sets: 3, reps: null, durationSeconds: 30, restSeconds: 30, muscleGroup: 'core' },
];

describe('The Exercise List', () => {
  it('lists the exercises in order under an accessible name', () => {
    render(<ExerciseList exercises={exercises} />);

    const list = screen.getByRole('list', { name: 'Ejercicios' });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(within(items[0]).getByText('Sentadilla')).toBeInTheDocument();
    expect(within(items[1]).getByText('Plancha')).toBeInTheDocument();
  });

  it('tells there are no exercises when the list is empty', () => {
    render(<ExerciseList exercises={[]} />);

    expect(screen.getByRole('status')).toHaveTextContent('Este entrenamiento aún no tiene ejercicios.');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
