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

  it('shows an exercise prescribed by time', () => {
    renderItem({
      name: 'Burpees',
      sets: 4,
      reps: null,
      durationSeconds: 40,
      restSeconds: 20,
      muscleGroup: 'cuerpo completo',
    });

    expect(screen.getByRole('heading', { level: 3, name: 'Burpees' })).toBeInTheDocument();
    expect(screen.getByText('cuerpo completo')).toBeInTheDocument();
    expect(screen.getByText('4 × 40 s')).toBeInTheDocument();
    expect(screen.getByText('Descanso 20 s')).toBeInTheDocument();
  });
});
