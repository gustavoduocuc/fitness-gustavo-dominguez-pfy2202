import { render, screen } from '@testing-library/react';
import { CategoryBadge } from './CategoryBadge';

describe('The Category Badge', () => {
  it('shows the workout category', () => {
    render(<CategoryBadge category="cardio" />);

    expect(screen.getByText('cardio')).toBeInTheDocument();
  });

  it('shows the icon that matches the category', () => {
    render(<CategoryBadge category="HIIT" />);

    expect(screen.getByRole('img', { hidden: true })).toHaveAttribute('data-icon', 'hiit');
  });

  it('keeps the category text as its only accessible content', () => {
    render(<CategoryBadge category="fuerza" />);

    expect(screen.getByText('fuerza')).toHaveTextContent(/^fuerza$/);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
