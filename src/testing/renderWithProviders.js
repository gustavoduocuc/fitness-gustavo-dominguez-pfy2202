import { ApolloClient, InMemoryCache } from '@apollo/client';
import { HttpLink } from '@apollo/client/link/http';
import { ApolloProvider } from '@apollo/client/react';
import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from '../routing/routes';

// MSW responde /graphql, así que el cliente es el real.
// La caché es nueva en cada render para que una prueba no vea los datos de otra.
function createTestClient() {
  return new ApolloClient({
    link: new HttpLink({ uri: '/graphql', fetch: (...args) => fetch(...args) }),
    cache: new InMemoryCache(),
  });
}

// Options.basename simula el subpath publicado.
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
