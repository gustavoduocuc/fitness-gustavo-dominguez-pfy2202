import { gql } from '@apollo/client';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { createApolloClient } from './client';

const getGreeting = gql`
  query GetGreeting {
    greeting
  }
`;

test('the client sends its queries to the graphql endpoint', async () => {
  let requestedPath;
  server.use(
    graphql.query('GetGreeting', (info) => {
      requestedPath = new URL(info.request.url).pathname;
      return HttpResponse.json({ data: { greeting: 'hola' } });
    })
  );

  const result = await createApolloClient().query({ query: getGreeting });

  expect(requestedPath).toBe('/graphql');
  expect(result.data).toEqual({ greeting: 'hola' });
});
