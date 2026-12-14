import { render } from '@testing-library/react';
import { CategoryIcon } from './CategoryIcon';

function renderIcon(category, className) {
  const view = render(<CategoryIcon category={category} className={className} />);
  return view.container.querySelector('svg');
}

describe('The Category Icon', () => {
  it('is a decorative svg hidden from assistive technology', () => {
    const icon = renderIcon('cardio');

    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });
});
