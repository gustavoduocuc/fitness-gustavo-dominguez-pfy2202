import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Home Page', () => {
  it('welcomes the person with the app title', async () => {
    renderWithProviders({ path: '/' });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Seguimiento de entrenamientos' })
    ).toBeInTheDocument();
  });

  it('explains what the app is for', async () => {
    renderWithProviders({ path: '/' });

    expect(await screen.findByText(/sigue tu progreso/i)).toBeInTheDocument();
  });
});
