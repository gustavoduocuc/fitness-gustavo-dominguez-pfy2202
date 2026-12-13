import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../testing/renderWithProviders';

describe('The Workout Catalog Navigation', () => {
  it('opens the detail page from a home featured card', async () => {
    const view = renderWithProviders({ path: '/' });

    await screen.findByRole('heading', { name: 'Carrera suave' });
    userEvent.click(screen.getByRole('link', { name: /carrera suave/i }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Carrera suave' })
    ).toBeInTheDocument();
    expect(view.router.state.location.pathname).toBe('/entrenamientos/carrera-suave');
  });

  it('opens the detail page from the catalog list', async () => {
    const view = renderWithProviders({ path: '/entrenamientos' });

    await screen.findByRole('heading', { name: 'HIIT express' });
    userEvent.click(screen.getByRole('link', { name: /hiit express/i }));

    expect(await screen.findByRole('heading', { level: 1, name: 'HIIT express' })).toBeInTheDocument();
    expect(view.router.state.location.pathname).toBe('/entrenamientos/hiit-express');
  });
});
