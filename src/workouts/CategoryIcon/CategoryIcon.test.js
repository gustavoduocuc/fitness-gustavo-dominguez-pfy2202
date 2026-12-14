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

  it.each(['cardio', 'fuerza', 'flexibilidad', 'hiit', 'movilidad'])(
    'draws its own glyph for %s',
    (category) => {
      const icon = renderIcon(category);

      expect(icon).toHaveAttribute('data-icon', category);
      expect(icon.querySelectorAll('path, circle').length).toBeGreaterThan(0);
    }
  );
});
