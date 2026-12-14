import { render, screen } from '@testing-library/react';
import { CategoryIcon } from './CategoryIcon';

function renderIcon(category, className) {
  render(<CategoryIcon category={category} className={className} />);
  return screen.getByRole('img', { hidden: true });
}

describe('The Category Icon', () => {
  it('is a decorative svg hidden from assistive technology', () => {
    renderIcon('cardio');

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { hidden: true })).toHaveAttribute('aria-hidden', 'true');
  });

  it.each(['cardio', 'fuerza', 'flexibilidad', 'hiit', 'movilidad'])(
    'draws its own glyph for %s',
    (category) => {
      expect(renderIcon(category)).toHaveAttribute('data-icon', category);
    }
  );

  it('falls back to the generic icon for an unknown category', () => {
    expect(renderIcon('yoga')).toHaveAttribute('data-icon', 'default');
  });

  it('applies the given class name', () => {
    expect(renderIcon('cardio', 'h-6 w-6')).toHaveClass('h-6', 'w-6');
  });
});
