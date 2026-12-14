import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../testing/renderWithProviders';
import { writePlan } from '../planStorage';

function seedPlan(items) {
  writePlan(items);
}

describe('The My Plan Page', () => {
  it('shows an empty state with a link to the catalog', async () => {
    renderWithProviders({ path: '/mi-plan' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Mi plan' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      'Aún no tienes entrenamientos en tu plan.'
    );
    expect(screen.getByRole('link', { name: 'Ir al catálogo' })).toHaveAttribute(
      'href',
      '/entrenamientos'
    );
  });

  it('lists plan workouts and shows the completed summary', async () => {
    seedPlan([
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: true,
      },
      {
        slug: 'hiit-express',
        title: 'HIIT express',
        durationMinutes: 20,
        caloriesBurned: 260,
        completed: false,
      },
    ]);

    renderWithProviders({ path: '/mi-plan' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Mi plan' })).toBeInTheDocument();
    const list = screen.getByRole('list', { name: 'Entrenamientos del plan' });
    expect(within(list).getByText('Carrera suave')).toBeInTheDocument();
    expect(within(list).getByText('HIIT express')).toBeInTheDocument();
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    expect(screen.getByText('30 min')).toBeInTheDocument();
    expect(screen.getByText('250 kcal')).toBeInTheDocument();
  });

  it('marks an item done and undoes it', async () => {
    seedPlan([
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
    ]);

    renderWithProviders({ path: '/mi-plan' });
    expect(await screen.findByText('0 / 1')).toBeInTheDocument();

    userEvent.click(screen.getByRole('button', { name: 'Marcar como hecho' }));
    expect(screen.getByText('1 / 1')).toBeInTheDocument();
    expect(screen.getByText('30 min')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Deshacer' })).toBeInTheDocument();

    userEvent.click(screen.getByRole('button', { name: 'Deshacer' }));
    expect(screen.getByText('0 / 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Marcar como hecho' })).toBeInTheDocument();
  });

  it('removes one item from the plan', async () => {
    seedPlan([
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
      {
        slug: 'hiit-express',
        title: 'HIIT express',
        durationMinutes: 20,
        caloriesBurned: 260,
        completed: false,
      },
    ]);

    renderWithProviders({ path: '/mi-plan' });
    const list = await screen.findByRole('list', { name: 'Entrenamientos del plan' });
    const firstItem = within(list).getAllByRole('listitem')[0];
    userEvent.click(within(firstItem).getByRole('button', { name: 'Quitar' }));

    expect(screen.queryByText('Carrera suave')).not.toBeInTheDocument();
    expect(screen.getByText('HIIT express')).toBeInTheDocument();
  });

  it('clears the whole plan', async () => {
    seedPlan([
      {
        slug: 'carrera-suave',
        title: 'Carrera suave',
        durationMinutes: 30,
        caloriesBurned: 250,
        completed: false,
      },
    ]);

    renderWithProviders({ path: '/mi-plan' });
    expect(await screen.findByText('Carrera suave')).toBeInTheDocument();

    userEvent.click(screen.getByRole('button', { name: 'Vaciar plan' }));

    expect(screen.getByRole('status')).toHaveTextContent(
      'Aún no tienes entrenamientos en tu plan.'
    );
  });
});
