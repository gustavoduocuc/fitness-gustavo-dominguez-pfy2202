import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WorkoutFilters } from './WorkoutFilters';

const categories = ['cardio', 'fuerza'];
const durations = ['20', '30', '45'];

function renderFilters(props = {}) {
  return render(
    <WorkoutFilters
      categories={categories}
      durations={durations}
      category={props.category ?? ''}
      durationMinutes={props.durationMinutes ?? ''}
      onCategoryChange={props.onCategoryChange ?? (() => {})}
      onDurationChange={props.onDurationChange ?? (() => {})}
    />
  );
}

describe('The Workout Filters', () => {
  it('offers category and duration controls', () => {
    renderFilters();

    expect(screen.getByLabelText('Categoría')).toBeInTheDocument();
    expect(screen.getByLabelText('Duración')).toBeInTheDocument();
  });

  it('reports a category change', () => {
    const onCategoryChange = jest.fn();
    renderFilters({ onCategoryChange });

    userEvent.selectOptions(screen.getByLabelText('Categoría'), 'fuerza');

    expect(onCategoryChange).toHaveBeenCalled();
  });

  it('reports a duration change', () => {
    const onDurationChange = jest.fn();
    renderFilters({ onDurationChange });

    userEvent.selectOptions(screen.getByLabelText('Duración'), '30');

    expect(onDurationChange).toHaveBeenCalled();
  });

  it('clears filters when choosing the all options', () => {
    const onCategoryChange = jest.fn();
    const onDurationChange = jest.fn();
    renderFilters({
      category: 'cardio',
      durationMinutes: '30',
      onCategoryChange,
      onDurationChange,
    });

    userEvent.selectOptions(screen.getByLabelText('Categoría'), 'Todas');
    userEvent.selectOptions(screen.getByLabelText('Duración'), 'Cualquiera');

    expect(onCategoryChange).toHaveBeenCalledWith('');
    expect(onDurationChange).toHaveBeenCalledWith('');
  });
});
