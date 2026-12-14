import { screen } from '@testing-library/react';
import { renderWithProviders } from '../testing/renderWithProviders';
import { getRouterBasename } from './routerBasename';

const publishedBase = '/fitness-gustavo-dominguez-pfy2202';

describe('The Router Basename', () => {
it('keeps the app at the root when the public url is empty', () => {
  expect(getRouterBasename('')).toBe('/');
  expect(getRouterBasename(undefined)).toBe('/');
});

it('uses the public url as the base without a trailing slash', () => {
  expect(getRouterBasename(publishedBase)).toBe(publishedBase);
  expect(getRouterBasename(`${publishedBase}/`)).toBe(publishedBase);
});

function renderPublished(path) {
  renderWithProviders({ path, basename: publishedBase });
}

it('opens home at the root address under the base', async () => {
  renderPublished('/');

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Seguimiento de entrenamientos' })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page');
});

it('shows the app notice for an unknown address under the base', async () => {
  renderPublished('/no-existe');

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Página no encontrada' })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Volver a Inicio' })).toHaveAttribute(
    'href',
    publishedBase
  );
});
});
