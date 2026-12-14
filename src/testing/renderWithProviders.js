import { ApolloClient, InMemoryCache } from '@apollo/client';
import { HttpLink } from '@apollo/client/link/http';
import { ApolloProvider } from '@apollo/client/react';
import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from '../routing/routes';

// Cliente real hacia /graphql (lo responde MSW); fetch explícito y caché nueva por llamada.
function createTestClient() {
  return new ApolloClient({
    link: new HttpLink({ uri: '/graphql', fetch: (...args) => fetch(...args) }),
    cache: new InMemoryCache(),
  });
}

// Options.basename simula el subpath publicado. Sin options.ui renderiza la app completa en options.path; con options.ui, solo ese componente.
// Los providers propios de la app van en AppShell, dentro de las rutas, para que aquí no haya que repetirlos.
export function renderWithProviders(options = {}) {
  const client = createTestClient();
  const basename = options.basename ?? '';
  const router = createMemoryRouter(routes, {
    basename: basename || '/',
    initialEntries: [`${basename}${options.path ?? '/'}`],
  });
  const content = options.ui ?? <RouterProvider router={router} />;
  const view = render(<ApolloProvider client={client}>{content}</ApolloProvider>);
  return { ...view, client, router };
}
