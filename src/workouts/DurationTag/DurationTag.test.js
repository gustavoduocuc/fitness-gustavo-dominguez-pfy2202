import { render, screen } from '@testing-library/react';
import { DurationTag } from './DurationTag';

describe('The Duration Tag', () => {
  it('shows the duration in minutes', () => {
    render(<DurationTag minutes={30} />);

    expect(screen.getByText('30 min')).toBeInTheDocument();
  });
});
