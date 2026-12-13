import { render, screen } from '@testing-library/react';
import { ExerciseItem } from './ExerciseItem';

function renderItem(exercise) {
  return render(
    <ol>
      <ExerciseItem exercise={exercise} />
    </ol>
  );
}

describe('The Exercise Item', () => {
  it('shows an exercise prescribed by repetitions', () => {
    renderItem({
      name: 'Sentadilla',
      sets: 3,
      reps: 12,
      durationSeconds: null,
      restSeconds: 60,
      muscleGroup: 'piernas',
    });

    expect(screen.getByRole('heading', { level: 3, name: 'Sentadilla' })).toBeInTheDocument();
    expect(screen.getByText('piernas')).toBeInTheDocument();
    expect(screen.getByText('3 × 12 repeticiones')).toBeInTheDocument();
    expect(screen.getByText('Descanso 60 s')).toBeInTheDocument();
  });
});
