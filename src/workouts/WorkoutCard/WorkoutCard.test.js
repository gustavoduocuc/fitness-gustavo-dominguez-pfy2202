import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { WorkoutCard } from './WorkoutCard';

const workout = {
  slug: 'carrera-suave',
  title: 'Carrera suave',
  category: 'cardio',
  durationMinutes: 30,
};

function renderCard() {
  return render(
    <MemoryRouter>
      <WorkoutCard workout={workout} />
    </MemoryRouter>
  );
}

describe('The Workout Card', () => {
  it('shows the title, category and duration', () => {
    renderCard();

    expect(screen.getByRole('heading', { name: 'Carrera suave' })).toBeInTheDocument();
    expect(screen.getByText('cardio')).toBeInTheDocument();
    expect(screen.getByText('30 min')).toBeInTheDocument();
  });

  it('links to the workout detail address', () => {
    renderCard();

    expect(screen.getByRole('link', { name: /carrera suave/i })).toHaveAttribute(
      'href',
      '/entrenamientos/carrera-suave'
    );
  });

  it('shows a large category icon next to the title and the one in the badge', () => {
    renderCard();

    const icons = screen.getAllByRole('img', { hidden: true });
    expect(icons).toHaveLength(2);
    icons.forEach((icon) => expect(icon).toHaveAttribute('data-icon', 'cardio'));
    expect(icons[0]).toHaveClass('h-6', 'w-6');
  });
});
