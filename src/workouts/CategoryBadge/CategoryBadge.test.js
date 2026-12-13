import { render, screen } from '@testing-library/react';
import { CategoryBadge } from './CategoryBadge';

describe('The Category Badge', () => {
  it('shows the workout category', () => {
    render(<CategoryBadge category="cardio" />);

    expect(screen.getByText('cardio')).toBeInTheDocument();
  });
});
