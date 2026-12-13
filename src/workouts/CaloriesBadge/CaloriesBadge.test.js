import { render, screen } from '@testing-library/react';
import { CaloriesBadge } from './CaloriesBadge';

describe('The Calories Badge', () => {
  it('shows the total calories burned in kcal', () => {
    render(<CaloriesBadge calories={320} />);

    expect(screen.getByText('320 kcal')).toBeInTheDocument();
  });
});
